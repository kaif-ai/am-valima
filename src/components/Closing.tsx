import React from "react";
import { CONTENT } from "@/lib/content";
import { PanelShell } from "./PanelShell";

/**
 * Section 7: Closing compliments, Thank You in refined Cormorant Garamond,
 * and digital invitation contact link to kaiif.si on Instagram.
 */
export function Closing() {
  const {
    complimentsLabel,
    complimentsValue,
    thankYou,
    subtext,
    inquiryPrompt,
    instagramHandle,
    instagramUrl,
  } = CONTENT.closing;

  return (
    <PanelShell id="closing" ariaLabel="Closing compliments and contact">
      <div className="flex flex-1 flex-col items-center justify-between px-8 py-12 text-center">
        <div className="flex flex-1 flex-col items-center justify-center">
          <p className="small-caps-label font-serif text-xs sm:text-[13px] font-semibold tracking-[0.22em] text-[#6b1d2e]">
            {complimentsLabel}
          </p>
          <p className="mt-2 font-serif text-2xl font-semibold text-[#5a1627]">
            {complimentsValue}
          </p>

          <div className="my-7 flex items-center gap-2.5" aria-hidden="true">
            <span className="h-px w-8 bg-[#5a1627]/30" />
            <span className="h-1.5 w-1.5 rotate-45 bg-[#b89a62]" />
            <span className="h-px w-8 bg-[#5a1627]/30" />
          </div>

          <h2 className="font-serif text-[36px] sm:text-[40px] font-semibold tracking-[0.03em] leading-none text-[#5a1627]">
            {thankYou}
          </h2>
          <p className="mt-3 font-sans text-xs sm:text-[13px] font-normal text-[#5a1627]/88">
            {subtext}
          </p>
        </div>

        {/* Bespoke Digital Invitations Instagram Contact */}
        <div className="mt-8 w-full max-w-[290px] rounded-2xl border border-[#5a1627]/20 bg-[#f4ece0]/55 px-5 py-4 shadow-[0_6px_18px_rgba(64,18,28,0.08)]">
          <p className="font-sans text-xs font-normal leading-relaxed text-[#5a1627]/88">
            {inquiryPrompt}
          </p>
          <a
            href={instagramUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="focus-burgundy mt-3 inline-flex items-center gap-2 rounded-full border border-[#5a1627] bg-[#5a1627] px-5 py-2 font-sans text-xs font-semibold tracking-[0.06em] text-[#f4ece0] transition-colors hover:bg-[#6b1d2e]"
          >
            <svg
              viewBox="0 0 24 24"
              className="h-3.5 w-3.5"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.8"
              aria-hidden="true"
            >
              <rect x="3" y="3" width="18" height="18" rx="5" />
              <circle cx="12" cy="12" r="4" />
              <circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none" />
            </svg>
            <span>{instagramHandle}</span>
          </a>
        </div>
      </div>
    </PanelShell>
  );
}
