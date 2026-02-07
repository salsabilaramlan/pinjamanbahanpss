import React, { useState, useEffect } from 'react';
import { Borrower, InventoryItem } from '../../../types';

interface LoanFormProps {
  borrowers: Borrower[];
  inventory: InventoryItem[];
  onSubmit: (data: { name: string; ic: string; item: string; code: string; type: string }) => void;
  isSubmitting: boolean;
  onRefresh: () => void;
}

export const LoanForm: React.FC<LoanFormProps> = ({ borrowers, inventory, onSubmit, isSubmitting, onRefresh }) => {
  const [icInput, setIcInput] = useState('');
  const [selectedItem, setSelectedItem] = useState('');
  const [matchedBorrower, setMatchedBorrower] = useState<Borrower | null>(null);

  useEffect(() => {
    const cleanInput = icInput.replace(/[^0-9]/g, "");
    if (cleanInput.length >= 3) {
      const found = borrowers.find(b => {
        const cleanRecordIc = String(b.ic).replace(/[^0-9]/g, "");
        return cleanRecordIc.includes(cleanInput);
      });
      setMatchedBorrower(found || null);
    } else {
      setMatchedBorrower(null);
    }
  }, [icInput, borrowers]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!matchedBorrower || !selectedItem) return;

    const [itemName, itemCode] = selectedItem.split('|');
    const borrowerType = matchedBorrower.type || 'GURU'; 
    
    onSubmit({
      name: matchedBorrower.name,
      ic: icInput,
      item: itemName,
      code: itemCode,
      type: borrowerType
    });

    setIcInput('');
    setSelectedItem('');
    setMatchedBorrower(null);
  };

  const isFormValid = matchedBorrower && selectedItem;

  return (
    <div className="glass-card rounded-[2rem] p-8 sticky top-28 transition-all hover:shadow-[0_20px_40px_rgba(59,130,246,0.05)]">
      <div className="flex justify-between items-center mb-8">
        <div>
            <h2 className="text-3xl font-thin text-slate-800 tracking-tight font-heading">Pinjaman</h2>
            <p className="text-[10px] text-indigo-400 font-bold uppercase tracking-[0.2em] mt-1">Rekod Baharu</p>
        </div>
        <button 
          onClick={onRefresh} 
          className="w-10 h-10 rounded-full bg-white/50 border border-white/60 hover:bg-white hover:border-indigo-200 text-slate-400 hover:text-indigo-600 transition flex items-center justify-center shadow-sm"
        >
          <i className={`fas fa-sync-alt font-light ${isSubmitting ? 'animate-spin' : ''}`}></i>
        </button>
      </div>

      <form onSubmit={handleSubmit} className="space-y-8">
        {/* IC Input */}
        <div className="relative group">
          <label className="absolute -top-3 left-4 bg-white/80 backdrop-blur-sm px-3 py-0.5 rounded-full text-[9px] font-bold text-slate-400 uppercase tracking-widest transition-colors group-focus-within:text-indigo-500 border border-white shadow-sm z-10">
            No. Kad Pengenalan
          </label>
          <input 
            type="text" 
            value={icInput}
            onChange={(e) => setIcInput(e.target.value)}
            className="w-full px-6 py-4 glass-input rounded-2xl text-xl font-light font-mono text-slate-700 focus:bg-white/80 focus:ring-1 focus:ring-indigo-300 focus:border-indigo-200 transition-all duration-300 placeholder-slate-300 outline-none shadow-inner" 
            placeholder="Contoh: 85xxxx..." 
            autoComplete="off"
            disabled={isSubmitting}
          />
          <div className="absolute right-6 top-5 text-slate-300 group-focus-within:text-indigo-300 transition-colors">
              <i className="fas fa-search font-light"></i>
          </div>
          
          <div className="mt-4 min-h-[20px] px-2">
            {matchedBorrower ? (
              <div className="flex items-center gap-4 animate-in fade-in slide-in-from-left-2 duration-300 bg-white/30 p-3 rounded-2xl border border-white/50">
                <div className={`w-10 h-10 rounded-full flex items-center justify-center text-sm shadow-sm ${matchedBorrower.type?.includes('PRAKTIKUM') ? 'bg-purple-100 text-purple-600' : 'bg-emerald-100 text-emerald-600'}`}>
                    <i className={`fas ${matchedBorrower.type?.includes('PRAKTIKUM') ? 'fa-user-graduate' : 'fa-check'}`}></i>
                </div>
                <div>
                    <p className="text-[9px] font-bold text-slate-400 uppercase flex items-center gap-2">
                      KATEGORI: 
                      <span className={matchedBorrower.type?.includes('PRAKTIKUM') ? 'text-purple-600' : 'text-emerald-600'}>
                        {matchedBorrower.type}
                      </span>
                    </p>
                    <p className="text-base font-medium text-slate-700">{matchedBorrower.name}</p>
                </div>
              </div>
            ) : icInput.length > 0 && (
              <div className="text-rose-400 text-xs font-medium pl-4 flex items-center gap-2">
                 <i className="fas fa-exclamation-circle"></i> Tiada rekod dijumpai
              </div>
            )}
          </div>
        </div>

        {/* Item Select */}
        <div className="relative group">
          <label className="absolute -top-3 left-4 bg-white/80 backdrop-blur-sm px-3 py-0.5 rounded-full text-[9px] font-bold text-slate-400 uppercase tracking-widest transition-colors group-focus-within:text-indigo-500 border border-white shadow-sm z-10">
            Peralatan
          </label>
          <div className="relative">
            <select 
              value={selectedItem}
              onChange={(e) => setSelectedItem(e.target.value)}
              disabled={isSubmitting || inventory.length === 0}
              className="w-full px-6 py-4 glass-input rounded-2xl text-slate-700 font-light text-base focus:bg-white/80 focus:ring-1 focus:ring-indigo-300 focus:border-indigo-200 transition-all duration-300 appearance-none cursor-pointer outline-none shadow-inner"
            >
              <option value="">{inventory.length === 0 ? "Memuat turun data..." : "Pilih Peralatan..."}</option>
              {inventory.map((item, idx) => (
                <option key={`${item.code}-${idx}`} value={`${item.name}|${item.code}`}>
                  {item.name} [{item.code}]
                </option>
              ))}
            </select>
            <div className="pointer-events-none absolute inset-y-0 right-6 flex items-center text-slate-400">
              <i className="fas fa-chevron-down text-xs font-light"></i>
            </div>
          </div>
        </div>

        <button 
          type="submit" 
          disabled={!isFormValid || isSubmitting} 
          className={`w-full py-5 rounded-2xl font-bold tracking-[0.1em] text-sm uppercase transition-all duration-500 relative overflow-hidden group border
            ${isFormValid && !isSubmitting 
              ? 'bg-white/80 text-indigo-600 border-indigo-100 shadow-[0_10px_30px_rgba(79,70,229,0.15)] hover:shadow-[0_15px_40px_rgba(79,70,229,0.2)] hover:-translate-y-1' 
              : 'bg-slate-100/50 text-slate-300 border-slate-100 cursor-not-allowed'}`
          }
        >
          {isFormValid && !isSubmitting && (
             <div className="absolute inset-0 bg-gradient-to-r from-indigo-50 via-white to-indigo-50 opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
          )}
          <span className="relative z-10 flex items-center justify-center gap-3">
             {isSubmitting ? 'Memproses...' : 'Rekod Pinjaman'} 
             {!isSubmitting && <i className="fas fa-arrow-right group-hover:translate-x-1 transition-transform"></i>}
          </span>
        </button>
      </form>
    </div>
  );
};