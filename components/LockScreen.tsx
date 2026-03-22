
import React, { useState } from 'react';
import { Lock, Cpu, ShieldCheck, Zap, ArrowRight } from 'lucide-react';

interface LockScreenProps {
  onLogin: () => void;
  adminName: string;
  adminPhoto: string;
}

const LockScreen: React.FC<LockScreenProps> = ({ onLogin, adminName, adminPhoto }) => {
  const [isLoggingIn, setIsLoggingIn] = useState(false);

  const handleLogin = () => {
    setIsLoggingIn(true);
    setTimeout(() => {
      onLogin();
    }, 1500);
  };

  return (
    <div className="fixed inset-0 z-[200] flex items-center justify-center overflow-hidden bg-slate-950">
      {/* Background visual effects */}
      <div className="absolute inset-0 opacity-20 pointer-events-none">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-blue-600 rounded-full blur-[200px] animate-pulse"></div>
        <div className="absolute top-0 right-0 w-[400px] h-[400px] bg-purple-600 rounded-full blur-[150px]"></div>
      </div>

      <div className="relative z-10 w-full max-w-md p-8 text-center animate-in fade-in zoom-in-95 duration-700">
        <div className="mb-10 flex justify-center">
          <div className="relative">
            <div className="w-24 h-24 bg-gradient-to-br from-blue-600 to-indigo-800 rounded-3xl flex items-center justify-center text-white shadow-[0_0_50px_rgba(37,99,235,0.4)] animate-bounce duration-[2000ms]">
              <Lock size={40} />
            </div>
            <div className="absolute -top-2 -right-2 bg-green-500 w-6 h-6 rounded-full border-4 border-slate-950 animate-pulse"></div>
          </div>
        </div>

        <h1 className="text-4xl font-black text-white tracking-tighter mb-2 uppercase">TERMINAL LOCKED</h1>
        <p className="text-slate-500 text-xs font-bold uppercase tracking-[0.3em] mb-12">AHM_Group Secure Access Protocol</p>

        <div className="bg-slate-900/50 backdrop-blur-xl border border-white/5 rounded-[2.5rem] p-8 mb-8">
          <div className="flex flex-col items-center gap-4 mb-8">
            <div className="w-20 h-20 rounded-2xl overflow-hidden border-2 border-blue-500/30 shadow-2xl">
              <img src={adminPhoto} alt={adminName} className="w-full h-full object-cover grayscale brightness-75 hover:grayscale-0 transition-all duration-700" />
            </div>
            <div className="text-center">
              <p className="text-[10px] text-blue-500 font-black uppercase tracking-widest">Master Administrator</p>
              <h3 className="text-xl font-bold text-slate-200">{adminName}</h3>
            </div>
          </div>

          <button 
            onClick={handleLogin}
            disabled={isLoggingIn}
            className={`w-full py-4 rounded-2xl font-black text-sm tracking-widest uppercase transition-all flex items-center justify-center gap-3 overflow-hidden group relative ${
              isLoggingIn 
                ? 'bg-blue-600/20 text-blue-400 border border-blue-500/30' 
                : 'bg-white text-slate-900 hover:bg-blue-600 hover:text-white shadow-xl shadow-blue-500/10 active:scale-95'
            }`}
          >
            {isLoggingIn ? (
              <>
                <Cpu size={18} className="animate-spin" />
                AUTHENTICATING...
              </>
            ) : (
              <>
                RE-INITIALIZE CORE
                <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
              </>
            )}
          </button>
        </div>

        <div className="grid grid-cols-3 gap-4">
          <div className="flex flex-col items-center gap-2 opacity-40">
            <ShieldCheck size={20} className="text-blue-500" />
            <span className="text-[8px] font-black text-slate-400 uppercase">Encrypted</span>
          </div>
          <div className="flex flex-col items-center gap-2 opacity-40">
            <Zap size={20} className="text-blue-500" />
            <span className="text-[8px] font-black text-slate-400 uppercase">Live Sync</span>
          </div>
          <div className="flex flex-col items-center gap-2 opacity-40">
            <Cpu size={20} className="text-blue-500" />
            <span className="text-[8px] font-black text-slate-400 uppercase">Level 9</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default LockScreen;
