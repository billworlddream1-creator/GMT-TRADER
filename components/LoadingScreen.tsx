
import React, { useState, useEffect } from 'react';

export const LoadingScreen: React.FC = () => {
  const [progress, setProgress] = useState(0);
  const [statusIndex, setStatusIndex] = useState(0);

  const statuses = [
    "INITIALIZING CORE ENGINE",
    "SYNCHRONIZING MARKET NODES",
    "ESTABLISHING NEURAL LINK",
    "STREAMING LIQUIDITY DEPTH",
    "CALIBRATING OSCILLATORS",
    "VERIFYING PROTOCOL ACCESS",
    "TERMINAL READY"
  ];

  useEffect(() => {
    const progressInterval = setInterval(() => {
      setProgress(prev => Math.min(prev + (Math.random() * 15), 100));
    }, 400);

    const statusInterval = setInterval(() => {
      setStatusIndex(prev => (prev + 1) % statuses.length);
    }, 800);

    return () => {
      clearInterval(progressInterval);
      clearInterval(statusInterval);
    };
  }, []);

  return (
    <div className="fixed inset-0 bg-[#000] z-[100] flex flex-col items-center justify-center p-6 overflow-hidden">
      {/* Background Ambience */}
      <div className="absolute top-1/2 left-1/4 w-[60%] h-[60%] bg-emerald-500/10 blur-[150px] rounded-full animate-pulse"></div>
      <div className="absolute top-1/2 right-1/4 w-[60%] h-[60%] bg-red-500/10 blur-[150px] rounded-full animate-pulse"></div>

      {/* Cinematic Imagery Container */}
      <div className="relative flex items-center justify-center gap-6 lg:gap-16 mb-16 scale-90 lg:scale-100">
        
        {/* The Bull Image */}
        <div className="relative group w-48 h-48 lg:w-72 lg:h-72">
          <div className="absolute inset-0 bg-emerald-500/30 blur-3xl rounded-full animate-pulse group-hover:bg-emerald-500/50 transition-all"></div>
          <div className="relative w-full h-full rounded-2xl overflow-hidden border-2 border-emerald-500/30 shadow-[0_0_30px_rgba(16,185,129,0.3)]">
            <img 
              src="https://images.unsplash.com/photo-1552823861-125608796684?q=80&w=800&auto=format&fit=crop" 
              alt="The Bull"
              className="w-full h-full object-cover grayscale brightness-50 contrast-125 group-hover:grayscale-0 group-hover:brightness-100 transition-all duration-1000"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent"></div>
            <div className="absolute bottom-4 left-0 right-0 text-center">
               <span className="text-emerald-500 font-black italic tracking-[0.6em] text-[10px] drop-shadow-lg">BULLISH</span>
            </div>
          </div>
          {/* Tactical Overlay */}
          <div className="absolute -top-4 -left-4 w-12 h-12 border-t-2 border-l-2 border-emerald-500/50"></div>
        </div>

        {/* VS Divider with Core Animation */}
        <div className="relative flex flex-col items-center">
           <div className="h-48 w-px bg-gradient-to-b from-transparent via-zinc-700 to-transparent"></div>
           <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-black w-12 h-12 flex items-center justify-center border border-zinc-800 rounded-full shadow-[0_0_20px_rgba(255,255,255,0.05)]">
              <span className="text-zinc-400 font-black italic text-lg animate-pulse">VS</span>
           </div>
           <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-24 h-24 border border-zinc-800/20 rounded-full animate-[spin_10s_linear_infinite]"></div>
        </div>

        {/* The Bear Image */}
        <div className="relative group w-48 h-48 lg:w-72 lg:h-72">
          <div className="absolute inset-0 bg-red-500/30 blur-3xl rounded-full animate-pulse group-hover:bg-red-500/50 transition-all"></div>
          <div className="relative w-full h-full rounded-2xl overflow-hidden border-2 border-red-500/30 shadow-[0_0_30px_rgba(239,68,68,0.3)]">
            <img 
              src="https://images.unsplash.com/photo-1530595467537-0b5996c41f2d?q=80&w=800&auto=format&fit=crop" 
              alt="The Bear"
              className="w-full h-full object-cover grayscale brightness-50 contrast-125 group-hover:grayscale-0 group-hover:brightness-100 transition-all duration-1000"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent"></div>
            <div className="absolute bottom-4 left-0 right-0 text-center">
               <span className="text-red-500 font-black italic tracking-[0.6em] text-[10px] drop-shadow-lg">BEARISH</span>
            </div>
          </div>
          {/* Tactical Overlay */}
          <div className="absolute -bottom-4 -right-4 w-12 h-12 border-b-2 border-r-2 border-red-500/50"></div>
        </div>
      </div>

      {/* Progress Section */}
      <div className="w-full max-w-lg space-y-4">
        <div className="flex justify-between items-end mb-1">
          <div className="space-y-1">
            <span className="text-[10px] font-black text-zinc-600 uppercase tracking-widest block">System Protocol v4.2</span>
            <p className="text-xs font-bold text-white mono">
              [ <span className="text-emerald-500 italic animate-pulse">{statuses[statusIndex]}</span> ]
            </p>
          </div>
          <div className="text-right">
             <span className="text-xs font-black mono text-zinc-500">{Math.round(progress)}%</span>
          </div>
        </div>
        
        <div className="h-1 w-full bg-zinc-900 rounded-full overflow-hidden border border-zinc-800/50 p-[1px]">
           <div 
             className="h-full bg-gradient-to-r from-emerald-600 to-emerald-400 shadow-[0_0_15px_rgba(16,185,129,0.5)] transition-all duration-500 rounded-full"
             style={{ width: `${progress}%` }}
           ></div>
        </div>

        <div className="flex justify-center pt-8">
           <div className="flex gap-4">
              {[...Array(3)].map((_, i) => (
                <div 
                  key={i} 
                  className="w-1.5 h-1.5 bg-zinc-700 rounded-full animate-bounce"
                  style={{ animationDelay: `${i * 0.2}s` }}
                ></div>
              ))}
           </div>
        </div>
      </div>

      {/* Footer Branding */}
      <div className="absolute bottom-12 left-1/2 -translate-x-1/2 text-center opacity-40">
        <p className="text-[9px] font-black text-zinc-500 uppercase tracking-[1.5em]">GMT TRADER SECURE NODE INITIALIZED</p>
      </div>
    </div>
  );
};
