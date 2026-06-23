import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Check, Clock, Users, ArrowRight, Sparkles, AlertCircle } from 'lucide-react';
import { COURSES_DATA } from '../data';

export default function Courses() {
  const [filter, setFilter] = useState<'All' | 'CBSE' | 'Foundation' | 'Olympiad'>('All');

  const filteredCourses = COURSES_DATA.filter(course => {
    if (filter === 'All') return true;
    return course.category === filter;
  });

  return (
    <section className="py-20 bg-transparent relative z-10" id="courses">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6, ease: "easeOut" }}
          className="text-center max-w-3xl mx-auto mb-14 space-y-4"
        >
          <span className="text-xs font-mono font-bold uppercase tracking-widest text-[#8B6E0D] bg-[#F4EBD0] px-4 py-1.5 rounded-full">
            Active Programs
          </span>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold font-serif leading-[1.15] text-brand-navy tracking-tight">
            Our Elite Coaching Courses
          </h2>
          <div className="w-20 h-0.5 bg-brand-gold mx-auto mt-4 rounded-full"></div>
          <p className="text-zinc-600 font-sans max-w-2xl mx-auto text-sm sm:text-base leading-relaxed pt-2">
            Fully certified small-batch paths aligned with school calendars, featuring personal doubt resolution slots.
          </p>
        </motion.div>

        {/* Category Filters Bar */}
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="flex flex-wrap justify-center gap-2 mb-12 max-w-xl mx-auto bg-white p-1.5 rounded-2xl border border-[#E8E1D5] shadow-sm"
          id="course-cat-filters"
        >
          {[
            { id: 'All', label: 'All Programs' },
            { id: 'CBSE', label: 'CBSE Tutoring' },
            { id: 'Foundation', label: 'JEE / NEET Prep' },
            { id: 'Olympiad', label: 'Olympiad Exams' }
          ].map((cat) => (
            <button
              key={cat.id}
              onClick={() => setFilter(cat.id as any)}
              className={`px-4 py-2.5 rounded-xl text-xs sm:text-sm font-semibold transition-all font-serif ${
                filter === cat.id
                  ? 'bg-brand-navy text-white shadow-md'
                  : 'text-[#0B1A30]/70 hover:text-brand-navy hover:bg-brand-cream/40'
              }`}
            >
              {cat.label}
            </button>
          ))}
        </motion.div>

        {/* Courses Display Grid */}
        <motion.div
          layout
          className="grid grid-cols-1 lg:grid-cols-2 gap-8"
          id="courses-grid-layout"
        >
          <AnimatePresence mode="popLayout">
            {filteredCourses.map((course) => (
              <motion.div
                layout
                key={course.id}
                initial={{ opacity: 0, scale: 0.95, y: 20 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.9, y: 10 }}
                transition={{ duration: 0.4 }}
                className={`bg-white/95 backdrop-blur-sm rounded-3xl p-6 sm:p-8 border transition-all duration-300 relative flex flex-col justify-between overflow-hidden shadow-sm hover:shadow-xl ${
                  course.isPopular
                    ? 'border-brand-gold/60'
                    : 'border-[#E8E1D5]'
                }`}
              >
                {/* Floating popularity pill */}
                {course.isPopular && (
                  <div className="absolute top-0 right-0 bg-gradient-to-l from-brand-gold to-brand-gold-dark text-brand-navy font-extrabold text-[#7A5A1F] font-mono text-xxxxs py-1.5 px-4 rounded-bl-xl uppercase tracking-widest flex items-center gap-1 z-10">
                    <Sparkles className="w-3 h-3 text-brand-navy" />
                    <span>Highly Requested</span>
                  </div>
                )}

                {/* Course Top Panel */}
                <div className="space-y-6">
                  <div className="space-y-2 text-left">
                    <span className="text-xxs font-mono font-bold tracking-widest uppercase text-brand-gold">
                      {course.category} Department
                    </span>
                    <h3 className="text-xl sm:text-2xl font-bold font-serif text-brand-navy tracking-tight max-w-[80%] leading-tight">
                      {course.title}
                    </h3>
                    <p className="text-xs sm:text-sm text-zinc-650 leading-relaxed font-sans pt-1">
                      {course.description}
                    </p>
                  </div>

                  {/* Batch Information & Timing */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5 bg-brand-beige p-4 rounded-2xl border border-[#E8E1D5] font-mono text-xxs text-brand-navy">
                    <div className="flex items-center gap-2.5">
                      <Users className="w-4 h-4 text-[#8B6E0D] shrink-0" />
                      <span>{course.batchSize}</span>
                    </div>
                    <div className="flex items-center gap-2.5">
                      <Clock className="w-4 h-4 text-brand-gold shrink-0 animate-spin [animation-duration:15s]" />
                      <span>{course.schedule}</span>
                    </div>
                  </div>

                  {/* Custom curriculum ticks list */}
                  <div className="space-y-3 pt-2 text-left">
                    <span className="block text-xxs font-mono font-bold text-zinc-500 uppercase tracking-widest">
                      Included Curriculum Milestones:
                    </span>
                    <ul className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-2.5">
                      {course.curriculum.map((target, idx) => (
                        <li key={idx} className="flex gap-2.5 items-start text-xs text-zinc-700">
                          <Check className="w-4 h-4 text-green-600 shrink-0 mt-0.5" />
                          <span className="font-sans font-medium">{target}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                </div>

                {/* Course Footer button trigger */}
                <div className="mt-8 pt-6 border-t border-[#E8E1D5] flex flex-col sm:flex-row items-center justify-between gap-4">
                  <div className="flex items-center gap-1.5 text-xxs font-mono text-[#8B6E0D] bg-[#F4EBD0]/60 border border-[#E8E1D5] px-2.5 py-1 rounded-full">
                    <AlertCircle className="w-4 h-4 shrink-0" />
                    <span>Enrolling for July Term slots</span>
                  </div>
                  
                  <a
                    href="#enquiry-section"
                    className="w-full sm:w-auto bg-brand-navy hover:bg-brand-navy-light text-white font-bold text-xs px-5 py-3 rounded-xl transition-all inline-flex items-center justify-center gap-2 font-sans shrink-0 uppercase tracking-wide group"
                  >
                    <span>Secure Seat</span>
                    <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform text-brand-gold" />
                  </a>
                </div>

              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>

      </div>
    </section>
  );
}
