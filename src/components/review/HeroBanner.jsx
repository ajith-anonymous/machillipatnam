import { motion } from "framer-motion";
import SectionReveal from "./SectionReveal";

export default function HeroBanner({ onStart }) {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center px-6 relative overflow-hidden">
      {/* Decorative background glow */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-80 h-80 bg-gold/8 rounded-full blur-3xl" />
      <div className="absolute bottom-1/4 right-0 w-48 h-48 bg-terracotta/5 rounded-full blur-2xl" />

      <SectionReveal delay={0.2}>
        {/* Ornamental line */}
        <div className="flex items-center justify-center gap-3 mb-8">
          <div className="w-8 h-px bg-gold/40" />
          <div className="w-1.5 h-1.5 rounded-full bg-gold/50" />
          <div className="w-8 h-px bg-gold/40" />
        </div>
        {/* Floating 3D Logo Display */}
        <div className="relative flex flex-col items-center justify-center my-6 h-56 w-56 mx-auto">
          {/* Background decorative plate */}
          <div className="absolute inset-2 bg-gradient-to-tr from-gold/10 to-transparent rounded-full border border-gold/10 blur-[1px]" />
          
          {/* Orbiting element 1 - Steaming Pot */}
          <motion.div
            animate={{
              y: [-12, 12, -12],
              x: [-10, 10, -10],
              rotate: [0, 10, 0]
            }}
            transition={{
              duration: 5,
              repeat: Infinity,
              ease: "easeInOut"
            }}
            className="absolute top-4 -left-2 text-3xl z-20 pointer-events-none drop-shadow-md select-none"
          >
            🍲
          </motion.div>

          {/* Orbiting element 2 - Red Chilli */}
          <motion.div
            animate={{
              y: [10, -10, 10],
              x: [8, -8, 8],
              rotate: [0, -15, 0]
            }}
            transition={{
              duration: 4.5,
              repeat: Infinity,
              ease: "easeInOut",
              delay: 0.5
            }}
            className="absolute bottom-6 -right-2 text-3xl z-20 pointer-events-none drop-shadow-md select-none"
          >
            🌶️
          </motion.div>

          {/* Orbiting element 3 - Star Anise */}
          <motion.div
            animate={{
              y: [-8, 8, -8],
              x: [12, -12, 12],
              rotate: [0, 30, 0]
            }}
            transition={{
              duration: 6,
              repeat: Infinity,
              ease: "easeInOut",
              delay: 1
            }}
            className="absolute top-1/2 -right-6 text-xl z-20 pointer-events-none drop-shadow-md select-none"
          >
            ⭐
          </motion.div>

          {/* Orbiting element 4 - Lemon slice */}
          <motion.div
            animate={{
              y: [12, -12, 12],
              x: [-15, 15, -15],
              rotate: [0, -20, 0]
            }}
            transition={{
              duration: 5.5,
              repeat: Infinity,
              ease: "easeInOut",
              delay: 0.8
            }}
            className="absolute -bottom-2 left-6 text-2xl z-20 pointer-events-none drop-shadow-md select-none"
          >
            🍋
          </motion.div>

          {/* Core floating logo container */}
          <motion.div
            animate={{
              y: [0, -12, 0]
            }}
            transition={{
              duration: 4,
              repeat: Infinity,
              ease: "easeInOut"
            }}
            className="relative z-10 w-44 h-44 flex items-center justify-center"
          >
            <img 
              src="/logo.png" 
              alt="Ma Chilli Patnam Logo" 
              className="w-full h-auto object-contain drop-shadow-2xl mix-blend-multiply"
            />
          </motion.div>

          {/* Dynamic 3D shadow underneath logo */}
          <motion.div
            animate={{
              scale: [1, 0.85, 1],
              opacity: [0.35, 0.18, 0.35]
            }}
            transition={{
              duration: 4,
              repeat: Infinity,
              ease: "easeInOut"
            }}
            className="absolute bottom-4 w-28 h-3 bg-charcoal/30 rounded-full blur-xs z-0 pointer-events-none"
          />
        </div>

        {/* Ornamental divider */}
        <div className="flex items-center justify-center gap-2 my-6">
          <div className="w-12 h-px bg-gold/30" />
          <svg width="12" height="12" viewBox="0 0 12 12" className="text-gold/50">
            <path d="M6 0L7.5 4.5L12 6L7.5 7.5L6 12L4.5 7.5L0 6L4.5 4.5Z" fill="currentColor" />
          </svg>
          <div className="w-12 h-px bg-gold/30" />
        </div>
      </SectionReveal>

      <SectionReveal delay={0.6}>
        <p className="font-display text-lg text-charcoal/70 text-center leading-relaxed max-w-[280px] italic">
          "How was your experience with us today?"
        </p>
        <p className="font-body text-sm text-muted-foreground text-center mt-3 max-w-[260px]">
          We'd love to hear about your visit. It only takes a moment.
        </p>
      </SectionReveal>

      <SectionReveal delay={1}>
        <motion.button
          whileTap={{ scale: 0.95 }}
          onClick={onStart}
          className="mt-10 bg-deep-green text-cream px-10 py-4 rounded-2xl font-body font-medium text-[15px] border border-gold/15 shadow-lg shadow-deep-green/10"
        >
          Share Your Experience
        </motion.button>
      </SectionReveal>

      {/* Bottom ornament */}
      <SectionReveal delay={1.2}>
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex items-center gap-2">
          <div className="w-6 h-px bg-gold/20" />
          <p className="font-body text-[10px] text-muted-foreground/50 tracking-[0.2em] uppercase">
            kajaguda,Hyderabad
          </p>
          <div className="w-6 h-px bg-gold/20" />
        </div>
      </SectionReveal>
    </div>
  );
}