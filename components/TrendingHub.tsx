
import React from 'react';
import { MOCK_STOCKS, MOCK_TRENDING } from '../constants';
import { StockData } from '../types';

interface TrendingHubProps {
  onSelectStock: (stock: StockData) => void;
}

export const TrendingHub: React.FC<TrendingHubProps> = ({ onSelectStock }) => {
  const cryptoMarket = MOCK_STOCKS.filter(s => s.sector === 'Crypto');

  return (
    <div className="space-y-10">
      {/* Global Asset Insights Matrix */}
      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-8">
        {MOCK_TRENDING.map((trend) => (
          <div 
            key={trend.symbol}
            className="bg-[#0f1115]/60 border border-zinc-800/60 p-10 rounded-[2.5rem] relative overflow-hidden group cursor-pointer hover:border-primary-color transition-all backdrop-blur-md"
            onClick={() => {
              const stock = MOCK_STOCKS.find(s => s.symbol === trend.symbol);
              if (stock) onSelectStock(stock);
            }}
          >
            <div className="absolute inset-0 bg-primary-glow opacity-0 group-hover:opacity-[0.05] transition-opacity"></div>
            <div className="flex justify-between items-start mb-8 relative z-10">
               <div>
                 <p className="text-[9px] font-black text-zinc-600 uppercase tracking-widest mb-2">Social Momentum</p>
                 <h4 className="text-4xl font-black text-white tracking-tighter">{trend.symbol}</h4>
               </div>
               <div className={`px-4 py-1 rounded-lg text-[9px] font-black uppercase tracking-widest ${trend.sentiment === 'Bullish' ? 'bg-emerald-500/10 text-emerald-500 border border-emerald-500/20' : 'bg-red-500/10 text-red-500 border border-red-500/20'}`}>
                 {trend.sentiment}
               </div>
            </div>
            <div className="flex items-end justify-between relative z-10">
               <div>
                 <p className="text-[9px] text-zinc-600 uppercase mb-2 tracking-widest">Institutional Vol</p>
                 <p className="text-lg font-black text-white mono">{trend.socialVolume}</p>
               </div>
               <div className="text-right">
                 <p className="text-[9px] text-zinc-600 uppercase mb-2 tracking-widest">Hotness</p>
                 <div className="flex items-center gap-2">
                    <span className="text-lg font-black text-white mono">{trend.hotness}%</span>
                    <div className="w-2 h-2 rounded-full bg-primary-color animate-ping"></div>
                 </div>
               </div>
            </div>
            <div className="mt-8 h-1 w-full bg-zinc-900 rounded-full overflow-hidden relative z-10">
               <div className="h-full bg-primary-color opacity-50 transition-all duration-1000" style={{ width: `${trend.hotness}%` }}></div>
            </div>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
        {/* Real-time Crypto Market Depth */}
        <div className="lg:col-span-5 bg-[#0f1115]/40 border border-zinc-800/50 rounded-[3rem] p-10 backdrop-blur-md">
          <div className="flex justify-between items-center mb-10">
            <h4 className="text-xs font-black text-zinc-500 uppercase tracking-[0.2em] flex items-center gap-4">
               <span className="w-1.5 h-6 bg-primary-color rounded-full"></span>
               Global Crypto Matrix
            </h4>
            <span className="text-[9px] text-zinc-700 font-black uppercase tracking-widest">Real-time Node</span>
          </div>
          <div className="space-y-4">
            {cryptoMarket.map((stock) => (
              <div 
                key={stock.symbol}
                onClick={() => onSelectStock(stock)}
                className="flex items-center justify-between p-6 bg-black/40 border border-zinc-800/50 rounded-[1.5rem] cursor-pointer hover:bg-zinc-800/40 hover:border-primary-color/40 transition-all group"
              >
                <div className="flex items-center gap-6">
                  <div className="w-14 h-14 rounded-2xl bg-zinc-900 flex items-center justify-center font-black text-xl text-zinc-400 border border-zinc-800 group-hover:border-primary-color/50 transition-all shadow-inner">
                    {stock.symbol[0]}
                  </div>
                  <div>
                    <p className="font-black text-white text-lg tracking-tight leading-none mb-1">{stock.symbol}</p>
                    <p className="text-[9px] text-zinc-600 uppercase font-black tracking-widest">{stock.name}</p>
                  </div>
                </div>
                <div className="text-right">
                  <p className="text-lg font-black text-white mono mb-1">${stock.price.toLocaleString(undefined, { minimumFractionDigits: 2 })}</p>
                  <p className={`text-[10px] font-black tracking-widest ${stock.changePercent >= 0 ? 'text-emerald-500' : 'text-red-500'}`}>
                    {stock.changePercent >= 0 ? '+' : ''}{stock.changePercent.toFixed(2)}%
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Tactical Heatmap Overlay */}
        <div className="lg:col-span-7 bg-[#0f1115]/40 border border-zinc-800/50 rounded-[3rem] p-10 relative overflow-hidden backdrop-blur-md">
           <div className="flex justify-between items-center mb-12 relative z-10">
              <h4 className="text-xs font-black text-zinc-500 uppercase tracking-[0.2em]">Institutional Matrix Heatmap</h4>
              <div className="flex gap-8">
                 <div className="flex items-center gap-3">
                    <div className="w-2.5 h-2.5 rounded-full bg-emerald-500 shadow-[0_0_10px_#10b981]"></div>
                    <span className="text-[9px] text-zinc-600 font-black uppercase tracking-widest">Growth Zone</span>
                 </div>
                 <div className="flex items-center gap-3">
                    <div className="w-2.5 h-2.5 rounded-full bg-red-500 shadow-[0_0_10px_#ef4444]"></div>
                    <span className="text-[9px] text-zinc-600 font-black uppercase tracking-widest">Correction</span>
                 </div>
              </div>
           </div>

           <div className="grid grid-cols-2 md:grid-cols-3 gap-6 relative z-10">
             {MOCK_STOCKS.slice(0, 9).map(stock => (
               <div 
                 key={stock.symbol}
                 onClick={() => onSelectStock(stock)}
                 className={`h-40 rounded-[2.5rem] flex flex-col items-center justify-center border transition-all cursor-pointer group p-6 text-center ${
                   stock.changePercent >= 0 
                     ? 'bg-emerald-500/5 border-emerald-500/10 hover:border-emerald-500/50 hover:bg-emerald-500/10' 
                     : 'bg-red-500/5 border-red-500/10 hover:border-red-500/50 hover:bg-red-500/10'
                 }`}
               >
                 <span className="text-4xl font-black text-white tracking-tighter group-hover:scale-110 transition-transform mb-2">{stock.symbol}</span>
                 <span className={`text-xs font-black uppercase tracking-widest ${stock.changePercent >= 0 ? 'text-emerald-500' : 'text-red-500'}`}>
                   {stock.changePercent >= 0 ? '+' : ''}{stock.changePercent.toFixed(2)}%
                 </span>
                 <span className="text-[8px] text-zinc-700 font-black uppercase tracking-widest mt-4 opacity-40 group-hover:opacity-100 transition-opacity">{stock.name}</span>
               </div>
             ))}
           </div>
           
           <div className="absolute inset-0 bg-primary-glow pointer-events-none opacity-[0.05]"></div>
        </div>
      </div>
    </div>
  );
};
