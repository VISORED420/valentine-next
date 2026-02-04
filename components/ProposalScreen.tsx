"use client";

import { useState, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { siteConfig } from "@/config/content";

interface Props {
  onYes: (noCount: number) => void;
}

export default function ProposalScreen({ onYes }: Props) {
  const [noCount, setNoCount] = useState(0);
  const [noPosition, setNoPosition] = useState<{ x: number; y: number } | null>(null);
  const [isWiggling, setIsWiggling] = useState(false);

  const totalPhrases = siteConfig.noButtonPhrases.length;
  const exhausted = noCount >= totalPhrases;
  const yesScale = exhausted ? 1 : Math.min(1 + noCount * 0.2, 3);

  const getNoButtonText = () => {
    return siteConfig.noButtonPhrases[
      noCount % totalPhrases
    ];
  };

  const getRandomSafePosition = useCallback(() => {
    if (typeof window === "undefined") return { x: 100, y: 100 };
    const padding = 40;
    const btnWidth = 250;
    const btnHeight = 50;
    const maxX = window.innerWidth - btnWidth - padding;
    const maxY = window.innerHeight - btnHeight - padding;
    return {
      x: Math.max(padding, Math.random() * maxX),
      y: Math.max(padding, Math.random() * maxY),
    };
  }, []);

  const handleNoClick = useCallback(() => {
    setNoCount((prev) => prev + 1);
    setIsWiggling(true);
    setTimeout(() => setIsWiggling(false), 500);
    setNoPosition(getRandomSafePosition());
  }, [getRandomSafePosition]);

  return (
    <motion.div
      className="flex flex-col items-center justify-center min-h-screen px-4 relative z-10"
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.9 }}
      transition={{ duration: 0.6 }}
    >
      {/* Proposal GIF — hide when yes takes over */}
      <AnimatePresence>
        {!exhausted && (
          <motion.div
            initial={{ scale: 0.5, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0, opacity: 0 }}
            transition={{ type: "spring", stiffness: 200, damping: 15 }}
          >
            <img
              src={siteConfig.gifs.proposal}
              alt="cute frog with heart"
              className="w-48 h-48 sm:w-64 sm:h-64 md:w-72 md:h-72 rounded-2xl object-cover shadow-lg"
            />
          </motion.div>
        )}
      </AnimatePresence>

      {/* Proposal text — hide when yes takes over */}
      <AnimatePresence>
        {!exhausted && (
          <motion.h1
            className="mt-6 sm:mt-8 text-xl sm:text-2xl md:text-3xl lg:text-4xl font-bold text-green-800 text-center whitespace-pre-line leading-snug"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ delay: 0.3, duration: 0.5 }}
          >
            {siteConfig.text.proposalQuestion}
          </motion.h1>
        )}
      </AnimatePresence>

      {/* Hint text — shown above the button, only before exhausted */}
      <AnimatePresence>
        {noCount >= 5 && !exhausted && (
          <motion.p
            className="mt-4 mb-2 text-sm text-green-600 italic z-10"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            Psst... the right answer is the big green button 💚
          </motion.p>
        )}
      </AnimatePresence>

      {/* Fullscreen Yes when exhausted */}
      {exhausted ? (
        <motion.button
          className="fixed inset-0 z-40 bg-green-500 hover:bg-green-400 text-white font-extrabold cursor-pointer flex flex-col items-center justify-center gap-4"
          initial={{ scale: 0, borderRadius: "100%" }}
          animate={{ scale: 1, borderRadius: "0%" }}
          transition={{ type: "spring", stiffness: 150, damping: 20 }}
          onClick={() => onYes(noCount)}
        >
          <motion.span
            className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl"
            animate={{ scale: [1, 1.1, 1] }}
            transition={{ repeat: Infinity, duration: 1.5, ease: "easeInOut" }}
          >
            {siteConfig.text.yesButton}
          </motion.span>
          <motion.span
            className="text-lg sm:text-xl md:text-2xl text-green-100"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.5 }}
          >
            There&apos;s only one option left... 💚
          </motion.span>
        </motion.button>
      ) : (
        <>
          {/* Normal buttons */}
          <div className="mt-4 sm:mt-6 flex flex-col sm:flex-row items-center gap-4 sm:gap-6">
            {/* Yes Button */}
            <motion.button
              className="bg-green-500 hover:bg-green-600 text-white font-bold rounded-full px-8 py-3 shadow-lg animate-pulse-glow cursor-pointer transition-colors"
              style={{ fontSize: `${Math.min(1 + noCount * 0.15, 2.5)}rem` }}
              animate={{ scale: yesScale }}
              transition={{ type: "spring", stiffness: 300, damping: 15 }}
              whileHover={{ scale: yesScale * 1.1 }}
              whileTap={{ scale: yesScale * 0.95 }}
              onClick={() => onYes(noCount)}
            >
              {siteConfig.text.yesButton}
            </motion.button>

            {/* No Button placeholder */}
            {noPosition && <div className="w-24 h-10" />}

            {/* No Button — inline */}
            {!noPosition && (
              <motion.button
                className={`bg-red-400 hover:bg-red-500 text-white font-semibold rounded-full px-6 py-2 shadow-md cursor-pointer transition-colors whitespace-nowrap ${
                  isWiggling ? "animate-wiggle" : ""
                }`}
                onClick={handleNoClick}
              >
                {getNoButtonText()}
              </motion.button>
            )}
          </div>

          {/* Floating No button when dodging */}
          {noPosition && (
            <motion.button
              className={`fixed bg-red-400 hover:bg-red-500 text-white font-semibold rounded-full px-6 py-2 shadow-md cursor-pointer transition-colors whitespace-nowrap z-50 ${
                isWiggling ? "animate-wiggle" : ""
              }`}
              animate={{
                left: noPosition.x,
                top: noPosition.y,
              }}
              transition={{ type: "spring", stiffness: 400, damping: 20 }}
              onClick={handleNoClick}
            >
              {getNoButtonText()}
            </motion.button>
          )}
        </>
      )}
    </motion.div>
  );
}
