import React from 'react';
import { AppTab, SyncStatus } from '../../types';

interface HeaderProps {
  currentTab: AppTab;
  onTabChange: (tab: AppTab) => void;
  syncStatus: SyncStatus;
}

export const Header: React.FC<HeaderProps> = ({ currentTab, onTabChange, syncStatus }) => {
  const getStatusColor = () => {
    switch (syncStatus.state) {
      case 'syncing': return 'bg-sky-400 shadow-[0_0_12px_rgba(56,189,248,0.6)] animate-pulse';
      case 'connected': return 'bg-emerald-400 shadow-[0_0_12px_rgba(52,211,153,0.6)]';
      case 'error': return 'bg-rose-400 shadow-[0_0_12px_rgba(251,113,133,0.6)]';
      default: return 'bg-slate-300';
    }
  };

  const tabs = [
    { id: AppTab.LOAN, label: 'Rekod', icon: 'fa-layer-group' },
    { id: AppTab.ANALYSIS, label: 'Analisis', icon: 'fa-chart-pie' },
    { id: AppTab.ADMIN, label: 'Admin', icon: 'fa-shield-alt' },
  ];

  return (
    <header className="sticky top-0 z-50 transition-all duration-300">
      {/* Ultra-modern glass panel */}
      <div className="absolute inset-0 bg-white/30 backdrop-blur-xl border-b border-white/40 shadow-[0_4px_30px_rgba(0,0,0,0.03)]"></div>
      
      {/* Decorative top sheen */}
      <div className="relative w-full h-[2px] bg-gradient-to-r from-transparent via-indigo-400/50 to-transparent opacity-70"></div>
      
      <div className="relative container mx-auto px-4 py-3">
        <div className="flex flex-col md:flex-row justify-between items-center gap-6">
          
          {/* Logo Section */}
          <div className="flex items-center gap-5 group cursor-pointer select-none" onClick={() => onTabChange(AppTab.LOAN)}>
            <div className="relative">
                {/* Glow effect behind logo */}
                <div className="absolute inset-0 bg-indigo-400/20 rounded-full blur-xl opacity-0 group-hover:opacity-100 transition-opacity duration-700"></div>
                
                {/* School Logo Image */}
                <div className="relative w-16 h-16 md:w-20 md:h-20 transition-transform duration-500 hover:scale-105 drop-shadow-xl filter">
                   {/* 
                      PENTING: Pastikan fail 'logo.png' wujud dalam folder 'public'.
                      Kod ini akan memaparkan imej tersebut.
                   */}
                   <img 
                    src="logo.png" 
                    alt="Lencana Sekolah" 
                    className="w-full h-full object-contain"
                    onError={(e) => {
                      // Fallback visual jika logo tiada
                      e.currentTarget.style.display = 'none';
                      const fallback = e.currentTarget.parentElement?.querySelector('.logo-fallback');
                      if (fallback) fallback.classList.remove('hidden');
                    }}
                   />
                   {/* Fallback Icon (Hidden by default, shows if img fails) */}
                   <div className="logo-fallback hidden absolute inset-0 bg-gradient-to-br from-indigo-50 to-white rounded-2xl border border-indigo-100 flex items-center justify-center text-indigo-500 shadow-lg">
                      <i className="fas fa-university text-3xl opacity-80"></i>
                   </div>
                </div>
            </div>
            
            {/* School Name */}
            <div className="flex flex-col">
              <h1 className="text-2xl md:text-3xl font-extrabold tracking-tight text-slate-800 leading-none font-heading group-hover:text-indigo-700 transition-colors duration-500 drop-shadow-sm">
                SK SATU
              </h1>
              <p className="text-slate-500 text-[10px] font-bold tracking-[0.3em] uppercase mt-2 flex items-center gap-3 group-hover:text-indigo-500 transition-colors">
                 <span className="w-8 h-[1.5px] bg-indigo-400 rounded-full"></span>
                 Sultan Alam Shah
              </p>
            </div>
          </div>
          
          {/* Right Status & Navigation */}
          <div className="flex items-center gap-6 lg:gap-10">
            
            {/* Status Indicator */}
            <div className="hidden lg:flex flex-col items-end group/status">
                <span className="text-[9px] font-bold text-slate-400 uppercase tracking-widest mb-1">Status Sistem</span>
                <div className="flex items-center gap-2 px-3 py-1 bg-white/40 rounded-full border border-white/60 backdrop-blur-md shadow-sm transition-all hover:bg-white/60">
                    <span className={`w-1.5 h-1.5 rounded-full ${getStatusColor()} transition-all duration-500`}></span>
                    <span className="text-[10px] font-semibold text-slate-500 uppercase tracking-wide">
                        {syncStatus.state === 'connected' ? 'Online' : syncStatus.state === 'syncing' ? 'Syncing' : 'Offline'}
                    </span>
                </div>
            </div>

            {/* Navigation Tabs */}
            <nav className="flex bg-white/20 p-1 rounded-full border border-white/40 shadow-[inset_0_0_20px_rgba(255,255,255,0.5)] backdrop-blur-md relative overflow-hidden ring-1 ring-white/40">
               {tabs.map((tab) => {
                 const isActive = currentTab === tab.id;
                 return (
                   <button
                     key={tab.id}
                     onClick={() => onTabChange(tab.id)}
                     className={`
                       relative flex items-center gap-2.5 px-6 py-2 rounded-full text-xs font-bold uppercase tracking-wider transition-all duration-500 ease-out z-10 group
                       ${isActive 
                         ? 'text-indigo-600 shadow-[0_2px_10px_rgba(99,102,241,0.15)]' 
                         : 'text-slate-400 hover:text-slate-600 hover:bg-white/30'
                       }
                     `}
                   >
                     {/* Active Background Pill */}
                     {isActive && (
                       <span className="absolute inset-0 bg-white rounded-full -z-10 animate-in fade-in zoom-in-95 duration-300 border border-white/80"></span>
                     )}
                     
                     <i className={`fas ${tab.icon} text-sm transition-transform duration-300 ${isActive ? 'scale-110' : 'group-hover:scale-110'}`}></i>
                     <span className={`${isActive ? 'inline-block' : 'hidden md:inline-block'} whitespace-nowrap`}>
                        {tab.label}
                     </span>
                   </button>
                 );
               })}
            </nav>
          </div>
        </div>
      </div>
    </header>
  );
};