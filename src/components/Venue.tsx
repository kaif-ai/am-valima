import React from "react";
import { CONTENT } from "@/lib/content";
import { BurgundyRuleDate } from "./Decor";
import { PanelShell } from "./PanelShell";

/**
 * Section 5: Venue details framed as a classic royal card with Cormorant Garamond
 * headings and soft Lato body text.
 */
export function Venue() {
  const { heading, date, time, name, address, buttonLabel, mapsUrl } =
    CONTENT.venue;

  return (
    <PanelShell id="venue" ariaLabel="Venue details">
      <div className="flex flex-1 flex-col items-center justify-center px-8 py-12 text-center">
        <h2 className="font-serif text-[32px] sm:text-[36px] font-semibold tracking-[0.03em] leading-tight text-[#5a1627]">
          {heading}
        </h2>

        <BurgundyRuleDate className="mt-6">
          <p className="small-caps-label font-serif text-sm sm:text-[15px] font-bold tracking-[0.14em] text-[#5a1627]">
            {date}
          </p>
        </BurgundyRuleDate>

        <p className="small-caps-label mt-4 font-serif text-[15px] sm:text-base font-bold tracking-[0.16em] text-[#5a1627]">
          {time}
        </p>

        <div className="my-6 flex items-center gap-2.5" aria-hidden="true">
          <span className="h-px w-8 bg-[#5a1627]/30" />
          <span className="h-1.5 w-1.5 rotate-45 bg-[#b89a62]" />
          <span className="h-px w-8 bg-[#5a1627]/30" />
        </div>

        <div className="space-y-1.5">
          <h3 className="font-serif text-[26px] sm:text-[28px] font-semibold tracking-[0.02em] text-[#5a1627]">
            {name}
          </h3>
          <p className="max-w-[270px] font-sans text-xs sm:text-[13.5px] font-normal leading-relaxed text-[#5a1627]/88">
            {address}
          </p>
        </div>

        <a
          href={mapsUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="focus-burgundy small-caps-label mt-8 inline-flex items-center gap-2 rounded-full border border-[#5a1627] bg-[#5a1627] px-7 py-3 font-sans text-xs font-semibold tracking-[0.2em] text-[#f4ece0] shadow-[0_8px_20px_rgba(90,22,39,0.22)] transition-all hover:bg-[#6b1d2e]"
        >
          <svg
            viewBox="0 0 24 24"
            className="h-3.5 w-3.5"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.8"
            aria-hidden="true"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M12 21s-6.5-6.2-6.5-11.25a6.5 6.5 0 1 1 13 0C18.5 14.8 12 21 12 21Z"
            />
            <circle cx="12" cy="9.75" r="2.25" />
          </svg>
          <span>{buttonLabel}</span>
        </a>
      </div>
    </PanelShell>
  );
}
