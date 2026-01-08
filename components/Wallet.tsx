
import React, { useState } from 'react';
import { AccountMode, User, Transaction, PaymentMethod } from '../types';
import { MOCK_TRANSACTIONS, MOCK_PAYMENT_METHODS } from '../constants';
import { soundService } from '../services/soundService';

interface WalletProps {
  user: User;
  accountMode: AccountMode;
  onUpdateBalance: (amount: number) => void;
}

export const Wallet: React.FC<WalletProps> = ({ user, accountMode, onUpdateBalance }) => {
  const [activeView, setActiveView] = useState<'OVERVIEW' | 'DEPOSIT' | 'WITHDRAW'>('OVERVIEW');
  const [txHistory] = useState<Transaction[]>(MOCK_TRANSACTIONS);
  const currentBalance = accountMode === 'DEMO' ? user.demoBalance : user.liveBalance;

  const handleAction = (type: 'DEP' | 'WIT') => {
    soundService.playVoice();
    const amount = type === 'DEP' ? 1000 : -500;
    if (type === 'WIT' && currentBalance < 500) {
      soundService.playLoss();
      return;
    }
    onUpdateBalance(amount);
    soundService.playGain();
    setActiveView('OVERVIEW');
  };

  return (
    <div className="max-w-6xl mx-auto space-y-8 animate-in fade-in slide-in-from-bottom-4">
      {/* Header Info */}
      <div className="bg-[#0f1115] border border-zinc-800 rounded-[3rem] p-12 shadow-2xl relative overflow-hidden">
        <div className="absolute top-0 right-0 w-64 h-64 bg-primary-glow blur-[100px] opacity-30"></div>
        <div className="relative z-10 flex flex-col md:flex-row justify-between items-center gap-8">
           <div className="text-center md:text-left">
              <p className="text-xs font-black text-zinc-600 uppercase tracking-[0.3em] mb-2">{accountMode} BALANCE CORE</p>
              <h2 className="text-6xl font-black text-white mono tracking-tighter">${currentBalance.toLocaleString(undefined, { minimumFractionDigits: 2 })}</h2>
              <div className="flex items-center gap-3 mt-6">
                <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></span>
                <p className="text-[10px] text-emerald-500 font-black uppercase tracking-widest">Network Synchronized</p>
              </div>
           </div>
           <div className="flex gap-4">
              <button 
                onClick={() => setActiveView('DEPOSIT')}
                className="px-10 py-5 bg-primary-color text-black font-black rounded-2xl uppercase tracking-widest text-[10px] shadow-xl hover:scale-105 active:scale-95 transition-all"
              >
                Inject Liquidity
              </button>
              <button 
                onClick={() => setActiveView('WITHDRAW')}
                className="px-10 py-5 bg-zinc-900 border border-zinc-800 text-white font-black rounded-2xl uppercase tracking-widest text-[10px] hover:bg-zinc-800 transition-all"
              >
                Extract Profits
              </button>
           </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* Transaction History */}
        <div className="lg:col-span-8 bg-[#0f1115] border border-zinc-800 rounded-[3rem] p-10">
          <h3 className="text-xs font-black text-zinc-500 uppercase tracking-[0.2em] mb-8">Protocol Transaction History</h3>
          <div className="space-y-4">
            {txHistory.map(tx => (
              <div key={tx.id} className="flex items-center justify-between p-6 bg-black/40 border border-zinc-800 rounded-3xl hover:border-zinc-700 transition-colors">
                <div className="flex items-center gap-5">
                   <div className={`w-12 h-12 rounded-2xl flex items-center justify-center border ${
                     tx.type === 'DEPOSIT' ? 'border-emerald-500/20 text-emerald-500' : 'border-red-500/20 text-red-500'
                   }`}>
                      {tx.type === 'DEPOSIT' ? '↓' : '↑'}
                   </div>
                   <div>
                     <p className="font-black text-white text-sm uppercase">{tx.type} {tx.asset && `- ${tx.asset}`}</p>
                     <p className="text-[10px] text-zinc-600 font-bold uppercase mt-0.5">{tx.timestamp}</p>
                   </div>
                </div>
                <div className="text-right">
                  <p className={`text-lg font-black mono ${tx.type === 'DEPOSIT' ? 'text-emerald-500' : 'text-zinc-300'}`}>
                    {tx.type === 'DEPOSIT' ? '+' : '-'}${tx.amount.toLocaleString()}
                  </p>
                  <p className="text-[9px] text-zinc-500 font-black uppercase tracking-widest">{tx.status}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Payment Methods */}
        <div className="lg:col-span-4 space-y-8">
           <div className="bg-[#0f1115] border border-zinc-800 rounded-[3rem] p-8">
              <h3 className="text-xs font-black text-zinc-500 uppercase tracking-[0.2em] mb-8">Verified Linked Nodes</h3>
              <div className="space-y-4">
                {MOCK_PAYMENT_METHODS.map(pm => (
                  <div key={pm.id} className="p-5 bg-zinc-900/50 border border-zinc-800 rounded-2xl flex items-center gap-4">
                     <div className="w-10 h-10 rounded-xl bg-black border border-zinc-800 flex items-center justify-center text-primary-color font-black">
                       {pm.type[0]}
                     </div>
                     <div className="flex-1 overflow-hidden">
                       <p className="text-xs font-bold text-white truncate">{pm.provider}</p>
                       <p className="text-[9px] text-zinc-600 font-black uppercase tracking-tighter">{pm.accountNumber}</p>
                     </div>
                  </div>
                ))}
                <button className="w-full py-4 border border-zinc-800 border-dashed rounded-2xl text-[9px] font-black text-zinc-600 uppercase tracking-widest hover:border-primary-color hover:text-primary-color transition-all">
                  + Link New Portal
                </button>
              </div>
           </div>

           {activeView !== 'OVERVIEW' && (
             <div className="bg-primary-color/5 border border-primary-color/20 rounded-[3rem] p-8 animate-in zoom-in-95">
                <h4 className="text-[10px] font-black text-primary-color uppercase mb-4">{activeView} INTERFACE</h4>
                <input 
                  type="number" 
                  placeholder="Enter amount..."
                  className="w-full bg-black/50 border border-zinc-800 rounded-2xl p-4 text-white font-black mono mb-4 focus:outline-none focus:border-primary-color/50"
                />
                <div className="flex gap-2">
                  <button 
                    onClick={() => handleAction(activeView === 'DEPOSIT' ? 'DEP' : 'WIT')}
                    className="flex-1 py-3 bg-primary-color text-black font-black text-[10px] rounded-xl uppercase"
                  >
                    Confirm
                  </button>
                  <button 
                    onClick={() => setActiveView('OVERVIEW')}
                    className="flex-1 py-3 bg-zinc-800 text-white font-black text-[10px] rounded-xl uppercase"
                  >
                    Abort
                  </button>
                </div>
             </div>
           )}
        </div>
      </div>
    </div>
  );
};
