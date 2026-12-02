"use client";

import React, { useEffect, useState } from "react";
import { Closing } from "./Closing";
import { Invitation } from "./Invitation";
import { MusicToggle } from "./MusicToggle";
import { Opening } from "./Opening";
import { QuranSection } from "./QuranSection";
import { Rsvp } from "./Rsvp";
import { ScratchDate } from "./ScratchDate";
import { Venue } from "./Venue";

interface ValimaExperienceProps {
  hasChandelierPng: boolean;
  hasCandlesFoliagePng: boolean;
  hasMusic: boolean;
}

/**
 * Orchestrates the opening scroll-lock and the exact 7-section portrait sequence
 * over a warm blurred champagne-taupe desktop backdrop.
 */
export function ValimaExperience({
  hasChandelierPng,
  hasCandlesFoliagePng,
  hasMusic,
}: ValimaExperienceProps) {
  const [opened, setOpened] = useState(false);

  // Lock page scroll until the double-door cover opens
  useEffect(() => {
    const prevHtmlOverflow = document.documentElement.style.overflow;
    const prevBodyOverflow = document.body.style.overflow;

    if (!opened) {
      document.documentElement.style.overflow = "hidden";
      document.body.style.overflow = "hidden";
    } else {
      document.documentElement.style.overflow = prevHtmlOverflow;
      document.body.style.overflow = prevBodyOverflow;
    }

    return () => {
      document.documentElement.style.overflow = prevHtmlOverflow;
      document.body.style.overflow = prevBodyOverflow;
    };
  }, [opened]);

  return (
    <>
      {/* Blurred warm champagne/candlelight backdrop visible around centered panels on desktop */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 -z-10"
        style={{
          background:
            "radial-gradient(circle at 22% 20%, rgba(255, 226, 168, 0.25) 0%, transparent 45%), radial-gradient(circle at 78% 78%, rgba(90, 22, 39, 0.18) 0%, transparent 50%), linear-gradient(155deg, #cbb9a4 0%, #b49f89 48%, #9b846e 100%)",
        }}
      >
        <div className="h-full w-full backdrop-blur-2xl" />
      </div>

      {hasMusic && opened && <MusicToggle />}

      {/* Section 1: Opening Double-Door Card */}
      <Opening isOpen={opened} onComplete={() => setOpened(true)} />

      {/* Sections 2–7 in strict order */}
      <main
        aria-hidden={!opened}
        className={`snap-y snap-proximity h-[100dvh] overflow-y-auto scroll-smooth ${
          opened ? "pointer-events-auto" : "pointer-events-none"
        }`}
      >
        <QuranSection
          hasChandelierPng={hasChandelierPng}
          hasCandlesFoliagePng={hasCandlesFoliagePng}
        />
        <Invitation />
        <ScratchDate />
        <Venue />
        <Rsvp />
        <Closing />
      </main>
    </>
  );
}
