
import React from 'react';
import { StockData, PortfolioHistory, PaymentMethod, ProfitFeedItem, Transaction, TrendingInsight, TradingBot, Trader, LiveMarketInsight } from './types';

export const MOCK_STOCKS: StockData[] = [
  {
    symbol: 'BTC',
    name: 'Bitcoin / Global',
    price: 68432.12,
    change: 1243.50,
    changePercent: 1.85,
    volume: '34.1B',
    marketCap: '1.34T',
    sector: 'Crypto',
    history: Array.from({ length: 40 }, (_, i) => ({ time: `${i}:00`, value: 65000 + Math.random() * 5000 }))
  },
  {
    symbol: 'ETH',
    name: 'Ethereum / Global',
    price: 3412.55,
    change: 45.20,
    changePercent: 1.34,
    volume: '12.8B',
    marketCap: '410B',
    sector: 'Crypto',
    history: Array.from({ length: 40 }, (_, i) => ({ time: `${i}:00`, value: 3300 + Math.random() * 200 }))
  },
  {
    symbol: 'SOL',
    name: 'Solana Ecosystem',
    price: 145.22,
    change: 8.12,
    changePercent: 5.92,
    volume: '4.2B',
    marketCap: '64B',
    sector: 'Crypto',
    history: Array.from({ length: 40 }, (_, i) => ({ time: `${i}:00`, value: 130 + Math.random() * 20 }))
  },
  {
    symbol: 'BNB',
    name: 'Binance Coin',
    price: 592.12,
    change: 12.45,
    changePercent: 2.15,
    volume: '1.8B',
    marketCap: '90B',
    sector: 'Crypto',
    history: Array.from({ length: 40 }, (_, i) => ({ time: `${i}:00`, value: 580 + Math.random() * 30 }))
  },
  {
    symbol: 'ADA',
    name: 'Cardano',
    price: 0.452,
    change: -0.012,
    changePercent: -2.58,
    volume: '450M',
    marketCap: '16B',
    sector: 'Crypto',
    history: Array.from({ length: 40 }, (_, i) => ({ time: `${i}:00`, value: 0.44 + Math.random() * 0.05 }))
  },
  {
    symbol: 'NVDA',
    name: 'NVIDIA Corp.',
    price: 875.28,
    change: 15.42,
    changePercent: 1.79,
    volume: '41.2M',
    marketCap: '2.19T',
    sector: 'Semiconductors',
    history: Array.from({ length: 40 }, (_, i) => ({ time: `${i}:00`, value: 850 + Math.random() * 50 }))
  }
];

export const MOCK_TRENDING: TrendingInsight[] = [
  { symbol: 'BTC', hotness: 98, sentiment: 'Bullish', socialVolume: '2.4M' },
  { symbol: 'SOL', hotness: 92, sentiment: 'Bullish', socialVolume: '1.8M' },
  { symbol: 'BNB', hotness: 88, sentiment: 'Bullish', socialVolume: '1.1M' },
  { symbol: 'NVDA', hotness: 85, sentiment: 'Bullish', socialVolume: '1.2M' }
];

export const MOCK_PORTFOLIO_HISTORY: PortfolioHistory[] = [
  { date: '08:00', value: 32000 },
  { date: '10:00', value: 34500 },
  { date: '12:00', value: 33800 },
  { date: '14:00', value: 38200 },
  { date: '16:00', value: 42942 },
  { date: '18:00', value: 41500 },
  { date: '20:00', value: 44000 }
];

export const MOCK_LIVE_INSIGHTS: LiveMarketInsight[] = [
  { id: '1', type: 'SIGNAL', text: 'BTC Bullish crossover on 4h timeframe detected.', timestamp: '12:05' },
  { id: '2', type: 'NEWS', text: 'Global ETF inflows reach new record highs this quarter.', timestamp: '12:08' },
  { id: '3', type: 'ALERT', text: 'High volatility expected in SOL due to ecosystem expansion news.', timestamp: '12:12' }
];

