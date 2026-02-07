import React, { useMemo } from 'react';
import { ResponsiveContainer, BarChart, Bar, XAxis, YAxis, Tooltip, Cell, CartesianGrid } from 'recharts';
import { Transaction } from '../../types';

interface AnalysisViewProps {
  transactions: Transaction[];
}

export const AnalysisView: React.FC<AnalysisViewProps> = ({ transactions }) => {
  const stats = useMemo(() => {
    if (!transactions.length) return { topItems: [] };

    const itemCounts: Record<string, number> = {};

    transactions.forEach(t => {
      if (t.item) itemCounts[t.item] = (itemCounts[t.item] || 0) + 1;
    });

    const topItems = Object.entries(itemCounts)
      .sort((a, b) => b[1] - a[1])
      .slice(0, 5) // TOP 5 SAHAJA
      .map(([name, count]) => ({ name, count }));

    return { topItems };
  }, [transactions]);

  if (!transactions.length) {
    return (
      <div className="flex flex-col items-center justify-center h-96 glass-card rounded-[2rem]">
        <i className="fas fa-chart-line text-slate-200 text-6xl mb-4 font-thin"></i>
        <p className="text-slate-400 font-light">Tiada data untuk dianalisis.</p>
      </div>
    );
  }

  const CustomTooltip = ({ active, payload, label }: any) => {
    if (active && payload && payload.length) {
      return (
        <div className="bg-white/90 backdrop-blur-md p-4 border border-white/50 shadow-xl rounded-xl">
          <p className="text-sm font-bold text-slate-800 mb-1">{label}</p>
          <p className="text-xs text-slate-500 uppercase tracking-wider">Jumlah: <span className="font-bold text-indigo-600 text-base ml-1">{payload[0].value}</span></p>
        </div>
      );
    }
    return null;
  };

  return (
    <div className="space-y-8 animate-in fade-in duration-700 slide-in-from-bottom-8">
      {/* Hero Header */}
      <div className="relative glass rounded-[2rem] p-10 overflow-hidden border border-white/60">
        <div className="absolute inset-0 bg-gradient-to-r from-indigo-500/10 to-purple-500/10 backdrop-blur-3xl"></div>
        <div className="relative z-10">
            <h2 className="text-4xl font-thin text-slate-800 font-heading"><i className="fas fa-chart-pie mr-4 text-indigo-400"></i>Analisis Data</h2>
            <p className="text-slate-500 mt-2 font-light text-lg max-w-xl">
               Gambaran keseluruhan trend penggunaan peralatan di Pusat Sumber.
            </p>
        </div>
      </div>

      {/* Top 5 Items Chart */}
      <div className="glass-card rounded-[2rem] p-8 hover:shadow-[0_20px_60px_rgba(0,0,0,0.05)] transition-shadow duration-500">
        <div className="flex justify-between items-center mb-8 border-b border-white/50 pb-6">
           <div>
             <h3 className="text-xl font-medium text-slate-700 flex items-center gap-3">
               <span className="w-8 h-8 rounded-full bg-emerald-50 text-emerald-500 flex items-center justify-center shadow-sm border border-emerald-100"><i className="fas fa-crown text-xs"></i></span>
               Top 5 Peralatan
             </h3>
             <p className="text-slate-400 text-xs mt-2 font-light uppercase tracking-widest pl-11">Paling Kerap Dipinjam</p>
           </div>
        </div>
        
        <div className="h-96 w-full">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={stats.topItems} layout="vertical" margin={{ top: 5, right: 30, left: 60, bottom: 5 }}>
              <CartesianGrid strokeDasharray="3 3" horizontal={false} stroke="rgba(203, 213, 225, 0.3)" />
              <XAxis type="number" hide />
              <YAxis 
                type="category" 
                dataKey="name" 
                width={150} 
                tick={{fontSize: 12, fill: '#64748b', fontWeight: 400}} 
                interval={0} 
                axisLine={false}
                tickLine={false}
              />
              <Tooltip content={<CustomTooltip />} cursor={{fill: 'rgba(255,255,255,0.5)'}} />
              <Bar dataKey="count" radius={[0, 100, 100, 0]} barSize={24} animationDuration={1500}>
                {stats.topItems.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={['#2dd4bf', '#38bdf8', '#818cf8', '#a78bfa', '#f472b6'][index % 5]} />
                ))}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  );
};