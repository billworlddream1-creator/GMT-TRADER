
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
  Label,
  ReferenceDot,
  Legend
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
      <div className="bg-[#050608]/95 border border-primary-color/30 p-4 rounded-xl shadow-[0_0_30px_rgba(var(--primary-color-rgb),0.15)] backdrop-blur-xl z-50 min-w-[200px] border-l-4">
        <div className="flex flex-col gap-1 mb-3 border-b border-white/5 pb-2">
          <span className="text-zinc-500 text-[9px] font-black uppercase tracking-widest">Temporal Node</span>
          <span className="text-white font-mono text-xs">{label}</span>
        </div>
        <div className="space-y-2">
          <div className="flex justify-between items-center">
            <span className="text-primary-color text-[9px] font-black uppercase tracking-wider">Price</span>
            <span className="text-white font-black mono text-sm">${data.value.toFixed(2)}</span>
          </div>
          {data.ma20 && (
            <div className="flex justify-between items-center">
              <span className="text-amber-500 text-[9px] font-black uppercase tracking-wider">MA(20)</span>
              <span className="text-amber-200/80 font-bold mono text-[10px]">${data.ma20.toFixed(2)}</span>
            </div>
          )}
          <div className="flex justify-between items-center">
            <span className="text-zinc-500 text-[9px] font-black uppercase tracking-wider">Volume</span>
            <span className="text-zinc-400 font-bold mono text-[10px]">{data.volume.toLocaleString()}</span>
          </div>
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
      <rect x={x} y={y} width={width} height={Math.max(1, height)} fill={color} stroke="none" opacity={0.8} />
    </g>
  );
};

