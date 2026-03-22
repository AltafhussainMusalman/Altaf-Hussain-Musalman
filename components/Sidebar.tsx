
import React from 'react';
import { 
  LayoutDashboard, 
  Briefcase, 
  Users, 
  BarChart3, 
  Fingerprint, 
  HelpCircle, 
  Settings,
  ChevronRight,
  LogOut,
  Database,
  TrendingUp,
  MessageSquare,
  Wallet,
  Rocket
} from 'lucide-react';

export type SidebarTabId = 'dashboard' | 'sales' | 'inventory' | 'projects' | 'deployments' | 'finances' | 'marketing' | 'clients' | 'biometrics' | 'analytics' | 'support' | 'settings';

interface SidebarProps {
  adminName: string;
  activeTab: SidebarTabId;
  onTabChange: (tab: SidebarTabId) => void;
  onLogout: () => void;
}

const navItems: { id: SidebarTabId; label: string; icon: React.ReactNode; hasSub?: boolean; status?: 'active' | 'beta' | 'maintenance' }[] = [
  { id: 'dashboard', label: 'Dashboard', icon: <LayoutDashboard size={18} />, status: 'active' },
  { id: 'deployments', label: 'Deploy Terminal', icon: <Rocket size={18} />, status: 'active' },
  { id: 'sales', label: 'Sales & CRM', icon: <TrendingUp size={18} />, hasSub: true, status: 'active' },
  { id: 'inventory', label: 'Inventory', icon: <Database size={18} />, status: 'active' },
  { id: 'projects', label: 'Project Hub', icon: <Briefcase size={18} />, hasSub: true, status: 'active' },
  { id: 'finances', label: 'Finances', icon: <Wallet size={18} />, status: 'beta' },
  { id: 'marketing', label: 'Marketing', icon: <MessageSquare size={18} />, status: 'active' },
  { id: 'clients', label: 'Client Base', icon: <Users size={18} />, status: 'active' },
  { id: 'biometrics', label: 'Security & Bio', icon: <Fingerprint size={18} />, status: 'active' },
  { id: 'analytics', label: 'Deep Analytics', icon: <BarChart3 size={18} />, hasSub: true, status: 'beta' },
  { id: 'support', label: 'Support Desk', icon: <HelpCircle size={18} />, status: 'maintenance' },
  { id: 'settings', label: 'System Settings', icon: <Settings size={18} />, status: 'active' },
];

const Sidebar: React.FC<SidebarProps> = ({ adminName, activeTab, onTabChange, onLogout }) => {
  return (
    <div className="w-64 h-screen bg-slate-900/80 backdrop-blur-2xl border-r border-slate-800/50 flex flex-col p-4 z-20 sticky top-0 shadow-2xl overflow-y-auto custom-sidebar shrink-0">
      <style>{`
        .custom-sidebar::-webkit-scrollbar {
          width: 4px;
        }
        .custom-sidebar::-webkit-scrollbar-track {
          background: transparent;
        }
        .custom-sidebar::-webkit-scrollbar-thumb {
          background: #1e293b;
          border-radius: 10px;
        }
        .custom-sidebar::-webkit-scrollbar-thumb:hover {
          background: #334155;
        }
      `}</style>
      
      <div className="flex items-center gap-3 mb-8 px-2 shrink-0">
        <div className="w-10 h-10 bg-gradient-to-br from-blue-500 via-indigo-600 to-purple-700 rounded-xl flex items-center justify-center text-white font-bold text-xl shadow-[0_0_20px_rgba(37,99,235,0.3)] animate-pulse">
          AHM
        </div>
        <div>
          <h1 className="text-lg font-bold text-white leading-tight tracking-tight uppercase">AHM <span className="text-blue-400">GROUP</span></h1>
          <p className="text-[10px] text-slate-500 uppercase tracking-[0.2em] font-bold truncate max-w-[120px]">{adminName}</p>
        </div>
      </div>

      <div className="mb-4 px-2 flex-grow">
        <p className="text-[10px] text-slate-500 uppercase font-bold tracking-widest mb-3 opacity-50">Main Menu</p>
        <nav className="space-y-1">
          {navItems.map((item) => (
            <button
              key={item.id}
              onClick={() => onTabChange(item.id)}
              disabled={item.status === 'maintenance'}
              className={`w-full flex items-center justify-between px-3 py-2.5 rounded-xl transition-all group relative overflow-hidden ${
                activeTab === item.id 
                  ? 'bg-blue-600/20 text-blue-400 border border-blue-500/30 shadow-[0_0_15px_rgba(59,130,246,0.1)]' 
                  : item.status === 'maintenance' 
                    ? 'opacity-40 cursor-not-allowed grayscale'
                    : 'text-slate-400 hover:bg-slate-800/60 hover:text-slate-200'
              }`}
            >
              <div className="flex items-center gap-3 relative z-10">
                <span className={`transition-transform group-hover:scale-110 duration-300 ${activeTab === item.id ? 'text-blue-400' : item.status === 'maintenance' ? 'text-slate-600' : 'text-slate-500 group-hover:text-blue-300'}`}>
                  {item.icon}
                </span>
                <div className="flex flex-col items-start">
                  <span className="text-sm font-medium">{item.label}</span>
                  {item.status && item.status !== 'active' && (
                    <span className={`text-[8px] font-black uppercase tracking-widest ${item.status === 'beta' ? 'text-purple-400' : 'text-amber-500'}`}>
                      {item.status}
                    </span>
                  )}
                </div>
              </div>
              <div className="flex items-center gap-1 relative z-10">
                {item.status === 'active' && <div className="w-1 h-1 bg-green-500 rounded-full animate-pulse"></div>}
                {item.hasSub && <ChevronRight size={14} className="opacity-30 group-hover:opacity-100 transition-opacity" />}
              </div>
            </button>
          ))}
        </nav>
      </div>

      <div className="mt-8 space-y-4 shrink-0">
        <div className="bg-slate-800/40 rounded-2xl p-4 border border-slate-700/30 group hover:border-blue-500/30 transition-all cursor-default">
          <div className="flex items-center justify-between mb-2">
            <p className="text-[10px] text-slate-400 font-bold uppercase group-hover:text-blue-400 transition-colors">Network Health</p>
            <span className="w-1.5 h-1.5 bg-blue-500 rounded-full animate-ping"></span>
          </div>
          <div className="w-full bg-slate-700/50 h-1 rounded-full overflow-hidden">
            <div className="bg-blue-400 h-full w-[94%] shadow-[0_0_8px_rgba(96,165,250,0.5)] group-hover:w-[98%] transition-all duration-700"></div>
          </div>
        </div>
        
        <button 
          onClick={onLogout}
          className="w-full flex items-center gap-3 px-3 py-2.5 text-slate-500 hover:text-red-400 transition-all rounded-xl hover:bg-red-500/5 group"
        >
          <LogOut size={18} className="group-hover:-translate-x-1 transition-transform" />
          <span className="text-sm font-medium">Secure Exit</span>
        </button>
      </div>
    </div>
  );
};

export default Sidebar;
