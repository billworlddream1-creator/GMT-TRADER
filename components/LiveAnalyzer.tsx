
import React, { useState, useEffect, useRef } from 'react';
import { GoogleGenAI, Modality } from '@google/genai';

interface LiveAnalyzerProps {
  asset: string;
}

export const LiveAnalyzer: React.FC<LiveAnalyzerProps> = ({ asset }) => {
  const [isActive, setIsActive] = useState(false);
  const [transcription, setTranscription] = useState('');
  const sessionRef = useRef<any>(null);
  const audioContextRef = useRef<AudioContext | null>(null);
  const nextStartTimeRef = useRef(0);
  const sourcesRef = useRef<Set<AudioBufferSourceNode>>(new Set());

  const decode = (base64: string) => {
    const binaryString = atob(base64);
    const len = binaryString.length;
    const bytes = new Uint8Array(len);
    for (let i = 0; i < len; i++) bytes[i] = binaryString.charCodeAt(i);
    return bytes;
  };

  const decodeAudioData = async (data: Uint8Array, ctx: AudioContext, sampleRate: number, numChannels: number) => {
    const dataInt16 = new Int16Array(data.buffer);
    const frameCount = dataInt16.length / numChannels;
    const buffer = ctx.createBuffer(numChannels, frameCount, sampleRate);
    for (let channel = 0; channel < numChannels; channel++) {
      const channelData = buffer.getChannelData(channel);
      for (let i = 0; i < frameCount; i++) channelData[i] = dataInt16[i * numChannels + channel] / 32768.0;
    }
    return buffer;
  };

  const encode = (bytes: Uint8Array) => {
    let binary = '';
    for (let i = 0; i < bytes.byteLength; i++) binary += String.fromCharCode(bytes[i]);
    return btoa(binary);
  };

  const createBlob = (data: Float32Array) => {
    const l = data.length;
    const int16 = new Int16Array(l);
    for (let i = 0; i < l; i++) int16[i] = data[i] * 32768;
    return {
      data: encode(new Uint8Array(int16.buffer)),
      mimeType: 'audio/pcm;rate=16000',
    };
  };

  const startSession = async () => {
    try {
      // Create a new GoogleGenAI instance right before making an API call to ensure latest key
      const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      
      const inputCtx = new (window.AudioContext || (window as any).webkitAudioContext)({ sampleRate: 16000 });
      const outputCtx = new (window.AudioContext || (window as any).webkitAudioContext)({ sampleRate: 24000 });
      audioContextRef.current = outputCtx;

      const sessionPromise = ai.live.connect({
        // Updated model name according to guidelines
        model: 'gemini-2.5-flash-native-audio-preview-12-2025',
        callbacks: {
          onopen: () => {
            const source = inputCtx.createMediaStreamSource(stream);
            const scriptProcessor = inputCtx.createScriptProcessor(4096, 1, 1);
            scriptProcessor.onaudioprocess = (e) => {
              const inputData = e.inputBuffer.getChannelData(0);
              const pcmBlob = createBlob(inputData);
              // Send input only when session is resolved
              sessionPromise.then((session) => session.sendRealtimeInput({ media: pcmBlob }));
            };
            source.connect(scriptProcessor);
            scriptProcessor.connect(inputCtx.destination);
          },
          onmessage: async (message) => {
            if (message.serverContent?.outputTranscription) {
              setTranscription(prev => prev + ' ' + message.serverContent?.outputTranscription?.text);
            }
            if (message.serverContent?.turnComplete) setTranscription('');

            const base64Audio = message.serverContent?.modelTurn?.parts[0]?.inlineData?.data;
            if (base64Audio && audioContextRef.current) {
              const ctx = audioContextRef.current;
              nextStartTimeRef.current = Math.max(nextStartTimeRef.current, ctx.currentTime);
              const audioBuffer = await decodeAudioData(decode(base64Audio), ctx, 24000, 1);
              const source = ctx.createBufferSource();
              source.buffer = audioBuffer;
              source.connect(ctx.destination);
              source.start(nextStartTimeRef.current);
              nextStartTimeRef.current += audioBuffer.duration;
              sourcesRef.current.add(source);
              source.onended = () => sourcesRef.current.delete(source);
            }
          },
          onclose: () => setIsActive(false),
          onerror: () => setIsActive(false)
        },
        config: {
          responseModalities: [Modality.AUDIO],
          speechConfig: { voiceConfig: { prebuiltVoiceConfig: { voiceName: 'Zephyr' } } },
          systemInstruction: `You are GMT AI, a professional real-time trading assistant. You are analyzing ${asset} for an advanced trader. Respond concisely with technical insights. Be helpful but avoid financial advice. Keep your tone elite and focused.`,
          outputAudioTranscription: {}
        }
      });

      sessionRef.current = await sessionPromise;
      setIsActive(true);
    } catch (e) {
      console.error(e);
    }
  };

  const stopSession = () => {
    sessionRef.current?.close();
    setIsActive(false);
    setTranscription('');
  };

  return (
    <div className="bg-zinc-950/80 border border-zinc-800 rounded-3xl p-6 backdrop-blur-xl">
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center gap-3">
          <div className={`w-3 h-3 rounded-full ${isActive ? 'bg-emerald-500 animate-ping' : 'bg-zinc-700'}`}></div>
          <h3 className="font-black text-sm uppercase tracking-widest text-zinc-400">Live Voice Analyzer</h3>
        </div>
        <button 
          onClick={isActive ? stopSession : startSession}
          className={`px-4 py-2 rounded-xl font-bold text-xs transition-all ${
            isActive ? 'bg-red-500/10 text-red-500 border border-red-500/20' : 'bg-emerald-500 text-black shadow-lg shadow-emerald-500/20'
          }`}
        >
          {isActive ? 'Disconnect AI' : 'Start Live Session'}
        </button>
      </div>

      <div className="h-24 flex items-center justify-center bg-zinc-900/50 rounded-2xl border border-zinc-800/50 mb-4 overflow-hidden relative">
        {!isActive ? (
          <p className="text-zinc-600 text-xs text-center px-8">Establish a secure voice link for real-time market strategy discussion.</p>
        ) : (
          <div className="flex items-center gap-1">
            {[...Array(12)].map((_, i) => (
              <div 
                key={i} 
                className="w-1 bg-emerald-500 rounded-full animate-bounce" 
                style={{ height: `${Math.random() * 40 + 10}px`, animationDelay: `${i * 0.1}s` }}
              ></div>
            ))}
          </div>
        )}
      </div>

      {isActive && transcription && (
        <div className="p-4 bg-zinc-900/80 rounded-xl border border-zinc-800">
          <p className="text-xs text-emerald-500/80 mono leading-relaxed italic">
            "{transcription.trim()}..."
          </p>
        </div>
      )}
    </div>
  );
};