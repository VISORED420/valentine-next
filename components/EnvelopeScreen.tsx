"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { siteConfig } from "@/config/content";

interface Props {
  onOpen: () => void;
}

interface Heart {
  id: number;
  x: number;
  y: number;
  size: number;
  delay: number;
  emoji: string;
}

export default function EnvelopeScreen({ onOpen }: Props) {
  const [isOpening, setIsOpening] = useState(false);
  const [hearts, setHearts] = useState<Heart[]>([]);
  const [showPulse, setShowPulse] = useState(true);

  // Pulsing hint animation
  useEffect(() => {
    const interval = setInterval(() => {
      setShowPulse((p) => !p);
    }, 1500);
    return () => clearInterval(interval);
  }, []);

  const handleClick = () => {
    if (isOpening) return;
    setIsOpening(true);

    // Spawn heart particles
    const emojis = ["💚", "🌻", "💌", "✨", "🐸", "💛", "🐱", "💜"];
    const newHearts: Heart[] = Array.from({ length: 16 }, (_, i) => ({
      id: i,
      x: (Math.random() - 0.5) * 300,
      y: -(Math.random() * 200 + 80),
      size: Math.random() * 20 + 14,
      delay: Math.random() * 0.4,
      emoji: emojis[i % emojis.length],
    }));
    setHearts(newHearts);

    setTimeout(onOpen, 2200);
  };

  return (
    <motion.div
      className="flex flex-col items-center justify-center min-h-screen px-4 relative z-10"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0, scale: 1.1 }}
      transition={{ duration: 0.6 }}
    >
      {/* Title text */}
      <motion.p
        className="text-lg sm:text-xl md:text-2xl text-green-800 font-medium text-center mb-8 sm:mb-12 whitespace-pre-line leading-relaxed"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3, duration: 0.8 }}
      >
        {siteConfig.text.envelopeTitle}
      </motion.p>

      {/* Envelope wrapper */}
      <motion.div
        className="cursor-pointer relative"
        onClick={handleClick}
        whileHover={!isOpening ? { scale: 1.05, y: -5 } : {}}
        whileTap={!isOpening ? { scale: 0.97 } : {}}
        style={{ perspective: 800 }}
      >
        {/* Heart particles burst */}
        <AnimatePresence>
          {hearts.map((heart) => (
            <motion.span
              key={heart.id}
              className="absolute z-30 pointer-events-none"
              style={{
                left: "50%",
                top: "40%",
                fontSize: heart.size,
              }}
              initial={{ x: 0, y: 0, opacity: 1, scale: 0 }}
              animate={{
                x: heart.x,
                y: heart.y,
                opacity: 0,
                scale: 1.5,
                rotate: Math.random() * 360,
              }}
              exit={{ opacity: 0 }}
              transition={{
                duration: 1.2,
                delay: heart.delay,
                ease: "easeOut",
              }}
            >
              {heart.emoji}
            </motion.span>
          ))}
        </AnimatePresence>

        {/* Envelope body */}
        <div className="relative w-60 h-44 sm:w-72 sm:h-52 md:w-80 md:h-56">
          {/* Envelope back */}
          <div className="absolute inset-0 bg-gradient-to-br from-amber-200 via-amber-100 to-yellow-100 rounded-xl border-2 border-amber-300 shadow-2xl overflow-hidden">
            {/* Decorative inner pattern */}
            <div className="absolute inset-2 border border-amber-200 rounded-lg opacity-50" />
            <div className="absolute inset-4 border border-dashed border-amber-200 rounded-md opacity-30" />
          </div>

          {/* Letter inside - slides up when opened */}
          <AnimatePresence>
            {isOpening && (
              <motion.div
                className="absolute left-[8%] right-[8%] bg-white rounded-lg shadow-xl z-20 overflow-hidden"
                style={{ bottom: "15%" }}
                initial={{ y: 0, opacity: 0 }}
                animate={{ y: -120, opacity: 1 }}
                transition={{
                  delay: 0.6,
                  duration: 0.8,
                  ease: [0.34, 1.56, 0.64, 1],
                }}
              >
                <div className="bg-gradient-to-b from-green-50 to-white p-4 sm:p-5">
                  <div className="flex justify-center mb-2 text-2xl">💌</div>
                  <p className="text-center text-green-700 font-semibold text-sm sm:text-base">
                    For you...
                  </p>
                  <p className="text-center text-green-500 text-xs sm:text-sm mt-1">
                    with all my heart 💚
                  </p>
                </div>
              </motion.div>
            )}
          </AnimatePresence>

          {/* Sunflower seal on envelope */}
          <motion.div
            className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 z-10"
            animate={
              isOpening
                ? { scale: 0, opacity: 0, rotate: 180 }
                : { scale: [1, 1.1, 1], rotate: [0, 5, -5, 0] }
            }
            transition={
              isOpening
                ? { duration: 0.4 }
                : { duration: 3, repeat: Infinity, ease: "easeInOut" }
            }
          >
            <span className="text-5xl sm:text-6xl drop-shadow-lg">🌻</span>
          </motion.div>

          {/* Envelope flap - 3D fold open */}
          <motion.div
            className="absolute top-0 left-0 right-0 z-10 origin-top"
            style={{ transformStyle: "preserve-3d" }}
            animate={
              isOpening ? { rotateX: 180, opacity: 0 } : { rotateX: 0 }
            }
            transition={{
              duration: 0.8,
              ease: [0.4, 0, 0.2, 1],
            }}
          >
            {/* Flap triangle using clip-path */}
            <div
              className="w-full bg-gradient-to-b from-amber-300 to-amber-200 border-t-2 border-amber-400 rounded-t-xl"
              style={{
                height: "7rem",
                clipPath: "polygon(0 0, 50% 100%, 100% 0)",
              }}
            />
          </motion.div>

          {/* Bottom flap decorative */}
          <div
            className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-amber-200 to-transparent rounded-b-xl"
            style={{
              height: "3rem",
              clipPath: "polygon(0 100%, 50% 0, 100% 100%)",
            }}
          />
        </div>

        {/* GIF below envelope */}
        <motion.div
          className="flex justify-center mt-5"
          initial={{ opacity: 0, scale: 0.5 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.8, type: "spring", stiffness: 200 }}
        >
          <img
            src={siteConfig.gifs.envelope}
            alt="cute frog"
            className="w-20 h-20 sm:w-24 sm:h-24 rounded-full shadow-md"
          />
        </motion.div>
      </motion.div>

      {/* CTA text with pulse */}
      <motion.p
        className="mt-6 sm:mt-8 text-base sm:text-lg font-medium"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1, duration: 0.5 }}
      >
        {isOpening ? (
          <span className="text-green-500">Opening... ✨</span>
        ) : (
          <motion.span
            className="text-green-600"
            animate={{ opacity: showPulse ? 1 : 0.5, scale: showPulse ? 1.05 : 1 }}
            transition={{ duration: 0.8 }}
          >
            {siteConfig.text.envelopeCta}
          </motion.span>
        )}
      </motion.p>
    </motion.div>
  );
}
