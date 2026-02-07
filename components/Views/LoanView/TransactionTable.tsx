import React from 'react';
import { Transaction } from '../../../types';

interface TransactionTableProps {
  transactions: Transaction[];
  isLoading: boolean;
  onBorrowerClick: (name: string) => void;
}

export const TransactionTable: React.FC<TransactionTableProps> = ({ transactions, isLoading, onBorrowerClick }) => {
  
  const getTypeBadgeStyle = (type: string) => {
    const lowerType = (type || '').toLowerCase();
    if (lowerType.includes('praktikum')) {
      return 'bg-purple-50/80 text-purple-600 border-purple-100';
    }
    return 'bg-sky-50/80 text-sky-600 border-sky-100';
  };

  const getTypeIcon = (type: string) => {
    const lowerType = (type || '').toLowerCase();
    if (lowerType.includes('praktikum')) return 'fa-user-graduate';
    return 'fa-chalkboard-teacher';
  };

  if (isLoading && transactions.length === 0) {
    return (
      <div className="glass-card rounded-[2rem] min-h-[400px] flex items-center justify-center">
        <div className="flex flex-col items-center">
          <div className="w-12 h-12 border-2 border-slate-100 border-t-indigo-400 rounded-full animate-spin mb-4"></div>
          <p className="text-slate-400 font-bold text-[10px] uppercase tracking-[0.2em]">Memuat Turun Data</p>
        </div>
      </div>
    );
  }

  if (transactions.length === 0) {
    return (
      <div className="glass-card rounded-[2rem] min-h-[400px] flex flex-col items-center justify-center p-12 text-center">
        <div className="w-24 h-24 bg-white/50 rounded-full flex items-center justify-center mb-6 text-slate-200 shadow-inner border border-white/60">
             <i className="fas fa-inbox text-4xl font-light"></i>
        </div>
        <h3 className="text-xl font-light text-slate-700 mb-2">Tiada Pinjaman Aktif</h3>
        <p className="text-slate-400 text-sm font-light max-w-xs">Semua peralatan telah dipulangkan.</p>
      </div>
    );
  }

  return (
    <div className="glass-card rounded-[2rem] overflow-hidden flex flex-col h-full transition-all duration-500 hover:shadow-[0_20px_50px_rgba(59,130,246,0.05)]">
      <div className="p-8 border-b border-white/50 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 bg-white/20">
        <div>
          <h2 className="text-3xl font-thin text-slate-800 tracking-tight font-heading">Senarai</h2>
          <p className="text-[10px] text-indigo-400 font-bold uppercase tracking-[0.2em] mt-1">
             Transaksi Terkini
          </p>
        </div>
        <div className="flex items-center gap-2 bg-white/40 p-1.5 rounded-xl border border-white/60 shadow-sm backdrop-blur-md">
           <span className="flex items-center gap-2 text-[10px] uppercase font-bold text-slate-500 px-4 py-1.5 bg-white/80 rounded-lg shadow-sm">
             <span className="w-1.5 h-1.5 rounded-full bg-amber-400 shadow-[0_0_8px_rgba(251,191,36,0.6)]"></span> Active
           </span>
           <span className="flex items-center gap-2 text-[10px] uppercase font-bold text-slate-400 px-4 py-1.5">
             <span className="w-1.5 h-1.5 rounded-full bg-emerald-400"></span> Done
           </span>
        </div>
      </div>
      
      <div className="overflow-x-auto flex-grow">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="border-b border-white/50 bg-white/10">
              <th className="p-6 text-[9px] font-bold text-slate-400 uppercase tracking-[0.15em] sticky top-0 backdrop-blur-md">Masa</th>
              <th className="p-6 text-[9px] font-bold text-slate-400 uppercase tracking-[0.15em] sticky top-0 backdrop-blur-md">Peminjam</th>
              <th className="p-6 text-[9px] font-bold text-slate-400 uppercase tracking-[0.15em] sticky top-0 backdrop-blur-md">Item</th>
              <th className="p-6 text-[9px] font-bold text-slate-400 uppercase tracking-[0.15em] sticky top-0 backdrop-blur-md">Status</th>
              <th className="p-6 text-[9px] font-bold text-slate-400 uppercase tracking-[0.15em] sticky top-0 backdrop-blur-md text-right">Return</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-white/50">
            {transactions.map((t) => {
              const isReturned = t.status === 'returned';
              const userType = t.type || 'Guru'; 
              
              return (
                <tr key={t.id} className={`group transition-all duration-300 hover:bg-white/40`}>
                  <td className="p-6 whitespace-nowrap">
                    <div className="font-medium text-slate-700 text-sm">{t.date}</div>
                    <div className="text-[10px] font-light text-slate-400 font-mono mt-0.5">{t.time}</div>
                  </td>
                  <td className="p-6">
                    <button 
                      onClick={() => onBorrowerClick(t.name)}
                      className="flex flex-col items-start gap-1.5 text-left group-hover:translate-x-2 transition-transform duration-300"
                    >
                        <div className={`font-semibold text-sm ${isReturned ? 'text-slate-400' : 'text-slate-700'} group-hover:text-indigo-600 transition-colors`}>
                            {t.name}
                        </div>
                        <div className={`
                            inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md text-[9px] font-bold uppercase tracking-wider border backdrop-blur-sm
                            ${getTypeBadgeStyle(userType)}
                        `}>
                             <i className={`fas ${getTypeIcon(userType)}`}></i>
                             {userType}
                        </div>
                    </button>
                  </td>
                  <td className="p-6">
                    <div className={`font-light text-sm ${isReturned ? 'text-slate-400' : 'text-slate-600'}`}>{t.item}</div>
                    <div className="text-[10px] text-slate-400 font-mono mt-1 opacity-70 bg-slate-100/50 inline-block px-1 rounded">
                      {t.code}
                    </div>
                  </td>
                  <td className="p-6">
                    {isReturned ? (
                      <span className="inline-flex items-center px-3 py-1 rounded-full text-[9px] font-bold uppercase tracking-widest bg-slate-100/50 text-slate-400 border border-slate-200/50">
                        Selesai
                      </span>
                    ) : (
                      <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-[9px] font-bold uppercase tracking-widest bg-amber-50/50 text-amber-600 border border-amber-100/50 shadow-sm backdrop-blur-sm">
                        <span className="w-1.5 h-1.5 bg-amber-400 rounded-full animate-pulse shadow-[0_0_8px_rgba(251,191,36,0.6)]"></span>
                        Pinjam
                      </span>
                    )}
                  </td>
                  <td className="p-6 text-right">
                    <div className={`text-xs font-mono ${isReturned ? 'text-emerald-500 font-bold' : 'text-slate-300'}`}>
                        {t.returnDate !== '-' ? t.returnDate : '---'}
                    </div>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
};