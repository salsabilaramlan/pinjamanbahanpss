import React, { useState, useEffect, useCallback } from 'react';
import { Header } from './components/Layout/Header';
import { LoanForm } from './components/Views/LoanView/LoanForm';
import { TransactionTable } from './components/Views/LoanView/TransactionTable';
import { StatsCards } from './components/Views/LoanView/StatsCards';
import { AnalysisView } from './components/Views/AnalysisView';
import { AdminView } from './components/Views/AdminView';
import { Toast } from './components/UI/Toast';
import { TeacherHistoryModal } from './components/Modals/TeacherHistoryModal';
import { fetchLists, fetchTransactions, addTransaction } from './services/api';
import { AppTab, Borrower, InventoryItem, Transaction, SyncStatus } from './types';

// List of ICs that are confirmed as Guru Praktikum
const PRACTICAL_TEACHERS_IC = [
  '030206130968', // ERICA ENDA ANAK ELBERT ASSAN
  '031009011104', // NUR ZAYANI MAISARAH BINTI ZOLKEPLI
  '030618060206'  // NUR NADIAH IZZATI BINTI MUHAMMAD HAMZANI
];

function App() {
  const [activeTab, setActiveTab] = useState<AppTab>(AppTab.LOAN);
  const [borrowers, setBorrowers] = useState<Borrower[]>([]);
  const [inventory, setInventory] = useState<InventoryItem[]>([]);
  const [transactions, setTransactions] = useState<Transaction[]>([]);
  const [syncStatus, setSyncStatus] = useState<SyncStatus>({ state: 'idle', lastUpdated: null });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [toast, setToast] = useState<{ message: string; type: 'success' | 'error' | 'info' } | null>(null);
  
  // State for Modal
  const [selectedBorrower, setSelectedBorrower] = useState<string | null>(null);

  const showToast = (message: string, type: 'success' | 'error' | 'info') => {
    setToast({ message, type });
  };

  // Main data fetching function
  const fetchData = useCallback(async (isSilent = false) => {
    if (!isSilent) setSyncStatus(prev => ({ ...prev, state: 'syncing' }));
    
    try {
      // Parallel fetch for speed
      const [listData, transData] = await Promise.all([
        fetchLists(),
        fetchTransactions()
      ]);

      if (listData.result === 'success') {
        const processedBorrowers = listData.borrowers.map(b => {
            const cleanIc = b.ic.replace(/[^0-9]/g, "");
            let type = "GURU"; // Default value

            if (PRACTICAL_TEACHERS_IC.includes(cleanIc)) {
                type = "GURU PRAKTIKUM";
            } else if (b.type && b.type.toUpperCase().includes("PRAKTIKUM")) {
                type = "GURU PRAKTIKUM";
            }

            return { ...b, type: type };
        });

        setBorrowers(processedBorrowers);
        setInventory(listData.inventory);
      }
      if (transData.result === 'success') {
        setTransactions(transData.transactions);
      }
      
      setSyncStatus({ state: 'connected', lastUpdated: new Date() });
    } catch (error) {
      console.error("Sync failed", error);
      setSyncStatus(prev => ({ ...prev, state: 'error' }));
      if (!isSilent) showToast("Gagal menyambung ke server.", "error");
    }
  }, []);

  // Initial Load & Auto-Refresh
  useEffect(() => {
    fetchData();
    const interval = setInterval(() => {
      fetchData(true); // Silent refresh every 30s
    }, 30000);
    return () => clearInterval(interval);
  }, [fetchData]);

  // Updated to accept 'type'
  const handleAddRecord = async (data: { name: string; ic: string; item: string; code: string; type: string }) => {
    setIsSubmitting(true);
    const now = new Date();
    
    // Optimistic UI Update 
    const newRecord: Partial<Transaction> = {
      id: now.getTime(),
      date: now.toLocaleDateString('ms-MY'),
      time: now.toLocaleTimeString('ms-MY', { hour: '2-digit', minute: '2-digit' }),
      name: data.name,
      type: data.type, 
      item: data.item,
      code: data.code,
      ic: data.ic,
      status: 'active',
      returnDate: '-'
    };

    try {
      await addTransaction(newRecord);
      showToast(`Rekod berjaya: ${data.name} (${data.type})`, "success");
      
      setTimeout(() => fetchData(true), 2000);
    } catch (error) {
      showToast("Ralat menghantar data.", "error");
    } finally {
      setIsSubmitting(false);
    }
  };

  const activeCount = transactions.filter(t => t.status === 'active').length;
  const returnedCount = transactions.filter(t => t.status === 'returned').length;

  return (
    <div className="min-h-screen flex flex-col font-sans text-slate-600">
      <Header 
        currentTab={activeTab} 
        onTabChange={setActiveTab} 
        syncStatus={syncStatus} 
      />

      <main className="container mx-auto p-4 md:p-6 lg:p-8 max-w-7xl flex-grow relative z-10">
        
        {/* VIEW 1: LOAN SYSTEM */}
        {activeTab === AppTab.LOAN && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 animate-in fade-in duration-500 slide-in-from-bottom-4">
            {/* Sidebar / Form */}
            <div className="lg:col-span-4 space-y-8">
              <LoanForm 
                borrowers={borrowers} 
                inventory={inventory} 
                onSubmit={handleAddRecord}
                isSubmitting={isSubmitting}
                onRefresh={() => fetchData(false)}
              />
              <StatsCards activeCount={activeCount} returnedCount={returnedCount} />
            </div>

            {/* Main Content / Table */}
            <div className="lg:col-span-8">
              <TransactionTable 
                transactions={transactions} 
                isLoading={syncStatus.state === 'syncing' && transactions.length === 0} 
                onBorrowerClick={(name) => setSelectedBorrower(name)}
              />
            </div>
          </div>
        )}

        {/* VIEW 2: ANALYSIS */}
        {activeTab === AppTab.ANALYSIS && (
          <AnalysisView transactions={transactions} />
        )}

        {/* VIEW 3: ADMIN */}
        {activeTab === AppTab.ADMIN && (
          <AdminView 
            borrowers={borrowers} 
            inventory={inventory} 
            onManualSync={() => fetchData(false)}
            syncStatus={syncStatus}
          />
        )}
      </main>

      {/* FOOTER */}
      <footer className="py-12 text-center mt-12 relative z-10">
        <div className="container mx-auto px-4">
          <p className="text-slate-400 text-[10px] font-bold uppercase tracking-[0.3em] mb-4 opacity-70">
            Sistem Pengurusan Pusat Sumber
          </p>
          <div className="inline-flex items-center gap-2 px-6 py-2 bg-white/40 backdrop-blur-md border border-white/60 rounded-full shadow-sm">
            <span className="text-[10px] text-slate-500 font-bold uppercase">
              Dicipta oleh <span className="text-indigo-600">Sal Sabila</span>
            </span>
          </div>
        </div>
      </footer>

      {/* Teacher Analysis Modal */}
      {selectedBorrower && (
        <TeacherHistoryModal 
          borrowerName={selectedBorrower} 
          transactions={transactions} 
          onClose={() => setSelectedBorrower(null)} 
        />
      )}

      {toast && (
        <Toast 
          message={toast.message} 
          type={toast.type} 
          onClose={() => setToast(null)} 
        />
      )}
    </div>
  );
}

export default App;