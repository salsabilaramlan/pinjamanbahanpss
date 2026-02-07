import React from 'react';

interface StatsCardsProps {
  activeCount: number;
  returnedCount: number;
}

export const StatsCards: React.FC<StatsCardsProps> = ({ activeCount }) => {
  return (
    <div className="mt-8">
      <div className="glass-card rounded-[2rem] p-8 relative overflow-hidden group transition-all duration-500 hover:shadow-[0_20px_50px_rgba(99,102,241,0.1)]">
        
        {/* Subtle Ambient Glow */}
        <div className="absolute top-0 right-0 w-64 h-64 bg-indigo-100/30 rounded-full blur-[80px] -mr-16 -mt-16 pointer-events-none group-hover:bg-indigo-100/50 transition duration-700"></div>
        <div className="absolute bottom-0 left-0 w-64 h-64 bg-sky-100/30 rounded-full blur-[80px] -ml-16 -mb-16 pointer-events-none group-hover:bg-sky-100/50 transition duration-700"></div>

        <div className="relative z-10 flex flex-col items-center justify-center text-center">
            <div className="mb-6 p-5 bg-gradient-to-br from-white to-indigo-50 rounded-2xl border border-white/80 shadow-[0_4px_20px_rgba(0,0,0,0.03)] text-indigo-500 group-hover:scale-110 transition duration-500 group-hover:rotate-6">
                <i className="fas fa-cube text-3xl drop-shadow-sm"></i>
            </div>
            
            <h3 className="text-slate-400 text-[10px] font-bold uppercase tracking-[0.25em] mb-2">Pinjaman Semasa</h3>
            <div className="text-7xl font-thin text-slate-800 font-heading tracking-tighter group-hover:text-indigo-600 transition duration-500">
                {activeCount}
            </div>
            <p className="text-slate-500 text-sm font-light mt-2">
                Peralatan sedang digunakan
            </p>
            
            <div className="mt-8 w-full h-1 bg-slate-100 rounded-full overflow-hidden">
                <div className="h-full bg-gradient-to-r from-sky-400 via-indigo-400 to-purple-400 w-full animate-[shimmer_2s_infinite] bg-[length:200%_100%]"></div>
            </div>
        </div>
      </div>
    </div>
  );
};