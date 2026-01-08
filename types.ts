
export type AccountMode = 'DEMO' | 'LIVE';

export interface User {
  id: string;
  name: string;
  email: string;
  avatar?: string;
  tier: 'Standard' | 'Pro' | 'Elite';
  demoBalance: number;
  liveBalance: number;
  paymentMethods: PaymentMethod[];
}

export interface ProfitFeedItem {
  id: string;
  name: string;
  avatar: string;
  asset: string;
  dayYield: number;
  strikeRate: number;
  timestamp: string;
}

export interface PaymentMethod {
  id: string;
  type: 'BANK' | 'WALLET';
  provider: string;
  accountNumber: string;
  isInternational: boolean;
  status: 'ACTIVE' | 'INACTIVE';
}

export interface Transaction {
  id: string;
  type: 'DEPOSIT' | 'WITHDRAWAL' | 'TRADE';
  amount: number;
  status: 'COMPLETED' | 'PENDING' | 'FAILED';
  asset?: string;
  timestamp: string;
}

export interface StockData {
  symbol: string;
  name: string;
  price: number;
  change: number;
  changePercent: number;
  volume: string;
  marketCap: string;
  history: { time: string; value: number }[];
  sector?: string;
}

export interface TrendingInsight {
  symbol: string;
  hotness: number; // 0-100
  sentiment: 'Bullish' | 'Bearish';
  socialVolume: string;
}

export interface PortfolioItem {
  symbol: string;
  shares: number;
  avgCost: number;
  currentPrice: number;
  stopper?: number; 
  taker?: number;   
  risk: 'Low' | 'Medium' | 'High';
}

export interface PortfolioHistory {
  date: string;
  value: number;
}

export interface TradeOrder {
  id: string;
  symbol: string;
  type: 'BUY' | 'SELL';
  shares: number;
  price: number;
  stopper: number;
  taker: number;
  status: 'PENDING' | 'EXECUTED' | 'CANCELLED';
  timestamp: string;
  accountMode: AccountMode;
}

export interface ChatMessage {
  id: string;
  role: 'user' | 'model';
  text: string;
  timestamp: Date;
}

export interface AIInsight {
  sentiment: 'Bullish' | 'Bearish' | 'Neutral';
  summary: string;
  keyFactors: string[];
  sources: { title: string; web: { uri: string } }[];
}

export type BotStatus = 'Active' | 'Idle' | 'Paused';

export interface TradingBot {
  id: string;
  name: string;
  strategy: string;
  asset: string;
  status: BotStatus;
  pnl: number;
  winRate: number;
  maxDrawdown: number;
  avgDuration: string;
  lastTrade: string;
  logs: string[];
}

export interface Trader {
  rank: number;
  name: string;
  winRate: number;
  roi: number;
  profit: string;
  status: 'Online' | 'Trading';
}

export interface ThemeConfig {
  primary: string;
  primaryGlow: string;
  background: string;
  isDark: boolean;
}

export interface SentimentSnapshot {
  timestamp: string;
  bullish: number;
  bearish: number;
}

export interface LiveMarketInsight {
  id: string;
  text: string;
  type: 'SIGNAL' | 'NEWS' | 'ALERT';
  timestamp: string;
}

export type AppTab = 'Home' | 'Market Prices' | 'My Portfolio' | 'Auto Trading' | 'Live Profits' | 'Top Traders' | 'AI Assistant' | 'Help Guides' | 'Wallet' | 'Settings' | 'Admin';
