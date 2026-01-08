
import React, { useState, useEffect, useMemo } from 'react';
import { Layout } from './components/Layout';
import { MarketChart, ChartType } from './components/MarketChart';
import { AuthScreen } from './components/AuthScreen';
import { ChatBot } from './components/ChatBot';
import { LoadingScreen } from './components/LoadingScreen';
import { TrendingHub } from './components/TrendingHub';
import { Wallet } from './components/Wallet';
import { LiveAnalyzer } from './components/LiveAnalyzer';
import { 
  MOCK_STOCKS, 
  MOCK_BOTS, 
  MOCK_LEADERBOARD, 
  MOCK_PAYMENT_METHODS, 
  MOCK_PROFIT_FEED, 
  THEMES, 
  MOCK_PORTFOLIO_HISTORY, 
  MOCK_LIVE_INSIGHTS,
  MOCK_TRANSACTIONS
} from './constants';
import { AppTab, StockData, TradingBot, User, TradeOrder, AccountMode, ProfitFeedItem, ThemeConfig, PaymentMethod, Transaction } from './types';
import { soundService } from './services/soundService';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { performCloudHandshake, syncTradeLog } from './services/supabaseService';

// --- Onboarding Tutorial Component ---
const OnboardingTutorial: React.FC<{ onComplete: () => void }> = ({ onComplete }) => {
  const [step, setStep] = useState(0);
  const steps = [
    {
      title: "Tactical Welcome",
      content: "Node calibration initiated. You are entering the GMT Institutional Matrix. Complete the handshake to begin.",
      target: "header"
    },
    {
      title: "Neural Charting",
      content: "Switch between Candle, Area, and Line charts. Use the brush at the bottom to travel through historical market nodes.",
      target: "market"
    },
    {
      title: "Liquidity extraction",
      content: "Extract profits directly to your verified payout node. The wallet handles sub-millisecond settlement requests.",
      target: "wallet"
    }
  ];

  const handleNext = () => {
    if (step < steps.length - 1) {
      setStep(step + 1);
      soundService.playVoice();
    } else {
      onComplete();
    }
  };

  return (
    <div className="fixed inset-0 z-[200] flex items-center justify-center bg-black/85 backdrop-blur-xl animate-in fade-in duration-500">
      <div className="bg-[#0b0c0f] border border-primary-color/40 rounded-[3rem] p-12 max-w-lg w-full shadow-[0_0_120px_rgba(var(--primary-color-rgb),0.25)] relative overflow-hidden">
        <div className="absolute -top-12 -right-12 w-48 h-48 bg-primary-color/10 blur-[80px] rounded-full"></div>
        
        <div className="text-center mb-10">
          <div className="w-16 h-16 bg-primary-color/10 rounded-2xl flex items-center justify-center mx-auto mb-8 border border-primary-color/30">
             <span className="text-primary-color font-black text-xl">{step + 1}</span>
          </div>
          <h3 className="text-4xl font-black text-white uppercase tracking-tighter">{steps[step].title}</h3>
          <p className="text-zinc-500 text-sm mt-6 leading-relaxed font-medium uppercase tracking-tight">{steps[step].content}</p>
        </div>

        <div className="flex gap-4">
          <button onClick={onComplete} className="flex-1 py-4 bg-zinc-900 border border-zinc-800 text-zinc-600 font-black rounded-2xl uppercase tracking-[0.2em] text-[8px] hover:text-white transition-all">Abort Tutorial</button>
          <button onClick={handleNext} className="flex-1 py-4 bg-primary-color text-black font-black rounded-2xl uppercase tracking-[0.2em] text-[8px] shadow-2xl shadow-primary-color/20 hover:scale-[1.02] transition-all">
            {step === steps.length - 1 ? 'Execute Protocol' : 'Next Module'}
          </button>
        </div>
      </div>
    </div>
  );
};