// Added missing MOCK_BOTS and MOCK_LEADERBOARD to fix App.tsx import errors
export const MOCK_BOTS: TradingBot[] = [
  { 
    id: 'bot_1', 
    name: 'Neural Scalper v1', 
    strategy: 'RSI Mean Reversion', 
    asset: 'BTC', 
    status: 'Active', 
    pnl: 1250.40, 
    winRate: 72, 
    maxDrawdown: 4.5, 
    avgDuration: '15m', 
    lastTrade: '10m ago', 
    logs: ['Buy signal BTC @ 68400', 'Sell signal BTC @ 68450'] 
  },
  { 
    id: 'bot_2', 
    name: 'Volatility Arb', 
    strategy: 'Delta Neutral', 
    asset: 'ETH', 
    status: 'Idle', 
    pnl: -45.20, 
    winRate: 88, 
    maxDrawdown: 1.2, 
    avgDuration: '4h', 
    lastTrade: '1h ago', 
    logs: [] 
  }
];

export const MOCK_LEADERBOARD: Trader[] = [
  { rank: 1, name: 'Alpha_Trader', winRate: 94, roi: 1240, profit: '$1.2M', status: 'Trading' },
  { rank: 2, name: 'Satoshi_Legacy', winRate: 88, roi: 850, profit: '$420K', status: 'Online' },
  { rank: 3, name: 'Bull_Hunter', winRate: 72, roi: 640, profit: '$310K', status: 'Trading' }
];

// Added isDark: true to each theme to fix ThemeConfig assignment errors in App.tsx
export const THEMES = [
  { primary: '#10b981', primaryGlow: 'rgba(16, 185, 129, 0.25)', background: '#050608', isDark: true, name: 'Emerald Night' },
  { primary: '#3b82f6', primaryGlow: 'rgba(59, 130, 246, 0.25)', background: '#050608', isDark: true, name: 'Cyber Blue' },
  { primary: '#8b5cf6', primaryGlow: 'rgba(139, 92, 246, 0.25)', background: '#050608', isDark: true, name: 'Royal Violet' },
  { primary: '#f59e0b', primaryGlow: 'rgba(245, 158, 11, 0.25)', background: '#050608', isDark: true, name: 'Amber Glow' },
  { primary: '#ef4444', primaryGlow: 'rgba(239, 68, 68, 0.25)', background: '#050608', isDark: true, name: 'Crimson Ops' },
  { primary: '#06b6d4', primaryGlow: 'rgba(6, 182, 212, 0.25)', background: '#020617', isDark: true, name: 'Deep Sea' }
];

export const MOCK_TRANSACTIONS: Transaction[] = [
  { id: 'tx1', type: 'DEPOSIT', amount: 5000, status: 'COMPLETED', timestamp: '2024-03-20 10:30' },
  { id: 'tx2', type: 'TRADE', amount: 1250, asset: 'BTC', status: 'COMPLETED', timestamp: '2024-03-20 12:45' }
];

export const MOCK_PROFIT_FEED: ProfitFeedItem[] = [
  { id: 'p1', name: 'Alex Rivers', avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Alex', asset: 'BTC', dayYield: 2450.20, strikeRate: 88, timestamp: '12:04' },
  { id: 'p2', name: 'Jordan West', avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Jordan', asset: 'NVDA', dayYield: 1840.55, strikeRate: 72, timestamp: '12:05' }
];

export const MOCK_PAYMENT_METHODS: PaymentMethod[] = [
  { id: 'pm_1', type: 'BANK', provider: 'Wells Fargo', accountNumber: '**** 8822', isInternational: true, status: 'ACTIVE' }
];

export const ICONS: Record<string, React.ReactNode> = {
  Home: (
    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" />
    </svg>
  ),
  MarketPrices: (
    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 12l3-3 3 3 4-4M8 21l4-4 4 4M3 4h18" />
    </svg>
  ),
  MyPortfolio: (
    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 10h18M7 15h1m4 0h1m-7 4h12a3 3 0 003-3V8a3 3 0 00-3-3H6a3 3 0 00-3 3v8a3 3 0 003 3z" />
    </svg>
  ),
  Wallet: (
    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 9V7a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2m2 4h10a2 2 0 002-2v-6a2 2 0 00-2-2H9a2 2 0 00-2 2v6a2 2 0 002 2zm7-5a2 2 0 11-4 0 2 2 0 014 0z" />
    </svg>
  ),
  AIAssistant: (
    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 10h.01M12 10h.01M16 10h.01M9 16H5a2 2 0 01-2-2V6a2 2 0 012-2h14a2 2 0 012 2v8a2 2 0 01-2 2h-5l-5 5v-5z" />
    </svg>
  )
};
