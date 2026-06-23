import { motion } from 'motion/react';
import { MessageCircle } from 'lucide-react';
import { TUITION_CONTACT } from '../data';

export default function FloatingWhatsApp() {
  // Format WhatsApp Link
  const numericPhone = TUITION_CONTACT.whatsapp.replace(/\D/g, '');
  const message = encodeURIComponent("Hello Laxmi Private Tuition, I would like to inquire about admissions and batch availability.");
  const whatsappUrl = `https://wa.me/${numericPhone}?text=${message}`;

  // Premium High-Fidelity Audio Synthesis Hook using Native Web Audio API
  const playHoverSound = () => {
    try {
      const AudioCtx = window.AudioContext || (window as any).webkitAudioContext;
      if (!AudioCtx) return;
      const ctx = new AudioCtx();
      
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      
      osc.type = 'sine';
      // High-pitched soft positive micro-chime (resembles high-end platform notification)
      osc.frequency.setValueAtTime(750, ctx.currentTime);
      osc.frequency.exponentialRampToValueAtTime(1350, ctx.currentTime + 0.15);
      
      // Kept extremely quiet and elegant so it feels like premium luxury UI
      gain.gain.setValueAtTime(0.012, ctx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.0001, ctx.currentTime + 0.22);
      
      osc.connect(gain);
      gain.connect(ctx.destination);
      
      // Start/Stop sound generator
      osc.start();
      osc.stop(ctx.currentTime + 0.22);
    } catch (e) {
      // Browsers safely block auto-playing audio without general user-gestures; handles silently
    }
  };

  const playClickSound = () => {
    try {
      const AudioCtx = window.AudioContext || (window as any).webkitAudioContext;
      if (!AudioCtx) return;
      const ctx = new AudioCtx();
      
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      
      // Quick, highly-responsive click/pop (tactile feedback)
      osc.type = 'triangle';
      osc.frequency.setValueAtTime(500, ctx.currentTime);
      osc.frequency.exponentialRampToValueAtTime(220, ctx.currentTime + 0.08);
      
      gain.gain.setValueAtTime(0.035, ctx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.0001, ctx.currentTime + 0.1);
      
      osc.connect(gain);
      gain.connect(ctx.destination);
      
      osc.start();
      osc.stop(ctx.currentTime + 0.1);
    } catch (e) {
      // Fallback
    }
  };

  return (
    <div className="fixed bottom-6 right-6 z-50 flex flex-col items-end gap-2 pointer-events-none">
      {/* Pulsing Gold Halo Ring - Staggered first */}
      <motion.a
        href={whatsappUrl}
        target="_blank"
        rel="noopener noreferrer"
        onMouseEnter={playHoverSound}
        onClick={playClickSound}
        className="pointer-events-auto relative flex items-center justify-center w-14 h-14 rounded-full bg-gradient-to-tr from-[#0D1E36]/80 to-[#122A4E]/80 backdrop-blur-md text-[#D4AF37] shadow-[0_10px_30px_rgba(212,175,55,0.25)] border-2 border-[#D4AF37]/80 cursor-pointer group"
        initial={{ opacity: 0, y: 50, x: 50, scale: 0.6 }}
        animate={{ opacity: 1, y: 0, x: 0, scale: 1 }}
        transition={{ 
          type: "spring", 
          stiffness: 150, 
          damping: 18, 
          delay: 0.6 
        }}
        whileHover={{ scale: 1.1, translateY: -2 }}
        whileTap={{ scale: 0.95 }}
      >
        {/* Pulsating backdrop */}
        <span className="absolute inset-0 rounded-full bg-[#D4AF37] opacity-20 group-hover:scale-125 transition-transform duration-500 animate-ping" />

        {/* Floating WhatsApp Icon */}
        <MessageCircle className="w-7 h-7 text-[#D4AF37] group-hover:rotate-6 transition-transform duration-300" fill="currentColor" />

        {/* Premium Tiny Notification dot */}
        <span className="absolute top-0.5 right-0.5 flex h-3 w-3">
          <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75"></span>
          <span className="relative inline-flex rounded-full h-3 w-3 bg-green-500"></span>
        </span>
      </motion.a>
    </div>
  );
}
