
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
  MOCK_LIVE_INSIGHTS 
} from './constants';
import { AppTab, StockData, TradingBot, User, TradeOrder, AccountMode, ProfitFeedItem, ThemeConfig } from './types';
import { soundService } from './services/soundService';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';

const LiveInsightFeed: React.FC = () => (
  <div className="bg-[#0f1115]/60 border border-zinc-800/50 rounded-3xl p-6 backdrop-blur-md">
    <div className="flex items-center justify-between mb-6">
      <h4 className="text-[10px] font-black text-zinc-500 uppercase tracking-[0.2em] flex items-center gap-2">
        <span className="w-1.5 h-1.5 rounded-full bg-primary-color animate-pulse"></span>
        Live AI Insights Matrix
      </h4>
      <span className="text-[8px] font-black text-zinc-700 uppercase">Neural Stream</span>
    </div>
    <div className="space-y-4">
      {MOCK_LIVE_INSIGHTS.map(insight => (
        <div key={insight.id} className="group relative pl-4 border-l border-zinc-800 hover:border-primary-color transition-colors">
          <div className="flex items-center gap-3 mb-1">
            <span className={`text-[8px] font-black px-1.5 py-0.5 rounded ${
              insight.type === 'SIGNAL' ? 'bg-emerald-500/10 text-emerald-500' : 
              insight.type === 'NEWS' ? 'bg-blue-500/10 text-blue-500' : 'bg-red-500/10 text-red-500'
            }`}>
              {insight.type}
            </span>
            <span className="text-[8px] text-zinc-600 font-bold mono">{insight.timestamp}</span>
          </div>
          <p className="text-[11px] text-zinc-300 font-medium leading-relaxed group-hover:text-white transition-colors">
            {insight.text}
          </p>
        </div>
      ))}
    </div>
  </div>
);

const PortfolioPerformance: React.FC = () => (
  <div className="bg-[#0f1115]/60 border border-zinc-800/50 rounded-3xl p-8 backdrop-blur-md h-full min-h-[400px]">
    <div className="flex justify-between items-start mb-10">
      <div>
        <h4 className="text-[10px] font-black text-zinc-500 uppercase tracking-[0.2em] mb-2">Node Equity Curve</h4>
        <h3 className="text-3xl font-black text-white tracking-tighter">$44,000.00</h3>
        <p className="text-xs text-emerald-500 font-bold mt-1">+$12,000 (37.5%) • 24h Yield</p>
      </div>
      <div className="flex gap-2">
        {(['1D', '1W', '1M', 'ALL']).map(t => (
          <button key={t} className={`px-4 py-1.5 rounded-lg text-[9px] font-black uppercase transition-all ${t === '1D' ? 'bg-primary-color text-black shadow-lg shadow-primary-color/20' : 'text-zinc-600 hover:text-zinc-400'}`}>
            {t}
          </button>
        ))}
      </div>
    </div>
    <div className="h-64 w-full">
      <ResponsiveContainer width="100%" height="100%">
        <AreaChart data={MOCK_PORTFOLIO_HISTORY}>
          <defs>
            <linearGradient id="equityGradient" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="var(--primary-color)" stopOpacity={0.3} />
              <stop offset="100%" stopColor="var(--primary-color)" stopOpacity={0} />
            </linearGradient>
          </defs>
          <CartesianGrid strokeDasharray="3 3" stroke="#ffffff10" vertical={false} />
          <XAxis dataKey="date" hide />
          <YAxis hide domain={['auto', 'auto']} />
          <Tooltip 
            contentStyle={{ backgroundColor: '#050608', borderColor: '#333', borderRadius: '12px', fontSize: '10px' }}
            itemStyle={{ color: 'var(--primary-color)' }}
          />
          <Area 
            type="monotone" 
            dataKey="value" 
            stroke="var(--primary-color)" 
            strokeWidth={3} 
            fill="url(#equityGradient)" 
            animationDuration={2000}
          />
        </AreaChart>
      </ResponsiveContainer>
    </div>
  </div>
);

