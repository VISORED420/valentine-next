"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { siteConfig } from "@/config/content";

interface ConfettiPiece {
  id: number;
  left: number;
  color: string;
  size: number;
  duration: number;
  delay: number;
}

interface Props {
  onSendLove: () => void;
}

export default function CelebrationScreen({ onSendLove }: Props) {
  const [confetti, setConfetti] = useState<ConfettiPiece[]>([]);
  const [loveSent, setLoveSent] = useState(false);

  const confettiColors = [
    "#facc15", "#22c55e", "#8b5cf6", "#f97316",
    "#ec4899", "#06b6d4", "#ef4444", "#a3e635",
  ];

  useEffect(() => {
    const pieces: ConfettiPiece[] = Array.from({ length: 40 }, (_, i) => ({
      id: i,
      left: Math.random() * 100,
      color: confettiColors[i % confettiColors.length],
      size: Math.random() * 10 + 6,
      duration: Math.random() * 2 + 2,
      delay: Math.random() * 2,
    }));
    setConfetti(pieces);
  }, []);

  const handleSendLove = () => {
    setLoveSent(true);
    onSendLove();
  };

  return (
    <motion.div
      className="flex flex-col items-center justify-center min-h-screen px-4 relative z-10 overflow-hidden"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.5 }}
    >
      {/* Confetti */}
      <div className="fixed inset-0 pointer-events-none z-0">
        {confetti.map((piece) => (
          <div
            key={piece.id}
            className="absolute animate-confetti rounded-sm"
            style={{
              left: `${piece.left}%`,
              top: "-20px",
              width: `${piece.size}px`,
              height: `${piece.size}px`,
              backgroundColor: piece.color,
              "--confetti-duration": `${piece.duration}s`,
              "--confetti-delay": `${piece.delay}s`,
            } as React.CSSProperties}
          />
        ))}
      </div>

      {/* Celebration GIF */}
      <motion.div
        className="animate-bounce-in"
        initial={{ scale: 0 }}
        animate={{ scale: 1 }}
        transition={{ type: "spring", stiffness: 200, damping: 12, delay: 0.2 }}
      >
        <img
          src={siteConfig.gifs.celebration}
          alt="celebration"
          className="w-48 h-48 sm:w-64 sm:h-64 md:w-80 md:h-80 rounded-2xl object-cover"
        />
      </motion.div>

      {/* Title */}
      <motion.h1
        className="mt-6 sm:mt-8 text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-extrabold text-green-700"
        initial={{ scale: 0.3, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ type: "spring", stiffness: 200, damping: 10, delay: 0.4 }}
      >
        {siteConfig.text.celebrationTitle}
      </motion.h1>

      {/* Subtitle */}
      <motion.p
        className="mt-4 sm:mt-6 text-base sm:text-lg md:text-xl text-green-600 text-center whitespace-pre-line leading-relaxed max-w-md"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.7, duration: 0.5 }}
      >
        {siteConfig.text.celebrationSubtext}
      </motion.p>

      {/* Emoji row */}
      <motion.div
        className="mt-4 flex gap-2 text-3xl sm:text-4xl"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1, duration: 0.5 }}
      >
        {["🐸", "💚", "👽", "🐱", "🌻"].map((emoji, i) => (
          <motion.span
            key={i}
            animate={{ y: [0, -10, 0] }}
            transition={{
              repeat: Infinity,
              duration: 1.5,
              delay: i * 0.2,
              ease: "easeInOut",
            }}
          >
            {emoji}
          </motion.span>
        ))}
      </motion.div>

      {/* Send love button */}
      <motion.button
        className={`mt-8 px-8 py-3 rounded-full font-bold text-white shadow-lg transition-all cursor-pointer ${
          loveSent
            ? "bg-green-400 cursor-default"
            : "bg-gradient-to-r from-green-500 to-yellow-500 hover:from-green-600 hover:to-yellow-600"
        }`}
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 1.2 }}
        whileHover={!loveSent ? { scale: 1.05 } : {}}
        whileTap={!loveSent ? { scale: 0.95 } : {}}
        onClick={handleSendLove}
        disabled={loveSent}
      >
        {loveSent ? "Love sent! 💚✨" : siteConfig.text.celebrationCta}
      </motion.button>
    </motion.div>
  );
}
