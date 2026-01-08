
import React, { useMemo, useEffect, useState } from 'react';
import { 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer, 
  Area, 
  ComposedChart, 
  Line,
  Bar,
  ReferenceLine,
  Brush,
  Label
} from 'recharts';
import { StockData, TradeOrder } from '../types';

export type ChartType = 'Line' | 'Area' | 'Candle' | 'Bar';

interface MarketChartProps {
  data: StockData;
  chartType?: ChartType;
  activeOrders?: TradeOrder[];
  isAnalyzing?: boolean;
}

const CustomTooltip = ({ active, payload, label }: any) => {
  if (active && payload && payload.length) {
    const data = payload[0].payload;
    return (
      <div className="bg-[#050608]/90 border border-emerald-500/30 p-4 rounded-xl shadow-[0_0_30px_rgba(16,185,129,0.15)] backdrop-blur-md z-50 min-w-[180px]">
        <div className="flex flex-col gap-1 mb-3 border-b border-emerald-500/20 pb-2">
          <span className="text-emerald-500/70 text-[10px] font-black uppercase tracking-widest">Time Node</span>
          <span className="text-emerald-100 font-mono text-xs shadow-black drop-shadow-md">{label}</span>
        </div>
        <div className="flex justify-between items-center gap-12 mb-1">
          <span className="text-emerald-500 text-[10px] font-black uppercase tracking-wider">Price</span>
          <span className="text-white font-black mono text-sm drop-shadow-md">${data.value.toFixed(2)}</span>
        </div>
        <div className="flex justify-between items-center gap-12 mt-1">
          <span className="text-zinc-500 text-[10px] font-black uppercase tracking-wider">Vol</span>
          <span className="text-zinc-400 font-bold mono text-[10px]">{data.volume.toFixed(0)}</span>
        </div>
      </div>
    );
  }
  return null;
};

const CandleShape = (props: any) => {
  const { x, y, width, height, payload, yAxis } = props;
  const isUp = payload.close >= payload.open;
  const color = isUp ? '#10b981' : '#ef4444';
  if (!yAxis) return null;
  const yHigh = yAxis.scale(payload.high);
  const yLow = yAxis.scale(payload.low);
  const xMid = x + width / 2;
  return (
    <g>
      <line x1={xMid} y1={yHigh} x2={xMid} y2={yLow} stroke={color} strokeWidth={1} />
      <rect x={x} y={y} width={width} height={Math.max(1, height)} fill={color} stroke="none" />
    </g>
  );
};

