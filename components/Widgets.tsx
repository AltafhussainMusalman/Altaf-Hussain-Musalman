
import React, { useState, useEffect } from 'react';
import { AreaChart, Area, ResponsiveContainer, XAxis, YAxis, Tooltip, BarChart, Bar, Cell, PieChart, Pie } from 'recharts';
import { Mail, UserPlus, FileText, Server, MoreHorizontal, CheckCircle2, Clock, XCircle, Fingerprint, TrendingUp, AlertTriangle, ArrowUpRight, ArrowDownRight, Briefcase } from 'lucide-react';
import { Project, Client, BiometricLog, Transaction, InventoryItem } from '../types';

export const StatsCard: React.FC<{ title: string; value: string | number; icon: React.ReactNode; trend?: string; isPositive?: boolean; color: string }> = ({ title, value, icon, trend, isPositive = true, color }) => (
  <div className="bg-white border border-slate-200 rounded-2xl p-5 flex items-center justify-between group hover:border-blue-400 hover:shadow-xl hover:shadow-blue-500/5 transition-all duration-500 cursor-pointer shadow-sm">
    <div className="flex items-center gap-4">
      <div className={`p-3 rounded-2xl bg-${color}-500/10 text-${color}-600 group-hover:scale-110 transition-transform duration-500`}>
        {icon}
      </div>
      <div>
        <p className="text-slate-400 text-[10px] font-bold uppercase tracking-[0.1em] mb-1">{title}</p>
        <h3 className="text-2xl font-black text-slate-800 tracking-tight">{value}</h3>
      </div>
    </div>
    <div className="flex flex-col items-end gap-1">
      <button className="text-slate-300 hover:text-slate-500 transition-colors">
        <MoreHorizontal size={16} />
      </button>
      {trend && (
        <div className={`flex items-center gap-1 text-[10px] font-bold ${isPositive ? 'text-green-600' : 'text-red-500'}`}>
          {isPositive ? <ArrowUpRight size={10} /> : <ArrowDownRight size={10} />}
          {trend}
        </div>
      )}
    </div>
  </div>
);

const revenueData = [
  { name: 'Mon', val: 4000, users: 400 },
  { name: 'Tue', val: 3000, users: 320 },
  { name: 'Wed', val: 5000, users: 560 },
  { name: 'Thu', val: 4500, users: 480 },
  { name: 'Fri', val: 7000, users: 650 },
  { name: 'Sat', val: 6000, users: 590 },
  { name: 'Sun', val: 8000, users: 800 },
];

export const RevenueChart: React.FC = () => (
  <div className="bg-white border border-slate-200 rounded-2xl p-6 flex flex-col gap-6 col-span-1 lg:col-span-2 shadow-sm hover:border-slate-300 transition-colors">
    <div className="flex items-center justify-between">
      <div>
        <h3 className="text-lg font-bold text-slate-800 tracking-tight">Financial Growth</h3>
        <p className="text-xs text-slate-400 font-medium">Live transaction stream monitored</p>
      </div>
      <div className="flex items-center gap-4">
        <div className="text-right">
          <p className="text-2xl font-black text-slate-900">$142,300.00</p>
          <p className="text-[10px] text-green-600 font-bold flex items-center justify-end gap-1">
            <TrendingUp size={10} /> +22.4% vs last week
          </p>
        </div>
      </div>
    </div>
    <div className="h-56 w-full">
      <ResponsiveContainer width="100%" height="100%">
        <AreaChart data={revenueData}>
          <defs>
            <linearGradient id="colorRevenue" x1="0" y1="0" x2="0" y2="1">
              <stop offset="5%" stopColor="#3b82f6" stopOpacity={0.15}/>
              <stop offset="95%" stopColor="#3b82f6" stopOpacity={0}/>
            </linearGradient>
            <linearGradient id="colorUsers" x1="0" y1="0" x2="0" y2="1">
              <stop offset="5%" stopColor="#8b5cf6" stopOpacity={0.1}/>
              <stop offset="95%" stopColor="#8b5cf6" stopOpacity={0}/>
            </linearGradient>
          </defs>
          <XAxis dataKey="name" stroke="#94a3b8" fontSize={10} axisLine={false} tickLine={false} dy={10} />
          <Tooltip 
            contentStyle={{ backgroundColor: '#ffffff', border: '1px solid #e2e8f0', borderRadius: '12px', color: '#1e293b', boxShadow: '0 10px 15px -3px rgba(0, 0, 0, 0.1)' }}
            cursor={{ stroke: '#cbd5e1', strokeWidth: 1 }}
          />
          <Area type="monotone" dataKey="val" stroke="#3b82f6" strokeWidth={3} fillOpacity={1} fill="url(#colorRevenue)" animationDuration={2000} />
          <Area type="monotone" dataKey="users" stroke="#8b5cf6" strokeWidth={2} strokeDasharray="4 4" fillOpacity={1} fill="url(#colorUsers)" />
        </AreaChart>
      </ResponsiveContainer>
    </div>
  </div>
);

