
import React, { useState, useEffect, useRef } from 'react';
import { Terminal, X, Rocket, Cpu, ShieldCheck, Globe, CheckCircle2, AlertCircle } from 'lucide-react';

interface DeploymentConsoleProps {
  isOpen: boolean;
  onClose: () => void;
  nodeName: string;
}

const DeploymentConsole: React.FC<DeploymentConsoleProps> = ({ isOpen, onClose, nodeName }) => {
  const [logs, setLogs] = useState<string[]>([]);
  const [progress, setProgress] = useState(0);
  const [status, setStatus] = useState<'idle' | 'running' | 'success' | 'failed'>('idle');
  const scrollRef = useRef<HTMLDivElement>(null);

  const deploymentSteps = [
    { text: '[INIT] Initializing AHM_Group Deployment Engine...', delay: 500 },
    { text: '[AUTH] Validating Professional API Key: AHM-K8X-9122...', delay: 1000 },
    { text: '[SECURITY] Establishing RSA-4096 Secure Tunnel...', delay: 800 },
    { text: '[NETWORK] Pinging 48 Global Nodes...', delay: 1200 },
    { text: '[SYNC] Synchronizing Build Artifacts (v2.4.0)...', delay: 1500 },
    { text: '[DEPLOY] Pushing to London Central Cluster...', delay: 1000 },
    { text: '[DEPLOY] Pushing to Tokyo Edge Nodes...', delay: 800 },
    { text: '[DEPLOY] Pushing to NYC Distribution Layer...', delay: 900 },
    { text: '[VERIFY] Running Health Checks on Level 7 Biometrics...', delay: 1500 },
    { text: '[SUCCESS] Node Deployment Complete.', delay: 500 }
  ];

  useEffect(() => {
    if (isOpen && status === 'idle') {
      startDeployment();
    }
  }, [isOpen]);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [logs]);

  const startDeployment = async () => {
    setStatus('running');
    setLogs([]);
    setProgress(0);

    for (let i = 0; i < deploymentSteps.length; i++) {
      const step = deploymentSteps[i];
      await new Promise(resolve => setTimeout(resolve, step.delay));
      setLogs(prev => [...prev, step.text]);
      setProgress(Math.round(((i + 1) / deploymentSteps.length) * 100));
    }

    setStatus('success');
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-[200] flex items-center justify-center p-4 md:p-8 bg-slate-950/80 backdrop-blur-xl animate-in fade-in duration-300">
      <div className="bg-slate-900 w-full max-w-4xl rounded-[2.5rem] border border-white/10 shadow-[0_0_100px_rgba(37,99,235,0.2)] overflow-hidden flex flex-col">
        {/* Terminal Header */}
        <div className="bg-black/50 px-8 py-4 flex items-center justify-between border-b border-white/5">
          <div className="flex items-center gap-3">
            <Terminal size={18} className="text-blue-500" />
            <span className="text-xs font-black text-slate-400 uppercase tracking-widest">AHM Deployment Terminal // {nodeName}</span>
          </div>
          <button onClick={onClose} className="text-slate-500 hover:text-white transition-colors">
            <X size={20} />
          </button>
        </div>

        {/* Terminal Body */}
        <div 
          ref={scrollRef}
          className="flex-1 bg-black p-8 font-mono text-sm overflow-y-auto min-h-[400px] max-h-[60vh] custom-terminal-scrollbar"
        >
          <div className="space-y-1">
            {logs.map((log, i) => (
              <div key={i} className="flex gap-4">
                <span className="text-slate-700">[{new Date().toLocaleTimeString()}]</span>
                <span className={`${log.includes('SUCCESS') ? 'text-green-400 font-bold' : log.includes('AUTH') ? 'text-blue-400' : 'text-slate-300'}`}>
                  {log}
                </span>
              </div>
            ))}
            {status === 'running' && (
              <div className="flex gap-4 animate-pulse">
                <span className="text-slate-700">[{new Date().toLocaleTimeString()}]</span>
                <span className="text-blue-400">_</span>
              </div>
            )}
          </div>
        </div>

        {/* Footer / Progress */}
        <div className="bg-black/80 px-8 py-8 border-t border-white/5 space-y-6">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
               {status === 'success' ? (
                 <div className="w-12 h-12 bg-green-500/10 text-green-500 rounded-2xl flex items-center justify-center border border-green-500/20">
                   <CheckCircle2 size={24} />
                 </div>
               ) : (
                 <div className="w-12 h-12 bg-blue-500/10 text-blue-500 rounded-2xl flex items-center justify-center border border-blue-500/20 animate-spin">
                   <Rocket size={24} />
                 </div>
               )}
               <div>
                  <h4 className="text-lg font-black text-white uppercase tracking-tighter">
                    {status === 'running' ? 'Broadcasting Assets...' : 'Deployment Finalized'}
                  </h4>
                  <p className="text-[10px] text-slate-500 font-bold uppercase tracking-widest">
                    Node: {nodeName} // V2.4.0 Production
                  </p>
               </div>
            </div>
            <div className="text-right">
               <span className="text-3xl font-black text-blue-500 tabular-nums">{progress}%</span>
               <p className="text-[10px] text-slate-500 font-bold uppercase tracking-widest">Progress Sync</p>
            </div>
          </div>

          <div className="w-full bg-white/5 h-3 rounded-full overflow-hidden border border-white/5">
            <div 
              className={`h-full transition-all duration-500 ease-out shadow-[0_0_15px_rgba(59,130,246,0.5)] ${status === 'success' ? 'bg-green-500 shadow-green-500/50' : 'bg-blue-600'}`} 
              style={{ width: `${progress}%` }}
            />
          </div>

          <div className="flex justify-between">
             <div className="flex gap-6">
               <div className="flex items-center gap-2">
                 <Globe size={14} className="text-slate-500" />
                 <span className="text-[10px] text-slate-500 font-bold uppercase">48 Regions</span>
               </div>
               <div className="flex items-center gap-2">
                 <ShieldCheck size={14} className="text-slate-500" />
                 <span className="text-[10px] text-slate-500 font-bold uppercase">RSA Encrypted</span>
               </div>
             </div>
             {status === 'success' && (
               <button 
                 onClick={onClose}
                 className="px-6 py-2 bg-white text-slate-950 rounded-xl text-[10px] font-black uppercase tracking-widest hover:bg-blue-600 hover:text-white transition-all active:scale-95 shadow-xl"
               >
                 Close Terminal
               </button>
             )}
          </div>
        </div>
      </div>

      <style>{`
        .custom-terminal-scrollbar::-webkit-scrollbar { width: 4px; }
        .custom-terminal-scrollbar::-webkit-scrollbar-track { background: transparent; }
        .custom-terminal-scrollbar::-webkit-scrollbar-thumb { background: #1e293b; border-radius: 10px; }
      `}</style>
    </div>
  );
};

export default DeploymentConsole;
