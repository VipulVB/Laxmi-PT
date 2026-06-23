import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { BookMarked, FileText, Calculator, ClipboardCheck, ArrowRight, BookOpen, GraduationCap } from 'lucide-react';
import { CBSE_DEPT_DATA } from '../data';

export default function CBSEDept() {
  const [activeCard, setActiveCard] = useState<string>('cbse-2'); // default highlight on reading routine

  const getIcon = (name: string) => {
    switch (name) {
      case 'BookMarked':
        return <BookMarked className="w-5 h-5" />;
      case 'FileText':
        return <FileText className="w-5 h-5" />;
      case 'Calculator':
        return <Calculator className="w-5 h-5" />;
      case 'ClipboardCheck':
        return <ClipboardCheck className="w-5 h-5" />;
      default:
        return <BookOpen className="w-5 h-5" />;
    }
  };

  // Detailed workflow viewer coordinates to demonstrate NCERT First
  const workflowData: Record<string, { subtitle: string; trackerDetails: string[]; summaryText: string }> = {
    'cbse-1': {
      subtitle: 'Fundamentals Before Shortcuts',
      trackerDetails: [
        'Line-by-line decoding of textbook chapters',
        'In-text diagnostic question verification',
        'Exemplar mathematical module solution review'
      ],
      summaryText: 'We do not rush to reference guides. 95% of Board Exam direct points align with pure NCERT core. Skipping it leads to poor scoring foundations.'
    },
    'cbse-2': {
      subtitle: 'Daily NCERT Reading Routine (5 Pages)',
      trackerDetails: [
        'Step A: Read designated 5 textbook pages in class',
        'Step B: Draft a quick, structured 1-page conceptual summary',
        'Step C: Present the central concept to a peer for memory reinforcement'
      ],
      summaryText: 'Synthesizing technical knowledge, summarizing findings, and explaining logic to classmates triggers critical cognitive memory channels.'
    },
    'cbse-3': {
      subtitle: 'Weekly PYQ Ledger (50 Solved Problems)',
      trackerDetails: [
        'Curated board papers spanning the last 10 years',
        'Timed solution drills under specialized supervision',
        'Same-day correction with individual margin-marking'
      ],
      summaryText: 'Speed and calculation accuracy in exam halls come solely from regular, repetitive exam-style practices in testing conditions.'
    },
    'cbse-4': {
      subtitle: 'NEP 2020 Conceptual Evaluation Series',
      trackerDetails: [
        'Case-study & situation-based inquiries',
        'Assertion & Reasoning alignment checks',
        'Multi-concept integration test modules'
      ],
      summaryText: 'The New Education Policy mandates testing analytical logic over blind text recall. Our testing formats prepare students for this transition.'
    }
  };

  return (
    <section className="py-20 bg-transparent relative z-10" id="cbse-dept">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6, ease: "easeOut" }}
          className="text-center max-w-3xl mx-auto mb-16 space-y-4"
        >
          <span className="text-xs font-mono font-bold uppercase tracking-widest text-[#8B6E0D] bg-[#F4EBD0] px-4 py-1.5 rounded-full inline-flex items-center gap-1.5">
            <GraduationCap className="w-3.5 h-3.5" /> High School Core
          </span>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold font-serif leading-[1.15] text-brand-navy tracking-tight">
            CBSE Board Department
          </h2>
          <div className="w-20 h-0.5 bg-brand-gold mx-auto mt-4 rounded-full"></div>
          <p className="text-zinc-650 font-sans max-w-2xl mx-auto text-sm sm:text-base leading-relaxed pt-2">
            Strong school foundation with NCERT-first learning and concept-based practice. Build absolute conceptual clarity.
          </p>
        </motion.div>

        {/* Highlight CBSE Split: cards on left, interactive implementation ledger on right */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start mt-8">
          
          {/* CBST cards */}
          <div className="lg:col-span-6 space-y-4">
            {CBSE_DEPT_DATA.map((card, idx) => {
              const isActive = activeCard === card.id;
              return (
                <motion.button
                  key={card.id}
                  initial={{ opacity: 0, x: -30 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, margin: "-100px" }}
                  transition={{ duration: 0.5, delay: idx * 0.08, ease: "easeOut" }}
                  onClick={() => setActiveCard(card.id)}
                  className={`w-full text-left p-5 sm:p-6 rounded-2xl border transition-all relative flex gap-4 ${
                    isActive
                      ? 'bg-brand-navy text-white border-brand-navy shadow-lg scale-[1.02]'
                      : 'bg-white/95 backdrop-blur-sm text-brand-navy border-[#E8E1D5] hover:bg-brand-cream/20'
                  }`}
                >
                  <div className={`w-10 h-10 rounded-xl flex items-center justify-center shrink-0 ${
                    isActive ? 'bg-brand-navy-light text-brand-gold border border-brand-gold/30' : 'bg-brand-cream text-brand-navy'
                  }`}>
                    {getIcon(card.iconName)}
                  </div>
                  
                  <div className="space-y-1.5 text-left">
                    <h3 className={`text-base sm:text-lg font-bold font-serif leading-tight ${
                      isActive ? 'text-white' : 'text-brand-navy'
                    }`}>
                      {card.title}
                    </h3>
                    <p className={`text-xs sm:text-sm leading-relaxed ${
                      isActive ? 'text-brand-cream/80' : 'text-zinc-600'
                    }`}>
                      {card.description}
                    </p>
                    <div className="pt-2 flex items-center gap-1.5 text-xxs font-mono font-bold">
                       <span className={isActive ? 'text-brand-gold' : 'text-brand-navy-light'}>
                        Action item:
                      </span>
                      <span className={isActive ? 'text-brand-gold-light' : 'text-[#8B6E0D]'}>
                        {card.actionItem}
                      </span>
                    </div>
                  </div>

                  {isActive && (
                    <div className="absolute right-4 top-1/2 -translate-y-1/2 hidden sm:block">
                      <ArrowRight className="w-5 h-5 text-brand-gold animate-bounce" />
                    </div>
                  )}
                </motion.button>
              );
            })}
          </div>

          {/* Interactive Implementation Ledger (Right) */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6, ease: "easeOut" }}
            className="lg:col-span-6 lg:sticky lg:top-28"
          >
            <div className="bg-white/95 backdrop-blur-sm border border-[#E8E1D5] rounded-3xl p-6 sm:p-8 shadow-inner text-left relative overflow-hidden">
              <div className="absolute top-0 right-0 w-24 h-24 bg-brand-gold/5 rounded-full filter blur-xl"></div>
              
              <div className="flex items-center justify-between border-b border-[#E8E1D5] pb-4 mb-6">
                <span className="text-xxxxs font-mono font-bold text-brand-gold-dark uppercase tracking-widest">
                  Academic SOP Viewer
                </span>
                <span className="text-xxs font-mono text-[#8B6E0D] bg-[#F4EBD0] px-3 py-0.5 rounded-full">
                  Verified Approach
                </span>
              </div>

              <AnimatePresence mode="wait">
                <motion.div
                  key={activeCard}
                  initial={{ opacity: 0, y: 15 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -15 }}
                  transition={{ duration: 0.25 }}
                  className="space-y-6"
                >
                  <div className="space-y-1">
                    <h4 className="text-sm font-mono text-[#8B6E0D] font-semibold uppercase tracking-wider">
                      {activeCard ? CBSE_DEPT_DATA.find(c => c.id === activeCard)?.title : 'Routines'}
                    </h4>
                    <p className="text-xl font-bold font-serif text-brand-navy tracking-tight leading-snug">
                      {workflowData[activeCard]?.subtitle}
                    </p>
                  </div>

                  <div className="space-y-3.5">
                    <span className="block text-xxs font-mono text-zinc-500 uppercase tracking-widest">
                      Verification Milestones:
                    </span>
                    <ul className="space-y-2.5">
                      {workflowData[activeCard]?.trackerDetails.map((step, idx) => (
                        <li key={idx} className="flex gap-2.5 items-start text-xs sm:text-sm text-zinc-700">
                          <span className="w-5 h-5 rounded-full bg-brand-navy text-white text-xxxxs font-bold flex items-center justify-center shrink-0 mt-0.5 font-mono">
                            {idx + 1}
                          </span>
                          <span className="font-sans font-medium">{step}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="bg-brand-beige p-4 rounded-xl border border-brand-gold/20 text-xxs text-zinc-650 leading-relaxed font-sans italic relative mt-4">
                    <span className="absolute -top-3 left-4 bg-brand-gold text-brand-navy text-5xs font-mono font-bold uppercase tracking-wider px-2 py-0.5 rounded border border-brand-gold/20">
                      Why we do this:
                    </span>
                    {workflowData[activeCard]?.summaryText}
                  </div>
                </motion.div>
              </AnimatePresence>

            </div>
          </motion.div>

        </div>

      </div>
    </section>
  );
}
