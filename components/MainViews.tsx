
import React, { useState } from 'react';
import { 
  Users, Database, TrendingUp, Wallet, MessageSquare, 
  ShieldAlert, BarChart3, HelpCircle, Settings, Plus,
  Search, Filter, ExternalLink, Package, CheckCircle2,
  Trash2, Copy, Download, Zap, CreditCard, DollarSign,
  PieChart, Globe, Send, Headphones, Rocket, Server, Activity, Terminal
} from 'lucide-react';
import { InventoryItem, Transaction, BiometricLog, Client, Deployment } from '../types';
import DeploymentConsole from './DeploymentConsole';

export const InventoryView: React.FC<{ items: InventoryItem[] }> = ({ items }) => (
  <div className="space-y-8 animate-in fade-in duration-500">
    <div className="flex items-center justify-between">
      <div>
        <h2 className="text-3xl font-black text-slate-900 uppercase tracking-tighter">Global Inventory Control</h2>
        <p className="text-xs text-slate-400 font-bold uppercase tracking-widest mt-1">Real-time asset node synchronization</p>
      </div>
      <button className="px-6 py-3 bg-slate-900 text-white rounded-2xl font-black text-xs hover:bg-blue-600 transition-all shadow-xl active:scale-95 flex items-center gap-2">
        <Plus size={16} /> REQUEST ASSETS
      </button>
    </div>

    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
      {items.map(item => (
        <div key={item.id} className="bg-white p-8 rounded-[2.5rem] border border-slate-100 shadow-lg hover:border-blue-400 transition-all group">
          <div className="flex items-center justify-between mb-6">
            <div className="w-14 h-14 bg-slate-50 rounded-2xl flex items-center justify-center text-slate-400 group-hover:bg-blue-50 group-hover:text-blue-600 transition-all duration-500">
              <Package size={28} />
            </div>
            <span className={`px-3 py-1 rounded-full text-[9px] font-black border ${
              item.stock <= item.reorderLevel ? 'bg-red-50 text-red-600 border-red-100' : 'bg-green-50 text-green-600 border-green-100'
            }`}>
              {item.stock <= item.reorderLevel ? 'LOW STOCK' : 'OPTIMAL'}
            </span>
          </div>
          <h3 className="text-xl font-black text-slate-800 tracking-tight mb-2">{item.name}</h3>
          <p className="text-[10px] text-slate-400 font-bold uppercase mb-6">Serial Ref: {item.id.toUpperCase()}</p>
          
          <div className="space-y-4">
             <div className="flex justify-between text-[11px] font-black uppercase tracking-tighter">
                <span className="text-slate-400">Current Stock</span>
                <span className="text-slate-800">{item.stock} Units</span>
             </div>
             <div className="w-full bg-slate-100 h-2 rounded-full overflow-hidden">
                <div 
                  className={`h-full transition-all duration-1000 ${item.stock <= item.reorderLevel ? 'bg-red-500' : 'bg-blue-500'}`}
                  style={{ width: `${Math.min((item.stock / 100) * 100, 100)}%` }}
                />
             </div>
          </div>
        </div>
      ))}
    </div>
  </div>
);

