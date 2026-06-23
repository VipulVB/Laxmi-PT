import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Sparkles, GraduationCap, ChevronRight, BookOpen, Users, Compass, ChevronUp, CheckCircle } from 'lucide-react';
import { TUITION_CONTACT } from '../data';

export default function Hero() {
  const [activeTab, setActiveTab] = useState<'batch' | 'concept' | 'weekly'>('batch');

  // Math concept sample visualizer to make teaching styles interactive
  const concepts = [
    {
      title: 'Trigonometric Ratios (Sine/Cosine)',
      roteMethod: 'Memorize dry triangle ratios without real-life context.',
      laxmiMethod: 'Visualized through solar shadow angles and architectural gradients. Understand why it exists.',
      diagramText: 'Angle (θ) = 30° | Shadow ratio = 1/√3'
    },
    {
      title: 'Quadratic Roots',
      roteMethod: 'Blind plug-and-chug formula matching without visualization.',
      laxmiMethod: 'Visualized through rocket flight heights and trajectory peaks. Find the exact apex logically.',
      diagramText: 'ax² + bx + c = 0 | Vertex at x = -b/2a'
    }
  ];
  const [conceptIndex, setConceptIndex] = useState(0);

  return (
    <section className="relative pt-32 pb-20 md:pt-40 md:pb-28 overflow-hidden bg-brand-navy" id="hero-section">
      {/* Decorative luxury backgrounds */}
      <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-gradient-to-bl from-brand-gold/15 to-transparent rounded-full filter blur-[100px] pointer-events-none -mr-40 -mt-20"></div>
      <div className="absolute bottom-0 left-0 w-[400px] h-[400px] bg-gradient-to-tr from-brand-navy-light to-transparent rounded-full filter blur-[80px] pointer-events-none -ml-20 -mb-20"></div>
      
      {/* Subtle Grid backdrop */}
      <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.015)_1.5px,transparent_1.5px),linear-gradient(90deg,rgba(255,255,255,0.015)_1.5px,transparent_1.5px)] bg-[size:40px_40px] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,#000_70%,transparent_100%)] pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Main Content Info */}
          <div className="lg:col-span-7 space-y-8 text-left">
            
            {/* Elegant premium Badge */}
            <motion.div 
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="inline-flex items-center gap-2 bg-gradient-to-r from-brand-gold/20 to-brand-gold-dark/10 border border-brand-gold/30 px-4 py-2 rounded-full shadow-inner"
            >
              <Users className="w-4 h-4 text-brand-gold animate-pulse" />
              <span className="text-xs font-mono font-bold uppercase tracking-wider text-brand-gold-light">
                Only 20 Students Per Batch
              </span>
            </motion.div>

            {/* Headline */}
            <motion.div
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="space-y-4"
            >
              <h1 className="text-4xl sm:text-5xl lg:text-6.5xl font-extrabold font-display leading-[1.1] text-white tracking-tight">
                Laxmi Private Tuition
              </h1>
              <p className="text-xl sm:text-2xl font-medium font-display text-brand-gold-light max-w-2xl leading-relaxed">
                Personal attention. Practical learning. Confidence-building education for every student.
              </p>
            </motion.div>

            {/* Core Message / Supporting copy */}
            <motion.div
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="border-l-2 border-brand-gold/52 pl-5 py-1 text-sm sm:text-base text-brand-cream/85 max-w-xl leading-relaxed font-sans"
            >
              We focus on <strong className="text-brand-gold-light">quality over quantity</strong>, helping students understand concepts deeply, practice regularly, and grow with confidence — especially students who are struggling with school marks.
            </motion.div>

            {/* CTA action group */}
            <motion.div 
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="flex flex-wrap items-center gap-4 pt-3"
            >
              <a
                href="#enquiry-section"
                className="bg-gradient-to-r from-brand-gold to-brand-gold-light text-brand-navy hover:from-white hover:to-brand-cream font-bold text-sm px-8 py-4 rounded-xl shadow-lg transition-all hover:scale-105 active:scale-95 flex items-center gap-2 group font-sans"
              >
                <span>Enquire Now</span>
                <ChevronRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </a>

              <a
                href="#courses"
                className="border border-brand-gold/40 text-brand-gold-light hover:text-white hover:bg-brand-gold/10 font-medium text-sm px-8 py-4 rounded-xl transition-all hover:border-brand-gold"
              >
                View Courses
              </a>
            </motion.div>

            {/* Small reassurance tag */}
            <motion.p 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.8, delay: 0.5 }}
              className="text-xs text-brand-cream/60 font-mono flex items-center gap-2 font-normal"
            >
              <CheckCircle className="w-3.5 h-3.5 text-brand-gold" />
              <span>No hyper-commercial over-crowding. Just peaceful, small-batch guidance.</span>
            </motion.p>
          </div>

          {/* Interactive Hero Visual Panel */}
          <div className="lg:col-span-5 relative" id="interactive-tuition-simulator">
            <motion.div 
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.8 }}
              className="bg-brand-navy-light/70 backdrop-blur-sm border border-brand-gold/20 rounded-3xl p-6 sm:p-8 shadow-2xl relative overflow-hidden"
            >
              <div className="absolute top-0 right-0 w-32 h-32 bg-brand-gold/5 rounded-full filter blur-xl"></div>
              
              {/* Header simulation bar */}
              <div className="flex items-center justify-between border-b border-white/5 pb-4 mb-6">
                <div className="flex items-center gap-2">
                  <span className="w-3 h-3 rounded-full bg-red-500/80"></span>
                  <span className="w-3 h-3 rounded-full bg-yellow-500/80"></span>
                  <span className="w-3 h-3 rounded-full bg-green-500/80"></span>
                </div>
                <span className="text-xxs font-mono text-brand-gold uppercase tracking-wider font-semibold">
                  Classroom Live Desk
                </span>
              </div>

              {/* Sub tabs on Simulation Panel */}
              <div className="grid grid-cols-3 gap-2 bg-brand-navy/90 p-1.5 rounded-xl border border-white/5 mb-6">
                {[
                  { id: 'batch', label: 'Batch Size' },
                  { id: 'concept', label: 'The Concept' },
                  { id: 'weekly', label: 'Our Target' }
                ].map((tab) => (
                  <button
                    key={tab.id}
                    onClick={() => setActiveTab(tab.id as any)}
                    className={`py-2 text-xxs font-mono rounded-lg transition-all ${
                      activeTab === tab.id
                        ? 'bg-gradient-to-r from-brand-gold to-brand-gold-dark text-brand-navy font-bold shadow-md'
                        : 'text-brand-cream/60 hover:text-white hover:bg-white/5'
                    }`}
                  >
                    {tab.label}
                  </button>
                ))}
              </div>

              {/* Simulation Content */}
              <div className="min-h-[178px] flex flex-col justify-between">
                <AnimatePresence mode="wait">
                  {activeTab === 'batch' && (
                    <motion.div
                      key="batch-sim"
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -10 }}
                      className="space-y-4"
                    >
                      <div className="flex items-center justify-between">
                        <span className="text-sm font-semibold text-brand-cream font-display">
                          Batch Alpha Seat Status
                        </span>
                        <span className="text-xs font-mono font-bold text-brand-gold bg-brand-gold/10 px-2.5 py-0.5 rounded-full">
                          14 / 20 Enrolled
                        </span>
                      </div>
                      
                      {/* Grid representation of 20 study seats */}
                      <div className="grid grid-cols-5 gap-2.5 py-2">
                        {Array.from({ length: 20 }).map((_, i) => (
                          <div
                            key={i}
                            className={`h-6 rounded-lg flex items-center justify-center font-mono text-xxxxs transition-all ${
                              i < 14
                                ? 'bg-gradient-to-br from-brand-navy to-brand-navy-light text-brand-gold border border-brand-gold/30'
                                : 'bg-brand-navy/30 text-brand-cream/25 border border-dashed border-white/10'
                            }`}
                            title={i < 14 ? 'Occupied Seat' : 'Available Seat'}
                          >
                            {i < 14 ? `P-${i+1}` : 'Vacant'}
                          </div>
                        ))}
                      </div>

                      <p className="text-xxs text-brand-cream/70 leading-relaxed font-mono italic">
                        *Strict limit observed. We refuse the 21st student to ensure standard learning depth.
                      </p>
                    </motion.div>
                  )}

                  {activeTab === 'concept' && (
                    <motion.div
                      key="concept-sim"
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -10 }}
                      className="space-y-4"
                    >
                      <div className="flex items-center justify-between">
                        <span className="text-xs font-bold text-brand-gold uppercase tracking-wider font-mono">
                          Conceptual Mastery Board
                        </span>
                        <button
                          onClick={() => setConceptIndex((prev) => (prev + 1) % concepts.length)}
                          className="text-[#6EA8FF] hover:text-white text-xxs font-mono flex items-center gap-1 border border-[#6EA8FF]/20 px-2.5 py-0.5 rounded-lg"
                        >
                          Next Topic ➜
                        </button>
                      </div>

                      <div className="bg-brand-navy/90 p-4 rounded-xl border border-white/5 space-y-2.5 text-left">
                        <h4 className="text-xs font-bold text-white font-display">
                          {concepts[conceptIndex].title}
                        </h4>
                        
                        <div className="space-y-1.5 text-xxs">
                          <p className="text-red-400">
                            <span className="font-mono line-through opacity-75">❌ Rote center:</span> {concepts[conceptIndex].roteMethod}
                          </p>
                          <p className="text-green-400">
                            <span className="font-mono font-bold">✅ Laxmi Way:</span> {concepts[conceptIndex].laxmiMethod}
                          </p>
                        </div>
                        
                        <div className="text-center py-1 mt-1 font-mono text-xxxxs text-brand-gold bg-brand-gold/5 rounded border border-brand-gold/10">
                          {concepts[conceptIndex].diagramText}
                        </div>
                      </div>
                    </motion.div>
                  )}

                  {activeTab === 'weekly' && (
                    <motion.div
                      key="weekly-sim"
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -10 }}
                      className="space-y-3.5"
                    >
                      <div className="space-y-1">
                        <span className="block text-sm font-semibold text-brand-cream font-display">
                          Weekly Student Target Milestone
                        </span>
                        <span className="block text-xxs text-brand-cream/60">
                          Our active metrics for a single child this week
                        </span>
                      </div>

                      <div className="grid grid-cols-2 gap-3 pt-1">
                        <div className="bg-brand-navy/80 p-3 rounded-xl border border-white/5 text-center">
                          <span className="block text-lg font-bold font-mono text-brand-gold">5 Pages</span>
                          <span className="block text-xxxxs text-brand-cream/60 font-mono uppercase tracking-widest mt-0.5">
                            NCERT Daily Reading
                          </span>
                        </div>
                        <div className="bg-brand-navy/80 p-3 rounded-xl border border-white/5 text-center">
                          <span className="block text-lg font-bold font-mono text-brand-gold">50 Qs</span>
                          <span className="block text-xxxxs text-brand-cream/60 font-mono uppercase tracking-widest mt-0.5">
                            Weekly Mathematics PDF
                          </span>
                        </div>
                      </div>

                      <div className="flex items-center gap-2 bg-[#E27232]/10 border border-[#E27232]/20 rounded-xl p-2.5 text-xxs text-[#FF9E66]">
                        <Compass className="w-4 h-4 animate-spin [animation-duration:8s] shrink-0" />
                        <span>Aligned with CBSE Board & NEP 2020 diagnostic guidelines.</span>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            </motion.div>

            {/* Educational graphics badges floating */}
            <div className="absolute -top-4 -left-4 bg-brand-gold text-brand-navy font-extrabold text-xxs font-mono px-3.5 py-1.5 rounded-lg shadow-xl border border-white/10 rotate-[-4deg] flex items-center gap-1.5">
              <Sparkles className="w-3.5 h-3.5" />
              <span>NCERT FIRST</span>
            </div>

            <div className="absolute -bottom-4 -right-4 bg-[#E27232] text-white font-extrabold text-xxs font-mono px-3.5 py-1.5 rounded-lg shadow-xl border border-white/10 rotate-[3deg] flex items-center gap-1.5">
              <GraduationCap className="w-3.5 h-3.5" />
              <span>JEE & NEET READY</span>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
