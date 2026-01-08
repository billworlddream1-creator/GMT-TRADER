
import React, { useState, useEffect } from 'react';
import { AppTab, AccountMode, User } from '../types';

interface LayoutProps {
  activeTab: AppTab;
  setActiveTab: (tab: AppTab) => void;
  accountMode: AccountMode;
  onToggleAccountMode: () => void;
  user: User | null;
  children: React.ReactNode;
}

export const Layout: React.FC<LayoutProps> = ({ 
  activeTab, 
  setActiveTab, 
  accountMode, 
  onToggleAccountMode, 
  user,
  children 
}) => {
  const [time, setTime] = useState(new Date());
  const tabs: AppTab[] = ['Home', 'Market Prices', 'My Portfolio', 'Wallet', 'AI Assistant', 'Admin'];

  useEffect(() => {
    const timer = setInterval(() => setTime(new Date()), 1000);
    return () => clearInterval(timer);
  }, []);

  const formatTime = (date: Date) => {
    return date.toLocaleTimeString([], { hour12: false, hour: '2-digit', minute: '2-digit', second: '2-digit' });
  };

  return (
    <div className="flex h-screen overflow-hidden bg-[var(--terminal-bg)] flex-col">
      <div className="fixed inset-0 pointer-events-none">
        <div className="absolute top-0 left-1/4 w-[50%] h-[50%] bg-[var(--primary-glow)] blur-[120px] opacity-20"></div>
        <div className="absolute bottom-0 right-1/4 w-[50%] h-[50%] bg-[var(--primary-glow)] blur-[120px] opacity-10"></div>
      </div>

      <header className="h-20 border-b border-zinc-800/60 bg-[#0a0b0d]/90 backdrop-blur-xl flex items-center justify-between px-10 z-50 flex-shrink-0 relative">
        <div className="flex items-center gap-10">
          <div className="flex items-center gap-4 group cursor-pointer" onClick={() => setActiveTab('Home')}>
            <div className="w-10 h-10 rounded-xl bg-primary-color flex items-center justify-center text-black font-black shadow-[0_0_20px_rgba(var(--primary-color-rgb),0.3)] group-hover:scale-110 transition-transform">G</div>
            <div className="flex flex-col">
              <h1 className="text-xl font-black text-white tracking-tighter leading-none">GMT <span className="text-primary-color italic">OPS</span></h1>
              <span className="text-[8px] font-black text-zinc-500 uppercase tracking-widest mt-1">Terminal Node v4.2.0</span>
            </div>
          </div>

          <nav className="hidden lg:flex items-center gap-2">
            {tabs.map((tab) => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={`relative px-6 py-2 rounded-xl transition-all group ${
                  activeTab === tab 
                    ? 'text-primary-color' 
                    : 'text-zinc-500 hover:text-zinc-200'
                }`}
              >
                <span className="text-[10px] font-black uppercase tracking-[0.2em] relative z-10">{tab}</span>
                {activeTab === tab && (
                  <div className="absolute inset-0 bg-primary-color/10 rounded-xl border border-primary-color/20 animate-in fade-in zoom-in-95 duration-300"></div>
                )}
                <div className={`absolute -bottom-[29px] left-0 right-0 h-0.5 bg-primary-color transition-all duration-300 ${activeTab === tab ? 'opacity-100' : 'opacity-0 scale-x-0'}`}></div>
              </button>
            ))}
          </nav>
        </div>

        <div className="flex items-center gap-8">
          {/* Supabase Status Node */}
          <div className="flex items-center gap-3 px-4 py-2 bg-zinc-900/40 border border-zinc-800 rounded-xl">
             <div className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse"></div>
             <span className="text-[8px] font-black text-zinc-500 uppercase tracking-widest">Supabase Cloud: Active</span>
          </div>

          <div className="hidden xl:flex flex-col items-end">
             <p className="text-sm font-black text-white mono leading-none tracking-tighter">{formatTime(time)}</p>
             <p className="text-[8px] text-zinc-700 uppercase font-black tracking-widest mt-1.5">Network Sync: 100%</p>
          </div>

          <div className="h-10 w-px bg-zinc-800/50"></div>

          <button 
            onClick={onToggleAccountMode}
            className={`group relative overflow-hidden px-8 py-2.5 rounded-full border text-[9px] font-black uppercase tracking-[0.2em] transition-all ${
              accountMode === 'DEMO' ? 'border-amber-500/30 text-amber-500 bg-amber-500/5' : 'border-primary-color/30 text-primary-color bg-primary-color/5'
            }`}
          >
            <span className="relative z-10 flex items-center gap-2">
              <span className={`w-1.5 h-1.5 rounded-full animate-pulse ${accountMode === 'DEMO' ? 'bg-amber-500' : 'bg-primary-color'}`}></span>
              {accountMode === 'DEMO' ? 'SIMULATION' : 'LIVE'} NODE
            </span>
          </button>

          <div 
            onClick={() => setActiveTab('My Portfolio')}
            className="flex items-center gap-4 p-2 pl-4 rounded-2xl bg-zinc-900/40 border border-zinc-800/50 backdrop-blur-md hover:border-primary-color/30 hover:bg-zinc-900/60 transition-all cursor-pointer group"
          >
             <div className="flex flex-col items-end mr-1">
                <p className="text-[10px] font-black text-white truncate max-w-[100px] leading-none uppercase group-hover:text-primary-color transition-colors">{user?.name}</p>
                <span className="text-[7px] font-black text-zinc-600 uppercase mt-1 tracking-tighter">{user?.tier} PRIVILEGE</span>
             </div>
             <div className="relative">
                <img src={user?.avatar} className="w-9 h-9 rounded-xl bg-zinc-800 border border-zinc-700/50 shadow-inner group-hover:scale-105 transition-transform" alt="me" />
                <div className="absolute -bottom-1 -right-1 w-3 h-3 bg-emerald-500 border-2 border-zinc-950 rounded-full"></div>
             </div>
          </div>
        </div>
      </header>

      <main className="flex-1 overflow-y-auto p-6 md:p-10 custom-scrollbar relative z-10">
        <div className="max-w-[1800px] mx-auto">
          {children}
        </div>
      </main>

      <footer className="h-8 border-t border-zinc-800/40 bg-black/40 flex items-center justify-between px-10 text-[8px] font-black uppercase tracking-widest text-zinc-600">
        <div className="flex items-center gap-6">
          <span className="flex items-center gap-2">
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-500"></span>
            Node Status: Operational
          </span>
          <span className="flex items-center gap-2">
            <span className="w-1.5 h-1.5 rounded-full bg-blue-500"></span>
            Latency: 14ms
          </span>
        </div>
        <div className="flex items-center gap-6">
          <span>Global Crypto Index: +2.45%</span>
          <span>S&P 500: -0.12%</span>
          <span className="text-zinc-400">© 2025 GMT Intelligence Terminal</span>
        </div>
      </footer>
    </div>
  );
};
