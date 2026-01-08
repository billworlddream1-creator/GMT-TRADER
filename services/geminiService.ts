
import { GoogleGenAI } from "@google/genai";
import { AIInsight } from "../types";

// Removed global initialization to ensure the latest API key is used and follow guidelines.

export const getMarketInsight = async (ticker: string): Promise<AIInsight> => {
  try {
    // Initialize GoogleGenAI right before the call
    const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: `Provide a professional financial analysis for ${ticker}. Include market sentiment (Bullish, Bearish, or Neutral), a concise summary of recent price action, and at least 3 key fundamental or technical factors influencing the stock right now. Focus on the most recent 24-48 hours.`,
      config: {
        tools: [{ googleSearch: {} }],
      },
    });

    const text = response.text || "No analysis available.";
    
    // Parse sentiment from text or fallback
    const sentiment: 'Bullish' | 'Bearish' | 'Neutral' = 
      text.toLowerCase().includes('bullish') ? 'Bullish' : 
      text.toLowerCase().includes('bearish') ? 'Bearish' : 'Neutral';

    // Simple parsing for key factors (usually bullet points)
    const keyFactors = text.split('\n')
      .filter(line => line.trim().startsWith('*') || line.trim().startsWith('-'))
      .map(line => line.replace(/^[*-\s]+/, '').trim())
      .slice(0, 4);

    const sources = response.candidates?.[0]?.groundingMetadata?.groundingChunks
      ?.filter((chunk: any) => chunk.web)
      .map((chunk: any) => ({
        title: chunk.web.title || "Reference",
        web: { uri: chunk.web.uri }
      })) || [];

    return {
      sentiment,
      summary: text,
      keyFactors: keyFactors.length > 0 ? keyFactors : ["Monitor macro volatility", "Earnings anticipation", "Technical breakout levels"],
      sources
    };
  } catch (error) {
    console.error("Gemini Error:", error);
    return {
      sentiment: 'Neutral',
      summary: "I'm currently unable to fetch real-time market data. Please try again later.",
      keyFactors: ["Technical difficulties", "Check network connection"],
      sources: []
    };
  }
};

export const generateBotStrategy = async (ticker: string): Promise<string> => {
  try {
    // Initialize GoogleGenAI right before the call
    const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: `Design a short, specific algorithmic trading strategy for a bot trading ${ticker}. Include Entry conditions, Exit conditions, and a Risk Management rule (e.g. Stop Loss percentage). Keep it concise for a UI display.`,
      config: {
        tools: [{ googleSearch: {} }],
      },
    });
    return response.text || "Strategy generation failed.";
  } catch (error) {
    return "Scalping strategy: Buy on 5% dip, sell on 2% gain. Stop loss at 3%.";
  }
};
