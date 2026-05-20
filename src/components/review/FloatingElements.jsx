import { motion } from "framer-motion";

// Spices that fall continuously like confetti/snow in the background
const fallingSpices = [
  { char: "🌶️", size: "text-2xl", left: "left-[4%]", delay: 0, duration: 11, blur: "" },
  { char: "🌿", size: "text-lg", left: "left-[18%]", delay: 2, duration: 14, blur: "blur-[0.5px]" },
  { char: "🍋", size: "text-xl", left: "left-[32%]", delay: 4, duration: 13, blur: "" },
  { char: "⭐", size: "text-sm", left: "left-[50%]", delay: 1, duration: 17, blur: "blur-[1px]" },
  { char: "🌱", size: "text-base", left: "left-[68%]", delay: 5, duration: 15, blur: "" },
  { char: "🌶️", size: "text-xl", left: "left-[84%]", delay: 3, duration: 12, blur: "blur-[0.5px]" },
  { char: "🌿", size: "text-xl", left: "left-[10%]", delay: 6, duration: 13, blur: "" },
  { char: "🍋", size: "text-base", left: "left-[45%]", delay: 8, duration: 16, blur: "" },
  { char: "⭐", size: "text-lg", left: "left-[76%]", delay: 7, duration: 12, blur: "blur-[0.8px]" },
  { char: "✨", size: "text-sm", left: "left-[90%]", delay: 9, duration: 10, blur: "" },
];

// Rich, delicious food items that float gently in the gutters
const floatingFood = [
  { char: "🍲", size: "text-4xl", top: "top-[15%]", left: "left-[3%]", duration: 6, delay: 0, opacity: 0.25 },
  { char: "🍗", size: "text-3xl", top: "top-[38%]", left: "right-[3%]", duration: 7, delay: 1.5, opacity: 0.25 },
  { char: "🍛", size: "text-3xl", top: "top-[62%]", left: "left-[4%]", duration: 8, delay: 0.8, opacity: 0.25 },
  { char: "🥥", size: "text-2xl", top: "top-[82%]", left: "right-[8%]", duration: 6.5, delay: 2.2, opacity: 0.22 },
  { char: "🍤", size: "text-2xl", top: "top-[28%]", left: "left-[12%]", duration: 7.5, delay: 0.5, opacity: 0.15 },
  { char: "🥩", size: "text-2xl", top: "top-[52%]", left: "right-[10%]", duration: 9, delay: 1.2, opacity: 0.15 },
];

export default function FloatingElements() {
  return (
    <div className="fixed inset-0 pointer-events-none overflow-hidden z-0">
      {/* 1. Continuous Falling Spice Stream */}
      {fallingSpices.map((spice, i) => (
        <motion.div
          key={`falling-${i}`}
          className={`absolute ${spice.size} ${spice.left} ${spice.blur} pointer-events-auto select-none cursor-pointer`}
          style={{ top: "-10%" }}
          animate={{
            y: ["0vh", "115vh"],
            x: [0, 30, -30, 15, 0],
            rotate: [0, 360, 720],
          }}
          transition={{
            duration: spice.duration,
            delay: spice.delay,
            repeat: Infinity,
            ease: "linear",
          }}
          whileHover={{ scale: 1.3, rotate: 180, transition: { duration: 0.2 } }}
          drag
          dragSnapToOrigin
          dragElastic={0.4}
        >
          {spice.char}
        </motion.div>
      ))}

      {/* 2. Gentle Floating Food Items in background/gutters */}
      {floatingFood.map((food, i) => (
        <motion.div
          key={`floating-${i}`}
          className={`absolute ${food.size} ${food.top} ${food.left} pointer-events-auto select-none cursor-grab active:cursor-grabbing`}
          style={{ opacity: food.opacity }}
          animate={{
            y: [0, -15, 0],
            x: [0, 10, 0],
            rotate: [0, 8, -8, 0],
          }}
          transition={{
            duration: food.duration,
            delay: food.delay,
            repeat: Infinity,
            ease: "easeInOut",
          }}
          whileHover={{ scale: 1.25, opacity: 0.8, rotate: 15, transition: { duration: 0.2 } }}
          drag
          dragSnapToOrigin
          dragElastic={0.5}
        >
          {food.char}
        </motion.div>
      ))}
    </div>
  );
}