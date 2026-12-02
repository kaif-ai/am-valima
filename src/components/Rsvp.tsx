import React from "react";
import { CONTENT } from "@/lib/content";
import { PanelShell } from "./PanelShell";

/**
 * Section 6: RSVP card with Cormorant Garamond heading and Lato actions.
 */
export function Rsvp() {
  const { heading, subtext, acceptLabel, acceptUrl, declineLabel, declineUrl } =
    CONTENT.rsvp;

  return (
    <PanelShell id="rsvp" ariaLabel="RSVP">
      <div className="flex flex-1 flex-col items-center justify-center px-8 py-12 text-center">
        <h2 className="font-serif text-[29px] sm:text-[33px] font-semibold tracking-[0.02em] leading-snug text-[#5a1627]">
          {heading}
        </h2>

        <p className="mt-3 max-w-[270px] font-sans text-xs sm:text-[13.5px] font-normal text-[#5a1627]/88">
          {subtext}
        </p>

        <div className="my-7 flex items-center gap-2.5" aria-hidden="true">
          <span className="h-px w-8 bg-[#5a1627]/30" />
          <span className="h-1.5 w-1.5 rotate-45 bg-[#b89a62]" />
          <span className="h-px w-8 bg-[#5a1627]/30" />
        </div>

        <div className="flex w-full max-w-[260px] flex-col gap-3.5">
          <a
            href={acceptUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="focus-burgundy small-caps-label inline-flex items-center justify-center rounded-full border border-[#5a1627] bg-[#5a1627] px-6 py-3.5 font-sans text-xs font-semibold tracking-[0.2em] text-[#f4ece0] shadow-[0_8px_20px_rgba(90,22,39,0.22)] transition-all hover:bg-[#6b1d2e]"
          >
            {acceptLabel}
          </a>

          <a
            href={declineUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="focus-burgundy small-caps-label inline-flex items-center justify-center rounded-full border border-[#5a1627]/65 bg-[#f4ece0]/35 px-6 py-3.5 font-sans text-xs font-semibold tracking-[0.2em] text-[#5a1627] transition-all hover:bg-[#5a1627]/10"
          >
            {declineLabel}
          </a>
        </div>
      </div>
    </PanelShell>
  );
}
