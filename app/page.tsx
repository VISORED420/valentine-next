"use client";

import { useState } from "react";
import { AnimatePresence } from "framer-motion";
import FloatingElements from "@/components/FloatingElements";
import EnvelopeScreen from "@/components/EnvelopeScreen";
import ProposalScreen from "@/components/ProposalScreen";
import CelebrationScreen from "@/components/CelebrationScreen";

type Screen = "envelope" | "proposal" | "celebration";

async function logFeedback(answer: "yes", noCount: number) {
  try {
    await fetch("/api/feedback", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        answer,
        noCount,
        timestamp: new Date().toISOString(),
      }),
    });
  } catch {
    // Silently fail — don't break the experience
  }
}

export default function Home() {
  const [screen, setScreen] = useState<Screen>("envelope");
  const [noCount, setNoCount] = useState(0);

  const handleEnvelopeOpen = () => {
    setScreen("proposal");
  };

  const handleYes = (count: number) => {
    setNoCount(count);
    setScreen("celebration");
    logFeedback("yes", count);
  };

  const handleSendLove = () => {
    logFeedback("yes", noCount);
  };

  return (
    <main className="relative min-h-screen overflow-hidden">
      <FloatingElements />
      <AnimatePresence mode="wait">
        {screen === "envelope" && (
          <EnvelopeScreen key="envelope" onOpen={handleEnvelopeOpen} />
        )}
        {screen === "proposal" && (
          <ProposalScreen key="proposal" onYes={handleYes} />
        )}
        {screen === "celebration" && (
          <CelebrationScreen key="celebration" onSendLove={handleSendLove} />
        )}
      </AnimatePresence>
    </main>
  );
}
