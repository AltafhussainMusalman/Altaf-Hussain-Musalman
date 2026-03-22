
import React, { useState, useEffect } from 'react';
import Sidebar, { SidebarTabId } from './components/Sidebar';
import Header from './components/Header';
import SnowEffect from './components/SnowEffect';
import AdminSidePanel from './components/AdminSidePanel';
import ProjectHub from './components/ProjectHub';
import AuthPage from './components/AuthPage';
import ClientDashboard from './components/ClientDashboard';
import { 
  StatsCard, 
  RevenueChart, 
  ActiveProjects, 
  BiometricLogs, 
  InventoryStatus,
  TransactionFeed,
  NetworkActivity
} from './components/Widgets';
import { 
  InventoryView, 
  ClientsView, 
  SalesView, 
  SecurityView, 
  SettingsView,
  FinancesView,
  MarketingView,
  DeploymentView
} from './components/MainViews';
import { CreditCard, ShoppingBag, Zap, ShieldCheck, Cpu, Globe } from 'lucide-react';
import { Project, BiometricLog, Transaction, InventoryItem, UserSession } from './types';

const App: React.FC = () => {
  // Authentication State
  const [session, setSession] = useState<UserSession | null>(null);
  
  // App UI State
  const [adminName, setAdminName] = useState("Altaf Hussain");
  const [adminPhoto, setAdminPhoto] = useState("https://media.giphy.com/media/v1.Y2lkPTc5MGI3NjExNHJndXljNnB5eGt6eXh6eXh6eXh6eXh6eXh6eXh6eXh6eXh6eCZlcD12MV9pbnRlcm5hbF9naWZfYnlfaWQmY3Q9Zw/3o7TKMGpxV3LxlH6EM/giphy.gif");
  const [activeTab, setActiveTab] = useState<SidebarTabId>('dashboard');
  const [isAdminPanelOpen, setIsAdminPanelOpen] = useState(false);
  const [isProjectHubOpen, setIsProjectHubOpen] = useState(false);
  const [isSidebarOpen, setIsSidebarOpen] = useState(true);

  // Synchronize admin identity with session
  useEffect(() => {
    if (session?.role === 'admin') {
      setAdminName(session.name);
      setAdminPhoto(session.photo);
    }
  }, [session]);

  // Handle responsive sidebar on mount
  useEffect(() => {
    const checkWidth = () => {
      if (window.innerWidth < 1024) {
        setIsSidebarOpen(false);
      } else {
        setIsSidebarOpen(true);
      }
    };
    checkWidth();
    window.addEventListener('resize', checkWidth);
    return () => window.removeEventListener('resize', checkWidth);
  }, []);

  const [projects, setProjects] = useState<Project[]>([
    { 
      id: '1', 
      name: 'AHM Global Expansion', 
      progress: 88, 
      color: 'blue', 
      status: 'active',
      items: [
        { id: 'item-1', name: 'Edge Node APAC-01', category: 'hardware', status: 'in-use' },
        { id: 'item-2', name: 'CDN Distribution Layer', category: 'software', status: 'available' }
      ],
      tasks: [
        { id: 't1', title: 'Initialize Tokyo HQ Connection', priority: 'high', completed: true, dueDate: 'Feb 10' },
        { id: 't2', title: 'Sync London Database Nodes', priority: 'medium', completed: true, dueDate: 'Feb 12' },
        { id: 't3', title: 'Security Audit: Level 7', priority: 'critical', completed: false, dueDate: 'Feb 28' }
      ]
    },
    { 
      id: '2', 
      name: 'Neural Core Alpha', 
      progress: 62, 
      color: 'purple', 
      status: 'active',
      items: [
        { id: 'item-3', name: 'Tensor Flow Unit', category: 'hardware', status: 'maintenance' }
      ],
      tasks: [
        { id: 't4', title: 'Train Core Model v4', priority: 'high', completed: true, dueDate: 'Feb 05' },
        { id: 't5', title: 'Neural Path Optimization', priority: 'medium', completed: false, dueDate: 'Mar 15' }
      ]
    }
  ]);

  const [transactions] = useState<Transaction[]>([
    { id: 'tx1', customer: 'Nexus Solutions', amount: 12450.00, status: 'completed', date: '02:45 PM' },
    { id: 'tx2', customer: 'Altaf Dynamics', amount: 8900.50, status: 'pending', date: '02:30 PM' },
    { id: 'tx3', customer: 'Aether Industries', amount: 4200.00, status: 'completed', date: '01:55 PM' },
  ]);

  const [inventory] = useState<InventoryItem[]>([
    { id: 'i1', name: 'Processor Nodes', stock: 12, reorderLevel: 20 },
    { id: 'i2', name: 'Optical Links', stock: 85, reorderLevel: 30 },
  ]);

  const [logs] = useState<BiometricLog[]>([
    { id: '1', action: 'Auth: AHM HQ Vault', time: '03:15 PM', status: 'granted' },
  ]);

  const [activeUsers, setActiveUsers] = useState(1248);

  useEffect(() => {
    const userInterval = setInterval(() => {
      setActiveUsers(prev => prev + Math.floor(Math.random() * 11) - 5);
    }, 3000);
    return () => clearInterval(userInterval);
  }, []);

  const handleUpdateAdmin = (name: string, photo: string) => {
    if (name.trim()) setAdminName(name);
    if (photo.trim()) setAdminPhoto(photo);
  };

  const handleLogout = () => {
    setSession(null);
  };

  const renderAdminContent = () => {
    switch(activeTab) {
      case 'dashboard':
        return (
          <div className="space-y-6 md:space-y-8 animate-in fade-in duration-500">
            <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4 md:gap-6">
              <StatsCard title="Revenue (24h)" value="$2,841,200" icon={<CreditCard size={20} />} trend="+12.4%" color="blue" />
              <StatsCard title="Total Assets" value="48,291" icon={<ShoppingBag size={20} />} trend="+5.2%" color="cyan" />
              <StatsCard title="Processor Load" value="24.8%" icon={<Zap size={20} />} trend="-2.1%" isPositive={false} color="purple" />
              <StatsCard title="System Integrity" value="100.0%" icon={<ShieldCheck size={20} />} trend="Secure" color="green" />
            </div>

            <div className="grid grid-cols-1 xl:grid-cols-4 gap-6">
              <RevenueChart />
              <div className="xl:col-span-2 grid grid-cols-1 sm:grid-cols-2 gap-6">
                 <ActiveProjects projects={projects} onLaunch={() => setIsProjectHubOpen(true)} />
                 <InventoryStatus items={inventory} />
              </div>
            </div>

            <div className="grid grid-cols-1 xl:grid-cols-4 gap-6 pb-12">
              <TransactionFeed transactions={transactions} />
              <div className="flex flex-col gap-6">
                 <NetworkActivity />
                 <BiometricLogs logs={logs} />
              </div>
              <div className="bg-white border border-slate-200 rounded-3xl p-6 flex flex-col items-center justify-center text-center gap-4 group hover:border-blue-400 transition-all shadow-sm overflow-hidden relative min-h-[250px]">
                 <Globe size={32} className="text-blue-600 animate-spin-slow" />
                 <h4 className="text-slate-900 font-black">AHM Global Node</h4>
                 <p className="text-xs text-slate-500 font-bold max-w-[200px]">Real-time synchronization across 48 global nodes.</p>
                 <button className="w-full py-3 bg-slate-900 text-white rounded-2xl text-[10px] font-black uppercase tracking-widest hover:bg-blue-600 transition-colors">INITIATE BROADCAST</button>
              </div>
            </div>
          </div>
        );
      case 'deployments': return <DeploymentView />;
      case 'inventory': return <InventoryView items={inventory} />;
      case 'clients': return <ClientsView />;
      case 'sales': return <SalesView />;
      case 'biometrics': return <SecurityView logs={logs} />;
      case 'finances': return <FinancesView />;
      case 'marketing': return <MarketingView />;
      case 'settings': return <SettingsView />;
      case 'projects': 
        return (
          <div className="h-[50vh] flex flex-col items-center justify-center bg-white rounded-[3rem] border-2 border-dashed border-slate-200 p-8 text-center">
             <Globe size={40} className="text-blue-600 animate-spin-slow mb-6" />
             <h3 className="text-xl font-black text-slate-900 uppercase">Project Hub Module</h3>
             <button onClick={() => setIsProjectHubOpen(true)} className="mt-8 px-8 py-3.5 bg-slate-900 text-white rounded-2xl font-black text-xs uppercase tracking-widest shadow-xl">LAUNCH HUB</button>
          </div>
        );
      default:
        return <div className="text-center p-20 opacity-40 uppercase font-black text-xs tracking-widest">Module Offline</div>;
    }
  };

  if (!session) {
    return <AuthPage onAuthComplete={setSession} />;
  }

  if (session.role === 'client') {
    return <ClientDashboard user={session} projects={projects} onLogout={handleLogout} />;
  }

  return (
    <div className="flex h-screen relative overflow-hidden bg-slate-50 text-slate-900">
      <style>{`
        @keyframes spin-slow { from { transform: rotate(0deg); } to { transform: rotate(360deg); } }
        .animate-spin-slow { animation: spin-slow 12s linear infinite; }
        .custom-dashboard-scrollbar::-webkit-scrollbar { width: 5px; }
        .custom-dashboard-scrollbar::-webkit-scrollbar-track { background: transparent; }
        .custom-dashboard-scrollbar::-webkit-scrollbar-thumb { background: #cbd5e1; border-radius: 10px; }
      `}</style>

      <AdminSidePanel isOpen={isAdminPanelOpen} onClose={() => setIsAdminPanelOpen(false)} adminName={adminName} adminPhoto={adminPhoto} onUpdate={handleUpdateAdmin} />
      <ProjectHub isOpen={isProjectHubOpen} onClose={() => setIsProjectHubOpen(false)} projects={projects} onUpdateProjects={setProjects} />

      <SnowEffect />
      
      {/* Mobile Sidebar Overlay */}
      {isSidebarOpen && (
        <div 
          className="fixed inset-0 bg-black/20 backdrop-blur-sm z-40 lg:hidden"
          onClick={() => setIsSidebarOpen(false)}
        />
      )}

      {/* Sidebar with responsive positioning */}
      <div className={`fixed inset-y-0 left-0 transform ${isSidebarOpen ? 'translate-x-0' : '-translate-x-full'} lg:relative lg:translate-x-0 transition-transform duration-300 ease-in-out z-50`}>
        <Sidebar 
          adminName={adminName} 
          activeTab={activeTab} 
          onTabChange={(tab) => {
            setActiveTab(tab);
            if (window.innerWidth < 1024) setIsSidebarOpen(false);
          }} 
          onLogout={handleLogout} 
        />
      </div>

      <main className="flex-1 flex flex-col relative z-10 overflow-y-auto overflow-x-hidden h-full custom-dashboard-scrollbar">
        <Header 
          adminName={adminName} 
          adminPhoto={adminPhoto} 
          onProfileClick={() => setIsAdminPanelOpen(true)} 
          onToggleSidebar={() => setIsSidebarOpen(!isSidebarOpen)}
          isSidebarOpen={isSidebarOpen}
        />

        <div className="p-4 md:p-8 space-y-6 md:space-y-8 max-w-[1600px] mx-auto w-full">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <div>
              <p className="text-[9px] text-blue-600 font-black uppercase tracking-[0.3em] mb-1">Executive Console</p>
              <h2 className="text-2xl md:text-3xl font-black text-slate-900 tracking-tighter uppercase">{activeTab} Control</h2>
            </div>
            <div className="flex items-center gap-4 md:gap-6 px-4 md:px-6 py-3 bg-white/60 backdrop-blur-xl border border-slate-200 shadow-lg rounded-[1.5rem] self-start sm:self-auto">
               <div className="flex flex-col">
                  <span className="text-[9px] text-slate-400 font-bold uppercase">Active Nodes</span>
                  <span className="text-lg font-black text-slate-900 tabular-nums">{activeUsers.toLocaleString()}</span>
               </div>
               <div className="h-8 w-px bg-slate-200"></div>
               <div className="flex flex-col">
                  <span className="text-[9px] text-slate-400 font-bold uppercase">Admin Status</span>
                  <span className="text-[10px] font-black text-blue-600 tracking-tight uppercase">Master Secure</span>
               </div>
            </div>
          </div>

          <div className="min-h-[70vh]">
            {renderAdminContent()}
          </div>
        </div>
      </main>
    </div>
  );
};

export default App;