// --- Admin Dashboard Component ---
const AdminDashboard: React.FC<{ 
  paymentMethods: PaymentMethod[]; 
  onAddPayment: (pm: PaymentMethod) => void;
  transactions: Transaction[];
  onProcessTx: (id: string) => void;
  activeOrders: TradeOrder[];
}> = ({ paymentMethods, onAddPayment, transactions, onProcessTx, activeOrders }) => {
  const [newPm, setNewPm] = useState({ provider: '', accountNumber: '' });
  const [isSyncing, setIsSyncing] = useState(false);
  const [cloudStatus, setCloudStatus] = useState<string | null>(null);

  const handleCloudSync = async () => {
    setIsSyncing(true);
    soundService.playVoice();
    const success = await syncTradeLog(activeOrders);
    setTimeout(() => {
      setIsSyncing(false);
      setCloudStatus(success ? "HANDSHAKE_COMPLETE" : "VAULT_LOCKED_PENDING_KEYS");
      if (success) soundService.playGain();
      else soundService.playLoss();
    }, 1500);
  };

  return (
    <div className="space-y-12 animate-in fade-in slide-in-from-bottom-6 duration-700">
      <div className="grid grid-cols-1 xl:grid-cols-3 gap-12">
        <div className="xl:col-span-2 bg-[#0f1115]/90 border border-zinc-800/50 rounded-[4rem] p-12 backdrop-blur-2xl">
          <div className="flex items-center justify-between mb-12">
             <div>
                <h3 className="text-sm font-black text-white uppercase tracking-[0.4em] flex items-center gap-3">
                  <span className="w-2 h-2 bg-primary-color rounded-full animate-pulse shadow-[0_0_12px_var(--primary-color)]"></span>
                  System Ledger Alpha
                </h3>
                <p className="text-[9px] text-zinc-600 font-bold uppercase tracking-widest mt-3">Live Liquidity Settlement Pipeline</p>
             </div>
             <button 
               onClick={handleCloudSync}
               disabled={isSyncing}
               className="px-6 py-3 bg-zinc-900 border border-zinc-800 rounded-2xl flex items-center gap-4 hover:border-primary-color transition-all disabled:opacity-50"
             >
                <svg className={`w-4 h-4 text-primary-color ${isSyncing ? 'sync-icon' : ''}`} fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" /></svg>
                <span className="text-[9px] font-black text-white uppercase tracking-widest">{isSyncing ? 'Synchronizing...' : 'Sync Cloud Node'}</span>
             </button>
          </div>
          {cloudStatus && (
            <div className={`mb-8 p-4 rounded-2xl border text-[10px] font-black uppercase tracking-widest text-center ${cloudStatus.includes('COMPLETE') ? 'bg-emerald-500/10 border-emerald-500/20 text-emerald-500' : 'bg-red-500/10 border-red-500/20 text-red-500'}`}>
              {cloudStatus}
            </div>
          )}
          <div className="space-y-4 max-h-[600px] overflow-y-auto custom-scrollbar pr-6">
            {transactions.map(tx => (
              <div key={tx.id} className="bg-black/50 border border-zinc-800/40 rounded-[2.5rem] p-8 flex items-center justify-between hover:border-primary-color/40 transition-all group">
                <div className="flex items-center gap-8">
                  <div className={`w-14 h-14 rounded-2xl flex items-center justify-center font-black text-2xl ${
                    tx.type === 'DEPOSIT' ? 'bg-emerald-500/10 text-emerald-500 border border-emerald-500/20' : 
                    tx.type === 'TRADE' ? 'bg-primary-color/10 text-primary-color border border-primary-color/20' :
                    'bg-red-500/10 text-red-500 border border-red-500/20'
                  }`}>
                    {tx.type[0]}
                  </div>
                  <div>
                    <p className="text-sm font-black text-white uppercase tracking-tight">{tx.type} Sequence</p>
                    <p className="text-[10px] text-zinc-700 font-bold mono mt-1.5">NODE_{tx.id.toUpperCase()} • {tx.timestamp}</p>
                  </div>
                </div>
                <div className="flex items-center gap-10">
                  <div className="text-right">
                    <p className="text-xl font-black text-white mono tracking-tighter">${tx.amount.toLocaleString()}</p>
                    <span className={`text-[9px] font-black px-2 py-0.5 rounded-lg uppercase tracking-widest ${tx.status === 'COMPLETED' ? 'bg-emerald-500/10 text-emerald-500' : 'bg-amber-500/10 text-amber-500'}`}>{tx.status}</span>
                  </div>
                  {tx.status === 'PENDING' && (
                    <button onClick={() => onProcessTx(tx.id)} className="px-8 py-3 bg-primary-color text-black font-black rounded-2xl text-[10px] uppercase tracking-widest hover:scale-105 transition-all shadow-xl shadow-primary-color/20">Settle</button>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-[#0f1115]/90 border border-zinc-800/50 rounded-[4rem] p-12 backdrop-blur-2xl h-fit">
           <h3 className="text-xs font-black text-zinc-600 uppercase tracking-[0.4em] mb-12">Portal Management</h3>
           <div className="space-y-6 mb-12">
              {paymentMethods.map(pm => (
                <div key={pm.id} className="p-6 bg-zinc-900/60 border border-zinc-800 rounded-[2rem] flex items-center justify-between group">
                  <div>
                    <p className="text-xs font-black text-white uppercase tracking-wider">{pm.provider}</p>
                    <p className="text-[10px] text-zinc-600 font-bold mono mt-1">{pm.accountNumber}</p>
                  </div>
                  <span className="w-2 h-2 rounded-full bg-emerald-500 shadow-[0_0_8px_#10b981]"></span>
                </div>
              ))}
           </div>
           <div className="space-y-4 pt-10 border-t border-zinc-800/50">
              <p className="text-[9px] font-black text-zinc-700 uppercase tracking-widest text-center mb-4">Establish New Extraction Path</p>
              <input type="text" placeholder="PROVIDER" value={newPm.provider} onChange={e => setNewPm({...newPm, provider: e.target.value})} className="w-full bg-black/60 border border-zinc-800 rounded-[1.5rem] p-5 text-[10px] font-black text-white outline-none focus:border-primary-color/60 uppercase tracking-widest" />
              <input type="text" placeholder="IDENTIFIER" value={newPm.accountNumber} onChange={e => setNewPm({...newPm, accountNumber: e.target.value})} className="w-full bg-black/60 border border-zinc-800 rounded-[1.5rem] p-5 text-[10px] font-black text-white outline-none focus:border-primary-color/60 uppercase tracking-widest" />
              <button onClick={() => {
                if(newPm.provider && newPm.accountNumber) {
                  onAddPayment({ id: Math.random().toString(), type: 'BANK', provider: newPm.provider, accountNumber: newPm.accountNumber, isInternational: true, status: 'ACTIVE' });
                  setNewPm({ provider: '', accountNumber: '' });
                  soundService.playGain();
                }
              }} className="w-full py-5 bg-primary-color text-black font-black rounded-[1.5rem] text-[10px] uppercase tracking-[0.3em] shadow-2xl active:scale-95 transition-all">Link Node</button>
           </div>
        </div>
      </div>
    </div>
  );
};

// --- Confirmation Modal Component ---
const ConfirmationModal: React.FC<{
  isOpen: boolean;
  onCancel: () => void;
  onConfirm: () => void;
  details: { symbol: string; type: string; amount: number; price: number };
}> = ({ isOpen, onCancel, onConfirm, details }) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-6 bg-black/90 backdrop-blur-2xl animate-in fade-in duration-300">
      <div className="bg-[#0b0c0f] border border-primary-color/40 rounded-[4rem] p-12 max-w-lg w-full shadow-[0_0_150px_rgba(var(--primary-color-rgb),0.3)] animate-in zoom-in-95 duration-300 relative overflow-hidden">
        <div className="text-center mb-12">
           <div className={`w-24 h-24 rounded-[2.5rem] mx-auto flex items-center justify-center mb-8 shadow-3xl ${details.type === 'BUY' ? 'bg-emerald-500/20 text-emerald-500 shadow-emerald-500/10' : 'bg-red-500/20 text-red-500 shadow-red-500/10'}`}>
              <svg className="w-12 h-12" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                {details.type === 'BUY' ? <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6" /> : <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M13 17h8m0 0v-8m0 8l-8-8-4 4-6-6" />}
              </svg>
           </div>
           <h3 className="text-4xl font-black text-white uppercase tracking-tighter leading-none">Execute Node?</h3>
           <p className="text-[10px] text-zinc-600 uppercase tracking-[0.6em] mt-5 font-black">Institutional Settle Protocol Alpha-9</p>
        </div>

        <div className="grid grid-cols-2 gap-6 mb-12">
          <div className="p-6 bg-white/5 border border-white/10 rounded-[2.5rem]">
             <span className="text-[9px] font-black text-zinc-700 uppercase tracking-widest block mb-2">Asset Node</span>
             <span className="text-2xl font-black text-white mono">{details.symbol}</span>
          </div>
          <div className="p-6 bg-white/5 border border-white/10 rounded-[2.5rem]">
             <span className="text-[9px] font-black text-zinc-700 uppercase tracking-widest block mb-2">Vector</span>
             <span className={`text-2xl font-black uppercase ${details.type === 'BUY' ? 'text-emerald-500' : 'text-red-500'}`}>{details.type}</span>
          </div>
          <div className="col-span-2 p-10 bg-primary-color/10 border border-primary-color/40 rounded-[3rem] mt-2 flex justify-between items-center group">
             <div>
                <span className="text-[11px] font-black text-primary-color uppercase tracking-[0.3em] block mb-2">Total Settle Value</span>
                <span className="text-4xl font-black text-white mono tracking-tighter">${(details.amount * details.price).toLocaleString(undefined, { minimumFractionDigits: 2 })}</span>
             </div>
             <div className="w-14 h-14 rounded-full bg-primary-color flex items-center justify-center text-black font-black group-hover:scale-110 transition-transform shadow-2xl">GO</div>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-8">
          <button onClick={onCancel} className="py-6 bg-zinc-900 border border-zinc-800 text-zinc-600 font-black rounded-[2.5rem] uppercase tracking-[0.4em] text-[10px] hover:text-white transition-all">Abort</button>
          <button onClick={onConfirm} className="py-6 bg-primary-color text-black font-black rounded-[2.5rem] uppercase tracking-[0.4em] text-[10px] shadow-3xl shadow-primary-color/40 hover:scale-[1.05] transition-all">Settle</button>
        </div>
      </div>
    </div>
  );
};

const ExecutionLog: React.FC<{ orders: TradeOrder[] }> = ({ orders }) => (
  <div className="bg-[#0f1115]/90 border border-zinc-800/50 rounded-[4rem] p-10 h-[450px] overflow-y-auto custom-scrollbar flex flex-col backdrop-blur-2xl">
    <div className="flex items-center justify-between mb-10">
      <div>
         <h4 className="text-[11px] font-black text-white uppercase tracking-[0.4em]">Node Matrix Feed</h4>
         <p className="text-[9px] text-zinc-700 font-black uppercase tracking-widest mt-1.5">Real-time Turn Data</p>
      </div>
      <div className="w-2 h-2 bg-primary-color rounded-full animate-pulse shadow-[0_0_10px_var(--primary-color)]"></div>
    </div>
    <div className="space-y-5 flex-1">
      {orders.length > 0 ? (
        orders.map(order => (
          <div key={order.id} className="group bg-black/60 border border-zinc-800/60 rounded-[2.5rem] p-6 flex flex-col gap-4 hover:border-primary-color/50 transition-all animate-in slide-in-from-right-6 duration-500">
            <div className="flex justify-between items-center">
              <div className="flex items-center gap-4">
                <span className={`text-[9px] font-black px-3 py-1.5 rounded-xl uppercase tracking-widest ${order.type === 'BUY' ? 'bg-emerald-500/20 text-emerald-500' : 'bg-red-500/20 text-red-500'}`}>{order.type}</span>
                <span className="text-white font-black text-sm tracking-tighter">{order.symbol}</span>
              </div>
              <span className="text-[10px] text-zinc-700 font-bold mono">{order.timestamp}</span>
            </div>
            <div className="flex justify-between items-end pt-2 border-t border-zinc-800/30">
               <div>
                  <p className="text-[8px] text-zinc-700 uppercase font-black mb-1">Execution</p>
                  <p className="text-xs font-black text-zinc-300 mono">${order.price.toFixed(2)}</p>
               </div>
               <span className="text-[9px] font-black text-primary-color uppercase">Verified</span>
            </div>
          </div>
        ))
      ) : (
        <div className="flex-1 flex flex-col items-center justify-center space-y-8 opacity-30 grayscale py-16 border border-zinc-800/20 rounded-[3rem]">
          <div className="w-24 h-24 rounded-full border-2 border-zinc-800/50 flex items-center justify-center animate-pulse relative">
             <div className="absolute inset-0 border-t-2 border-primary-color rounded-full animate-spin"></div>
             <svg className="w-10 h-10 text-zinc-800" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M12 11V7m0 8h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>
          </div>
          <div className="text-center">
             <p className="text-primary-color text-[13px] font-black uppercase tracking-[0.7em] mb-3">Protocol Idle</p>
             <p className="text-zinc-800 text-[9px] font-bold uppercase tracking-[0.3em]">Neural Standby Mode</p>
          </div>
        </div>
      )}
    </div>
  </div>
);

const LiveInsightFeed: React.FC = () => (
  <div className="bg-[#0f1115]/90 border border-zinc-800/50 rounded-[4rem] p-10 h-[380px] overflow-y-auto custom-scrollbar flex flex-col backdrop-blur-2xl">
    <div className="flex items-center justify-between mb-10">
      <div>
         <h4 className="text-[11px] font-black text-white uppercase tracking-[0.4em]">Synthetic Insights</h4>
         <p className="text-[9px] text-zinc-700 font-black uppercase tracking-widest mt-1.5">Satellite Data Relay</p>
      </div>
    </div>
    <div className="space-y-5">
      {MOCK_LIVE_INSIGHTS.map(insight => (
        <div key={insight.id} className="p-5 bg-black/60 border border-zinc-800/60 rounded-[2rem] group hover:border-primary-color/40 transition-all">
           <div className="flex justify-between items-center mb-3">
              <span className={`text-[8px] font-black px-2 py-1 rounded-lg uppercase tracking-widest ${insight.type === 'SIGNAL' ? 'bg-emerald-500/10 text-emerald-500' : insight.type === 'NEWS' ? 'bg-blue-500/10 text-blue-500' : 'bg-amber-500/10 text-amber-500'}`}>{insight.type}</span>
              <span className="text-[9px] text-zinc-800 font-bold mono">{insight.timestamp}</span>
           </div>
           <p className="text-[11px] text-zinc-500 font-medium leading-relaxed uppercase tracking-tight group-hover:text-zinc-200 transition-colors">{insight.text}</p>
        </div>
      ))}
    </div>
  </div>
);

const PortfolioMetrics: React.FC<{ history: any[] }> = ({ history }) => {
  const latestValue = history[history.length - 1].value;
  return (
    <div className="bg-[#0f1115]/90 border border-zinc-800/50 rounded-[4rem] p-12 backdrop-blur-2xl h-full min-h-[480px] relative overflow-hidden group">
      <div className="relative z-10 mb-14">
        <h4 className="text-[11px] font-black text-zinc-700 uppercase tracking-[0.6em] mb-6">Composite Capital Curve</h4>
        <h3 className="text-6xl font-black text-white tracking-tighter leading-none">${latestValue.toLocaleString()}</h3>
        <p className="text-[10px] text-emerald-500/80 font-black uppercase tracking-[0.3em] mt-6">Node Status: High Yield</p>
      </div>
      <div className="h-72 w-full relative group-hover:scale-[1.03] transition-transform duration-1000">
        <ResponsiveContainer width="100%" height="100%">
          <AreaChart data={history}>
            <defs>
              <linearGradient id="equityGradient" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="var(--primary-color)" stopOpacity={0.4} />
                <stop offset="100%" stopColor="var(--primary-color)" stopOpacity={0} />
              </linearGradient>
            </defs>
            <CartesianGrid strokeDasharray="6 6" stroke="#ffffff03" vertical={false} />
            <XAxis dataKey="date" hide />
            <YAxis hide domain={['auto', 'auto']} />
            <Area type="monotone" dataKey="value" stroke="var(--primary-color)" strokeWidth={5} fill="url(#equityGradient)" animationDuration={3000} />
          </AreaChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
};

const DashboardContent: React.FC<{ 
  selectedStock: StockData; 
  activeBalance: number; 
  activeOrders: TradeOrder[];
  chartType: ChartType;
  setChartType: (v: ChartType) => void;
  orderAmount: number;
  setOrderAmount: (a: number) => void;
  tradeDuration: string;
  setTradeDuration: (d: string) => void;
  onTradeClick: (type: 'BUY' | 'SELL') => void;
  isAnalyzing: boolean;
}> = (props) => {
  const timePresets = [
    { label: '01m', value: '1m' },
    { label: '05m', value: '5m' },
    { label: '15m', value: '15m' },
    { label: '01h', value: '1h' },
    { label: '24h', value: '24h' }
  ];

  return (
    <div className="space-y-16">
      <div className="grid grid-cols-1 xl:grid-cols-12 gap-12">
        <div className="xl:col-span-9 space-y-16">
          <div className="bg-[#0f1115]/90 border border-zinc-800/50 rounded-[5rem] p-16 relative overflow-hidden group backdrop-blur-3xl shadow-3xl">
            <div className="absolute inset-0 bg-primary-glow opacity-[0.02] pointer-events-none group-hover:opacity-[0.04] transition-opacity"></div>
            
            <div className="flex flex-col md:flex-row items-start justify-between mb-16 relative z-30 gap-10">
              <div className="flex items-center gap-14">
                <div className="w-28 h-28 rounded-[3rem] bg-zinc-900 border-2 border-zinc-800 flex items-center justify-center text-7xl font-black text-white shadow-3xl transition-all hover:scale-110 hover:rotate-6">
                  {props.selectedStock.symbol[0]}
                </div>
                <div>
                  <h3 className="text-7xl font-black text-white tracking-tighter leading-none uppercase">{props.selectedStock.name}</h3>
                  <div className="flex items-center gap-8 mt-6">
                    <span className={`px-6 py-2.5 rounded-full text-[11px] font-black uppercase tracking-[0.3em] ${props.selectedStock.changePercent >= 0 ? 'bg-emerald-500/10 text-emerald-500 border border-emerald-500/40' : 'bg-red-500/10 text-red-500 border border-red-500/40'}`}>
                      {props.selectedStock.changePercent.toFixed(2)}% Turn
                    </span>
                    <span className="text-zinc-700 text-[10px] font-black uppercase tracking-[0.4em]">{props.selectedStock.sector}</span>
                  </div>
                </div>
              </div>

              <div className="bg-[#0a0b0f]/95 border border-zinc-800/80 p-10 rounded-[4rem] backdrop-blur-3xl shadow-4xl w-full md:w-[420px] relative overflow-hidden border-t border-white/5">
                 <div className="grid grid-cols-2 gap-6 mb-10">
                   <button onClick={() => props.onTradeClick('BUY')} className="py-6 px-12 bg-emerald-500 text-black font-black rounded-[2rem] uppercase tracking-[0.4em] text-[11px] shadow-3xl hover:scale-[1.05] active:scale-[0.95] transition-all">BUY</button>
                   <button onClick={() => props.onTradeClick('SELL')} className="py-6 px-12 bg-red-600 text-white font-black rounded-[2rem] uppercase tracking-[0.4em] text-[11px] shadow-3xl hover:scale-[1.05] active:scale-[0.95] transition-all">SELL</button>
                </div>
                
                <div className="space-y-8">
                  <div>
                     <p className="text-[10px] font-black text-zinc-700 uppercase tracking-[0.4em] mb-4">Quantity Units</p>
                     <div className="flex items-center bg-black/80 border border-zinc-800 rounded-[2rem] p-3 shadow-inner">
                        <button onClick={() => props.setOrderAmount(Math.max(1, props.orderAmount - 1))} className="w-14 h-14 rounded-[1.5rem] bg-zinc-900 text-zinc-400 font-bold hover:bg-zinc-800 transition-colors">-</button>
                        <input type="number" value={props.orderAmount} onChange={(e) => props.setOrderAmount(parseInt(e.target.value) || 1)} className="flex-1 bg-transparent text-center font-black text-white outline-none text-2xl mono tracking-tighter" />
                        <button onClick={() => props.setOrderAmount(props.orderAmount + 1)} className="w-14 h-14 rounded-[1.5rem] bg-zinc-900 text-zinc-400 font-bold hover:bg-zinc-800 transition-colors">+</button>
                     </div>
                  </div>
                  <div>
                    <p className="text-[10px] font-black text-zinc-700 uppercase tracking-[0.4em] mb-4">Temporal Expiry</p>
                    <div className="grid grid-cols-5 gap-2">
                       {timePresets.map(preset => (
                         <button 
                           key={preset.value}
                           onClick={() => props.setTradeDuration(preset.value)}
                           className={`py-3 rounded-xl text-[9px] font-black uppercase transition-all border ${props.tradeDuration === preset.value ? 'bg-primary-color text-black border-primary-color shadow-lg' : 'bg-black/40 text-zinc-600 border-zinc-800 hover:border-zinc-600'}`}
                         >
                           {preset.label}
                         </button>
                       ))}
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <div className="h-[700px] relative z-10 rounded-[3rem] overflow-hidden border border-white/5">
              <div className="absolute top-6 right-6 z-[45] flex gap-2 bg-black/60 p-2 rounded-2xl border border-white/10 backdrop-blur-xl">
                 {(['Area', 'Line', 'Candle', 'Bar'] as ChartType[]).map((v) => (
                   <button
                     key={v}
                     onClick={() => props.setChartType(v)}
                     className={`px-6 py-2.5 rounded-xl text-[9px] font-black uppercase tracking-widest transition-all ${
                       props.chartType === v ? 'bg-primary-color text-black shadow-lg shadow-primary-color/20' : 'text-zinc-600 hover:text-zinc-200'
                     }`}
                   >
                     {v}
                   </button>
                 ))}
              </div>
              <MarketChart 
                data={props.selectedStock} 
                chartType={props.chartType} 
                activeOrders={props.activeOrders}
                isAnalyzing={props.isAnalyzing}
              />
            </div>
          </div>
        </div>

        <div className="xl:col-span-3 space-y-16">
          <LiveAnalyzer asset={props.selectedStock.symbol} />
          <LiveInsightFeed />
          <ExecutionLog orders={props.activeOrders} />
        </div>
      </div>
    </div>
  );
};

const App: React.FC = () => {
  const [user, setUser] = useState<User | null>(null);
  const [isInitializing, setIsInitializing] = useState(false);
  const [activeTab, setActiveTab] = useState<AppTab>('Home');
  const [accountMode, setAccountMode] = useState<AccountMode>('DEMO');
  const [theme, setTheme] = useState<ThemeConfig>(THEMES[0]);
  const [isFirstLogin, setIsFirstLogin] = useState(false);
  
  const [stocks, setStocks] = useState<StockData[]>(MOCK_STOCKS);
  const [selectedStock, setSelectedStock] = useState<StockData>(MOCK_STOCKS[0]);
  const [activeOrders, setActiveOrders] = useState<TradeOrder[]>([]);
  const [orderAmount, setOrderAmount] = useState<number>(1);
  const [tradeDuration, setTradeDuration] = useState<string>('5m');
  const [demoBalance, setDemoBalance] = useState<number>(10000);
  const [liveBalance, setLiveBalance] = useState<number>(0);
  const [chartType, setChartType] = useState<ChartType>('Area');
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [transactions, setTransactions] = useState<Transaction[]>(MOCK_TRANSACTIONS);

  const [confirmModal, setConfirmModal] = useState<{ 
    isOpen: boolean; 
    type: 'BUY' | 'SELL'; 
    details: { symbol: string; amount: number; price: number } 
  }>({ 
    isOpen: false, 
    type: 'BUY', 
    details: { symbol: '', amount: 0, price: 0 } 
  });

  const activeBalance = accountMode === 'DEMO' ? demoBalance : liveBalance;

  useEffect(() => {
    const interval = setInterval(() => {
      setStocks(current => current.map(stock => {
        const volatility = 0.005;
        const change = (Math.random() - 0.49) * (stock.price * volatility);
        const newPrice = Math.max(0.01, stock.price + change);
        const newHistory = [...stock.history.slice(1), { time: new Date().toLocaleTimeString([], {hour:'2-digit', minute:'2-digit'}), value: newPrice }];
        return { ...stock, price: newPrice, history: newHistory, changePercent: ((newPrice - stock.history[0].value) / stock.history[0].value) * 100 };
      }));
    }, 5000);
    return () => clearInterval(interval);
  }, []);

  const handleLogin = (newUser: User) => {
    setIsInitializing(true);
    setTimeout(() => {
      setUser({ ...newUser, paymentMethods: MOCK_PAYMENT_METHODS });
      setIsInitializing(false);
      setIsFirstLogin(true);
      soundService.playGain();
    }, 2000);
  };

  const handleTradeClick = (type: 'BUY' | 'SELL') => {
    soundService.playVoice();
    setConfirmModal({
      isOpen: true,
      type,
      details: {
        symbol: selectedStock.symbol,
        amount: orderAmount,
        price: selectedStock.price
      }
    });
  };

  const executeTrade = () => {
    const { type } = confirmModal;
    const cost = orderAmount * selectedStock.price;
    if (type === 'BUY' && cost > activeBalance) { 
      soundService.playLoss(); 
      setConfirmModal({...confirmModal, isOpen: false});
      return; 
    }
    
    soundService.playGain();
    setIsAnalyzing(true);
    setTimeout(() => setIsAnalyzing(false), 2000);

    const newOrder: TradeOrder = {
      id: Math.random().toString(36).substr(2, 6).toUpperCase(),
      symbol: selectedStock.symbol, type, shares: orderAmount,
      price: selectedStock.price, stopper: 0, taker: 0, status: 'EXECUTED',
      timestamp: new Date().toLocaleTimeString([], {hour:'2-digit', minute:'2-digit'}),
      accountMode
    };

    const newTx: Transaction = {
      id: 'tx_' + Date.now(),
      type: 'TRADE',
      amount: cost,
      status: 'COMPLETED',
      asset: selectedStock.symbol,
      timestamp: new Date().toLocaleTimeString()
    };
    
    setTransactions([newTx, ...transactions]);
    setActiveOrders([newOrder, ...activeOrders]);
    if (accountMode === 'DEMO') setDemoBalance(prev => prev - cost);
    else setLiveBalance(prev => prev - cost);
    
    setConfirmModal({...confirmModal, isOpen: false});
  };

  const processTransaction = (id: string) => {
    setTransactions(prev => prev.map(tx => tx.id === id ? { ...tx, status: 'COMPLETED' } : tx));
    soundService.playAlert();
  };

  if (isInitializing) return <LoadingScreen />;
  if (!user) return <AuthScreen onLogin={handleLogin} />;

  return (
    <div style={{
      ['--primary-color' as any]: theme.primary,
      ['--primary-glow' as any]: theme.primaryGlow,
      ['--terminal-bg' as any]: theme.background
    }}>
      <style>{`
        .bg-primary-color { background-color: var(--primary-color); }
        .text-primary-color { color: var(--primary-color); }
        .border-primary-color { border-color: var(--primary-color); }
        .bg-primary-glow { background: var(--primary-glow); }
        .grass-screen::before { background: radial-gradient(circle at 50% -20%, var(--primary-glow), transparent 70%); }
        :root { --primary-color: ${theme.primary}; }
      `}</style>

      {isFirstLogin && <OnboardingTutorial onComplete={() => setIsFirstLogin(false)} />}

      <Layout 
        activeTab={activeTab} setActiveTab={setActiveTab} 
        accountMode={accountMode} onToggleAccountMode={() => setAccountMode(prev => prev === 'DEMO' ? 'LIVE' : 'DEMO')} 
        user={user}
      >
        <div className="flex flex-col xl:flex-row justify-between items-center mb-16 gap-12 animate-in fade-in slide-in-from-top-4 duration-700">
          <div className="flex items-center gap-10">
             <div className="px-12 py-5 bg-[#0f1115]/95 border border-zinc-800/80 rounded-[2rem] font-black text-[12px] tracking-[0.4em] text-primary-color backdrop-blur-3xl shadow-3xl relative overflow-hidden group">
                <div className="absolute inset-0 bg-primary-color opacity-[0.05] animate-pulse"></div>
                GMT_TERMINAL_NODE: {accountMode} // ACTIVE
             </div>
             <button 
               onClick={() => {
                  const currentIndex = THEMES.findIndex(t => t.primary === theme.primary);
                  const nextIndex = (currentIndex + 1) % THEMES.length;
                  setTheme(THEMES[nextIndex]);
                  soundService.playAlert();
               }}
               className="group px-10 py-5 bg-zinc-900/40 border border-zinc-800 rounded-[2rem] text-[11px] font-black text-zinc-600 hover:text-primary-color transition-all uppercase tracking-[0.3em] flex items-center gap-4 backdrop-blur-2xl"
             >
                <svg className="w-5 h-5 group-hover:rotate-180 transition-transform duration-1000" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" /></svg>
                CALIBRATE SPECTRUM
             </button>
          </div>

          <div className="flex items-center gap-20 bg-black/60 p-8 px-20 rounded-[4rem] border border-zinc-800/80 backdrop-blur-3xl shadow-4xl border-t border-white/5">
            <div className="text-right">
              <p className="text-[11px] text-zinc-700 uppercase font-black tracking-[0.4em] mb-3">Institutional Node Capital</p>
              <p className="text-5xl font-black text-white mono tracking-tighter leading-none">${activeBalance.toLocaleString(undefined, { minimumFractionDigits: 2 })}</p>
            </div>
            <div className="h-16 w-px bg-zinc-800/60"></div>
            <button onClick={() => setUser(null)} className="px-12 py-5 bg-red-600/10 hover:bg-red-600 border border-red-600/40 text-red-600 hover:text-white rounded-[1.5rem] text-[11px] font-black transition-all uppercase tracking-[0.3em] shadow-2xl">LOGOFF</button>
          </div>
        </div>

        <div className="animate-in fade-in slide-in-from-bottom-10 duration-1000">
          {activeTab === 'Home' && (
            <div className="space-y-16">
               <TrendingHub onSelectStock={(s) => { setSelectedStock(s); setActiveTab('Market Prices'); }} />
               <div className="grid grid-cols-1 xl:grid-cols-2 gap-16">
                 <PortfolioMetrics history={MOCK_PORTFOLIO_HISTORY} />
                 <div className="bg-[#0f1115]/90 border border-zinc-800/50 rounded-[5rem] p-16 flex flex-col items-center justify-center text-center relative overflow-hidden group backdrop-blur-3xl">
                    <div className="absolute inset-0 bg-primary-glow opacity-5 group-hover:opacity-10 transition-opacity"></div>
                    <div className="w-32 h-32 bg-primary-color/10 border-2 border-primary-color/30 rounded-[3rem] flex items-center justify-center mb-12 shadow-4xl transition-all hover:scale-110">
                      <svg className="w-16 h-16 text-primary-color" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6" /></svg>
                    </div>
                    <h3 className="text-5xl font-black text-white uppercase tracking-tighter mb-8">Deep Analysis Engine</h3>
                    <p className="text-zinc-600 text-sm max-w-md leading-relaxed mb-12 uppercase font-black tracking-widest italic opacity-70">
                      Our institutional grade neural scanners are ready to synthesize sub-millisecond global data feeds.
                    </p>
                    <button onClick={() => setActiveTab('Market Prices')} className="px-14 py-6 bg-primary-color text-black font-black rounded-[2.5rem] text-[12px] uppercase tracking-[0.4em] shadow-4xl hover:scale-105 transition-all">Initialize Terminal</button>
                 </div>
               </div>
            </div>
          )}

          {activeTab === 'Market Prices' && (
            <DashboardContent 
              selectedStock={selectedStock} activeBalance={activeBalance} 
              activeOrders={activeOrders} chartType={chartType} setChartType={setChartType} 
              orderAmount={orderAmount} setOrderAmount={setOrderAmount}
              tradeDuration={tradeDuration} setTradeDuration={setTradeDuration}
              onTradeClick={handleTradeClick}
              isAnalyzing={isAnalyzing}
            />
          )}

          {activeTab === 'Wallet' && (
            <Wallet user={user} accountMode={accountMode} onUpdateBalance={(amt) => {
              if (accountMode === 'DEMO') setDemoBalance(d => d + amt);
              else setLiveBalance(l => l + amt);
            }} />
          )}

          {activeTab === 'AI Assistant' && <ChatBot selectedStock={selectedStock} />}

          {activeTab === 'Admin' && (
            <AdminDashboard 
              paymentMethods={user.paymentMethods} 
              onAddPayment={(pm) => setUser({...user, paymentMethods: [...user.paymentMethods, pm]})} 
              transactions={transactions} 
              onProcessTx={processTransaction} 
              activeOrders={activeOrders}
            />
          )}

          {activeTab === 'My Portfolio' && (
             <div className="bg-[#0f1115]/90 border border-zinc-800/80 rounded-[5rem] p-20 backdrop-blur-3xl space-y-20 animate-in slide-in-from-bottom-10 duration-1000">
                <div className="flex flex-col md:flex-row items-center gap-16">
                   <div className="relative group">
                      <img src={user.avatar} className="w-48 h-48 rounded-[4rem] bg-zinc-900 border-2 border-zinc-800 shadow-4xl transition-all group-hover:scale-105" alt="profile" />
                      <div className="absolute -bottom-4 -right-4 w-12 h-12 bg-emerald-500 border-4 border-zinc-950 rounded-[1.5rem] flex items-center justify-center shadow-3xl">
                         <svg className="w-6 h-6 text-black" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" /></svg>
                      </div>
                   </div>
                   <div className="text-center md:text-left">
                      <h2 className="text-8xl font-black text-white tracking-tighter uppercase mb-6 leading-none">{user.name}</h2>
                      <div className="flex flex-wrap items-center justify-center md:justify-start gap-8">
                         <p className="text-zinc-600 text-xs tracking-[0.6em] font-black uppercase">{user.tier} TRADING NODE</p>
                         <span className="px-6 py-2.5 bg-primary-color/10 border border-primary-color/40 text-primary-color rounded-2xl text-[11px] font-black uppercase tracking-widest">Global Rank #124</span>
                         <span className="px-6 py-2.5 bg-emerald-500/10 border border-emerald-500/40 text-emerald-500 rounded-2xl text-[11px] font-black uppercase tracking-widest">Neural Sync Stable</span>
                      </div>
                   </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-4 gap-10">
                   {[
                     { label: 'Win Rate', val: '98.4%', color: 'white' },
                     { label: 'Latency', val: '12ms', color: 'emerald-500' },
                     { label: 'Node Type', val: 'AAA+', color: 'primary-color' },
                     { label: 'Total Nodes', val: '14/14', color: 'white' }
                   ].map(stat => (
                     <div key={stat.label} className="p-12 bg-black/60 border border-zinc-800/60 rounded-[3rem] hover:border-primary-color/50 transition-all">
                        <p className="text-[10px] font-black text-zinc-700 uppercase tracking-[0.5em] mb-6">{stat.label}</p>
                        <p className={`text-5xl font-black text-${stat.color} mono leading-none tracking-tighter`}>{stat.val}</p>
                     </div>
                   ))}
                </div>
             </div>
          )}

          {!['Home', 'Market Prices', 'Wallet', 'AI Assistant', 'Admin', 'My Portfolio'].includes(activeTab) && (
            <div className="flex flex-col items-center justify-center py-64 text-zinc-800 font-black uppercase tracking-[0.5em] space-y-12 animate-pulse">
              <div className="w-20 h-20 border-4 border-zinc-900 border-t-primary-color rounded-full animate-spin"></div>
              <p className="text-base tracking-[1em]">Neural Tunneling...</p>
            </div>
          )}
        </div>

        <ConfirmationModal 
          isOpen={confirmModal.isOpen}
          details={{ ...confirmModal.details, type: confirmModal.type }}
          onCancel={() => { 
            setConfirmModal({ ...confirmModal, isOpen: false });
            soundService.playLoss();
          }}
          onConfirm={executeTrade}
        />
      </Layout>
    </div>
  );
};

export default App;
