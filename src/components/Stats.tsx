import { motion } from 'motion/react';
import { Users, HeartHandshake, BookOpen, Target, Sparkles } from 'lucide-react';
import { STATS_DATA } from '../data';

export default function Stats() {
  // Simple lookup helper to map string identifiers to Lucide Icons
  const getIcon = (name: string) => {
    switch (name) {
      case 'Users2':
        return <Users className="w-5 h-5 text-brand-gold" />;
      case 'ChevronUp':
        return <HeartHandshake className="w-5 h-5 text-brand-gold" />;
      case 'BookOpen':
        return <BookOpen className="w-5 h-5 text-brand-gold" />;
      case 'Compass':
        return <Target className="w-5 h-5 text-brand-gold" />;
      default:
        return <Sparkles className="w-5 h-5 text-brand-gold" />;
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-40px" }}
      transition={{ duration: 0.6, ease: "easeOut" }}
      className="relative z-20 -mt-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8"
      id="trust-strip"
    >
      <div className="bg-white border border-brand-cream/80 shadow-xl rounded-2xl md:rounded-3xl p-6 md:p-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 hover:shadow-2xl transition-all duration-300">
        {STATS_DATA.map((item, index) => (
          <motion.div 
            key={item.id}
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.4, delay: index * 0.1, ease: "easeOut" }}
            className={`flex items-start gap-4 text-left ${
              index > 0 ? 'sm:pl-6 pt-6 sm:pt-0 sm:border-l border-zinc-100' : 'pt-0'
            }`}
          >
            {/* Soft background icon frame */}
            <div className="w-10 h-10 rounded-xl bg-brand-cream flex items-center justify-center shrink-0 border border-brand-gold/10">
              {getIcon(item.iconName)}
            </div>
            
            <div className="space-y-1.5">
              <span className="block text-3xl font-bold font-serif text-brand-navy tracking-tight leading-none">
                {item.metric}
              </span>
              <h3 className="text-sm font-bold text-brand-navy font-display">
                {item.title}
              </h3>
              <p className="text-xxs text-zinc-500 font-sans leading-relaxed tracking-normal font-normal">
                {item.sub}
              </p>
            </div>
          </motion.div>
        ))}
      </div>
    </motion.div>
  );
}