export const MarketChart: React.FC<MarketChartProps> = ({ data, chartType = 'Area', activeOrders = [], isAnalyzing = false }) => {
  const isUp = data.changePercent >= 0;
  const color = isUp ? '#10b981' : '#ef4444';

  const chartData = useMemo(() => {
    return data.history.map((d, i) => {
      const volatility = 2.0;
      const close = d.value;
      const open = i === 0 ? close - (Math.random() - 0.5) * volatility : data.history[i-1].value;
      const high = Math.max(open, close) + Math.random() * volatility;
      const low = Math.min(open, close) - Math.random() * volatility;
      return { ...d, open, close, high, low, body: [Math.min(open, close), Math.max(open, close)], volume: Math.random() * 500 + 100 };
    });
  }, [data.history]);

  const lastPoint = chartData[chartData.length - 1];

  // Filters orders for the current symbol to display on chart
  const relevantOrders = activeOrders.filter(o => o.symbol === data.symbol);

  return (
    <div className="w-full h-full flex flex-col relative group overflow-hidden rounded-[2.5rem]">
      {/* Simulation/Analysis Overlay */}
      {isAnalyzing && (
        <div className="absolute inset-0 z-50 pointer-events-none flex flex-col items-center justify-center">
          <div className="absolute inset-0 bg-primary-color/5 animate-pulse"></div>
          <div className="w-full h-0.5 bg-primary-color shadow-[0_0_15px_var(--primary-color)] absolute top-0 animate-[scan_2s_linear_infinite]"></div>
          <div className="bg-black/80 border border-primary-color/50 px-6 py-3 rounded-full backdrop-blur-md animate-bounce">
            <span className="text-primary-color font-black text-[10px] uppercase tracking-[0.4em]">Analyzing Market Execution...</span>
          </div>
        </div>
      )}

      <style>{`
        @keyframes scan {
          0% { top: 0%; opacity: 0; }
          10% { opacity: 1; }
          90% { opacity: 1; }
          100% { top: 100%; opacity: 0; }
        }
      `}</style>

      <ResponsiveContainer width="100%" height="100%">
        <ComposedChart data={chartData} margin={{ top: 20, right: 10, left: 10, bottom: 0 }}>
          <defs>
            <linearGradient id="chartGradient" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor={color} stopOpacity={0.4} />
              <stop offset="70%" stopColor={color} stopOpacity={0.05} />
              <stop offset="100%" stopColor={color} stopOpacity={0} />
            </linearGradient>
          </defs>
          
          <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" vertical={false} />
          <XAxis dataKey="time" hide={true} />
          <YAxis 
            orientation="right" 
            domain={['auto', 'auto']} 
            stroke="#ffffff40" 
            fontSize={10} 
            tickLine={false} 
            axisLine={false} 
            tickFormatter={(v) => `$${v}`}
            width={50}
          />
          <Tooltip content={<CustomTooltip />} cursor={{ stroke: 'var(--primary-color)', strokeWidth: 1, strokeDasharray: '4 4', opacity: 0.3 }} />
          
          {chartType === 'Area' && (
            <Area type="monotone" dataKey="value" stroke={color} strokeWidth={3} fill="url(#chartGradient)" filter="url(#glow)" />
          )}
          {chartType === 'Line' && (
            <Line type="monotone" dataKey="value" stroke={color} strokeWidth={3} dot={false} filter="url(#glow)" />
          )}
          {chartType === 'Bar' && (
            <Bar dataKey="value" fill={color} opacity={0.6} radius={[4, 4, 0, 0]} barSize={12} />
          )}
          {chartType === 'Candle' && (
            <Bar dataKey="body" shape={<CandleShape />} barSize={10} />
          )}
          
          {/* Market Entry Reference Lines */}
          {relevantOrders.map(order => (
            <ReferenceLine 
              key={order.id} 
              y={order.price} 
              stroke={order.type === 'BUY' ? '#10b981' : '#ef4444'} 
              strokeWidth={1.5}
              strokeDasharray="5 5"
              isFront={true}
            >
              <Label 
                value={`${order.type} Entry: $${order.price.toFixed(2)}`} 
                position="left" 
                fill={order.type === 'BUY' ? '#10b981' : '#ef4444'} 
                fontSize={9} 
                fontWeight="900" 
                className="uppercase tracking-widest"
              />
            </ReferenceLine>
          ))}

          <ReferenceLine y={lastPoint.value} stroke={color} strokeDasharray="3 3" opacity={0.5} />

          <Brush 
            dataKey="time" 
            height={20} 
            stroke="var(--primary-color)" 
            fill="transparent" 
            tickFormatter={() => ''} 
            startIndex={Math.max(0, chartData.length - 25)}
            opacity={0.2}
          />
        </ComposedChart>
      </ResponsiveContainer>
      
      <div className="absolute top-4 left-4 flex gap-3 pointer-events-none z-10">
         <div className={`px-4 py-2 rounded-full border ${isUp ? 'bg-emerald-500/10 border-emerald-500/30 text-emerald-500 shadow-[0_0_15px_rgba(16,185,129,0.2)]' : 'bg-red-500/10 border-red-500/30 text-red-500'} font-black text-[10px] uppercase tracking-widest backdrop-blur-xl`}>
            Global Price: ${lastPoint.value.toFixed(2)}
         </div>
      </div>
    </div>
  );
};
