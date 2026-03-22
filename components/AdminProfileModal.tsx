
import React, { useState } from 'react';
import { X, Camera, Save, Activity, Shield, MapPin, Globe, Clock } from 'lucide-react';

interface AdminProfileModalProps {
  isOpen: boolean;
  onClose: () => void;
  adminName: string;
  adminPhoto: string;
  onUpdate: (name: string, photo: string) => void;
}

const AdminProfileModal: React.FC<AdminProfileModalProps> = ({ isOpen, onClose, adminName, adminPhoto, onUpdate }) => {
  const [newName, setNewName] = useState(adminName);
  const [newPhoto, setNewPhoto] = useState(adminPhoto);

  if (!isOpen) return null;

  const handleSave = () => {
    onUpdate(newName, newPhoto);
    onClose();
  };

  const activities = [
    { id: 1, type: 'Sync', desc: 'Synchronized AHM_Group Cloud Nodes', time: '10 mins ago', icon: <Globe size={14} className="text-blue-500" /> },
    { id: 2, type: 'Security', desc: 'Approved Level 7 Biometric Access', time: '2 hours ago', icon: <Shield size={14} className="text-purple-500" /> },
    { id: 3, type: 'System', desc: 'Updated Master Admin Protocols', time: 'Yesterday', icon: <Activity size={14} className="text-cyan-500" /> },
  ];

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-slate-900/40 backdrop-blur-sm animate-in fade-in duration-300">
      <div className="bg-white w-full max-w-lg rounded-[2.5rem] shadow-2xl shadow-blue-500/10 overflow-hidden border border-slate-200 animate-in zoom-in-95 duration-300">
        
        {/* Header/Cover Area */}
        <div className="h-32 bg-gradient-to-r from-blue-600 via-indigo-600 to-purple-700 relative">
          <button 
            onClick={onClose}
            className="absolute top-6 right-6 p-2 bg-white/20 hover:bg-white/40 rounded-full text-white transition-colors"
          >
            <X size={20} />
          </button>
        </div>

        <div className="px-8 pb-10 relative">
          {/* Profile DP Section */}
          <div className="relative -mt-16 mb-6 flex justify-center">
            <div className="relative group">
              <div className="w-32 h-32 rounded-3xl overflow-hidden border-4 border-white shadow-xl bg-slate-100 ring-4 ring-blue-500/10">
                <img src={newPhoto} alt="Admin DP" className="w-full h-full object-cover scale-110" />
              </div>
              <label className="absolute bottom-1 right-1 p-2.5 bg-blue-600 text-white rounded-xl shadow-lg cursor-pointer hover:bg-blue-700 transition-all active:scale-90">
                <Camera size={18} />
                <input 
                  type="text" 
                  placeholder="Paste GIF URL here"
                  className="hidden"
                  onChange={(e) => setNewPhoto(e.target.value)}
                />
              </label>
            </div>
          </div>

          {/* Details Section */}
          <div className="text-center space-y-6">
            <div>
              <input 
                type="text" 
                value={newName}
                onChange={(e) => setNewName(e.target.value)}
                className="text-2xl font-black text-slate-900 text-center w-full focus:outline-none focus:ring-2 focus:ring-blue-500/20 rounded-xl py-1 px-4 border border-transparent hover:border-slate-100"
                placeholder="Enter Admin Name"
              />
              <p className="text-blue-600 font-bold text-[10px] uppercase tracking-[0.2em] mt-1">Master Administrator • AHM_Group</p>
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div className="bg-slate-50 rounded-2xl p-4 border border-slate-100 flex flex-col items-center gap-1">
                 <MapPin size={16} className="text-slate-400" />
                 <span className="text-[10px] font-bold text-slate-500 uppercase">Region</span>
                 <span className="text-xs font-black text-slate-800 tracking-tight">London, UK</span>
              </div>
              <div className="bg-slate-50 rounded-2xl p-4 border border-slate-100 flex flex-col items-center gap-1">
                 <Clock size={16} className="text-slate-400" />
                 <span className="text-[10px] font-bold text-slate-500 uppercase">Active For</span>
                 <span className="text-xs font-black text-slate-800 tracking-tight">142 Days</span>
              </div>
            </div>

            <div className="text-left">
              <p className="text-[10px] text-slate-400 uppercase font-black tracking-widest mb-4 flex items-center gap-2">
                <Activity size={12} /> Recent Activities
              </p>
              <div className="space-y-3">
                {activities.map(act => (
                  <div key={act.id} className="flex items-center justify-between py-2 px-3 hover:bg-slate-50 rounded-xl transition-colors border border-transparent hover:border-slate-100">
                    <div className="flex items-center gap-3">
                      <div className="p-1.5 bg-slate-100 rounded-lg">{act.icon}</div>
                      <span className="text-xs font-bold text-slate-700">{act.desc}</span>
                    </div>
                    <span className="text-[10px] text-slate-400 font-medium">{act.time}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Profile Edit Fields */}
            <div className="pt-4 space-y-3">
               <div className="text-left">
                 <label className="text-[10px] text-slate-400 font-bold uppercase ml-2">Update Profile GIF Link</label>
                 <input 
                   type="text" 
                   value={newPhoto}
                   onChange={(e) => setNewPhoto(e.target.value)}
                   className="w-full mt-1 bg-slate-50 border border-slate-200 rounded-xl px-4 py-2.5 text-xs text-slate-600 focus:outline-none focus:ring-2 focus:ring-blue-500/20"
                   placeholder="GIF/Image URL"
                 />
               </div>
            </div>

            <button 
              onClick={handleSave}
              className="w-full py-4 bg-slate-900 hover:bg-blue-600 text-white rounded-2xl font-black text-sm transition-all shadow-xl shadow-slate-900/10 active:scale-[0.98] flex items-center justify-center gap-2"
            >
              <Save size={18} /> SAVE CHANGES
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AdminProfileModal;