export const DeploymentView: React.FC = () => {
  const [isConsoleOpen, setIsConsoleOpen] = useState(false);
  const [activeNode, setActiveNode] = useState('AHM-EDGE-01');

  const deployments: Deployment[] = [
    { id: '1', nodeName: 'London Core-V1', region: 'UK-WEST', status: 'success', timestamp: '2h ago', version: '2.3.9' },
    { id: '2', nodeName: 'Tokyo Gateway', region: 'JP-EAST', status: 'success', timestamp: '5h ago', version: '2.3.9' },
    { id: '3', nodeName: 'NYC CDN Layer', region: 'US-EAST', status: 'failed', timestamp: 'Yesterday', version: '2.3.8' },
  ];

  const handleDeploy = (node: string) => {
    setActiveNode(node);
    setIsConsoleOpen(true);
  };

  return (
    <div className="space-y-8 animate-in fade-in duration-500">
      <DeploymentConsole isOpen={isConsoleOpen} onClose={() => setIsConsoleOpen(false)} nodeName={activeNode} />
      
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div>
          <h2 className="text-3xl font-black text-slate-900 uppercase tracking-tighter">Node Deployment Center</h2>
          <p className="text-xs text-slate-400 font-bold uppercase tracking-widest mt-1">Global Infrastructure Orchestration</p>
        </div>
        <button 
          onClick={() => handleDeploy('AHM-NEW-INSTANCE')}
          className="px-8 py-4 bg-blue-600 text-white rounded-[1.5rem] font-black text-xs hover:bg-slate-900 transition-all shadow-2xl active:scale-95 flex items-center gap-3 uppercase tracking-widest"
        >
          <Rocket size={18} /> INITIALIZE GLOBAL PUSH
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Network Status Cards */}
        <div className="lg:col-span-2 space-y-6">
           <div className="bg-white rounded-[3rem] p-10 border border-slate-200 shadow-xl overflow-hidden relative group">
              <div className="absolute inset-0 bg-blue-500/5 opacity-0 group-hover:opacity-100 transition-opacity" />
              <div className="relative z-10 flex flex-col md:flex-row items-center gap-10">
                 <div className="w-40 h-40 bg-slate-900 rounded-[2.5rem] flex items-center justify-center text-blue-500 shadow-2xl shadow-blue-500/20 relative">
                    <div className="absolute inset-0 border-4 border-blue-500/30 rounded-[2.5rem] animate-ping" />
                    <Server size={64} />
                 </div>
                 <div className="flex-1 text-center md:text-left">
                    <span className="text-[10px] text-blue-600 font-black uppercase tracking-[0.4em]">Primary Cluster</span>
                    <h3 className="text-3xl font-black text-slate-900 tracking-tighter mt-1 mb-4">AHM_CORE MAINNET</h3>
                    <p className="text-xs text-slate-500 font-bold leading-relaxed mb-6">Running current stable build <span className="text-slate-900 font-black">V2.4.0-STABLE</span>. All 48 global sub-nodes report healthy handshake signatures.</p>
                    <div className="flex flex-wrap justify-center md:justify-start gap-4">
                       <div className="flex items-center gap-2 px-4 py-2 bg-green-50 text-green-600 rounded-xl text-[10px] font-black uppercase tracking-widest border border-green-100">
                          <CheckCircle2 size={12} /> Sync Level: 100%
                       </div>
                       <div className="flex items-center gap-2 px-4 py-2 bg-blue-50 text-blue-600 rounded-xl text-[10px] font-black uppercase tracking-widest border border-blue-100">
                          <Activity size={12} /> Latency: 4ms
                       </div>
                    </div>
                 </div>
              </div>
           </div>

           <div className="bg-white rounded-[3rem] border border-slate-200 shadow-xl overflow-hidden">
              <div className="px-10 py-6 border-b border-slate-100 bg-slate-50/50 flex items-center justify-between">
                 <h4 className="text-[10px] text-slate-400 font-black uppercase tracking-widest flex items-center gap-2">
                    <Terminal size={14} /> Deployment History
                 </h4>
                 <button className="text-[10px] text-blue-600 font-black uppercase">Refresh Log</button>
              </div>
              <div className="divide-y divide-slate-100">
                 {deployments.map(dep => (
                   <div key={dep.id} className="px-10 py-6 flex flex-col md:flex-row md:items-center justify-between gap-4 group hover:bg-slate-50 transition-colors">
                      <div className="flex items-center gap-5">
                         <div className={`w-10 h-10 rounded-xl flex items-center justify-center ${dep.status === 'success' ? 'bg-green-100 text-green-600' : 'bg-red-100 text-red-600'}`}>
                            <Rocket size={18} />
                         </div>
                         <div>
                            <h5 className="font-black text-slate-900 text-sm tracking-tight">{dep.nodeName}</h5>
                            <p className="text-[10px] text-slate-400 font-bold uppercase">{dep.region} // {dep.version}</p>
                         </div>
                      </div>
                      <div className="flex items-center gap-8">
                         <div className="text-right hidden sm:block">
                            <p className="text-[9px] text-slate-400 font-bold uppercase">Timestamp</p>
                            <p className="text-[11px] font-black text-slate-700">{dep.timestamp}</p>
                         </div>
                         <button 
                           onClick={() => handleDeploy(dep.nodeName)}
                           className="px-4 py-2 bg-slate-900 text-white rounded-xl text-[9px] font-black uppercase tracking-widest opacity-0 group-hover:opacity-100 transition-opacity"
                          >
                           Redeploy
                         </button>
                      </div>
                   </div>
                 ))}
              </div>
           </div>
        </div>

        {/* Action Sidebar */}
        <div className="space-y-8">
           <div className="bg-gradient-to-br from-blue-600 to-indigo-800 p-10 rounded-[3rem] text-white shadow-2xl relative overflow-hidden group">
              <div className="absolute inset-0 opacity-10 group-hover:rotate-12 transition-transform duration-1000">
                 <Globe size={300} className="translate-x-1/2 translate-y-1/2" />
              </div>
              <div className="relative z-10">
                 <h4 className="text-2xl font-black tracking-tighter mb-4 uppercase">Node Canary Settings</h4>
                 <p className="text-white/60 text-xs font-medium leading-relaxed mb-8">Enable phased rollouts to specific clusters for risk-mitigated infrastructure updates.</p>
                 <div className="space-y-4">
                    {['Canary Rollout (5%)', 'Biometric Lock on Deploy', 'Auto-Rollback Failure'].map((opt, i) => (
                      <div key={i} className="flex items-center justify-between">
                         <span className="text-[10px] font-black uppercase tracking-widest">{opt}</span>
                         <div className="w-8 h-4 bg-white/20 rounded-full relative">
                            <div className={`absolute w-2 h-2 bg-white rounded-full top-1 ${i === 2 ? 'left-1' : 'right-1'}`} />
                         </div>
                      </div>
                    ))}
                 </div>
              </div>
           </div>

           <div className="bg-white p-10 rounded-[3.5rem] border border-slate-200 shadow-xl">
              <h4 className="text-[10px] text-slate-400 font-black uppercase tracking-widest mb-8">Network Distribution</h4>
              <div className="h-64 flex flex-col items-center justify-center gap-6">
                 <div className="relative w-32 h-32 flex items-center justify-center">
                    <div className="absolute inset-0 border-8 border-blue-600/10 rounded-full" />
                    <div className="absolute inset-0 border-8 border-blue-600 rounded-full" style={{ clipPath: 'polygon(50% 50%, 50% 0%, 100% 0%, 100% 100%, 0% 100%, 0% 0%, 50% 0%)' }} />
                    <span className="text-3xl font-black text-slate-900">48</span>
                 </div>
                 <div className="text-center">
                    <p className="text-lg font-black text-slate-900 tracking-tight">Active API Nodes</p>
                    <p className="text-[10px] text-green-600 font-black uppercase tracking-widest flex items-center justify-center gap-2 mt-1">
                       <span className="w-1.5 h-1.5 bg-green-500 rounded-full animate-ping" /> GLOBAL SYNC OK
                    </p>
                 </div>
              </div>
           </div>
        </div>
      </div>
    </div>
  );
};

