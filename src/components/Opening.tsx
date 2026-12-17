"use client";

import React, { useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { CONTENT } from "@/lib/content";
import { DoorFloralVine, SilkRibbon, WaxSeal } from "./Decor";

interface OpeningProps {
  isOpen: boolean;
  onComplete: () => void;
}

/**
 * Section 1: Closed scalloped ivory double-door card with burgundy floral vines,
 * raw-edge silk ribbon, and embossed wax seal. Tapping releases the ribbon and
 * swings the doors open in slow 3D (~3 seconds) to reveal the invitation beneath.
 */
export function Opening({ isOpen, onComplete }: OpeningProps) {
  const prefersReducedMotion = useReducedMotion();
  const [stage, setStage] = useState<"closed" | "loosening" | "swinging" | "done">(
    "closed"
  );

  const handleOpen = () => {
    if (stage !== "closed") return;

    // Play opening sound clearly on user tap
    try {
      const openingAudio = new Audio("/opening-sound.mp4");
      openingAudio.volume = 1.0;
      openingAudio.play().catch(() => {});
    } catch {
      // Ignore audio errors if blocked
    }

    if (prefersReducedMotion) {
      setStage("done");
      onComplete();
      return;
    }

    setStage("loosening");
    window.setTimeout(() => {
      setStage("swinging");
    }, 550);
    window.setTimeout(() => {
      setStage("done");
      onComplete();
    }, 3150);
  };

  const handleSkip = () => {
    setStage("done");
    onComplete();
  };

  if (isOpen || stage === "done") {
    return null;
  }

  const isLoosened = stage === "loosening" || stage === "swinging";
  const isSwinging = stage === "swinging";

  return (
    <motion.div
      role="dialog"
      aria-modal="true"
      aria-label="Valima invitation cover"
      initial={{ opacity: 1 }}
      animate={{ opacity: isSwinging ? 0 : 1 }}
      transition={{
        duration: 0.75,
        delay: isSwinging ? 1.85 : 0,
        ease: "easeOut",
      }}
      className="fixed inset-0 z-50 flex items-center justify-center px-2.5 py-3 sm:px-4 sm:py-6"
      style={{
        background:
          "radial-gradient(circle at 50% 35%, rgba(217,201,182,0.95) 0%, rgba(180,158,136,0.97) 65%, rgba(145,122,102,0.98) 100%)",
      }}
    >
      <div
        className="relative flex h-[calc(100dvh-24px)] max-h-[840px] w-full max-w-[430px] items-center justify-center overflow-hidden rounded-[26px] shadow-[0_28px_72px_rgba(45,12,20,0.38)]"
        style={{ perspective: "1600px" }}
      >
        {/* Soft warm glow peeking from behind as doors part */}
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-b from-[#e8d9c7] via-[#d9c9b6] to-[#c4b19c]"
        />

        {/* 3D Double Scalloped Doors */}
        <div className="relative flex h-full w-full" style={{ transformStyle: "preserve-3d" }}>
          {/* Left Door */}
          <motion.div
            animate={
              isSwinging
                ? { rotateY: -108, opacity: 0.25 }
                : { rotateY: 0, opacity: 1 }
            }
            transition={{
              duration: 2.5,
              ease: [0.22, 1, 0.36, 1],
            }}
            style={{
              transformOrigin: "left center",
              backfaceVisibility: "hidden",
            }}
            className="ivory-paper relative h-full w-1/2 overflow-hidden border-r border-[#5a1627]/15 shadow-[inset_-12px_0_24px_rgba(90,22,39,0.06)]"
          >
            <DoorFloralVine side="left" />
            {/* Scalloped inner border curve */}
            <svg
              aria-hidden="true"
              viewBox="0 0 24 640"
              preserveAspectRatio="none"
              className="pointer-events-none absolute top-0 right-0 h-full w-4 text-[#5a1627]/15"
            >
              <path
                d="M24,0 Q6,20 24,40 Q6,60 24,80 Q6,100 24,120 Q6,140 24,160 Q6,180 24,200 Q6,220 24,240 Q6,260 24,280 Q6,300 24,320 Q6,340 24,360 Q6,380 24,400 Q6,420 24,440 Q6,460 24,480 Q6,500 24,520 Q6,540 24,560 Q6,580 24,600 Q6,620 24,640"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.2"
              />
            </svg>
          </motion.div>

          {/* Right Door */}
          <motion.div
            animate={
              isSwinging
                ? { rotateY: 108, opacity: 0.25 }
                : { rotateY: 0, opacity: 1 }
            }
            transition={{
              duration: 2.5,
              ease: [0.22, 1, 0.36, 1],
            }}
            style={{
              transformOrigin: "right center",
              backfaceVisibility: "hidden",
            }}
            className="ivory-paper relative h-full w-1/2 overflow-hidden border-l border-[#5a1627]/15 shadow-[inset_12px_0_24px_rgba(90,22,39,0.06)]"
          >
            <DoorFloralVine side="right" />
            <svg
              aria-hidden="true"
              viewBox="0 0 24 640"
              preserveAspectRatio="none"
              className="pointer-events-none absolute top-0 left-0 h-full w-4 text-[#5a1627]/15"
            >
              <path
                d="M0,0 Q18,20 0,40 Q18,60 0,80 Q18,100 0,120 Q18,140 0,160 Q18,180 0,200 Q18,220 0,240 Q18,260 0,280 Q18,300 0,320 Q18,340 0,360 Q18,380 0,400 Q18,420 0,440 Q18,460 0,480 Q18,500 0,520 Q18,540 0,560 Q18,580 0,600 Q18,620 0,640"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.2"
              />
            </svg>
          </motion.div>
        </div>

        {/* Center Silk Ribbon & Wax Seal Interactive Trigger */}
        <div className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center">
          <div className="relative flex w-full flex-col items-center">
            <SilkRibbon loosened={isLoosened} />

            <motion.button
              type="button"
              onClick={handleOpen}
              disabled={stage !== "closed"}
              aria-label="Tap the wax seal to open the Valima invitation"
              animate={
                isLoosened
                  ? { scale: 0.9, opacity: 0 }
                  : { scale: 1, opacity: 1 }
              }
              transition={{ duration: 0.65, ease: "easeOut" }}
              whileHover={stage === "closed" ? { scale: 1.03 } : undefined}
              whileTap={stage === "closed" ? { scale: 0.97 } : undefined}
              className="focus-burgundy pointer-events-auto -mt-[126px] cursor-pointer rounded-full p-1 transition-transform"
            >
              <WaxSeal />
            </motion.button>

            <motion.p
              animate={{ opacity: isLoosened ? 0 : 1 }}
              transition={{ duration: 0.35 }}
              className="small-caps-label mt-14 rounded-full border border-[#b89a62]/45 bg-[#f4ece0]/92 px-5 py-1.5 font-serif text-xs font-bold tracking-[0.24em] text-[#5a1627] shadow-sm backdrop-blur-[2px]"
            >
              {CONTENT.opening.prompt}
            </motion.p>
          </div>
        </div>

        {/* Discreet Skip button for accessibility & reduced motion */}
        <button
          type="button"
          onClick={handleSkip}
          className="focus-burgundy small-caps-label absolute right-4 bottom-4 z-20 cursor-pointer rounded-full border border-[#5a1627]/35 bg-[#f4ece0]/90 px-4 py-1.5 font-serif text-[11px] font-bold tracking-[0.2em] text-[#5a1627] backdrop-blur-sm transition-colors hover:bg-[#f4ece0]"
        >
          {CONTENT.opening.skipLabel}
        </button>
      </div>
    </motion.div>
  );
}
