
import React, { useState } from 'react';
import { X, Camera, Save, Activity, Shield, MapPin, Globe, Clock, Settings, Bell, Lock, UserCheck } from 'lucide-react';

interface AdminSidePanelProps {
  isOpen: boolean;
  onClose: () => void;
  adminName: string;
  adminPhoto: string;
  onUpdate: (name: string, photo: string) => void;
}

const AdminSidePanel: React.FC<AdminSidePanelProps> = ({ isOpen, onClose, adminName, adminPhoto, onUpdate }) => {
  const [newName, setNewName] = useState(adminName);
  const [newPhoto, setNewPhoto] = useState(adminPhoto);

  const handleSave = () => {
    onUpdate(newName, newPhoto);
    onClose();
  };

  const activities = [
    { id: 1, type: 'Sync', desc: 'Synchronized AHM_Group Cloud Nodes', time: '10 mins ago', icon: <Globe size={14} className="text-blue-500" /> },
    { id: 2, type: 'Security', desc: 'Approved Level 7 Biometric Access', time: '2 hours ago', icon: <Shield size={14} className="text-purple-500" /> },
    { id: 3, type: 'System', desc: 'Updated Master Admin Protocols', time: 'Yesterday', icon: <Activity size={14} className="text-cyan-500" /> },
    { id: 4, type: 'Auth', desc: 'Login from new IP: 192.168.1.104', time: '4 hours ago', icon: <Lock size={14} className="text-amber-500" /> },
    { id: 5, type: 'Update', desc: 'Changed global API throttling', time: '6 hours ago', icon: <Settings size={14} className="text-slate-500" /> },
    { id: 6, type: 'User', desc: 'Promoted user "Sarah J" to Lead', time: '8 hours ago', icon: <UserCheck size={14} className="text-green-500" /> },
  ];

  return (
    <>
      {/* Backdrop */}
      <div 
        className={`fixed inset-0 z-[100] bg-slate-900/20 backdrop-blur-sm transition-opacity duration-300 ${isOpen ? 'opacity-100' : 'opacity-0 pointer-events-none'}`}
        onClick={onClose}
      />
      
      {/* Side Panel Drawer */}
      <div 
        className={`fixed top-0 right-0 h-full w-full max-w-md bg-white z-[101] shadow-2xl border-l border-slate-200 transform transition-transform duration-500 ease-out flex flex-col ${isOpen ? 'translate-x-0' : 'translate-x-full'}`}
      >
        {/* Fixed Header */}
        <div className="p-6 border-b border-slate-100 flex items-center justify-between bg-white/80 backdrop-blur-md sticky top-0 z-10">
          <div className="flex items-center gap-3">
            <div className="p-2 bg-blue-50 rounded-lg text-blue-600">
              <Settings size={20} />
            </div>
            <div>
              <h2 className="text-lg font-black text-slate-900 tracking-tight">Admin Console</h2>
              <p className="text-[10px] text-slate-400 font-bold uppercase tracking-widest">Control Center • AHM_Group</p>
            </div>
          </div>
          <button 
            onClick={onClose}
            className="p-2 hover:bg-slate-100 rounded-xl text-slate-400 hover:text-slate-900 transition-all active:scale-90"
          >
            <X size={24} />
          </button>
        </div>

        {/* Scrollable Content Area */}
        <div className="flex-1 overflow-y-auto custom-dashboard-scrollbar p-8 space-y-10">
          {/* Profile Identity Section */}
          <section className="flex flex-col items-center text-center">
            <div className="relative group mb-6">
              {/* GIF Identity Circle */}
              <div className="w-32 h-32 rounded-[2rem] overflow-hidden border-4 border-white shadow-2xl ring-4 ring-blue-500/5 bg-slate-950 transform transition-transform group-hover:scale-105 duration-500">
                <img 
                  src="https://media.giphy.com/media/v1.Y2lkPTc5MGI3NjExNHJndXljNnB5eGt6eXh6eXh6eXh6eXh6eXh6eXh6eXh6eXh6eCZlcD12MV9pbnRlcm5hbF9naWZfYnlfaWQmY3Q9Zw/3o7TKMGpxV3LxlH6EM/giphy.gif" 
                  alt="Admin Identity GIF" 
                  className="w-full h-full object-cover mix-blend-screen scale-150"
                />
              </div>
              <label className="absolute -bottom-2 -right-2 p-3 bg-slate-900 text-white rounded-2xl shadow-xl cursor-pointer hover:bg-blue-600 transition-all active:scale-90">
                <Camera size={18} />
                <input 
                  type="text" 
                  className="hidden"
                  onChange={(e) => setNewPhoto(e.target.value)}
                />
              </label>
            </div>
            
            <div className="w-full">
              <input 
                type="text" 
                value={newName}
                onChange={(e) => setNewName(e.target.value)}
                className="text-2xl font-black text-slate-900 text-center w-full focus:outline-none focus:ring-4 focus:ring-blue-500/10 rounded-2xl py-2 px-4 border border-transparent hover:border-slate-100 transition-all"
                placeholder="Admin Name"
              />
              <div className="flex items-center justify-center gap-2 mt-2">
                <span className="h-2 w-2 bg-green-500 rounded-full animate-ping"></span>
                <span className="text-[10px] text-blue-600 font-black uppercase tracking-[0.2em]">Master Admin Synchronized</span>
              </div>
            </div>
          </section>

          {/* Quick Stats Grid */}
          <div className="grid grid-cols-2 gap-4">
            <div className="bg-slate-50 rounded-2xl p-4 border border-slate-100">
              <MapPin size={14} className="text-slate-400 mb-2" />
              <p className="text-[10px] text-slate-500 font-bold uppercase">Location</p>
              <p className="text-xs font-black text-slate-900">London, UK</p>
            </div>
            <div className="bg-slate-50 rounded-2xl p-4 border border-slate-100">
              <Clock size={14} className="text-slate-400 mb-2" />
              <p className="text-[10px] text-slate-500 font-bold uppercase">Uptime</p>
              <p className="text-xs font-black text-slate-900">1,420 Hours</p>
            </div>
          </div>

          {/* Activity Log */}
          <section>
            <div className="flex items-center justify-between mb-6">
              <h3 className="text-[10px] text-slate-400 uppercase font-black tracking-widest flex items-center gap-2">
                <Activity size={14} /> Global Admin Activity
              </h3>
              <button className="text-[10px] text-blue-600 font-bold hover:underline">View All</button>
            </div>
            <div className="space-y-4">
              {activities.map(act => (
                <div key={act.id} className="flex gap-4 group cursor-pointer">
                  <div className="relative">
                    <div className="w-8 h-8 rounded-xl bg-slate-50 border border-slate-100 flex items-center justify-center group-hover:bg-blue-50 transition-colors">
                      {act.icon}
                    </div>
                    {act.id !== activities.length && <div className="absolute top-8 left-1/2 -translate-x-1/2 w-px h-6 bg-slate-100" />}
                  </div>
                  <div className="flex-1">
                    <p className="text-xs font-bold text-slate-800 group-hover:text-blue-600 transition-colors leading-tight">{act.desc}</p>
                    <p className="text-[10px] text-slate-400 font-medium mt-1">{act.time}</p>
                  </div>
                </div>
              ))}
            </div>
          </section>

          {/* Settings / Links */}
          <section className="space-y-4 pt-4 border-t border-slate-100">
             <div className="text-left">
               <label className="text-[10px] text-slate-400 font-bold uppercase ml-2">Update Avatar (GIF Link)</label>
               <input 
                 type="text" 
                 value={newPhoto}
                 onChange={(e) => setNewPhoto(e.target.value)}
                 className="w-full mt-1 bg-slate-50 border border-slate-200 rounded-2xl px-4 py-3 text-xs text-slate-600 focus:outline-none focus:ring-4 focus:ring-blue-500/10 transition-all"
                 placeholder="Enter GIF URL..."
               />
             </div>
             <div className="flex items-center justify-between p-4 bg-slate-50 rounded-2xl border border-slate-100 hover:border-blue-200 transition-colors cursor-pointer group">
               <div className="flex items-center gap-3">
                 <Bell size={18} className="text-slate-400 group-hover:text-blue-500" />
                 <span className="text-xs font-bold text-slate-700">Notification Preferences</span>
               </div>
               <div className="w-8 h-4 bg-blue-600 rounded-full relative">
                 <div className="absolute right-1 top-1 w-2 h-2 bg-white rounded-full"></div>
               </div>
             </div>
          </section>
        </div>

        {/* Fixed Footer */}
        <div className="p-6 border-t border-slate-100 bg-white/80 backdrop-blur-md sticky bottom-0 z-10">
          <button 
            onClick={handleSave}
            className="w-full py-4 bg-slate-900 hover:bg-blue-600 text-white rounded-2xl font-black text-sm transition-all shadow-xl shadow-slate-900/10 active:scale-[0.98] flex items-center justify-center gap-2"
          >
            <Save size={18} /> COMMIT GLOBAL CHANGES
          </button>
        </div>
      </div>
    </>
  );
};

export default AdminSidePanel;
