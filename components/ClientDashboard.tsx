
import React, { useState } from 'react';
import { LayoutGrid, Package, MessageCircle, Settings, LogOut, ChevronRight, CheckCircle2, Clock, Globe, Menu, X } from 'lucide-react';
import { UserSession, Project } from '../types';

interface ClientDashboardProps {
  user: UserSession;
  projects: Project[];
  onLogout: () => void;
}

const ClientDashboard: React.FC<ClientDashboardProps> = ({ user, projects, onLogout }) => {
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);

  return (
    <div className="flex h-screen bg-slate-50 overflow-hidden font-sans relative">
      {/* Mobile Toggle */}
      <button 
        onClick={() => setIsSidebarOpen(true)}
        className="fixed top-6 left-6 z-40 lg:hidden p-3 bg-slate-900 text-white rounded-2xl shadow-xl"
      >
        <Menu size={20} />
      </button>

      {/* Sidebar */}
      <div className={`fixed inset-y-0 left-0 w-24 bg-slate-900 flex flex-col items-center py-8 gap-10 transition-transform duration-300 z-50 ${isSidebarOpen ? 'translate-x-0' : '-translate-x-full'} lg:relative lg:translate-x-0`}>
        <button onClick={() => setIsSidebarOpen(false)} className="lg:hidden p-2 text-slate-500 mb-4 hover:text-white transition-colors">
          <X size={24} />
        </button>
        <div className="w-12 h-12 bg-blue-600 rounded-[1.2rem] flex items-center justify-center text-white font-black text-xl shadow-lg">A</div>
        <nav className="flex flex-col gap-6">
           <div className="p-3 bg-blue-600/20 text-blue-400 rounded-2xl cursor-pointer"><LayoutGrid size={20} /></div>
           <div className="p-3 text-slate-500 hover:text-slate-300 rounded-2xl cursor-pointer transition-colors"><Package size={20} /></div>
           <div className="p-3 text-slate-500 hover:text-slate-300 rounded-2xl cursor-pointer transition-colors"><MessageCircle size={20} /></div>
           <div className="p-3 text-slate-500 hover:text-slate-300 rounded-2xl cursor-pointer transition-colors"><Settings size={20} /></div>
        </nav>
        <button onClick={onLogout} className="mt-auto p-3 text-slate-500 hover:text-red-400 transition-colors"><LogOut size={20} /></button>
      </div>

      {/* Main Content */}
      <main className="flex-1 overflow-y-auto p-6 md:p-12">
        <header className="flex flex-col md:flex-row md:justify-between md:items-end mb-10 md:mb-16 gap-6">
          <div className="md:pl-0 pl-16">
            <p className="text-[10px] text-blue-600 font-black uppercase tracking-widest mb-1">Client Workspace</p>
            <h1 className="text-3xl md:text-4xl font-black text-slate-900 tracking-tighter uppercase">{user.name}</h1>
          </div>
          <div className="flex items-center gap-4 bg-white p-3 rounded-[1.5rem] border border-slate-200 shadow-sm self-start md:self-auto">
             <div className="text-right hidden sm:block">
                <p className="text-[9px] text-slate-400 font-bold uppercase">Sync Level</p>
                <p className="text-[10px] font-black text-green-600 uppercase">Premium Secured</p>
             </div>
             <div className="w-10 h-10 rounded-xl overflow-hidden border-2 border-slate-100">
                <img src={user.photo} className="w-full h-full object-cover" />
             </div>
          </div>
        </header>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 md:gap-8">
           <div className="lg:col-span-2 space-y-8">
              <section>
                <div className="flex items-center justify-between mb-6">
                   <h2 className="text-lg font-black text-slate-900 uppercase tracking-tight">Active Deliverables</h2>
                   <button className="text-[10px] text-blue-600 font-black uppercase tracking-widest">History</button>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                   {projects.slice(0, 2).map(project => (
                     <div key={project.id} className="bg-white p-6 md:p-8 rounded-[2rem] border border-slate-100 shadow-lg hover:border-blue-300 transition-all group">
                        <div className={`w-12 h-12 bg-slate-50 text-blue-600 rounded-2xl flex items-center justify-center mb-6`}>
                           <Package size={24} />
                        </div>
                        <h3 className="text-lg font-black text-slate-900 mb-2">{project.name}</h3>
                        <div className="flex justify-between text-[9px] font-black uppercase text-slate-400 mb-2">
                           <span>Progress</span>
                           <span>{project.progress}%</span>
                        </div>
                        <div className="w-full h-2 bg-slate-100 rounded-full overflow-hidden mb-6">
                           <div className="h-full bg-blue-600 transition-all duration-1000" style={{ width: `${project.progress}%` }} />
                        </div>
                        <button className="w-full py-3 bg-slate-50 group-hover:bg-slate-900 group-hover:text-white rounded-xl text-[10px] font-black uppercase tracking-widest transition-all flex items-center justify-center gap-2">
                           ACCESS MODULE <ChevronRight size={14} />
                        </button>
                     </div>
                   ))}
                </div>
              </section>

              <div className="bg-slate-900 text-white p-8 md:p-10 rounded-[2.5rem] shadow-2xl relative overflow-hidden group">
                 <div className="absolute inset-0 opacity-10"><Globe size={300} className="translate-x-1/2 translate-y-1/2 animate-spin-slow" /></div>
                 <div className="relative z-10">
                    <h3 className="text-xl md:text-2xl font-black tracking-tighter uppercase mb-3">Request Infrastructure Expansion</h3>
                    <p className="text-slate-400 text-xs font-medium leading-relaxed mb-8 max-w-sm">Scale your project node across the AHM global network with one click configuration.</p>
                    <button className="px-6 py-3.5 bg-white text-slate-900 rounded-2xl font-black text-[10px] uppercase tracking-widest shadow-xl hover:scale-105 transition-all">START CONFIGURATION</button>
                 </div>
              </div>
           </div>

           <div className="space-y-6 md:space-y-8">
              <div className="bg-white p-6 md:p-8 rounded-[2rem] border border-slate-200 shadow-xl">
                 <h3 className="text-[10px] font-black text-slate-900 uppercase tracking-widest mb-6">Node Status History</h3>
                 <div className="space-y-5">
                    {[
                      { title: 'Tokyo Node Synced', time: '2h ago', status: 'completed' },
                      { title: 'Cloud Uplink Verify', time: '5h ago', status: 'pending' },
                      { title: 'Protocol Audit OK', time: 'Yesterday', status: 'completed' },
                    ].map((upd, i) => (
                      <div key={i} className="flex gap-4">
                         <div className={`mt-1 p-1 rounded-full ${upd.status === 'completed' ? 'bg-green-100 text-green-600' : 'bg-blue-100 text-blue-600'}`}>
                            {upd.status === 'completed' ? <CheckCircle2 size={10} /> : <Clock size={10} />}
                         </div>
                         <div>
                            <p className="text-[11px] font-black text-slate-800 tracking-tight leading-none">{upd.title}</p>
                            <p className="text-[9px] text-slate-400 font-bold mt-1 uppercase">{upd.time}</p>
                         </div>
                      </div>
                    ))}
                 </div>
              </div>

              <div className="bg-gradient-to-br from-blue-600 to-indigo-700 p-8 rounded-[2.5rem] shadow-xl text-white">
                 <h3 className="text-lg font-black tracking-tight mb-2">Priority Support</h3>
                 <p className="text-white/60 text-[10px] font-medium mb-6">Your dedicated AHM handler is online.</p>
                 <button className="w-full py-3.5 bg-white/10 backdrop-blur-md rounded-2xl text-[10px] font-black uppercase tracking-widest border border-white/20 hover:bg-white/20 transition-all">START SECURE CHAT</button>
              </div>
           </div>
        </div>
      </main>
    </div>
  );
};

export default ClientDashboard;
