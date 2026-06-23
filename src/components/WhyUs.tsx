import { motion } from 'motion/react';
import { Users, Sparkles, HeartHandshake, Lightbulb, TrendingUp, RotateCcw, Smile, CheckCircle } from 'lucide-react';
import { WHY_US_DATA } from '../data';

export default function WhyUs() {
  const getIcon = (name: string) => {
    switch (name) {
      case 'Percent':
        return <Users className="w-5 h-5 text-brand-navy" />;
      case 'Sparkles':
        return <Sparkles className="w-5 h-5 text-brand-navy" />;
      case 'HeartHandshake':
        return <HeartHandshake className="w-5 h-5 text-brand-navy animate-pulse" />;
      case 'Lightbulb':
        return <Lightbulb className="w-5 h-5 text-brand-navy" />;
      case 'TrendingUp':
        return <TrendingUp className="w-5 h-5 text-brand-navy" />;
      case 'RotateCcw':
        return <RotateCcw className="w-5 h-5 text-brand-navy" />;
      case 'Smile':
        return <Smile className="w-5 h-5 text-brand-navy" />;
      default:
        return <CheckCircle className="w-5 h-5 text-brand-navy" />;
    }
  };

  return (
    <section className="py-20 bg-transparent relative z-10" id="why-us">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 35 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6, ease: "easeOut" }}
          className="text-center max-w-3xl mx-auto mb-16 space-y-4"
        >
          <span className="text-xs font-mono font-bold uppercase tracking-widest text-[#8B6E0D] bg-[#F4EBD0] px-4 py-1.5 rounded-full">
            Our Philosophical Core
          </span>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold font-serif leading-[1.15] text-brand-navy tracking-tight">
            Why Parents Choose Laxmi Private Tuition
          </h2>
          <div className="w-20 h-0.5 bg-brand-gold mx-auto mt-4 rounded-full"></div>
          <p className="text-zinc-600 font-sans max-w-2xl mx-auto text-sm sm:text-base leading-relaxed pt-2">
            Every child is unique. Our small batch philosophy removes academic stress and provides real-time conceptual growth so students learn to love studying.
          </p>
        </motion.div>

        {/* Feature Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {WHY_US_DATA.map((card, i) => (
            <motion.div
              key={card.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ duration: 0.5, delay: i * 0.06, ease: "easeOut" }}
              className={`group bg-white/95 backdrop-blur-sm p-6 sm:p-8 rounded-2xl border border-[#E8E1D5] shadow-sm hover:shadow-xl hover:border-brand-gold/50 transition-all duration-300 relative overflow-hidden flex flex-col justify-between ${
                i === 0 ? 'md:col-span-2 lg:col-span-1 border-l-4 border-l-brand-gold' : ''
              }`}
            >
              <div className="space-y-4">
                {/* Upper row: icon and badge */}
                <div className="flex items-center justify-between">
                  <div className="w-12 h-12 rounded-xl bg-brand-cream border border-brand-gold/10 flex items-center justify-center transition-colors group-hover:bg-brand-gold group-hover:text-brand-navy">
                    {getIcon(card.iconName)}
                  </div>
                  {card.badgeText && (
                    <span className="text-xxxxs font-bold uppercase tracking-widest text-[#E27232] bg-[#E27232]/10 px-3 py-1 rounded-full border border-[#E27232]/10">
                      {card.badgeText}
                    </span>
                  )}
                </div>

                {/* Card copy */}
                <div className="space-y-2 text-left">
                  <h3 className="text-lg font-bold font-serif text-brand-navy tracking-tight group-hover:text-brand-gold-dark transition-colors">
                    {card.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-zinc-650 leading-relaxed font-sans">
                    {card.description}
                  </p>
                </div>
              </div>

              {/* Minimal glowing trace on hover */}
              <div className="absolute bottom-0 left-0 right-0 h-1 bg-gradient-to-r from-brand-gold to-brand-gold-dark scale-x-0 group-hover:scale-x-100 transition-transform origin-left duration-300"></div>
            </motion.div>
          ))}

          {/* Central Philosophy CTA Box */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.6, ease: "easeOut" }}
            className="bg-brand-navy text-white p-8 rounded-3xl border border-brand-gold/20 shadow-lg relative overflow-hidden md:col-span-2 lg:col-span-3 flex flex-col md:flex-row items-center justify-between gap-8 mt-4"
          >
            <div className="absolute top-0 right-0 w-48 h-48 bg-brand-gold/5 rounded-full filter blur-2xl pointer-events-none"></div>
            
            <div className="space-y-2 text-left md:max-w-xl">
              <span className="text-xxxxs font-mono font-bold uppercase tracking-widest text-brand-gold">
                The Laxmi Creed
              </span>
              <h3 className="text-xl sm:text-2xl font-bold font-serif tracking-tight text-white mb-1">
                “Less Quantity. More Quality.”
              </h3>
              <p className="text-xs sm:text-sm text-brand-cream/80 leading-relaxed font-sans">
                Overcrowded tuition halls dilute personal guidance. We strictly lock batch sizes at 20 to allow real dialogue, immediate doubt clearing, and customized supervision.
              </p>
            </div>

            <a
              href="#enquiry-section"
              className="bg-gradient-to-r from-brand-gold to-brand-gold-dark text-brand-navy hover:from-white hover:to-brand-cream px-6 py-3.5 rounded-xl font-bold text-xs font-mono uppercase tracking-wider shadow-lg shrink-0 transition-transform hover:scale-105"
            >
              Experience The Quality Difference
            </a>
          </motion.div>

        </div>

      </div>
    </section>
  );
}
