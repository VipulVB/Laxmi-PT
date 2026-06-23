import { motion } from 'motion/react';
import { GraduationCap, Rocket, Activity, Award, CheckCircle, ArrowRight } from 'lucide-react';
import { FOUNDATION_DATA } from '../data';

export default function JEEFoundation() {
  const getIcon = (name: string) => {
    switch (name) {
      case 'GraduationCap':
        return <GraduationCap className="w-6 h-6 text-brand-gold" />;
      case 'Rocket':
        return <Rocket className="w-6 h-6 text-brand-gold animate-bounce" style={{ animationDuration: '4s' }} />;
      case 'Activity':
        return <Activity className="w-6 h-6 text-brand-gold" />;
      case 'Award':
        return <Award className="w-6 h-6 text-brand-gold" />;
      default:
        return <CheckCircle className="w-6 h-6 text-brand-gold" />;
    }
  };

  return (
    <section className="py-20 bg-brand-navy text-white relative overflow-hidden" id="competitive-foundation">
      {/* Visual background luxury overlays */}
      <div className="absolute top-1/2 left-0 w-80 h-80 bg-brand-gold/5 rounded-full filter blur-2xl -ml-20"></div>
      <div className="absolute bottom-0 right-0 w-96 h-96 bg-brand-gold/5 rounded-full filter blur-3xl -mr-20 -mb-20"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6, ease: "easeOut" }}
          className="text-center max-w-3xl mx-auto mb-16 space-y-4"
        >
          <span className="text-xs font-mono font-bold uppercase tracking-widest text-brand-gold bg-brand-gold/10 px-4 py-1.5 rounded-full inline-flex items-center gap-1.5">
            <Rocket className="w-3.5 h-3.5" /> early preparatory paths
          </span>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold font-serif leading-[1.15] tracking-tight text-white">
            JEE & NEET Foundation Pathways
          </h2>
          <div className="w-20 h-0.5 bg-brand-gold mx-auto mt-4 rounded-full"></div>
          <p className="text-brand-cream/80 font-sans max-w-2xl mx-auto text-sm sm:text-base leading-relaxed pt-2">
            Preparing young minds today for competitive exams tomorrow. We build analytical reasoning early without overwhelming the student.
          </p>
        </motion.div>

        {/* Foundation Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {FOUNDATION_DATA.map((card, i) => {
            return (
              <motion.div
                key={card.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-80px" }}
                transition={{ duration: 0.5, delay: i * 0.08, ease: "easeOut" }}
                className="bg-brand-navy-light/60 border border-brand-gold/10 hover:border-brand-gold/30 rounded-2xl p-6 flex flex-col justify-between hover:shadow-2xl hover:-translate-y-1.5 transition-all duration-300 relative group text-left"
              >
                <div className="space-y-6">
                  {/* Icon circular badge */}
                  <div className="w-12 h-12 rounded-xl bg-brand-navy border border-brand-gold/20 flex items-center justify-center">
                    {getIcon(card.iconName)}
                  </div>

                  {/* Heading details */}
                  <div className="space-y-2">
                    <h3 className="text-lg font-bold font-serif text-white tracking-tight group-hover:text-brand-gold-light transition-colors">
                      {card.title}
                    </h3>
                    <p className="text-xs sm:text-sm text-brand-cream/70 leading-relaxed font-sans">
                      {card.description}
                    </p>
                  </div>
                </div>

                {/* Subjects listing tags */}
                <div className="mt-8 space-y-3 pt-6 border-t border-white/5">
                  <span className="block text-xxs font-mono text-brand-gold uppercase tracking-widest">
                    Key Foundation Targets:
                  </span>
                  <div className="flex flex-wrap gap-1.5">
                    {card.subjects.map((subj, idx) => (
                      <span
                        key={idx}
                        className="text-xxxxs font-mono font-medium tracking-normal text-white bg-white/5 border border-white/10 px-2.5 py-1 rounded"
                      >
                        {subj}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Hover indicator link */}
                <div className="absolute right-4 bottom-4 opacity-0 group-hover:opacity-100 transition-opacity">
                  <ArrowRight className="w-4 h-4 text-brand-gold" />
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* Reassurance text strip below grids */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.1, ease: "easeOut" }}
          className="mt-14 p-5 sm:p-6 bg-gradient-to-r from-brand-gold/5 via-brand-navy-light/40 to-transparent border border-brand-gold/15 rounded-2xl text-center md:text-left flex flex-col md:flex-row items-center justify-between gap-6 max-w-4xl mx-auto"
        >
          <div className="flex gap-3.5 items-start text-left">
            <div className="w-8 h-8 rounded-full bg-brand-gold/10 flex items-center justify-center shrink-0 text-brand-gold font-bold text-xs mt-0.5">
              💡
            </div>
            <div className="space-y-1">
              <span className="block text-xs font-mono font-bold text-brand-gold uppercase tracking-widest">
                Our Foundation Pedagogic Rule
              </span>
              <p className="text-xs sm:text-sm text-brand-cream/80 max-w-xl font-sans">
                We do not demand students solve hard 12th-grade booklets immediately. We cultivate analytical, modular patterns using active problems, setting up minds for standard syllabus leaps.
              </p>
            </div>
          </div>
          <a
            href="#enquiry-section"
            className="text-xs font-bold font-mono text-brand-gold hover:text-white uppercase tracking-wider flex items-center gap-1 shrink-0 border-b border-brand-gold hover:border-white transition-colors animate-pulse"
          >
            Request Free Academic Counselling ➜
          </a>
        </motion.div>

      </div>
    </section>
  );
}
