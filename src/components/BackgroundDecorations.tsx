import { motion } from 'motion/react';

export default function BackgroundDecorations() {
  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none z-0">
      {/* Premium Floating Soft Orbs */}
      <motion.div
        animate={{
          x: [0, 40, -20, 0],
          y: [0, -50, 30, 0],
          scale: [1, 1.15, 0.9, 1],
        }}
        transition={{
          duration: 25,
          repeat: Infinity,
          ease: "easeInOut",
        }}
        className="absolute top-[15%] left-[10%] w-[35rem] h-[35rem] rounded-full bg-brand-gold/8 blur-[130px]"
      />

      <motion.div
        animate={{
          x: [0, -60, 30, 0],
          y: [0, 40, -40, 0],
          scale: [1, 0.9, 1.1, 1],
        }}
        transition={{
          duration: 30,
          repeat: Infinity,
          ease: "easeInOut",
        }}
        className="absolute top-[45%] right-[5%] w-[40rem] h-[40rem] rounded-full bg-brand-navy/5 blur-[150px]"
      />

      <motion.div
        animate={{
          x: [0, 30, -40, 0],
          y: [0, 50, -30, 0],
          scale: [1, 1.1, 0.85, 1],
        }}
        transition={{
          duration: 22,
          repeat: Infinity,
          ease: "easeInOut",
        }}
        className="absolute bottom-[20%] left-[15%] w-[30rem] h-[30rem] rounded-full bg-brand-gold/6 blur-[110px]"
      />

      {/* Floating Sparkles & Premium Geometric Vectors */}
      <div className="absolute inset-0 opacity-[0.12] mix-blend-overlay">
        {/* Particle 1 */}
        <motion.div
          animate={{
            y: [0, -40, 0],
            rotate: [0, 360],
            opacity: [0.3, 0.8, 0.3],
          }}
          transition={{
            duration: 18,
            repeat: Infinity,
            ease: "easeInOut",
          }}
          className="absolute top-[20%] left-[25%] w-10 h-10 border border-brand-gold rounded-full"
        />

        {/* Particle 2 */}
        <motion.div
          animate={{
            y: [0, 50, 0],
            rotate: [180, -180],
            opacity: [0.2, 0.6, 0.2],
          }}
          transition={{
            duration: 22,
            repeat: Infinity,
            ease: "easeInOut",
          }}
          className="absolute top-[60%] right-[20%] w-16 h-16 border border-brand-navy rounded-xl"
        />

        {/* Star Sparkle 1 */}
        <motion.svg
          animate={{
            scale: [0.6, 1.2, 0.6],
            opacity: [0.3, 0.9, 0.3],
            rotate: [0, 90, 0]
          }}
          transition={{
            duration: 12,
            repeat: Infinity,
            ease: "easeInOut",
          }}
          className="absolute top-[35%] right-[35%] w-6 h-6 text-brand-gold"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.5"
        >
          <path d="M12 2L15 9L22 12L15 15L12 22L9 15L2 12L9 9L12 2Z" fill="currentColor" />
        </motion.svg>

        {/* Star Sparkle 2 */}
        <motion.svg
          animate={{
            scale: [1, 0.5, 1],
            opacity: [0.2, 0.8, 0.2],
            rotate: [0, -90, 0]
          }}
          transition={{
            duration: 15,
            repeat: Infinity,
            ease: "easeInOut",
          }}
          className="absolute bottom-[30%] left-[30%] w-8 h-8 text-brand-gold"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1"
        >
          <path d="M12 2L15 9L22 12L15 15L12 22L9 15L2 12L9 9L12 2Z" fill="none" />
        </motion.svg>

        {/* Star Sparkle 3 */}
        <motion.svg
          animate={{
            scale: [0.5, 1.1, 0.5],
            opacity: [0.4, 1, 0.4],
            rotate: [45, 135, 45]
          }}
          transition={{
            duration: 10,
            repeat: Infinity,
            ease: "easeInOut",
          }}
          className="absolute top-[75%] left-[8%] w-5 h-5 text-brand-gold"
          viewBox="0 0 24 24"
          fill="currentColor"
        >
          <path d="M12 2L15 9L22 12L15 15L12 22L9 15L2 12L9 9L12 2Z" />
        </motion.svg>
      </div>

      {/* Subtle Premium Background Grid */}
      <div 
        className="absolute inset-0 bg-[linear-gradient(to_right,#D4AF37_1px,transparent_1px),linear-gradient(to_bottom,#D4AF37_1px,transparent_1px)] bg-[size:4rem_4rem] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,#000_70%,transparent_100%)] opacity-[0.03]"
      />
    </div>
  );
}