export const MarketChart: React.FC<MarketChartProps> = ({ data, chartType = 'Area', activeOrders = [], isAnalyzing = false }) => {
  const isUp = data.changePercent >= 0;
  const color = isUp ? '#10b981' : '#ef4444';
  const [showMA, setShowMA] = useState(true);

  const chartData = useMemo(() => {
    return data.history.map((d, i) => {
      const volatility = 2.0;
      const close = d.value;
      const open = i === 0 ? close - (Math.random() - 0.5) * volatility : data.history[i-1].value;
      const high = Math.max(open, close) + Math.random() * volatility;
      const low = Math.min(open, close) - Math.random() * volatility;
      
      // Calculate 20-period SMA
      let ma20 = 0;
      if (i >= 19) {
        const slice = data.history.slice(i - 19, i + 1);
        ma20 = slice.reduce((acc, curr) => acc + curr.value, 0) / 20;
      } else if (i > 0) {
        const slice = data.history.slice(0, i + 1);
        ma20 = slice.reduce((acc, curr) => acc + curr.value, 0) / (i + 1);
      } else {
        ma20 = d.value;
      }

      return { 
        ...d, 
        open, 
        close, 
        high, 
        low, 
        ma20,
        body: [Math.min(open, close), Math.max(open, close)], 
        volume: Math.floor(Math.random() * 5000 + 1000) 
      };
    });
  }, [data.history]);

  const lastPoint = chartData[chartData.length - 1];
  const relevantOrders = activeOrders.filter(o => o.symbol === data.symbol);

  return (
    <div className="w-full h-full flex flex-col relative group overflow-hidden rounded-[2.5rem] bg-[#050608] border border-white/5">
      {/* Simulation/Analysis Overlay */}
      {isAnalyzing && (
        <div className="absolute inset-0 z-[60] pointer-events-none flex flex-col items-center justify-center overflow-hidden">
          <div className="absolute inset-0 bg-[var(--primary-glow)] opacity-10 animate-pulse"></div>
          <div className="absolute inset-0 opacity-10" style={{ backgroundImage: 'radial-gradient(circle at 2px 2px, var(--primary-color) 1px, transparent 0)', backgroundSize: '32px 32px' }}></div>
          <div className="w-full h-[2px] bg-gradient-to-r from-transparent via-primary-color to-transparent shadow-[0_0_40px_var(--primary-color)] absolute top-0 animate-[scan_2s_ease-in-out_infinite]"></div>
          
          <div className="bg-black/95 border border-primary-color/40 px-12 py-6 rounded-[2.5rem] backdrop-blur-2xl animate-in zoom-in-75 duration-500 shadow-[0_0_100px_rgba(var(--primary-color-rgb),0.25)]">
            <div className="flex flex-col items-center gap-4">
              <div className="flex gap-2">
                 {[...Array(4)].map((_, i) => <div key={i} className="w-1.5 h-1.5 bg-primary-color rounded-full animate-bounce" style={{ animationDelay: `${i*0.15}s` }} />)}
              </div>
              <span className="text-primary-color font-black text-[10px] uppercase tracking-[0.6em] animate-pulse">Neural Validation</span>
            </div>
          </div>
        </div>
      )}

      <style>{`
        @keyframes scan {
          0% { top: -10%; opacity: 0; }
          10% { opacity: 1; }
          90% { opacity: 1; }
          100% { top: 110%; opacity: 0; }
        }
      `}</style>

      {/* Advanced Chart Controls */}
      <div className="absolute top-6 left-1/2 -translate-x-1/2 z-40 flex gap-4 bg-black/60 p-2 rounded-2xl border border-white/10 backdrop-blur-xl">
        <button 
          onClick={() => setShowMA(!showMA)}
          className={`px-4 py-2 rounded-xl text-[9px] font-black uppercase tracking-widest transition-all ${showMA ? 'bg-amber-500/10 text-amber-500 border border-amber-500/20' : 'text-zinc-600 hover:text-zinc-400'}`}
        >
          SMA (20)
        </button>
        <div className="w-px h-6 bg-zinc-800 self-center"></div>
        <div className="flex items-center gap-3 px-2">
          <span className="text-[9px] font-black text-zinc-600 uppercase">Window</span>
          <span className="text-[10px] font-black text-white mono">24H</span>
        </div>
      </div>

      <ResponsiveContainer width="100%" height="100%">
        <ComposedChart data={chartData} margin={{ top: 80, right: 20, left: 10, bottom: 0 }}>
          <defs>
            <linearGradient id="chartGradient" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor={color} stopOpacity={0.3} />
              <stop offset="70%" stopColor={color} stopOpacity={0.02} />
              <stop offset="100%" stopColor={color} stopOpacity={0} />
            </linearGradient>
            <linearGradient id="volGradient" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#ffffff" stopOpacity={0.1} />
              <stop offset="100%" stopColor="#ffffff" stopOpacity={0.02} />
            </linearGradient>
            <filter id="glow" x="-20%" y="-20%" width="140%" height="140%">
              <feGaussianBlur stdDeviation="6" result="blur" />
              <feComposite in="SourceGraphic" in2="blur" operator="over" />
            </filter>
          </defs>
          
          <CartesianGrid strokeDasharray="4 4" stroke="rgba(255,255,255,0.02)" vertical={false} />
          
          <XAxis 
            dataKey="time" 
            axisLine={false} 
            tickLine={false} 
            tick={{ fill: '#4b5563', fontSize: 9, fontWeight: 700 }}
            minTickGap={50}
          />
          
          <YAxis 
            yAxisId="price"
            orientation="right" 
            domain={['auto', 'auto']} 
            stroke="transparent" 
            fontSize={9} 
            tick={{ fill: '#9ca3af', fontWeight: 800, fontSize: 10 }}
            tickLine={false} 
            axisLine={false} 
            tickFormatter={(v) => `$${v.toFixed(0)}`}
            width={60}
          />

          <YAxis 
            yAxisId="volume"
            orientation="left"
            domain={[0, (data: any) => data * 5]}
            hide={true}
          />

          <Tooltip content={<CustomTooltip />} cursor={{ stroke: 'rgba(255,255,255,0.1)', strokeWidth: 1 }} />
          
          <Bar 
            yAxisId="volume"
            dataKey="volume" 
            fill="url(#volGradient)" 
            barSize={6} 
            radius={[2, 2, 0, 0]} 
          />

          {chartType === 'Area' && (
            <Area 
              yAxisId="price"
              type="monotone" 
              dataKey="value" 
              stroke={color} 
              strokeWidth={4} 
              fill="url(#chartGradient)" 
              filter="url(#glow)" 
              animationDuration={1500}
            />
          )}
          {chartType === 'Line' && (
            <Line 
              yAxisId="price"
              type="monotone" 
              dataKey="value" 
              stroke={color} 
              strokeWidth={4} 
              dot={false} 
              filter="url(#glow)" 
              animationDuration={1500}
            />
          )}
          {chartType === 'Bar' && (
            <Bar 
              yAxisId="price"
              dataKey="value" 
              fill={color} 
              opacity={0.6} 
              radius={[4, 4, 0, 0]} 
              barSize={12} 
            />
          )}
          {chartType === 'Candle' && (
            <Bar 
              yAxisId="price"
              dataKey="body" 
              shape={<CandleShape />} 
              barSize={10} 
            />
          )}

          {showMA && (
            <Line 
              yAxisId="price"
              type="monotone" 
              dataKey="ma20" 
              stroke="#f59e0b" 
              strokeWidth={2} 
              dot={false} 
              opacity={0.6}
              strokeDasharray="5 5"
              animationDuration={2000}
            />
          )}
          
          {relevantOrders.map((order, idx) => (
            <React.Fragment key={order.id}>
              <ReferenceLine 
                yAxisId="price"
                y={order.price} 
                stroke={order.type === 'BUY' ? '#10b981' : '#ef4444'} 
                strokeWidth={1}
                strokeDasharray="6 3"
                opacity={0.9}
              >
                <Label 
                  value={`${order.type} ORDER # ${order.id}`} 
                  position="insideTopRight" 
                  fill={order.type === 'BUY' ? '#10b981' : '#ef4444'} 
                  fontSize={8} 
                  fontWeight="900" 
                  className="uppercase tracking-[0.2em]"
                  offset={10}
                />
              </ReferenceLine>
              {idx === 0 && (
                 <ReferenceDot 
                    yAxisId="price"
                    y={order.price} 
                    x={lastPoint.time} 
                    r={5} 
                    fill={order.type === 'BUY' ? '#10b981' : '#ef4444'} 
                    stroke="#fff" 
                    strokeWidth={2}
                 >
                    <animate attributeName="r" from="5" to="20" dur="1.5s" repeatCount="indefinite" />
                    <animate attributeName="opacity" from="0.8" to="0" dur="1.5s" repeatCount="indefinite" />
                 </ReferenceDot>
              )}
            </React.Fragment>
          ))}

          <ReferenceLine 
            yAxisId="price"
            y={lastPoint.value} 
            stroke={color} 
            strokeDasharray="4 4" 
            opacity={0.2} 
          />

          <Brush 
            dataKey="time" 
            height={30} 
            stroke="#1f2937" 
            fill="#0a0b0d" 
            travellerWidth={10}
            startIndex={Math.max(0, chartData.length - 30)}
            padding={{ top: 0, bottom: 0 }}
          >
            <ComposedChart>
              <Area dataKey="value" fill={color} stroke="none" opacity={0.1} />
            </ComposedChart>
          </Brush>
        </ComposedChart>
      </ResponsiveContainer>
      
      {/* Real-time Status Indicators */}
      <div className="absolute bottom-16 left-8 flex items-center gap-6 pointer-events-none z-10 opacity-60">
         <div className="flex items-center gap-3">
            <div className="w-1.5 h-1.5 rounded-full bg-emerald-500"></div>
            <span className="text-[8px] font-black text-white uppercase tracking-widest">Feed: 100% Stable</span>
         </div>
         <div className="flex items-center gap-3">
            <div className="w-1.5 h-1.5 rounded-full bg-amber-500"></div>
            <span className="text-[8px] font-black text-white uppercase tracking-widest">Latency: 14ms</span>
         </div>
      </div>
    </div>
  );
};
