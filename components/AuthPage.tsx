
import React, { useState } from 'react';
import { Shield, Lock, Mail, ChevronRight, Cpu, Key, Fingerprint, Sparkles, UserPlus, LogIn, Database, Smartphone, ShieldCheck, Wifi, Server, Activity } from 'lucide-react';
import { UserSession, UserRole } from '../types';

interface AuthPageProps {
  onAuthComplete: (session: UserSession) => void;
}

const AuthPage: React.FC<AuthPageProps> = ({ onAuthComplete }) => {
  const [mode, setMode] = useState<'login' | 'register'>('login');
  const [role, setRole] = useState<UserRole>('client');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [otp, setOtp] = useState(['', '', '', '', '', '']);
  const [step, setStep] = useState<'form' | 'handshake' | 'otp'>('form');
  const [loading, setLoading] = useState(false);
  const [statusText, setStatusText] = useState('');
  const [apiKey, setApiKey] = useState('AHM-KEY-PENDING');

  const handleAuth = (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setStatusText('Contacting AHM Central Node...');

    setTimeout(() => {
      setStep('handshake');
      setLoading(false);
      startHandshake();
    }, 800);
  };

  const startHandshake = () => {
    const sequence = [
      { text: 'Locating Gateway...', key: 'AHM-INIT-V4' },
      { text: 'Establishing TLS 1.3 Handshake...', key: 'AHM-INIT-V4' },
      { text: 'Injecting Prof. API Key: AHM-K8X-9122-ZRT', key: 'AHM-K8X-9122-ZRT' },
      { text: 'Verifying RSA-4096 Signatures...', key: 'AHM-K8X-9122-ZRT' },
      { text: 'Handshake Success. Awaiting MFA...', key: 'AHM-K8X-9122-ZRT' }
    ];

    let i = 0;
    const interval = setInterval(() => {
      if (i < sequence.length) {
        setStatusText(sequence[i].text);
        setApiKey(sequence[i].key);
        i++;
      } else {
        clearInterval(interval);
        setStep('otp');
      }
    }, 700);
  };

  const verifyOtp = () => {
    setLoading(true);
    setStatusText('Validating Session Token...');
    setTimeout(() => {
      if (role === 'admin') {
        if (email === 'admin@ahm.com' && password === 'admin123') {
          onAuthComplete({
            email,
            role: 'admin',
            name: 'Altaf Hussain',
            photo: 'https://media.giphy.com/media/v1.Y2lkPTc5MGI3NjExNHJndXljNnB5eGt6eXh6eXh6eXh6eXh6eXh6eXh6eXh6eXh6eCZlcD12MV9pbnRlcm5hbF9naWZfYnlfaWQmY3Q9Zw/3o7TKMGpxV3LxlH6EM/giphy.gif'
          });
        } else {
          alert("Handshake Failure: Credentials do not match Master Node records.");
          setLoading(false);
          setStep('form');
        }
      } else {
        onAuthComplete({
          email: email || 'client@gmail.com',
          role: 'client',
          name: email.split('@')[0] || 'Client User',
          photo: `https://i.pravatar.cc/150?u=${email}`
        });
      }
    }, 1500);
  };

  return (
    <div className="fixed inset-0 z-[300] bg-slate-950 overflow-y-auto scroll-smooth">
      {/* Immersive Background Snow/Cyber Mix */}
      <div className="fixed inset-0 pointer-events-none overflow-hidden">
        <div className="absolute top-[-15%] left-[-15%] w-[60%] h-[60%] bg-blue-600 rounded-full blur-[180px] opacity-20 animate-pulse"></div>
        <div className="absolute bottom-[-15%] right-[-15%] w-[60%] h-[60%] bg-indigo-700 rounded-full blur-[180px] opacity-20 animate-pulse" style={{ animationDelay: '3s' }}></div>
      </div>

      <div className="relative z-10 min-h-full w-full flex flex-col items-center justify-center p-4 py-12 md:p-8">
        <div className="w-full max-w-lg animate-in fade-in zoom-in-95 duration-700">
          
          {/* BRANDING: AHM_Group paired with GIF image */}
          <div className="flex flex-col items-center mb-10">
            <div className="relative group mb-6">
              {/* Pulsing Aura */}
              <div className="absolute inset-0 bg-blue-500 rounded-[3rem] blur-3xl opacity-20 group-hover:opacity-40 transition-opacity duration-1000"></div>
              
              {/* The GIF Image Logo */}
              <div className="relative w-28 h-28 md:w-36 md:h-36 bg-slate-900/90 backdrop-blur-2xl border border-white/20 rounded-[2.5rem] flex items-center justify-center overflow-hidden shadow-[0_0_80px_rgba(37,99,235,0.4)] transition-all duration-700 hover:shadow-blue-500/60 hover:scale-105">
                <img 
                  src="https://media.giphy.com/media/v1.Y2lkPTc5MGI3NjExNHJndXljNnB5eGt6eXh6eXh6eXh6eXh6eXh6eXh6eXh6eXh6eCZlcD12MV9pbnRlcm5hbF9naWZfYnlfaWQmY3Q9Zw/3o7TKMGpxV3LxlH6EM/giphy.gif" 
                  alt="AHM_Group Cyber Neural GIF" 
                  className="w-full h-full object-cover mix-blend-screen opacity-90 scale-150 transform transition-transform duration-[3s] group-hover:rotate-[360deg]"
                />
                {/* Visual Scanning Line */}
                <div className="absolute top-0 left-0 w-full h-[2px] bg-blue-500/50 shadow-[0_0_15px_rgba(59,130,246,1)] animate-[scan_4s_linear_infinite]"></div>
              </div>
            </div>
            
            {/* The AHM_Group Text Name */}
            <div className="text-center">
              <h1 className="text-4xl md:text-5xl font-black text-white tracking-tighter uppercase mb-1 drop-shadow-2xl">
                AHM<span className="text-blue-500">_Group</span>
              </h1>
              <div className="flex items-center justify-center gap-4">
                <div className="h-[2px] w-12 bg-gradient-to-r from-transparent to-blue-500/40"></div>
                <p className="text-blue-400 text-[10px] font-black uppercase tracking-[0.5em] opacity-80">Master Admin Portal</p>
                <div className="h-[2px] w-12 bg-gradient-to-l from-transparent to-blue-500/40"></div>
              </div>
            </div>
          </div>

          <style>{`
            @keyframes scan {
              0% { transform: translateY(-20px); }
              50% { transform: translateY(140px); }
              100% { transform: translateY(-20px); }
            }
          `}</style>

          {step === 'form' && (
            <div className="bg-slate-900/50 backdrop-blur-3xl border border-white/10 p-6 md:p-10 rounded-[2.5rem] md:rounded-[3.5rem] shadow-2xl relative">
              {/* Role Selection Tabs */}
              <div className="flex p-1.5 bg-black/40 rounded-2xl mb-8 border border-white/5">
                <button 
                  onClick={() => setRole('client')}
                  className={`flex-1 py-3 rounded-xl text-[10px] font-black uppercase tracking-widest transition-all ${role === 'client' ? 'bg-blue-600 text-white shadow-lg shadow-blue-600/20' : 'text-slate-500 hover:text-slate-300'}`}
                >
                  Client Access
                </button>
                <button 
                  onClick={() => setRole('admin')}
                  className={`flex-1 py-3 rounded-xl text-[10px] font-black uppercase tracking-widest transition-all ${role === 'admin' ? 'bg-indigo-600 text-white shadow-lg shadow-indigo-600/20' : 'text-slate-500 hover:text-slate-300'}`}
                >
                  Admin Access
                </button>
              </div>

              {role === 'admin' && (
                <div className="mb-6 p-5 bg-indigo-950/40 border border-indigo-500/30 rounded-3xl animate-in slide-in-from-top-4 duration-500">
                  <p className="text-[10px] text-indigo-400 font-black uppercase tracking-widest mb-3 flex items-center gap-2">
                    <Key size={12} /> Root Security Handshake
                  </p>
                  <div className="grid grid-cols-2 gap-3 text-[11px]">
                    <div className="bg-black/30 p-2.5 rounded-xl border border-white/5">
                      <span className="text-slate-500 block mb-1">USER_ID</span>
                      <span className="text-slate-200 font-mono">admin@ahm.com</span>
                    </div>
                    <div className="bg-black/30 p-2.5 rounded-xl border border-white/5">
                      <span className="text-slate-500 block mb-1">PASS_KEY</span>
                      <span className="text-slate-200 font-mono">admin123</span>
                    </div>
                  </div>
                </div>
              )}

              <form onSubmit={handleAuth} className="space-y-6">
                <div className="space-y-2">
                  <label className="text-[10px] text-slate-500 font-black uppercase ml-2 tracking-widest">Gmail Authentication Node</label>
                  <div className="relative group">
                    <Mail className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-500 group-focus-within:text-blue-400 transition-colors" size={18} />
                    <input 
                      type="email" 
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      className="w-full bg-black/40 border border-white/10 rounded-2xl py-4.5 pl-12 pr-4 text-white placeholder:text-slate-700 focus:outline-none focus:ring-2 focus:ring-blue-500/50 transition-all text-sm"
                      placeholder="identity@gmail.com"
                    />
                  </div>
                </div>

                {(role === 'admin' || mode === 'register') && (
                  <div className="space-y-2 animate-in slide-in-from-top-4">
                    <label className="text-[10px] text-slate-500 font-black uppercase ml-2 tracking-widest">Encrypted Auth Protocol</label>
                    <div className="relative group">
                      <Lock className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-500 group-focus-within:text-indigo-400 transition-colors" size={18} />
                      <input 
                        type="password" 
                        required
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        className="w-full bg-black/40 border border-white/10 rounded-2xl py-4.5 pl-12 pr-4 text-white placeholder:text-slate-700 focus:outline-none focus:ring-2 focus:ring-indigo-500/50 transition-all text-sm"
                        placeholder="••••••••"
                      />
                    </div>
                  </div>
                )}

                <button 
                  type="submit"
                  disabled={loading}
                  className="w-full py-5 bg-white hover:bg-blue-600 hover:text-white text-slate-900 rounded-2xl font-black text-sm tracking-widest uppercase transition-all shadow-2xl active:scale-95 flex items-center justify-center gap-3"
                >
                  {loading ? <Cpu className="animate-spin" size={20} /> : (
                    <>
                      {mode === 'login' ? 'INITIALIZE SYNC' : 'REGISTER NODE'}
                      <ChevronRight size={20} />
                    </>
                  )}
                </button>
              </form>

              <div className="mt-10 text-center border-t border-white/5 pt-6">
                <button 
                  onClick={() => setMode(mode === 'login' ? 'register' : 'login')}
                  className="text-[10px] text-slate-500 font-black uppercase tracking-widest hover:text-white transition-colors"
                >
                  {mode === 'login' ? 'New Entity? Provision AHM Account' : 'Return to Core Authentication'}
                </button>
              </div>
            </div>
          )}

          {step === 'handshake' && (
            <div className="bg-slate-900/50 backdrop-blur-3xl border border-white/10 p-10 rounded-[3.5rem] shadow-2xl text-center animate-in fade-in zoom-in-95">
               <div className="w-24 h-24 mx-auto mb-8 bg-blue-600/10 rounded-full flex items-center justify-center relative shadow-[0_0_40px_rgba(37,99,235,0.2)]">
                  <Server size={40} className="text-blue-500 animate-pulse" />
                  <div className="absolute inset-0 border-4 border-blue-500 border-t-transparent rounded-full animate-spin"></div>
               </div>
               <h2 className="text-2xl font-black text-white uppercase tracking-tighter mb-4">Establishing API Hook</h2>
               <div className="space-y-4 mb-8">
                  <div className="bg-black/40 rounded-2xl p-5 border border-white/5 flex items-center justify-between font-mono text-xs shadow-inner">
                     <span className="text-slate-500 font-bold">PROTO_ID:</span>
                     <span className="text-blue-400 font-black">{apiKey}</span>
                  </div>
                  <p className="text-[10px] text-slate-400 font-black uppercase tracking-[0.3em] animate-pulse">{statusText}</p>
               </div>
               <div className="flex justify-center gap-2">
                  <div className="w-2 h-2 bg-blue-600 rounded-full animate-bounce shadow-[0_0_10px_rgba(37,99,235,1)]"></div>
                  <div className="w-2 h-2 bg-blue-600 rounded-full animate-bounce shadow-[0_0_10px_rgba(37,99,235,1)]" style={{animationDelay: '0.2s'}}></div>
                  <div className="w-2 h-2 bg-blue-600 rounded-full animate-bounce shadow-[0_0_10px_rgba(37,99,235,1)]" style={{animationDelay: '0.4s'}}></div>
               </div>
            </div>
          )}

          {step === 'otp' && (
            <div className="bg-slate-900/50 backdrop-blur-3xl border border-white/10 p-6 md:p-10 rounded-[2.5rem] md:rounded-[3.5rem] shadow-2xl text-center animate-in slide-in-from-right-10 duration-700">
               <div className="flex justify-center mb-10">
                  <div className="w-20 h-32 bg-slate-950 border-4 border-slate-900 rounded-[2rem] relative p-1 shadow-[0_0_50px_rgba(0,0,0,1)] overflow-hidden">
                     <div className="w-10 h-1.5 bg-slate-800 mx-auto rounded-full mb-3 mt-1"></div>
                     <div className="space-y-2 px-2">
                        <div className="w-full h-2 bg-blue-500/20 rounded-full animate-pulse"></div>
                        <div className="w-full h-2 bg-blue-500/40 rounded-full animate-pulse" style={{animationDelay: '0.2s'}}></div>
                        <div className="w-full h-2 bg-blue-500/60 rounded-full animate-pulse" style={{animationDelay: '0.4s'}}></div>
                     </div>
                     <div className="absolute bottom-4 left-1/2 -translate-x-1/2">
                        <Smartphone size={16} className="text-blue-500 opacity-50" />
                     </div>
                     <div className="absolute inset-0 bg-blue-500/5 pointer-events-none"></div>
                  </div>
               </div>

               <h2 className="text-2xl font-black text-white uppercase tracking-tighter mb-2">BIOMETRIC MFA</h2>
               <p className="text-slate-500 text-xs font-bold leading-relaxed mb-10 max-w-[280px] mx-auto">
                 Sync Hook <span className="text-blue-400 font-black">{apiKey}</span> ready.<br/>
                 Enter the secure code from your device.
               </p>

               <div className="flex gap-3 justify-center mb-12 overflow-x-auto py-2">
                  {otp.map((digit, i) => (
                    <input
                      key={i}
                      type="text"
                      maxLength={1}
                      value={digit}
                      onChange={(e) => {
                        const newOtp = [...otp];
                        newOtp[i] = e.target.value;
                        setOtp(newOtp);
                        if (e.target.value && i < 5) {
                          const next = e.target.nextSibling as HTMLInputElement;
                          if (next) next.focus();
                        }
                      }}
                      className="w-11 h-16 md:w-14 md:h-20 bg-black border border-white/10 rounded-2xl text-center text-2xl font-black text-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-500/50 shadow-2xl shadow-blue-500/5 transition-all"
                    />
                  ))}
               </div>

               <div className="grid grid-cols-2 gap-4 mb-10">
                  <div className="bg-blue-950/20 border border-blue-500/10 p-4 rounded-[1.5rem] flex items-center gap-3 text-left">
                    <Wifi size={18} className="text-blue-400" />
                    <div>
                       <p className="text-[8px] text-slate-500 font-black uppercase tracking-widest">Network</p>
                       <p className="text-[10px] text-slate-300 font-black uppercase">Active</p>
                    </div>
                  </div>
                  <div className="bg-indigo-950/20 border border-indigo-500/10 p-4 rounded-[1.5rem] flex items-center gap-3 text-left">
                    <ShieldCheck size={18} className="text-indigo-400" />
                    <div>
                       <p className="text-[8px] text-slate-500 font-black uppercase tracking-widest">Tunnel</p>
                       <p className="text-[10px] text-slate-300 font-black uppercase">AES-256</p>
                    </div>
                  </div>
               </div>

               <button 
                 onClick={verifyOtp}
                 disabled={loading}
                 className="w-full py-5 bg-blue-600 hover:bg-blue-500 text-white rounded-2xl font-black text-sm tracking-widest uppercase transition-all shadow-xl shadow-blue-600/30 active:scale-95 flex flex-col items-center justify-center"
               >
                 {loading ? <Cpu className="animate-spin" size={20} /> : (
                   <div className="flex items-center gap-3">
                     VALIDATE SYNC <Fingerprint size={20} />
                   </div>
                 )}
               </button>

               <button 
                onClick={() => setStep('form')}
                className="mt-8 text-[10px] text-slate-600 font-black uppercase tracking-widest hover:text-white transition-colors"
               >
                 Abort Session Handshake
               </button>
            </div>
          )}

          <div className="mt-16 flex justify-center items-center gap-4 opacity-30">
            <div className="h-px w-8 bg-slate-500"></div>
            <Sparkles size={16} className="text-blue-500" />
            <span className="text-[10px] font-black text-slate-500 uppercase tracking-[0.4em]">Proprietary AHM_Group Security</span>
            <div className="h-px w-8 bg-slate-500"></div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AuthPage;
