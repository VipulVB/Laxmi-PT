import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Search, Lightbulb, Layers, TrendingUp, ShieldCheck, CheckSquare, MessageSquare } from 'lucide-react';
import { TIMELINE_STEPS } from '../data';

export default function TeachingApproach() {
  const [activeStepIndex, setActiveStepIndex] = useState<number>(0);

  const getIcon = (name: string, active: boolean) => {
    const cls = `w-6 h-6 ${active ? 'text-brand-navy' : 'text-brand-gold'}`;
    if (name.includes('UserSearch')) return <Search className={cls} />;
    if (name.includes('Wrench')) return <Lightbulb className={cls} />;
    if (name.includes('Layers')) return <Layers className={cls} />;
    if (name.includes('TrendingUp')) return <TrendingUp className={cls} />;
    if (name.includes('ShieldCheck')) return <ShieldCheck className={cls} />;
    return <ShieldCheck className={cls} />;
  };

  // Detailed operational checklists for each milestone to provide total parenting proof
  const checkLists = [
    [
      'A relaxed 1-to-1 conversation detailing current speed obstacles',
      'Informal worksheet to map conceptual vs math syntax levels',
      'No evaluation peer rankings — pure baseline determination'
    ],
    [
      'Relate formulas with real-life shadows, orbits, and shapes',
      'Visual breakdown on transparent sheets for anatomical/diagram clarity',
      'No memorizing guidelines until the basic physical logic click happens'
    ],
    [
      '50 mathematics board previous year questions solved in class',
      'Live feedback on formula notation and calculation speed',
      'Same-session doubt clearing before leaving the study desk'
    ],
    [
      'Conceptual tests aligned with NEP 2020 layout standards',
      'Diagnostic reports highlighting specific concepts for review',
      'Clear, progress-focused parental advisory reviews, no stress reports'
    ],
    [
      'Gradual shift from assisted problems to individual boards',
      'Praise focus on systematic logical steps rather than just full sheets',
      'Eliminate exam panic through regular mock testing in small rooms'
    ]
  ];

  return (
    <section className="py-20 bg-transparent relative z-10" id="our-approach">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6, ease: "easeOut" }}
          className="text-center max-w-3xl mx-auto mb-16 space-y-4"
        >
          <span className="text-xs font-mono font-bold uppercase tracking-widest text-[#8B6E0D] bg-[#F4EBD0] px-4 py-1.5 rounded-full">
            Our Pedagogic Pipeline
          </span>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold font-serif leading-[1.15] text-brand-navy tracking-tight">
            Our Pedagogic Approach
          </h2>
          <div className="w-20 h-0.5 bg-brand-gold mx-auto mt-4 rounded-full"></div>
          <p className="text-zinc-600 font-sans max-w-2xl mx-auto text-sm sm:text-base leading-relaxed pt-2">
            A meticulous, step-by-step academic cultivation process that transforms school struggles into self-believed confidence.
          </p>
        </motion.div>

        {/* Horizontal Milestone Navigation (for Desktop) / Staggered blocks for Mobile */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.5, delay: 0.1, ease: "easeOut" }}
          className="grid grid-cols-5 gap-2 sm:gap-4 max-w-4xl mx-auto mb-12"
          id="approach-navigation"
        >
          {TIMELINE_STEPS.map((stepItem, idx) => {
            const isActive = activeStepIndex === idx;
            return (
              <button
                key={stepItem.step}
                onClick={() => setActiveStepIndex(idx)}
                className={`py-3.5 px-2.5 rounded-xl border text-center transition-all ${
                  isActive
                    ? 'bg-brand-navy border-brand-navy text-white shadow-md font-bold scale-103'
                    : 'bg-white/95 backdrop-blur-sm border-[#E8E1D5] hover:border-brand-gold/50 text-brand-navy'
                }`}
              >
                <span className={`block text-xxs font-mono uppercase tracking-widest mb-1 font-semibold ${
                  isActive ? 'text-brand-gold' : 'text-zinc-400'
                }`}>
                  Step {stepItem.step}
                </span>
                <span className="text-xxxs sm:text-xs font-bold font-serif line-clamp-1 block">
                  {stepItem.title.split(' ')[0]}
                </span>
              </button>
            );
          })}
        </motion.div>

        {/* Detailed active step card display layout */}
        <div className="max-w-4xl mx-auto">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeStepIndex}
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -15 }}
              transition={{ duration: 0.3 }}
              className="bg-white border border-[#E8E1D5] shadow-lg rounded-3xl p-6 sm:p-10 text-left grid grid-cols-1 md:grid-cols-12 gap-8 items-center"
            >
              {/* Highlight Icon / Left section */}
              <div className="md:col-span-5 flex flex-col justify-between h-full space-y-6">
                <div className="space-y-4">
                  <div className="inline-flex items-center gap-1.5 bg-brand-cream border border-brand-gold/10 text-brand-gold uppercase tracking-widest font-mono text-xxxxs font-bold px-3 py-1 rounded-full">
                    Active Phase: {TIMELINE_STEPS[activeStepIndex].step} Of 05
                  </div>
                  
                  <div className="flex items-center gap-4">
                    <div className="w-14 h-14 rounded-2xl bg-brand-navy flex items-center justify-center shrink-0 border border-brand-gold/25">
                      {getIcon(TIMELINE_STEPS[activeStepIndex].iconName, false)}
                    </div>
                    <h3 className="text-xl sm:text-2xl font-bold font-serif tracking-tight text-brand-navy">
                      {TIMELINE_STEPS[activeStepIndex].title}
                    </h3>
                  </div>

                  <p className="text-xs sm:text-sm text-zinc-650 leading-relaxed font-sans">
                    {TIMELINE_STEPS[activeStepIndex].explanation}
                  </p>
                </div>

                <div className="p-4 bg-brand-cream/30 rounded-xl border border-brand-gold/10 text-xxs text-zinc-500 font-mono flex items-start gap-2 italic">
                  <MessageSquare className="w-4 h-4 text-brand-gold shrink-0 mt-0.5" />
                  <span>Practical Insight: {TIMELINE_STEPS[activeStepIndex].practicalInsight}</span>
                </div>
              </div>

              {/* Dynamic Operations Checklist / Right section */}
              <div className="md:col-span-7 bg-brand-beige p-6 rounded-2xl border border-[#E8E1D5] space-y-4 h-full flex flex-col justify-center">
                <span className="block text-xxxxs font-mono text-brand-gold-dark uppercase tracking-widest font-bold">
                  Classroom Execution Checklist:
                </span>
                <ul className="space-y-3">
                  {checkLists[activeStepIndex].map((liItem, i) => (
                    <li key={i} className="flex gap-3 items-start text-xs sm:text-sm text-zinc-700">
                      <CheckSquare className="w-4.5 h-4.5 text-[#8B6E0D] shrink-0 mt-0.5" />
                      <span className="font-sans font-medium">{liItem}</span>
                    </li>
                  ))}
                </ul>
              </div>

            </motion.div>
          </AnimatePresence>
        </div>

      </div>
    </section>
  );
}
