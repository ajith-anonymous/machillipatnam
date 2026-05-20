import { useEffect, useState } from "react";
import { motion } from "framer-motion";

export default function LoadingScreen({ onComplete }) {
  const [progress, setProgress] = useState(0);
  const [loadingText, setLoadingText] = useState("Gathering fresh spices...");

  useEffect(() => {
    const timer = setInterval(() => {
      setProgress((oldProgress) => {
        if (oldProgress >= 100) {
          clearInterval(timer);
          setTimeout(onComplete, 400); // Small delay for smooth exit
          return 100;
        }
        
        // Dynamic loading steps
        const next = oldProgress + Math.floor(Math.random() * 8) + 4;
        const boundedNext = Math.min(next, 100);
        
        if (boundedNext < 20) {
          setLoadingText("Roasting aromatic spices...");
        } else if (boundedNext < 45) {
          setLoadingText("Layering premium long-grain Basmati rice...");
        } else if (boundedNext < 70) {
          setLoadingText("Infusing saffron threads & secret herbs...");
        } else if (boundedNext < 90) {
          setLoadingText("Dum-sealing the rich flavors...");
        } else {
          setLoadingText("Serving hot and aromatic!");
        }
        
        return boundedNext;
      });
    }, 100);

    return () => clearInterval(timer);
  }, [onComplete]);

  // Steam particle animation count
  const steamParticles = Array.from({ length: 5 });

  return (
    <div className="fixed inset-0 z-50 bg-[#0d1c14] flex flex-col items-center justify-center overflow-hidden px-6">
      {/* Decorative background glows */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-90 h-90 bg-gold/5 rounded-full blur-[100px]" />
      <div className="absolute bottom-1/4 right-0 w-64 h-64 bg-terracotta/5 rounded-full blur-[80px]" />

      <div className="relative z-10 max-w-xs w-full text-center flex flex-col items-center">
        {/* Steam Biryani Handi animation container */}
        <div className="relative w-36 h-36 flex items-center justify-center mb-8">
          {/* Steam lines */}
          <div className="absolute top-0 flex gap-2 justify-center w-full">
            {steamParticles.map((_, i) => (
              <motion.div
                key={i}
                className="w-1 bg-gradient-to-t from-gold/40 to-transparent rounded-full"
                style={{ height: Math.random() * 15 + 15 }}
                animate={{
                  y: [0, -30],
                  x: [0, (i - 2) * 5 + Math.sin(i) * 5],
                  opacity: [0, 0.7, 0],
                  scaleX: [1, 1.5],
                }}
                transition={{
                  duration: 2 + i * 0.3,
                  repeat: Infinity,
                  ease: "easeOut",
                  delay: i * 0.4,
                }}
              />
            ))}
          </div>

          {/* Golden glowing circle behind pot */}
          <motion.div
            animate={{ scale: [0.95, 1.05, 0.95], opacity: [0.4, 0.7, 0.4] }}
            transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
            className="absolute inset-0 bg-gold/10 rounded-full blur-xl"
          />

          {/* Steaming pot */}
          <motion.div
            animate={{ y: [0, -4, 0], rotate: [-1, 1, -1] }}
            transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
            className="text-7xl z-10 relative cursor-pointer"
          >
            🍲
          </motion.div>

          {/* Spices rotating around the pot */}
          <motion.div
            animate={{ rotate: 360 }}
            transition={{ duration: 12, repeat: Infinity, ease: "linear" }}
            className="absolute inset-0 border border-dashed border-gold/15 rounded-full pointer-events-none"
          />

          {/* Floating spice particles in active container */}
          <motion.span
            animate={{ y: [0, -6, 0], rotate: [0, 15, 0] }}
            transition={{ duration: 2.5, repeat: Infinity, ease: "easeInOut", delay: 0.2 }}
            className="absolute top-4 left-0 text-2xl select-none"
          >
            🌶️
          </motion.span>
          <motion.span
            animate={{ y: [0, 6, 0], rotate: [0, -15, 0] }}
            transition={{ duration: 3, repeat: Infinity, ease: "easeInOut", delay: 0.5 }}
            className="absolute bottom-4 right-0 text-2xl select-none"
          >
            ⭐
          </motion.span>
          <motion.span
            animate={{ x: [0, 6, 0], rotate: [0, 20, 0] }}
            transition={{ duration: 2.7, repeat: Infinity, ease: "easeInOut", delay: 0.8 }}
            className="absolute top-6 right-2 text-xl select-none"
          >
            🌿
          </motion.span>
        </div>

        {/* Brand Name */}
        <h1 className="font-display text-2xl text-cream tracking-wide mb-1 font-semibold">
          Ma Chilli Patnam
        </h1>
        <p className="font-body text-[10px] tracking-[0.2em] uppercase text-gold/60 mb-6">
          Premium Review Experience
        </p>

        {/* Loading Progress Bar */}
        <div className="w-full bg-[#14291e] border border-gold/10 h-2 rounded-full overflow-hidden p-0.5 mb-3 shadow-inner">
          <motion.div
            className="h-full bg-gradient-to-r from-gold via-saffron to-terracotta rounded-full relative"
            style={{ width: `${progress}%` }}
          />
        </div>

        {/* Progress percent & details */}
        <div className="flex justify-between w-full font-body text-[10px] text-gold/40 px-1">
          <span>{loadingText}</span>
          <span className="font-semibold text-gold/80">{progress}%</span>
        </div>
      </div>
    </div>
  );
}