export const InventoryStatus: React.FC<{ items: InventoryItem[] }> = ({ items }) => (
  <div className="bg-white border border-slate-200 rounded-2xl p-6 flex flex-col gap-4 shadow-sm">
    <div className="flex items-center justify-between">
      <h3 className="text-lg font-bold text-slate-800 tracking-tight">Inventory Monitor</h3>
      <AlertTriangle size={18} className="text-amber-500" />
    </div>
    <div className="space-y-4">
      {items.map(item => (
        <div key={item.id} className="space-y-2">
          <div className="flex items-center justify-between text-xs font-bold">
            <span className="text-slate-600">{item.name}</span>
            <span className={item.stock <= item.reorderLevel ? 'text-red-500 animate-pulse' : 'text-slate-400'}>
              {item.stock} units
            </span>
          </div>
          <div className="w-full h-2 bg-slate-100 rounded-full overflow-hidden">
            <div 
              className={`h-full transition-all duration-1000 ${item.stock <= item.reorderLevel ? 'bg-red-500' : 'bg-blue-500'}`}
              style={{ width: `${Math.min((item.stock / (item.reorderLevel * 2)) * 100, 100)}%` }}
            ></div>
          </div>
        </div>
      ))}
    </div>
  </div>
);

export const TransactionFeed: React.FC<{ transactions: Transaction[] }> = ({ transactions }) => (
  <div className="bg-white border border-slate-200 rounded-2xl p-6 flex flex-col gap-4 lg:col-span-2 shadow-sm">
    <div className="flex items-center justify-between">
      <h3 className="text-lg font-bold text-slate-800 tracking-tight">Live Transactions</h3>
      <div className="flex items-center gap-2">
         <span className="flex h-2 w-2 relative">
          <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-blue-400 opacity-75"></span>
          <span className="relative inline-flex rounded-full h-2 w-2 bg-blue-500"></span>
        </span>
        <span className="text-[10px] text-slate-400 uppercase font-bold">Real-time</span>
      </div>
    </div>
    <div className="overflow-x-auto">
      <table className="w-full text-left">
        <thead>
          <tr className="text-[10px] text-slate-400 uppercase tracking-widest border-b border-slate-100">
            <th className="pb-3 font-bold">Customer</th>
            <th className="pb-3 font-bold">Amount</th>
            <th className="pb-3 font-bold">Status</th>
            <th className="pb-3 font-bold text-right">Time</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-slate-50">
          {transactions.map(t => (
            <tr key={t.id} className="group hover:bg-slate-50 transition-colors">
              <td className="py-3 text-sm font-bold text-slate-700">{t.customer}</td>
              <td className="py-3 text-sm font-black text-slate-900">${t.amount.toLocaleString()}</td>
              <td className="py-3">
                <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full border ${
                  t.status === 'completed' ? 'text-green-700 border-green-200 bg-green-50' :
                  t.status === 'pending' ? 'text-amber-700 border-amber-200 bg-amber-50' :
                  'text-red-700 border-red-200 bg-red-50'
                }`}>
                  {t.status.toUpperCase()}
                </span>
              </td>
              <td className="py-3 text-[10px] text-slate-400 text-right font-mono">{t.date}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  </div>
);

export const BiometricLogs: React.FC<{ logs: BiometricLog[] }> = ({ logs }) => (
  <div className="bg-white border border-slate-200 rounded-2xl p-6 flex flex-col gap-4 shadow-sm">
    <div className="flex items-center justify-between">
      <h3 className="text-lg font-bold text-slate-800 flex items-center gap-2">
        <Fingerprint size={18} className="text-blue-500" /> Security Logs
      </h3>
      <div className="flex h-2 w-2 bg-green-500 rounded-full shadow-[0_0_8px_rgba(34,197,94,0.3)]"></div>
    </div>
    <div className="space-y-3">
      {logs.map(log => (
        <div key={log.id} className="flex items-center justify-between text-[11px] py-2 px-3 bg-slate-50 rounded-xl border border-slate-100 hover:border-slate-200 transition-all cursor-pointer">
          <div className="flex items-center gap-2">
            {log.status === 'granted' ? <CheckCircle2 size={12} className="text-green-600" /> : <XCircle size={12} className="text-red-500" />}
            <span className="text-slate-700 font-bold">{log.action}</span>
          </div>
          <span className="text-slate-400 font-mono italic">{log.time}</span>
        </div>
      ))}
    </div>
  </div>
);

export const ActiveProjects: React.FC<{ projects: Project[], onLaunch: () => void }> = ({ projects, onLaunch }) => (
  <div className="bg-white border border-slate-200 rounded-2xl p-6 flex flex-col gap-4 shadow-sm">
    <div className="flex items-center justify-between">
      <h3 className="text-lg font-bold text-slate-800 tracking-tight">Active Projects</h3>
      <button 
        onClick={onLaunch}
        className="text-[10px] text-blue-600 hover:text-blue-800 uppercase font-bold tracking-widest transition-colors"
      >
        Launch Manager
      </button>
    </div>
    <div className="space-y-5">
      {projects.map(p => (
        <div key={p.id} className="group cursor-pointer" onClick={onLaunch}>
          <div className="flex items-center justify-between mb-2">
            <div className="flex items-center gap-2">
               <div className={`w-2 h-2 rounded-full bg-${p.color}-500 shadow-sm`}></div>
               <span className="text-xs font-bold text-slate-700 group-hover:text-blue-600 transition-colors">{p.name}</span>
            </div>
            <span className="text-[10px] font-mono text-slate-400">{p.progress}%</span>
          </div>
          <div className="w-full bg-slate-100 h-1.5 rounded-full overflow-hidden">
            <div 
              className={`h-full bg-gradient-to-r from-blue-600 to-${p.color}-400 rounded-full transition-all duration-1000 shadow-sm`} 
              style={{ width: `${p.progress}%` }}
            ></div>
          </div>
        </div>
      ))}
    </div>
  </div>
);

export const NetworkActivity: React.FC = () => {
  const [bars, setBars] = useState<number[]>([]);

  useEffect(() => {
    const generateBars = () => {
      const newBars = Array.from({ length: 14 }, () => Math.floor(Math.random() * 8) + 2);
      setBars(newBars);
    };
    generateBars();
    const interval = setInterval(generateBars, 2000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="bg-white border border-slate-200 rounded-2xl p-6 flex flex-col gap-4 group hover:border-blue-300 transition-all duration-500 shadow-sm">
      <div className="flex items-center justify-between">
        <h3 className="text-lg font-bold text-slate-800 tracking-tight">Data Stream</h3>
        <Server size={18} className="text-slate-400 group-hover:text-blue-500 transition-colors" />
      </div>
      <div className="mt-auto">
        <p className="text-2xl font-black text-slate-900 flex items-baseline gap-2">
          {Math.floor(Math.random() * 50) + 120} <span className="text-[10px] text-slate-400 uppercase font-bold tracking-tighter">GB/Sec Flow</span>
        </p>
        <div className="h-24 w-full mt-4 bg-slate-50 rounded-2xl overflow-hidden flex items-end p-2 gap-1 border border-slate-100">
           {bars.map((h, i) => (
             <div 
               key={i} 
               className="flex-1 bg-gradient-to-t from-blue-600 to-cyan-400 rounded-full transition-all duration-1000 ease-in-out" 
               style={{ height: `${h * 10}%`, opacity: (i + 10) / 25 }}
             ></div>
           ))}
        </div>
      </div>
    </div>
  );
};
