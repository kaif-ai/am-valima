"use client";

import React from "react";
import { motion, useReducedMotion } from "framer-motion";
import { CardFrameOrnaments, TonalBotanicalPattern } from "./Decor";

interface PanelShellProps {
  id?: string;
  ariaLabel: string;
  children: React.ReactNode;
  className?: string;
}

/**
 * Mobile-first full-height portrait card panel with luxury cardstock framing,
 * champagne satin sheen, faint tonal botanical background, and gentle scroll-snap.
 */
export function PanelShell({
  id,
  ariaLabel,
  children,
  className = "",
}: PanelShellProps) {
  const prefersReducedMotion = useReducedMotion();

  return (
    <section
      id={id}
      aria-label={ariaLabel}
      className="snap-start flex min-h-[100dvh] w-full items-center justify-center px-2.5 py-3 sm:px-4 sm:py-6"
    >
      <motion.div
        initial={prefersReducedMotion ? false : { opacity: 0, y: 14 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.25 }}
        transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
        className={`satin-panel relative flex min-h-[calc(100dvh-24px)] sm:min-h-[min(820px,calc(100dvh-48px))] w-full max-w-[430px] flex-col justify-between overflow-hidden rounded-[24px] border border-[#8e6f45]/45 shadow-[0_26px_70px_rgba(40,12,18,0.34),0_2px_8px_rgba(40,12,18,0.16)] ${className}`}
      >
        <TonalBotanicalPattern />
        <CardFrameOrnaments />
        <div className="relative z-20 flex flex-1 flex-col justify-between">
          {children}
        </div>
      </motion.div>
    </section>
  );
}