export const ClientsView: React.FC = () => {
  const mockClients = [
    { id: '1', name: 'Nexus Solutions', email: 'ops@nexus.com', spend: '$124k', status: 'Enterprise' },
    { id: '2', name: 'Vortex LLC', email: 'hello@vortex.io', spend: '$42k', status: 'Priority' },
    { id: '3', name: 'Stellar Tech', email: 'admin@stellar.co', spend: '$89k', status: 'Enterprise' },
    { id: '4', name: 'Aether Industries', email: 'support@aether.ai', spend: '$15k', status: 'Standard' },
  ];

  return (
    <div className="space-y-8 animate-in fade-in duration-500">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-3xl font-black text-slate-900 uppercase tracking-tighter">Client Directory</h2>
          <p className="text-xs text-slate-400 font-bold uppercase tracking-widest mt-1">CRM Node: Active & Encrypted</p>
        </div>
        <div className="flex gap-2">
           <div className="relative">
             <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={16} />
             <input className="bg-white border border-slate-200 rounded-xl py-2 pl-10 pr-4 text-xs focus:ring-2 focus:ring-blue-500/20" placeholder="Filter entities..." />
           </div>
        </div>
      </div>

      <div className="bg-white rounded-[3rem] border border-slate-100 shadow-xl overflow-hidden">
        <table className="w-full text-left">
          <thead className="bg-slate-50 border-b border-slate-100">
            <tr className="text-[10px] text-slate-400 uppercase font-black tracking-widest">
              <th className="px-8 py-5">Entity Name</th>
              <th className="px-8 py-5">Communication</th>
              <th className="px-8 py-5">Total Revenue</th>
              <th className="px-8 py-5">Tier Status</th>
              <th className="px-8 py-5 text-right">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-50">
            {mockClients.map(client => (
              <tr key={client.id} className="group hover:bg-blue-50/30 transition-colors">
                <td className="px-8 py-6 font-black text-slate-800 text-sm">{client.name}</td>
                <td className="px-8 py-6 text-xs text-slate-500 italic">{client.email}</td>
                <td className="px-8 py-6 font-black text-blue-600 tabular-nums">{client.spend}</td>
                <td className="px-8 py-6">
                  <span className="px-3 py-1 bg-slate-100 rounded-full text-[9px] font-black uppercase tracking-wider text-slate-500">
                    {client.status}
                  </span>
                </td>
                <td className="px-8 py-6 text-right">
                  <button className="p-2 hover:bg-white hover:shadow-md rounded-xl transition-all text-slate-300 hover:text-blue-600">
                    <ExternalLink size={16} />
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export const SalesView: React.FC = () => (
  <div className="space-y-8 animate-in fade-in duration-500">
    <div className="flex items-center justify-between">
      <h2 className="text-3xl font-black text-slate-900 uppercase tracking-tighter">Sales Performance</h2>
      <div className="flex gap-4">
        <button className="px-4 py-2 bg-white border border-slate-200 rounded-xl text-[10px] font-black uppercase hover:bg-slate-50 transition-all">Q1 2025 Reports</button>
        <button className="px-4 py-2 bg-blue-600 text-white rounded-xl text-[10px] font-black uppercase hover:bg-blue-700 transition-all shadow-lg">New Sale Node</button>
      </div>
    </div>

    <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
       <div className="bg-white p-10 rounded-[3rem] border border-slate-200 shadow-xl relative overflow-hidden group">
          <div className="absolute top-0 right-0 w-32 h-32 bg-blue-500/5 rounded-full -mr-16 -mt-16 transition-transform group-hover:scale-150 duration-700" />
          <TrendingUp size={48} className="text-blue-600 mb-6" />
          <h3 className="text-4xl font-black text-slate-900 tracking-tighter">$1.2M <span className="text-sm font-bold text-green-500 uppercase">+18.5%</span></h3>
          <p className="text-xs text-slate-400 font-bold uppercase tracking-widest mt-2">Conversion Value Index</p>
       </div>
       <div className="bg-white p-10 rounded-[3rem] border border-slate-200 shadow-xl relative overflow-hidden group">
          <div className="absolute top-0 right-0 w-32 h-32 bg-purple-500/5 rounded-full -mr-16 -mt-16 transition-transform group-hover:scale-150 duration-700" />
          <BarChart3 size={48} className="text-purple-600 mb-6" />
          <h3 className="text-4xl font-black text-slate-900 tracking-tighter">1,420 <span className="text-sm font-bold text-blue-500 uppercase">+12%</span></h3>
          <p className="text-xs text-slate-400 font-bold uppercase tracking-widest mt-2">Lead Acquisition Rate</p>
       </div>
    </div>

    <div className="bg-slate-900 text-white p-10 rounded-[3rem] shadow-2xl flex items-center justify-between">
       <div className="flex items-center gap-8">
          <div className="w-20 h-20 bg-blue-600/20 rounded-[2rem] flex items-center justify-center text-blue-400 border border-blue-500/20">
             <Zap size={40} className="animate-pulse" />
          </div>
          <div>
             <h4 className="text-2xl font-black tracking-tighter">AUTOMATED CRM ENGINE</h4>
             <p className="text-xs text-slate-400 font-bold uppercase tracking-widest mt-1 opacity-60">AI Node: Predicting next quarterly surge...</p>
          </div>
       </div>
       <button className="px-8 py-4 bg-blue-600 hover:bg-blue-500 text-white rounded-2xl font-black text-sm transition-all shadow-xl shadow-blue-500/10 active:scale-95">
         VIEW FORECAST
       </button>
    </div>
  </div>
);

export const SecurityView: React.FC<{ logs: BiometricLog[] }> = ({ logs }) => (
  <div className="space-y-8 animate-in fade-in duration-500">
    <div className="flex items-center justify-between">
      <h2 className="text-3xl font-black text-slate-900 uppercase tracking-tighter">Security & Biometrics</h2>
      <div className="flex gap-3">
         <span className="flex items-center gap-2 px-4 py-1.5 bg-green-50 text-green-600 rounded-full text-[10px] font-black uppercase tracking-wider border border-green-100">
           <CheckCircle2 size={12} /> CORE SHIELD ACTIVE
         </span>
         <span className="flex items-center gap-2 px-4 py-1.5 bg-blue-50 text-blue-600 rounded-full text-[10px] font-black uppercase tracking-wider border border-blue-100">
           <ShieldAlert size={12} /> LEVEL 9 ENCRYPTION
         </span>
      </div>
    </div>

    <div className="grid grid-cols-1 xl:grid-cols-3 gap-8">
       <div className="xl:col-span-2 bg-white rounded-[3rem] p-10 border border-slate-200 shadow-xl">
          <h3 className="text-xl font-black text-slate-900 mb-8 flex items-center gap-3">
             <Database size={24} className="text-blue-600" /> Deep Surveillance Stream
          </h3>
          <div className="space-y-4">
             {logs.map(log => (
               <div key={log.id} className="group flex items-center justify-between p-6 bg-slate-50 border border-slate-100 rounded-3xl hover:border-blue-300 transition-all cursor-crosshair">
                  <div className="flex items-center gap-6">
                     <div className={`p-3 rounded-2xl ${log.status === 'granted' ? 'bg-green-100 text-green-600' : 'bg-red-100 text-red-600 animate-pulse'}`}>
                        <ShieldAlert size={20} />
                     </div>
                     <div>
                        <h4 className="font-black text-slate-800 text-sm uppercase tracking-tighter">{log.action}</h4>
                        <p className="text-[10px] text-slate-400 font-bold mt-1 tracking-widest">{log.time} • Node_Sync: OK</p>
                     </div>
                  </div>
                  <div className="flex items-center gap-4">
                     <span className={`text-[10px] font-black px-3 py-1 rounded-full uppercase tracking-widest border ${
                       log.status === 'granted' ? 'bg-green-50 text-green-700 border-green-200' : 'bg-red-50 text-red-700 border-red-200'
                     }`}>
                       {log.status}
                     </span>
                  </div>
               </div>
             ))}
          </div>
       </div>

       <div className="space-y-8">
          <div className="bg-slate-900 text-white p-10 rounded-[3rem] shadow-2xl text-center relative overflow-hidden group">
             <div className="absolute inset-0 opacity-10 group-hover:opacity-20 transition-opacity">
               <img src="https://media.giphy.com/media/v1.Y2lkPTc5MGI3NjExM3h6eXh6eXh6eXh6eXh6eXh6eXh6eXh6eXh6eXh6ZSZlcD12MV9pbnRlcm5hbF9naWZfYnlfaWQmY3Q9Zw/LidwqEcE2RxcA/giphy.gif" className="w-full h-full object-cover" />
             </div>
             <div className="relative z-10">
               <TrendingUp size={40} className="mx-auto mb-6 text-blue-400" />
               <h4 className="text-2xl font-black tracking-tighter uppercase">Security Threat Index</h4>
               <p className="text-[10px] text-slate-400 font-bold tracking-[0.3em] mt-2 mb-8 uppercase">Minimal Presence Detected</p>
               <div className="text-5xl font-black text-blue-500 tabular-nums">0.02%</div>
             </div>
          </div>
          <div className="bg-white border border-slate-200 p-8 rounded-[3rem] shadow-lg">
             <h4 className="font-black text-slate-900 text-sm uppercase tracking-widest mb-6">Security Modules</h4>
             <div className="space-y-4">
                {['Biometric Mesh', 'Cloud Node Firewall', 'Neural Core Auth', 'API Throttling'].map((mod, i) => (
                  <div key={i} className="flex items-center justify-between">
                     <span className="text-xs font-bold text-slate-600">{mod}</span>
                     <div className="w-10 h-5 bg-blue-600 rounded-full relative shadow-inner">
                        <div className="absolute right-1 top-1 w-3 h-3 bg-white rounded-full shadow-md" />
                     </div>
                  </div>
                ))}
             </div>
          </div>
       </div>
    </div>
  </div>
);

export const FinancesView: React.FC = () => (
  <div className="space-y-8 animate-in fade-in duration-500">
    <div className="flex items-center justify-between">
      <h2 className="text-3xl font-black text-slate-900 uppercase tracking-tighter">Financial Treasury</h2>
      <div className="flex gap-2">
         <button className="p-3 bg-white border border-slate-200 rounded-2xl hover:bg-slate-50 transition-all shadow-sm">
            <Download size={20} className="text-slate-400" />
         </button>
         <button className="px-6 py-3 bg-slate-900 text-white rounded-2xl font-black text-xs hover:bg-blue-600 transition-all shadow-xl active:scale-95">
           NEW DISBURSEMENT
         </button>
      </div>
    </div>

    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
       {[
         { label: 'Operating Capital', val: '$4.2M', icon: <Wallet className="text-blue-500" />, trend: '+4.2%' },
         { label: 'Projected Revenue', val: '$12.8M', icon: <TrendingUp className="text-green-500" />, trend: '+12.5%' },
         { label: 'Operational Expense', val: '$1.1M', icon: <CreditCard className="text-red-500" />, trend: '-2.1%' },
       ].map((stat, i) => (
         <div key={i} className="bg-white p-8 rounded-[2.5rem] border border-slate-100 shadow-lg hover:shadow-xl transition-all">
            <div className="w-12 h-12 bg-slate-50 rounded-2xl flex items-center justify-center mb-6">{stat.icon}</div>
            <p className="text-[10px] text-slate-400 uppercase font-black tracking-widest mb-1">{stat.label}</p>
            <h3 className="text-3xl font-black text-slate-900 tracking-tighter">{stat.val}</h3>
            <p className={`text-[10px] font-black mt-2 ${stat.trend.startsWith('+') ? 'text-green-600' : 'text-red-500'}`}>{stat.trend} vs last month</p>
         </div>
       ))}
    </div>

    <div className="bg-white p-10 rounded-[3rem] border border-slate-200 shadow-xl">
       <div className="flex items-center justify-between mb-8">
          <h3 className="text-xl font-black text-slate-900 flex items-center gap-3"><PieChart size={24} className="text-blue-600" /> Portfolio Allocation</h3>
          <button className="text-[10px] text-blue-600 font-black uppercase tracking-widest">Adjust Nodes</button>
       </div>
       <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 items-center">
          <div className="h-64 flex items-center justify-center bg-slate-50 rounded-[2.5rem] border border-dashed border-slate-200">
             <div className="relative">
                <div className="w-40 h-40 rounded-full border-[16px] border-blue-600 flex items-center justify-center">
                   <span className="text-2xl font-black text-slate-900">72%</span>
                </div>
                <div className="absolute top-0 right-0 w-20 h-20 rounded-full border-[16px] border-indigo-400 -mr-6 translate-y-12 bg-white" />
             </div>
          </div>
          <div className="space-y-6">
             {[
               { label: 'R&D Neural Core', share: '45%', color: 'bg-blue-600' },
               { label: 'Global Infrastructure', share: '27%', color: 'bg-indigo-400' },
               { label: 'Marketing Expansion', share: '18%', color: 'bg-purple-400' },
               { label: 'Security Protocols', share: '10%', color: 'bg-slate-200' },
             ].map((item, i) => (
               <div key={i} className="space-y-2">
                  <div className="flex items-center justify-between text-xs font-black uppercase tracking-tighter">
                     <div className="flex items-center gap-2">
                        <div className={`w-3 h-3 rounded-full ${item.color}`} />
                        <span className="text-slate-700">{item.label}</span>
                     </div>
                     <span className="text-slate-900">{item.share}</span>
                  </div>
                  <div className="w-full bg-slate-100 h-1.5 rounded-full overflow-hidden">
                     <div className={`h-full ${item.color}`} style={{ width: item.share }} />
                  </div>
               </div>
             ))}
          </div>
       </div>
    </div>
  </div>
);

export const MarketingView: React.FC = () => (
  <div className="space-y-8 animate-in fade-in duration-500">
    <div className="flex items-center justify-between">
      <h2 className="text-3xl font-black text-slate-900 uppercase tracking-tighter">Marketing Ops</h2>
      <button className="px-6 py-3 bg-blue-600 text-white rounded-2xl font-black text-xs hover:bg-blue-700 transition-all shadow-xl active:scale-95 flex items-center gap-2">
        <Send size={16} /> BROADCAST CAMPAIGN
      </button>
    </div>

    <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
       <div className="lg:col-span-2 bg-white rounded-[3rem] p-10 border border-slate-200 shadow-xl">
          <h3 className="text-xl font-black text-slate-900 mb-8 flex items-center gap-3"><Globe size={24} className="text-blue-600" /> Active Global Nodes</h3>
          <div className="grid grid-cols-2 md:grid-cols-3 gap-6">
             {[
               { name: 'London Node', reach: '42k', sync: '100%', status: 'active' },
               { name: 'Tokyo Node', reach: '89k', sync: '94%', status: 'active' },
               { name: 'NYC Node', reach: '124k', sync: '100%', status: 'active' },
               { name: 'Berlin Node', reach: '15k', sync: '20%', status: 'maintenance' },
               { name: 'Sydney Node', reach: '34k', sync: '100%', status: 'active' },
               { name: 'Seoul Node', reach: '56k', sync: '100%', status: 'active' },
             ].map((node, i) => (
               <div key={i} className="p-6 bg-slate-50 border border-slate-100 rounded-3xl hover:border-blue-300 transition-all group">
                  <div className="flex items-center justify-between mb-4">
                     <div className={`w-2 h-2 rounded-full ${node.status === 'active' ? 'bg-green-500' : 'bg-amber-500 animate-pulse'}`} />
                     <span className="text-[9px] font-black uppercase tracking-widest text-slate-400 group-hover:text-blue-500">{node.reach} Reach</span>
                  </div>
                  <h4 className="font-black text-slate-800 text-xs uppercase tracking-tighter mb-4">{node.name}</h4>
                  <div className="w-full bg-white h-1.5 rounded-full overflow-hidden border border-slate-100">
                     <div className={`h-full ${node.status === 'active' ? 'bg-blue-600' : 'bg-amber-400'}`} style={{ width: node.sync }} />
                  </div>
               </div>
             ))}
          </div>
       </div>

       <div className="bg-slate-900 text-white p-10 rounded-[3rem] shadow-2xl relative overflow-hidden group">
          <div className="absolute top-0 left-0 w-full h-full opacity-5 pointer-events-none">
             <MessageSquare size={200} className="translate-x-12 translate-y-24" />
          </div>
          <div className="relative z-10 flex flex-col h-full">
             <MessageSquare size={40} className="text-blue-400 mb-8" />
             <h4 className="text-2xl font-black tracking-tighter uppercase mb-4">Neural Feedback Loop</h4>
             <p className="text-xs text-slate-400 leading-relaxed font-bold mb-8">Master Node is processing real-time social sentiment data to optimize your broadcast trajectory.</p>
             <div className="mt-auto pt-8 border-t border-white/5 space-y-4">
                <div className="flex justify-between text-[10px] font-black uppercase tracking-widest">
                   <span className="text-slate-500">Positive Sentiment</span>
                   <span className="text-blue-400">92%</span>
                </div>
                <div className="w-full bg-white/5 h-1.5 rounded-full overflow-hidden">
                   <div className="h-full bg-blue-500" style={{ width: '92%' }} />
                </div>
             </div>
          </div>
       </div>
    </div>
  </div>
);

export const SettingsView: React.FC = () => (
  <div className="space-y-8 animate-in fade-in duration-500 max-w-4xl mx-auto">
    <div className="text-center mb-12">
      <h2 className="text-4xl font-black text-slate-900 uppercase tracking-tighter">System Configuration</h2>
      <p className="text-sm text-slate-400 font-bold uppercase tracking-widest mt-2">AHM_Group Infrastructure Control</p>
    </div>

    <div className="space-y-6">
      {[
        { title: 'Global Notification Stream', desc: 'Sync all administrative alerts across nodes', icon: <TrendingUp className="text-blue-500" /> },
        { title: 'Dark Mode Protocol', desc: 'Activate midnight aesthetic UI override', icon: <Zap className="text-purple-500" /> },
        { title: 'Biometric Login Overlap', desc: 'Require multi-node biometric verification', icon: <ShieldAlert className="text-green-500" /> },
        { title: 'Automatic Data Flushing', desc: 'Clear system caches every 24 hours', icon: <Trash2 className="text-red-500" /> },
      ].map((item, i) => (
        <div key={i} className="bg-white p-8 rounded-[2.5rem] border border-slate-100 shadow-lg flex items-center justify-between hover:border-blue-200 transition-all cursor-pointer group">
          <div className="flex items-center gap-6">
             <div className="p-4 bg-slate-50 rounded-2xl group-hover:bg-blue-50 transition-all duration-500">{item.icon}</div>
             <div>
                <h4 className="font-black text-slate-800 tracking-tight">{item.title}</h4>
                <p className="text-xs text-slate-400 font-bold">{item.desc}</p>
             </div>
          </div>
          <div className="w-12 h-6 bg-slate-200 rounded-full relative transition-colors group-hover:bg-blue-600/20">
             <div className="absolute left-1 top-1 w-4 h-4 bg-white rounded-full shadow-md group-hover:translate-x-6 transition-all" />
          </div>
        </div>
      ))}
    </div>
  </div>
);
