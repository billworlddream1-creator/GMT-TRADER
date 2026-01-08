
import React, { useState, useRef, useEffect } from 'react';
import { GoogleGenAI } from "@google/genai";
import { ChatMessage, StockData } from '../types';
import { soundService } from '../services/soundService';
import { getMarketInsight } from '../services/geminiService';

interface ChatBotProps {
  selectedStock?: StockData;
}

export const ChatBot: React.FC<ChatBotProps> = ({ selectedStock }) => {
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: '1',
      role: 'model',
      text: "Hello, I'm GMT AI. How can I assist your trading operations today?",
      timestamp: new Date()
    }
  ]);
  const [input, setInput] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    scrollRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, isTyping]);

  const handleSend = async (e?: React.FormEvent, textOverride?: string) => {
    e?.preventDefault();
    const messageText = textOverride || input;
    if (!messageText.trim() || isTyping) return;

    const userMessage: ChatMessage = {
      id: Date.now().toString(),
      role: 'user',
      text: messageText,
      timestamp: new Date()
    };

    setMessages(prev => [...prev, userMessage]);
    setInput('');
    setIsTyping(true);
    soundService.playVoice();

    try {
      const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
      const chat = ai.chats.create({
        model: 'gemini-3-flash-preview',
        config: {
          systemInstruction: 'You are GMT AI, a sophisticated trading assistant. Provide concise, expert-level market analysis and trading advice. Always maintain a professional and slightly futuristic tone. Avoid explicit financial advice, instead frame responses as "market analysis" or "data insights".',
        }
      });

      const response = await chat.sendMessage({ message: messageText });
      const modelText = response.text || "I'm sorry, I couldn't process that request.";

      setMessages(prev => [...prev, {
        id: (Date.now() + 1).toString(),
        role: 'model',
        text: modelText,
        timestamp: new Date()
      }]);
      soundService.playGain();
    } catch (error) {
      console.error(error);
      setMessages(prev => [...prev, {
        id: (Date.now() + 1).toString(),
        role: 'model',
        text: "Error connecting to GMT core intelligence. Please check your terminal status.",
        timestamp: new Date()
      }]);
    } finally {
      setIsTyping(false);
    }
  };

  const handleAnalyzeStock = async () => {
    if (!selectedStock || isTyping) return;
    setIsTyping(true);
    soundService.playVoice();
    
    setMessages(prev => [...prev, {
      id: Date.now().toString(),
      role: 'user',
      text: `Analyze sentiment for ${selectedStock.symbol} (${selectedStock.name}) and provide institutional insights.`,
      timestamp: new Date()
    }]);

    try {
      const insight = await getMarketInsight(selectedStock.symbol);
      const modelText = `Analysis for ${selectedStock.symbol}:
Sentiment: ${insight.sentiment}

${insight.summary}

Key Factors:
${insight.keyFactors.map(f => `• ${f}`).join('\n')}`;

      setMessages(prev => [...prev, {
        id: (Date.now() + 1).toString(),
        role: 'model',
        text: modelText,
        timestamp: new Date()
      }]);
      soundService.playGain();
    } catch (error) {
      console.error(error);
      setMessages(prev => [...prev, {
        id: (Date.now() + 1).toString(),
        role: 'model',
        text: "Institutional insight link failed. Terminal retry required.",
        timestamp: new Date()
      }]);
    } finally {
      setIsTyping(false);
    }
  };

  return (
    <div className="flex flex-col h-[650px] bg-zinc-900/50 border border-zinc-800 rounded-3xl overflow-hidden backdrop-blur-md shadow-2xl">
      {/* Chat Header */}
      <div className="p-5 border-b border-zinc-800 bg-zinc-900/80 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 bg-emerald-500 rounded-xl flex items-center justify-center text-black font-black">AI</div>
          <div>
            <h3 className="text-sm font-bold text-white uppercase tracking-tighter">GMT Intelligence Core</h3>
            <div className="flex items-center gap-1.5 mt-0.5">
              <span className="w-1.5 h-1.5 bg-emerald-500 rounded-full animate-pulse shadow-[0_0_8px_#10b981]"></span>
              <span className="text-[10px] text-zinc-500 font-bold uppercase tracking-widest">Neural Link: ACTIVE</span>
            </div>
          </div>
        </div>
        <div className="flex gap-2">
           {selectedStock && (
             <button 
               onClick={handleAnalyzeStock}
               disabled={isTyping}
               className="px-4 py-2 bg-emerald-500/10 hover:bg-emerald-500/20 border border-emerald-500/20 rounded-xl text-emerald-500 text-[10px] font-black uppercase tracking-widest transition-all disabled:opacity-50 flex items-center gap-2"
             >
               <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" /></svg>
               Analyze {selectedStock.symbol}
             </button>
           )}
           <button 
             onClick={() => {
               setMessages([{ id: 'init', role: 'model', text: "Terminal reset. AI ready for next command.", timestamp: new Date() }]);
               soundService.playVoice();
             }}
             className="p-2 text-zinc-600 hover:text-zinc-400 transition-colors bg-black/40 rounded-xl border border-zinc-800"
           >
             <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" /></svg>
           </button>
        </div>
      </div>

      {/* Messages Area */}
      <div className="flex-1 overflow-y-auto p-6 space-y-6 custom-scrollbar bg-black/20">
        {messages.map((msg) => (
          <div key={msg.id} className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}>
            <div className={`max-w-[85%] p-5 rounded-[1.5rem] text-sm leading-relaxed shadow-lg ${
              msg.role === 'user' 
                ? 'bg-emerald-500 text-black font-bold rounded-tr-none' 
                : 'bg-zinc-800/80 text-zinc-200 border border-zinc-700/50 rounded-tl-none backdrop-blur-sm'
            }`}>
              <div className="whitespace-pre-wrap">{msg.text}</div>
              <div className={`text-[9px] mt-3 opacity-50 font-black uppercase tracking-widest flex items-center gap-2 ${msg.role === 'user' ? 'text-black' : 'text-zinc-500'}`}>
                {msg.timestamp.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                <span className="opacity-30">•</span>
                {msg.role === 'user' ? 'Operator' : 'AI Node'}
              </div>
            </div>
          </div>
        ))}
        {isTyping && (
          <div className="flex justify-start">
            <div className="bg-zinc-800/50 p-5 rounded-2xl rounded-tl-none border border-zinc-700/30 flex gap-2">
              <span className="w-2 h-2 bg-emerald-500 rounded-full animate-bounce"></span>
              <span className="w-2 h-2 bg-emerald-500 rounded-full animate-bounce [animation-delay:0.2s]"></span>
              <span className="w-2 h-2 bg-emerald-500 rounded-full animate-bounce [animation-delay:0.4s]"></span>
            </div>
          </div>
        )}
        <div ref={scrollRef} />
      </div>

      {/* Input Area */}
      <form onSubmit={handleSend} className="p-5 border-t border-zinc-800 bg-zinc-900/60 backdrop-blur-md">
        <div className="relative">
          <input 
            type="text" 
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="Query institutional data matrix..." 
            className="w-full bg-black/60 border border-zinc-800 rounded-2xl px-6 py-5 pr-16 text-sm focus:outline-none focus:border-emerald-500/50 transition-all text-zinc-100 placeholder-zinc-700 shadow-inner"
          />
          <button 
            type="submit"
            disabled={!input.trim() || isTyping}
            className="absolute right-3 top-1/2 -translate-y-1/2 w-12 h-12 bg-emerald-500 text-black rounded-xl flex items-center justify-center hover:bg-emerald-400 transition-all disabled:opacity-30 shadow-xl shadow-emerald-500/10"
          >
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8" /></svg>
          </button>
        </div>
        <div className="flex justify-between items-center mt-3 px-2">
           <p className="text-[10px] text-zinc-600 italic tracking-tight font-medium">Grounded via GMT DeepScan Protocol v4.2</p>
           <span className="text-[9px] font-black text-zinc-800 uppercase tracking-widest">Encrypted Link</span>
        </div>
      </form>
    </div>
  );
};
