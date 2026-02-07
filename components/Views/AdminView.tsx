import React, { useState } from 'react';
import { Borrower, InventoryItem, SyncStatus } from '../../types';
import { ADMIN_PASSWORD } from '../../constants';

interface AdminViewProps {
  borrowers: Borrower[];
  inventory: InventoryItem[];
  onManualSync: () => void;
  syncStatus: SyncStatus;
}

export const AdminView: React.FC<AdminViewProps> = ({ borrowers, inventory, onManualSync, syncStatus }) => {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [password, setPassword] = useState('');
  const [error, setError] = useState(false);

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    if (password === ADMIN_PASSWORD) {
      setIsAuthenticated(true);
      setError(false);
    } else {
      setError(true);
      setPassword('');
    }
  };

  if (!isAuthenticated) {
    return (
      <div className="max-w-md mx-auto mt-20 px-4">
        <div className="glass-card p-10 rounded-[2.5rem] text-center relative overflow-hidden">
          <div className="absolute top-0 left-0 w-full h-2 bg-gradient-to-r from-rose-400 to-orange-400"></div>
          
          <div className="bg-rose-50 text-rose-500 w-24 h-24 rounded-full flex items-center justify-center mx-auto mb-8 text-3xl shadow-[0_10px_30px_rgba(244,63,94,0.15)] border border-rose-100">
            <i className="fas fa-fingerprint"></i>
          </div>
          <h2 className="text-3xl font-thin text-slate-800 mb-2 font-heading">Akses Admin</h2>
          <p className="text-slate-400 mb-10 text-sm font-light">Kawasan Terhad. Sila sahkan identiti.</p>
          
          <form onSubmit={handleLogin} className="space-y-6">
            <input 
              type="password" 
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full px-6 py-4 glass-input rounded-2xl text-center tracking-[0.5em] text-lg focus:ring-2 focus:ring-rose-200 focus:border-rose-300 outline-none transition-all placeholder-slate-300" 
              placeholder="••••••••" 
              autoFocus
            />
            {error && <p className="text-rose-500 text-xs font-bold uppercase tracking-widest animate-pulse">Akses Ditolak</p>}
            <button type="submit" className="w-full bg-slate-800 hover:bg-slate-900 text-white font-bold py-4 rounded-2xl transition transform active:scale-95 shadow-xl hover:shadow-2xl text-sm tracking-widest uppercase">
              Buka Kunci
            </button>
          </form>
        </div>
      </div>
    );
  }

  return (
    <div className="animate-in slide-in-from-bottom-4 duration-500">
      <div className="flex justify-between items-center mb-10">
        <div>
           <h2 className="text-3xl font-thin text-slate-800 font-heading"><i className="fas fa-cogs mr-3 text-slate-300"></i>Panel Admin</h2>
           <p className="text-sm text-slate-500 font-light mt-1 uppercase tracking-widest">Konfigurasi Sistem</p>
        </div>
        <button onClick={() => setIsAuthenticated(false)} className="text-xs text-rose-500 hover:text-rose-700 font-bold bg-rose-50/50 px-6 py-3 rounded-full transition border border-rose-100 backdrop-blur-sm">
          LOG KELUAR
        </button>
      </div>

      <div className="glass-card border-l-4 border-l-emerald-400 p-8 mb-10 rounded-[2rem] flex flex-col md:flex-row items-center justify-between gap-8">
        <div className="flex-1">
          <h3 className="text-xl font-medium text-slate-700 mb-2 flex items-center">
            <i className="fab fa-google-drive mr-3 text-emerald-500"></i> Cloud Sync
          </h3>
          <p className="text-sm text-slate-500 font-light mb-4 max-w-lg">
            Sistem sentiasa berhubung dengan pangkalan data Google Sheets secara masa nyata.
          </p>
          <div className="inline-flex items-center gap-2 bg-emerald-50/50 text-emerald-600 text-[10px] px-4 py-1.5 rounded-full border border-emerald-100 font-bold uppercase tracking-wide">
             <i className="fas fa-wifi"></i> Status: Connected
          </div>
        </div>
        
        <button 
          onClick={onManualSync} 
          disabled={syncStatus.state === 'syncing'}
          className="w-full md:w-auto bg-white/80 text-indigo-600 border border-indigo-100 px-8 py-5 rounded-2xl text-sm hover:bg-white hover:shadow-[0_10px_40px_rgba(79,70,229,0.15)] font-bold transition transform hover:-translate-y-1 flex items-center justify-center gap-4 disabled:opacity-50 disabled:cursor-not-allowed group"
        >
          <i className={`fas fa-cloud-download-alt text-2xl group-hover:scale-110 transition-transform ${syncStatus.state === 'syncing' ? 'animate-bounce' : ''}`}></i>
          <div className="text-left">
            <span className="block text-base">SYNC MANUAL</span>
            <span className="block text-[9px] font-normal opacity-70 uppercase tracking-widest">Refresh Data</span>
          </div>
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-8">
        {/* Borrower Preview */}
        <div className="glass-card rounded-[2rem] overflow-hidden flex flex-col h-96">
          <div className="bg-white/40 p-5 border-b border-white/60 flex justify-between items-center backdrop-blur-md">
            <h2 className="font-bold text-slate-700 text-sm uppercase tracking-widest flex items-center"><i className="fas fa-users mr-3 text-indigo-400"></i>Guru</h2>
            <span className="bg-white text-indigo-600 text-xs px-3 py-1 rounded-full font-bold shadow-sm">{borrowers.length}</span>
          </div>
          <ul className="text-sm text-slate-600 overflow-y-auto p-0 divide-y divide-white/40 flex-1 scrollbar-hide">
            {borrowers.length === 0 ? (
                <li className="p-8 text-center text-slate-400 italic font-light">Tiada data...</li>
            ) : (
                borrowers.map((b, i) => (
                    <li key={i} className="px-6 py-4 hover:bg-white/40 flex justify-between items-center transition-colors">
                        <span className="font-light text-slate-700">{b.name}</span>
                        <span className="text-[9px] bg-slate-100 text-slate-500 px-2 py-1 rounded font-mono border border-slate-200">{b.ic.substring(0,6)}</span>
                    </li>
                ))
            )}
          </ul>
        </div>

        {/* Inventory Preview */}
        <div className="glass-card rounded-[2rem] overflow-hidden flex flex-col h-96">
          <div className="bg-white/40 p-5 border-b border-white/60 flex justify-between items-center backdrop-blur-md">
            <h2 className="font-bold text-slate-700 text-sm uppercase tracking-widest flex items-center"><i className="fas fa-box mr-3 text-teal-400"></i>Inventori</h2>
            <span className="bg-white text-teal-600 text-xs px-3 py-1 rounded-full font-bold shadow-sm">{inventory.length}</span>
          </div>
          <ul className="text-sm text-slate-600 overflow-y-auto p-0 divide-y divide-white/40 flex-1 scrollbar-hide">
             {inventory.length === 0 ? (
                <li className="p-8 text-center text-slate-400 italic font-light">Tiada data...</li>
            ) : (
                inventory.map((item, i) => (
                    <li key={i} className="px-6 py-4 hover:bg-white/40 flex justify-between items-center transition-colors">
                        <span className="font-light text-slate-700">{item.name}</span>
                        <span className="text-[9px] bg-slate-100 text-slate-500 px-2 py-1 rounded font-mono border border-slate-200">{item.code}</span>
                    </li>
                ))
            )}
          </ul>
        </div>
      </div>
    </div>
  );
};