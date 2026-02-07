import React, { useMemo } from 'react';
import { Transaction } from '../../types';
import { ResponsiveContainer, BarChart, Bar, XAxis, YAxis, Tooltip, CartesianGrid } from 'recharts';

interface TeacherHistoryModalProps {
  borrowerName: string;
  transactions: Transaction[];
  onClose: () => void;
}

export const TeacherHistoryModal: React.FC<TeacherHistoryModalProps> = ({ borrowerName, transactions, onClose }) => {
  const teacherTransactions = useMemo(() => {
    return transactions.filter(t => t.name === borrowerName);
  }, [borrowerName, transactions]);

  const activeLoans = teacherTransactions.filter(t => t.status === 'active').length;
  const totalLoans = teacherTransactions.length;
  
  const topItems = useMemo(() => {
    const counts: Record<string, number> = {};
    teacherTransactions.forEach(t => {
      counts[t.item] = (counts[t.item] || 0) + 1;
    });
    return Object.entries(counts)
      .sort((a, b) => b[1] - a[1])
      .slice(0, 5)
      .map(([name, count]) => ({ name, count }));
  }, [teacherTransactions]);

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-200/40 backdrop-blur-md animate-in fade-in duration-300">
      <div className="glass-card rounded-[2rem] shadow-2xl w-full max-w-4xl max-h-[90vh] overflow-hidden flex flex-col border border-white/80">
        {/* Header */}
        <div className="p-8 border-b border-white/50 flex justify-between items-center bg-white/40 backdrop-blur-xl">
          <div>
             <h2 className="text-xl font-light text-slate-800 font-heading">Rekod Individu</h2>
             <p className="text-indigo-600 font-bold text-lg mt-1">{borrowerName}</p>
          </div>
          <button onClick={onClose} className="w-10 h-10 rounded-full flex items-center justify-center bg-white/50 hover:bg-rose-50 hover:text-rose-500 transition text-slate-400 border border-white/60">
            <i className="fas fa-times"></i>
          </button>
        </div>

        <div className="overflow-y-auto p-8 scrollbar-hide bg-white/30">
            {/* Stats Cards */}
            <div className="grid grid-cols-2 gap-6 mb-8">
                <div className="bg-white/60 p-6 rounded-3xl border border-white/60 flex items-center justify-between shadow-sm">
                    <div>
                        <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Jumlah Rekod</p>
                        <p className="text-4xl font-thin text-indigo-900 mt-2">{totalLoans}</p>
                    </div>
                    <div className="w-12 h-12 bg-indigo-50 rounded-2xl flex items-center justify-center text-indigo-400">
                        <i className="fas fa-history text-xl"></i>
                    </div>
                </div>
                <div className="bg-white/60 p-6 rounded-3xl border border-white/60 flex items-center justify-between shadow-sm">
                    <div>
                        <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Belum Pulang</p>
                        <p className="text-4xl font-thin text-amber-600 mt-2">{activeLoans}</p>
                    </div>
                     <div className="w-12 h-12 bg-amber-50 rounded-2xl flex items-center justify-center text-amber-400">
                        <i className="fas fa-clock text-xl"></i>
                    </div>
                </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                {/* Chart */}
                <div className="glass-card border border-white/50 rounded-3xl p-6 shadow-sm bg-white/40">
                    <h3 className="font-bold text-slate-600 mb-6 text-xs uppercase tracking-widest flex items-center">
                        <i className="fas fa-chart-bar mr-2 text-indigo-400"></i>
                        Tabiat Pinjaman
                    </h3>
                     <div className="h-48">
                        {topItems.length > 0 ? (
                        <ResponsiveContainer width="100%" height="100%">
                        <BarChart data={topItems} layout="vertical" margin={{ top: 0, right: 30, left: 0, bottom: 0 }}>
                            <CartesianGrid strokeDasharray="3 3" horizontal={false} stroke="rgba(203, 213, 225, 0.4)" />
                            <XAxis type="number" hide />
                            <YAxis type="category" dataKey="name" width={100} tick={{fontSize: 10, fill:'#64748b'}} interval={0} axisLine={false} tickLine={false} />
                            <Tooltip 
                                contentStyle={{borderRadius: '12px', border: 'none', boxShadow: '0 10px 25px -5px rgba(0,0,0,0.1)', background: 'rgba(255,255,255,0.9)'}} 
                                cursor={{fill: 'rgba(255,255,255,0.4)'}} 
                            />
                            <Bar dataKey="count" fill="#818cf8" radius={[0, 4, 4, 0]} barSize={12} />
                        </BarChart>
                        </ResponsiveContainer>
                        ) : <p className="text-xs text-slate-400 text-center mt-10 font-light">Tiada data untuk dipaparkan</p>}
                    </div>
                </div>

                {/* Recent History List */}
                <div className="glass-card border border-white/50 rounded-3xl p-0 shadow-sm overflow-hidden flex flex-col h-[300px] bg-white/40">
                     <div className="p-4 border-b border-white/50 bg-white/20">
                        <h3 className="font-bold text-slate-600 text-xs uppercase tracking-widest flex items-center">
                             <i className="fas fa-list mr-2 text-teal-400"></i>
                             Sejarah Terkini
                        </h3>
                     </div>
                     <ul className="divide-y divide-white/40 overflow-y-auto flex-1 p-2 scrollbar-hide">
                        {teacherTransactions.slice(0, 20).map((t) => (
                            <li key={t.id} className="p-3 text-sm flex justify-between items-center hover:bg-white/40 rounded-xl transition cursor-default group">
                                <div>
                                    <div className="font-medium text-slate-700 group-hover:text-indigo-600 transition-colors">{t.item}</div>
                                    <div className="text-[10px] text-slate-400 flex items-center gap-3 mt-1 font-mono">
                                        <span>{t.date}</span>
                                        <span className="w-1 h-1 rounded-full bg-slate-300"></span>
                                        <span>{t.time}</span>
                                    </div>
                                </div>
                                <span className={`text-[9px] px-2 py-1 rounded-md font-bold uppercase tracking-wider ${t.status === 'returned' ? 'text-emerald-500 bg-emerald-50' : 'text-amber-500 bg-amber-50'}`}>
                                    {t.status === 'returned' ? 'Selesai' : 'Aktif'}
                                </span>
                            </li>
                        ))}
                        {teacherTransactions.length === 0 && (
                            <li className="p-8 text-center text-slate-400 text-sm font-light">Tiada rekod pinjaman.</li>
                        )}
                     </ul>
                </div>
            </div>
        </div>
      </div>
    </div>
  );
};