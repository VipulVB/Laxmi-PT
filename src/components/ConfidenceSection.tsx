import { motion } from 'motion/react';
import { ShieldCheck, HeartHandshake, Calendar } from 'lucide-react';

export default function ConfidenceSection() {
  return (
    <section className="py-24 bg-transparent relative overflow-hidden z-10" id="confidence-core">
      {/* Soft aesthetic decor */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-48 h-48 bg-brand-gold/5 rounded-full filter blur-2xl"></div>
      
      <div className="max-w-4xl mx-auto px-4 sm:px-6 relative z-10 text-center">
        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: 30 }}
          whileInView={{ opacity: 1, scale: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6, ease: "easeOut" }}
          className="bg-white/95 backdrop-blur-sm border border-[#E8E1D5] shadow-xl rounded-3xl p-8 sm:p-14 space-y-8"
        >
          
          {/* Logo badge */}
          <div className="w-14 h-14 rounded-full bg-brand-cream border border-brand-gold/20 flex items-center justify-center mx-auto shadow-md">
            <HeartHandshake className="w-6 h-6 text-brand-gold" />
          </div>

          {/* Headline */}
          <div className="space-y-3.5 max-w-2xl mx-auto">
            <span className="text-xxs font-mono uppercase tracking-widest text-[#8B6E0D] font-extrabold block animate-pulse">
              A Personal Message From Our Founders
            </span>
            <h2 className="text-2xl sm:text-4xl font-bold font-serif leading-[1.2] text-brand-navy tracking-tight">
              For Students Who Feel They Are Falling Behind
            </h2>
            <div className="w-12 h-0.5 bg-brand-gold mx-auto rounded-full"></div>
          </div>

          {/* Authentic Core copy */}
          <p className="text-sm sm:text-base text-zinc-650 font-sans leading-relaxed max-w-2xl mx-auto">
            Not every student learns at the exact same speed. At Laxmi Private Tuition, we focus on patience, persistent writing practices, and true personal attention. Our primary goal is not just better marks — our ultimate goal is to help students <strong className="text-brand-navy">believe in themselves again</strong>.
          </p>

          {/* Highlight badges inside confidence block */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-4 max-w-xl mx-auto text-left">
            <div className="flex items-center gap-2.5 bg-brand-beige p-3 rounded-xl border border-[#E8E1D5]">
              <ShieldCheck className="w-4 h-4 text-brand-gold shrink-0" />
              <span className="text-xxs font-sans font-bold text-zinc-700">Zero Peer Pressure</span>
            </div>
            <div className="flex items-center gap-2.5 bg-brand-beige p-3 rounded-xl border border-[#E8E1D5]">
              <ShieldCheck className="w-4 h-4 text-brand-gold shrink-0" />
              <span className="text-xxs font-sans font-bold text-zinc-700">Individual Speed</span>
            </div>
            <div className="flex items-center gap-2.5 bg-brand-beige p-3 rounded-xl border border-[#E8E1D5]">
              <ShieldCheck className="w-4 h-4 text-brand-gold shrink-0" />
              <span className="text-xxs font-sans font-bold text-zinc-700">Constructive Praise</span>
            </div>
          </div>

          {/* CTA action button */}
          <div className="pt-4">
            <a
              href="#enquiry-section"
              className="bg-brand-navy hover:bg-brand-navy-light text-white font-bold text-sm px-8 py-4 rounded-xl shadow-lg transition-transform hover:scale-105 inline-flex items-center gap-3 font-sans"
            >
              <Calendar className="w-4.5 h-4.5 text-brand-gold" />
              <span>Book a Free Counselling Call</span>
            </a>
            <span className="block text-xxs font-mono text-zinc-400 mt-3">
              No pressure. A simple 15-minute diagnostic call with our senior tutors.
            </span>
          </div>

        </motion.div>
      </div>
    </section>
  );
}