const ExecutionLog: React.FC<{ orders: TradeOrder[] }> = ({ orders }) => (
  <div className="bg-[#0f1115]/40 border border-zinc-800/50 rounded-3xl p-6 h-[400px] overflow-y-auto custom-scrollbar flex flex-col">
    <div className="flex items-center justify-between mb-6">
      <h4 className="text-[10px] font-black text-zinc-500 uppercase tracking-widest">Execution Log</h4>
      <div className="flex items-center gap-2">
        <span className="w-1.5 h-1.5 bg-primary-color rounded-full animate-pulse"></span>
        <span className="text-[8px] font-black text-zinc-700 uppercase tracking-widest">Active Stream</span>
      </div>
    </div>
    <div className="space-y-3 flex-1">
      {orders.length > 0 ? (
        orders.map(order => (
          <div 
            key={order.id} 
            className="group bg-black/40 border border-zinc-800/60 rounded-2xl p-4 flex flex-col gap-2 hover:border-primary-color/30 transition-all animate-in slide-in-from-right-4 duration-300"
          >
            <div className="flex justify-between items-center">
              <div className="flex items-center gap-2">
                <span className={`text-[8px] font-black px-2 py-0.5 rounded-full uppercase ${
                  order.type === 'BUY' ? 'bg-emerald-500/10 text-emerald-500' : 'bg-red-500/10 text-red-500'
                }`}>
                  {order.type}
                </span>
                <span className="text-white font-black text-[11px] tracking-tight">{order.symbol}</span>
              </div>
              <span className="text-[9px] text-zinc-600 font-bold mono">{order.timestamp}</span>
            </div>
            <div className="flex justify-between items-end">
              <div>
                <p className="text-[8px] text-zinc-700 uppercase font-black mb-0.5 tracking-tighter">Execution Price</p>
                <p className="text-xs font-black text-zinc-300 mono">${order.price.toLocaleString(undefined, { minimumFractionDigits: 2 })}</p>
              </div>
              <div className="text-right">
                <p className="text-[8px] text-zinc-700 uppercase font-black mb-0.5 tracking-tighter">Quantity</p>
                <p className="text-xs font-black text-zinc-300 mono">{order.shares}</p>
              </div>
            </div>
            <div className="pt-2 mt-2 border-t border-zinc-800/30 flex justify-between items-center">
              <span className="text-[7px] text-zinc-700 uppercase font-black">ID: {order.id}</span>
              <span className="text-[7px] text-primary-color font-black uppercase">Settle: Complete</span>
            </div>
          </div>
        ))
      ) : (
        <div className="flex-1 flex flex-col items-center justify-center space-y-4 opacity-30 grayscale py-20">
          <svg className="w-10 h-10 text-zinc-800" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
          </svg>
          <p className="text-center text-zinc-700 text-[10px] font-black uppercase italic tracking-[0.3em]">Protocol Idle</p>
        </div>
      )}
    </div>
  </div>
);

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
  placeTrade: (type: 'BUY' | 'SELL') => void;
  isAnalyzing: boolean;
}> = (props) => (
  <div className="space-y-10">
    <div className="grid grid-cols-1 xl:grid-cols-12 gap-10">
      {/* MAIN CHART BLOCK */}
      <div className="xl:col-span-9 space-y-10">
        <div className="bg-[#0f1115]/40 border border-zinc-800/50 rounded-[3rem] p-10 relative overflow-hidden group">
          <div className="absolute inset-0 bg-primary-glow opacity-[0.03] pointer-events-none group-hover:opacity-[0.05] transition-opacity"></div>
          
          <div className="flex flex-col md:flex-row items-start justify-between mb-10 relative z-30 gap-6">
            <div className="flex items-center gap-8">
              <div className="w-20 h-20 rounded-2xl bg-zinc-900 border border-zinc-800 flex items-center justify-center text-5xl font-black text-white shadow-2xl group-hover:scale-105 transition-transform">
                {props.selectedStock.symbol[0]}
              </div>
              <div>
                <h3 className="text-5xl font-black text-white tracking-tighter leading-none mb-3 uppercase">{props.selectedStock.name}</h3>
                <div className="flex items-center gap-4">
                  <span className={`px-4 py-1.5 rounded-full text-[10px] font-black uppercase tracking-widest ${props.selectedStock.changePercent >= 0 ? 'bg-emerald-500/10 text-emerald-500 border border-emerald-500/20' : 'bg-red-500/10 text-red-500 border border-red-500/20'}`}>
                    {props.selectedStock.changePercent >= 0 ? 'Bullish' : 'Bearish'} Flow: {props.selectedStock.changePercent.toFixed(2)}%
                  </span>
                  <span className="text-zinc-600 text-[9px] font-black uppercase tracking-widest">Sector: {props.selectedStock.sector}</span>
                </div>
              </div>
            </div>

            {/* HIGH-PERFORMANCE TOP-RIGHT TRADING HUB */}
            <div className="bg-[#0a0b0d]/80 border border-zinc-800 p-6 rounded-[2.5rem] backdrop-blur-2xl shadow-[0_30px_60px_rgba(0,0,0,0.5)] w-full md:w-80 animate-in fade-in slide-in-from-top-4 duration-500">
              <div className="grid grid-cols-2 gap-3 mb-5">
                 <button 
                  onClick={() => props.placeTrade('BUY')} 
                  className="group relative overflow-hidden py-4 px-8 bg-emerald-500 text-black font-black rounded-xl uppercase tracking-[0.2em] text-[10px] shadow-[0_0_20px_rgba(16,185,129,0.2)] hover:shadow-[0_0_30px_rgba(16,185,129,0.4)] hover:scale-[1.05] active:scale-[0.95] transition-all"
                 >
                   <span className="relative z-10">BUY</span>
                 </button>
                 <button 
                  onClick={() => props.placeTrade('SELL')} 
                  className="group relative overflow-hidden py-4 px-8 bg-red-600 text-white font-black rounded-xl uppercase tracking-[0.2em] text-[10px] shadow-[0_0_20px_rgba(220,38,38,0.2)] hover:shadow-[0_0_30px_rgba(220,38,38,0.4)] hover:scale-[1.05] active:scale-[0.95] transition-all"
                 >
                   <span className="relative z-10">SELL</span>
                 </button>
              </div>
              
              <div className="space-y-4">
                <div className="flex flex-col">
                   <p className="text-[9px] font-black text-zinc-600 uppercase mb-2 px-1 tracking-widest flex justify-between">
                     Order Value <span>Units</span>
                   </p>
                   <div className="flex items-center bg-black/60 border border-zinc-800 rounded-xl p-2 group-focus-within:border-primary-color/50 transition-colors">
                      <button onClick={() => props.setOrderAmount(Math.max(1, props.orderAmount - 1))} className="w-10 h-10 rounded-lg bg-zinc-900 hover:bg-zinc-800 text-zinc-400 font-bold transition-colors">-</button>
                      <input 
                        type="number" 
                        value={props.orderAmount} 
                        onChange={(e) => props.setOrderAmount(parseInt(e.target.value) || 1)} 
                        className="flex-1 bg-transparent text-center font-black text-white outline-none text-base mono" 
                      />
                      <button onClick={() => props.setOrderAmount(props.orderAmount + 1)} className="w-10 h-10 rounded-lg bg-zinc-900 hover:bg-zinc-800 text-zinc-400 font-bold transition-colors">+</button>
                   </div>
                </div>

                <div className="flex flex-col">
                   <p className="text-[9px] font-black text-zinc-600 uppercase mb-2 px-1 tracking-widest">Trade Duration / Expiry</p>
                   <div className="relative group/select">
                     <select 
                       value={props.tradeDuration} 
                       onChange={(e) => props.setTradeDuration(e.target.value)}
                       className="w-full bg-black/60 border border-zinc-800 rounded-xl p-3 text-xs font-black text-zinc-200 outline-none appearance-none text-center cursor-pointer hover:bg-zinc-800 hover:border-zinc-700 transition-all uppercase tracking-widest"
                     >
                       <option value="1m">01 Minute</option>
                       <option value="5m">05 Minutes</option>
                       <option value="15m">15 Minutes</option>
                       <option value="30m">30 Minutes</option>
                       <option value="1h">01 Hour</option>
                       <option value="24h">24 Hours</option>
                     </select>
                     <div className="absolute right-4 top-1/2 -translate-y-1/2 pointer-events-none opacity-40">
                        <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M19 9l-7 7-7-7" /></svg>
                     </div>
                   </div>
                </div>
              </div>
            </div>
          </div>

          <div className="h-[600px] relative z-10">
            <div className="absolute top-4 right-4 z-40 flex gap-1.5 bg-black/50 p-1.5 rounded-2xl border border-zinc-800 backdrop-blur-md">
               {(['Area', 'Line', 'Candle', 'Bar'] as ChartType[]).map((v) => (
                 <button
                   key={v}
                   onClick={() => props.setChartType(v)}
                   className={`px-6 py-2 rounded-xl text-[9px] font-black uppercase transition-all ${
                     props.chartType === v ? 'bg-primary-color text-black' : 'text-zinc-500 hover:text-zinc-300'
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

        {/* Tactical Market Analytics Bar */}
        <div className="bg-[#0f1115]/40 border border-zinc-800/50 rounded-[2.5rem] p-8 flex flex-wrap items-center justify-around gap-10">
            <div className="text-center group">
              <p className="text-[8px] font-black text-zinc-600 uppercase tracking-[0.3em] mb-2 group-hover:text-primary-color transition-colors">Asset Valuation</p>
              <p className="text-3xl font-black text-white mono leading-none tracking-tighter">${props.selectedStock.price.toLocaleString(undefined, { minimumFractionDigits: 2 })}</p>
            </div>
            <div className="h-10 w-px bg-zinc-800/40 hidden md:block"></div>
            <div className="text-center group">
              <p className="text-[8px] font-black text-zinc-600 uppercase tracking-[0.3em] mb-2 group-hover:text-primary-color transition-colors">Market Liquidity</p>
              <p className="text-3xl font-black text-white mono leading-none tracking-tighter">{props.selectedStock.volume}</p>
            </div>
            <div className="h-10 w-px bg-zinc-800/40 hidden md:block"></div>
            <div className="text-center group">
              <p className="text-[8px] font-black text-zinc-600 uppercase tracking-[0.3em] mb-2 group-hover:text-primary-color transition-colors">Node Dominance</p>
              <p className="text-3xl font-black text-white mono leading-none tracking-tighter">{props.selectedStock.marketCap}</p>
            </div>
            <div className="h-10 w-px bg-zinc-800/40 hidden md:block"></div>
            <div className="flex items-center gap-4">
               <div className="w-10 h-10 rounded-full bg-emerald-500/10 border border-emerald-500/20 flex items-center justify-center">
                  <span className="w-2.5 h-2.5 bg-emerald-500 rounded-full animate-pulse"></span>
               </div>
               <div>
                  <p className="text-[8px] font-black text-zinc-600 uppercase tracking-widest">Order Pipeline</p>
                  <p className="text-sm font-black text-emerald-500 uppercase tracking-widest italic">Node Healthy</p>
               </div>
            </div>
        </div>
      </div>

      {/* SIDEBAR ANALYTICS */}
      <div className="xl:col-span-3 space-y-10">
        <LiveAnalyzer asset={props.selectedStock.symbol} />
        <LiveInsightFeed />
        <ExecutionLog orders={props.activeOrders} />
      </div>
    </div>
  </div>
);

const App: React.FC = () => {
  const [user, setUser] = useState<User | null>(null);
  const [isInitializing, setIsInitializing] = useState(false);
  const [activeTab, setActiveTab] = useState<AppTab>('Home');
  const [accountMode, setAccountMode] = useState<AccountMode>('DEMO');
  const [theme, setTheme] = useState<ThemeConfig>(THEMES[0]);
  
  const [stocks, setStocks] = useState<StockData[]>(MOCK_STOCKS);
  const [selectedStock, setSelectedStock] = useState<StockData>(MOCK_STOCKS[0]);
  const [activeOrders, setActiveOrders] = useState<TradeOrder[]>([]);
  const [orderAmount, setOrderAmount] = useState<number>(1);
  const [tradeDuration, setTradeDuration] = useState<string>('5m');
  const [demoBalance, setDemoBalance] = useState<number>(10000);
  const [liveBalance, setLiveBalance] = useState<number>(0);
  const [chartType, setChartType] = useState<ChartType>('Area');
  const [isAnalyzing, setIsAnalyzing] = useState(false);

  const activeBalance = accountMode === 'DEMO' ? demoBalance : liveBalance;

  const randomizeTheme = () => {
    const currentIndex = THEMES.findIndex(t => t.primary === theme.primary);
    const nextIndex = (currentIndex + 1) % THEMES.length;
    setTheme(THEMES[nextIndex]);
    soundService.playAlert();
  };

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
      soundService.playGain();
    }, 2000);
  };

  const placeTrade = (type: 'BUY' | 'SELL') => {
    const cost = orderAmount * selectedStock.price;
    if (type === 'BUY' && cost > activeBalance) { soundService.playLoss(); return; }
    
    // Trigger Simulation Analysis
    setIsAnalyzing(true);
    setTimeout(() => setIsAnalyzing(false), 2000);

    const newOrder: TradeOrder = {
      id: Math.random().toString(36).substr(2, 6).toUpperCase(),
      symbol: selectedStock.symbol, type, shares: orderAmount,
      price: selectedStock.price, stopper: 0, taker: 0, status: 'EXECUTED',
      timestamp: new Date().toLocaleTimeString([], {hour:'2-digit', minute:'2-digit'}),
      accountMode
    };
    
    setActiveOrders([newOrder, ...activeOrders]);
    if (accountMode === 'DEMO') setDemoBalance(prev => prev + (type === 'BUY' ? -cost : cost));
    else setLiveBalance(prev => prev + (type === 'BUY' ? -cost : cost));
    soundService.playVoice();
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

      <Layout 
        activeTab={activeTab} setActiveTab={setActiveTab} 
        accountMode={accountMode} onToggleAccountMode={() => setAccountMode(prev => prev === 'DEMO' ? 'LIVE' : 'DEMO')} 
        user={user}
      >
        <div className="flex flex-col xl:flex-row justify-between items-center mb-12 gap-8">
          <div className="flex items-center gap-6">
             <div className="px-8 py-3 bg-[#0f1115]/80 border border-zinc-800 rounded-2xl font-black text-[10px] tracking-widest text-primary-color backdrop-blur-md shadow-2xl">
                TERMINAL PROTOCOL: {accountMode} ACTIVE
             </div>
             <button 
               onClick={randomizeTheme}
               className="group px-6 py-3 bg-zinc-900/60 border border-zinc-800 rounded-2xl text-[9px] font-black text-zinc-500 hover:text-primary-color transition-all uppercase tracking-[0.2em] flex items-center gap-3 backdrop-blur-md"
             >
                <svg className="w-3.5 h-3.5 group-hover:rotate-180 transition-transform duration-500" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" /></svg>
                CALIBRATE THEME
             </button>
          </div>

          <div className="flex items-center gap-12 bg-black/40 p-4 px-10 rounded-[2rem] border border-zinc-800/50 backdrop-blur-md">
            <div className="text-right">
              <p className="text-[9px] text-zinc-600 uppercase font-black tracking-widest mb-1.5">Node Liquidity</p>
              <p className="text-3xl font-black text-white mono tracking-tighter animate-in zoom-in-95">${activeBalance.toLocaleString(undefined, { minimumFractionDigits: 2 })}</p>
            </div>
            <div className="h-10 w-px bg-zinc-800"></div>
            <button onClick={() => setUser(null)} className="px-8 py-3 bg-red-600/10 hover:bg-red-600 border border-red-600/30 text-red-600 hover:text-white rounded-xl text-[9px] font-black transition-all uppercase tracking-widest">Terminate</button>
          </div>
        </div>

        <div className="animate-in fade-in slide-in-from-bottom-10 duration-1000">
          {activeTab === 'Home' && (
            <div className="space-y-12">
               <TrendingHub onSelectStock={(s) => { setSelectedStock(s); setActiveTab('Market Prices'); }} />
               <div className="grid grid-cols-1 xl:grid-cols-2 gap-10">
                 <PortfolioPerformance />
                 <div className="bg-[#0f1115]/60 border border-zinc-800/50 rounded-3xl p-10 flex flex-col items-center justify-center text-center relative overflow-hidden group">
                    <div className="absolute inset-0 bg-[var(--primary-glow)] opacity-5 group-hover:opacity-10 transition-opacity"></div>
                    <div className="w-24 h-24 bg-primary-color/20 rounded-full flex items-center justify-center mb-8 shadow-[0_0_40px_rgba(var(--primary-color-rgb),0.2)]">
                      <svg className="w-10 h-10 text-primary-color" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6" /></svg>
                    </div>
                    <h3 className="text-3xl font-black text-white uppercase tracking-tighter mb-4">Elite Trading Insights</h3>
                    <p className="text-zinc-500 text-sm max-w-md leading-relaxed mb-8">
                      Access institutional-grade neural market analysis and real-time signals powered by Gemini Flash.
                    </p>
                    <button onClick={() => setActiveTab('Market Prices')} className="px-10 py-4 bg-primary-color text-black font-black rounded-xl text-[10px] uppercase tracking-[0.2em] hover:scale-105 transition-transform">Initiate Analysis</button>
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
              placeTrade={placeTrade}
              isAnalyzing={isAnalyzing}
            />
          )}

          {activeTab === 'Wallet' && (
            <Wallet 
              user={user} 
              accountMode={accountMode} 
              onUpdateBalance={(amt) => accountMode === 'DEMO' ? setDemoBalance(d => d + amt) : setLiveBalance(l => l + amt)} 
            />
          )}

          {activeTab === 'AI Assistant' && <ChatBot selectedStock={selectedStock} />}

          {/* Fallback for other tabs */}
          {!['Home', 'Market Prices', 'Wallet', 'AI Assistant'].includes(activeTab) && (
            <div className="flex flex-col items-center justify-center py-64 text-zinc-800 font-black uppercase tracking-[0.5em] space-y-10 animate-pulse">
              <div className="w-16 h-16 border-4 border-zinc-900 border-t-primary-color rounded-full animate-spin"></div>
              <p className="text-sm">Neural Tunneling in progress...</p>
            </div>
          )}
        </div>
      </Layout>
    </div>
  );
};

export default App;
