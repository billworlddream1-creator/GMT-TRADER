
class SoundService {
  private ctx: AudioContext | null = null;
  private voices: SpeechSynthesisVoice[] = [];

  constructor() {
    if (typeof window !== 'undefined' && window.speechSynthesis) {
      const loadVoices = () => {
        this.voices = window.speechSynthesis.getVoices();
      };
      loadVoices();
      if (window.speechSynthesis.onvoiceschanged !== undefined) {
        window.speechSynthesis.onvoiceschanged = loadVoices;
      }
    }
  }

  private init() {
    if (!this.ctx) {
      this.ctx = new (window.AudioContext || (window as any).webkitAudioContext)();
    }
  }

  playVoice() {
    if (typeof window === 'undefined' || !window.speechSynthesis) return;

    // Random tactical phrases
    const phrases = ["Confirmed", "Acknowledged", "Executing", "Roger that", "Systems Ready", "Node active", "Linked"];
    const phrase = phrases[Math.floor(Math.random() * phrases.length)];
    
    const utterance = new SpeechSynthesisUtterance(phrase);
    
    if (this.voices.length > 0) {
      // Try to pick a random voice
      const randomVoice = this.voices[Math.floor(Math.random() * this.voices.length)];
      utterance.voice = randomVoice;
      
      // Randomly adjust pitch for male/female variations if the specific voice doesn't clarify
      // Pitch 0.5 to 0.8 is usually lower (male-ish), 1.2 to 1.5 is higher (female-ish)
      const isMale = Math.random() > 0.5;
      utterance.pitch = isMale ? 0.6 : 1.4;
      utterance.rate = 1.1; // Slightly faster for tactical feel
      utterance.volume = 0.5;
    }

    window.speechSynthesis.cancel(); // Stop current speaking
    window.speechSynthesis.speak(utterance);
  }

  playGain() {
    this.init();
    if (!this.ctx) return;
    const now = this.ctx.currentTime;
    const osc = this.ctx.createOscillator();
    const gain = this.ctx.createGain();
    osc.type = 'triangle';
    osc.frequency.setValueAtTime(440, now);
    osc.frequency.exponentialRampToValueAtTime(880, now + 0.2);
    gain.gain.setValueAtTime(0.2, now);
    gain.gain.linearRampToValueAtTime(0, now + 0.5);
    osc.connect(gain);
    gain.connect(this.ctx.destination);
    osc.start();
    osc.stop(now + 0.5);
  }

  playLoss() {
    this.init();
    if (!this.ctx) return;
    const now = this.ctx.currentTime;
    const osc = this.ctx.createOscillator();
    const gain = this.ctx.createGain();
    osc.type = 'sawtooth';
    osc.frequency.setValueAtTime(220, now);
    osc.frequency.exponentialRampToValueAtTime(110, now + 0.3);
    gain.gain.setValueAtTime(0.15, now);
    gain.gain.linearRampToValueAtTime(0, now + 0.6);
    osc.connect(gain);
    gain.connect(this.ctx.destination);
    osc.start();
    osc.stop(now + 0.6);
  }

  playAlert() {
    this.init();
    if (!this.ctx) return;
    const now = this.ctx.currentTime;
    const osc1 = this.ctx.createOscillator();
    const osc2 = this.ctx.createOscillator();
    const gain = this.ctx.createGain();
    
    osc1.type = 'sine';
    osc2.type = 'square';
    
    osc1.frequency.setValueAtTime(1200, now);
    osc1.frequency.linearRampToValueAtTime(1500, now + 0.1);
    osc1.frequency.linearRampToValueAtTime(1200, now + 0.2);
    
    osc2.frequency.setValueAtTime(600, now);
    
    gain.gain.setValueAtTime(0.1, now);
    gain.gain.linearRampToValueAtTime(0, now + 0.4);
    
    osc1.connect(gain);
    osc2.connect(gain);
    gain.connect(this.ctx.destination);
    
    osc1.start();
    osc2.start();
    osc1.stop(now + 0.4);
    osc2.stop(now + 0.4);
  }
}

export const soundService = new SoundService();
