
import React from 'react';
import { Bell, Search, ShoppingBag, Menu, Hexagon, X } from 'lucide-react';

interface HeaderProps {
  adminName: string;
  adminPhoto: string;
  onProfileClick: () => void;
  onToggleSidebar?: () => void;
  isSidebarOpen?: boolean;
}

const Header: React.FC<HeaderProps> = ({ adminName, adminPhoto, onProfileClick, onToggleSidebar, isSidebarOpen }) => {
  return (
    <header className="h-16 flex items-center justify-between px-4 md:px-8 bg-white/60 z-30 sticky top-0 backdrop-blur-md border-b border-slate-200/50">
      <div className="flex items-center gap-3 md:gap-4">
        {onToggleSidebar && (
          <button 
            onClick={onToggleSidebar}
            className="p-2 md:hidden bg-slate-100 rounded-xl text-slate-600 hover:bg-slate-200 transition-colors"
          >
            {isSidebarOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        )}
        <div className="flex items-center gap-2 bg-slate-900 text-white px-3 py-1.5 rounded-lg shadow-lg group cursor-pointer hover:bg-blue-600 transition-all duration-300 shrink-0">
          <Hexagon className="text-blue-400 group-hover:text-white group-hover:rotate-90 transition-all duration-500" size={16} fill="currentColor" fillOpacity={0.2} />
          <span className="text-xs font-black tracking-tighter">AHM_Group</span>
        </div>
      </div>

      <div className="flex items-center gap-4 md:gap-6">
        <div className="relative group hidden lg:block">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={16} />
          <input 
            type="text" 
            placeholder="Search AHM Network..." 
            className="bg-slate-100 border border-slate-200 rounded-full py-1.5 pl-9 pr-4 text-sm text-slate-700 focus:outline-none focus:ring-2 focus:ring-blue-500/50 w-48 xl:w-64 transition-all focus:bg-white"
          />
        </div>

        <div className="flex items-center gap-2 md:gap-4 text-slate-500">
          <button className="p-2 hover:bg-slate-100 rounded-full transition-colors relative">
            <Bell size={18} />
            <span className="absolute top-2 right-2 w-1.5 h-1.5 bg-blue-500 rounded-full border border-white animate-pulse"></span>
          </button>
          <button className="p-2 hover:bg-slate-100 rounded-full transition-colors">
            <ShoppingBag size={18} />
          </button>
        </div>

        <div className="flex items-center gap-2 md:gap-3 pl-4 border-l border-slate-200 group cursor-pointer" onClick={onProfileClick}>
          <div className="text-right hidden sm:block">
            <p className="text-xs font-black text-slate-800 group-hover:text-blue-600 transition-colors">{adminName}</p>
            <p className="text-[9px] text-blue-600 font-bold flex items-center justify-end gap-1 uppercase tracking-tighter">
              <span className="w-1 h-1 bg-blue-500 rounded-full animate-ping"></span> Admin
            </p>
          </div>
          <div className="w-8 h-8 md:w-10 md:h-10 rounded-full bg-slate-200 overflow-hidden border-2 border-blue-100 shadow-md group-hover:border-blue-400 transition-all active:scale-90">
            <img 
              src={adminPhoto} 
              alt={adminName} 
              className="w-full h-full object-cover" 
            />
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;
