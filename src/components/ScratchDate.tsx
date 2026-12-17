"use client";

import React, { useCallback, useEffect, useRef, useState } from "react";
import { useReducedMotion } from "framer-motion";
import { CONTENT } from "@/lib/content";
import { BurgundyRuleDate } from "./Decor";
import { PanelShell } from "./PanelShell";

const CARD_WIDTH = 300;
const CARD_HEIGHT = 156;
const REVEAL_THRESHOLD = 0.1;

interface ConfettiPiece {
  x: number;
  y: number;
  vx: number;
  vy: number;
  w: number;
  h: number;
  color: string;
  rotation: number;
  vRot: number;
  opacity: number;
  shape: "rect" | "circle";
}

const CONFETTI_COLORS = [
  "#b89a62",
  "#ffe2a8",
  "#5a1627",
  "#8e2940",
  "#f4ece0",
  "#d4b475",
];

/**
 * Section 4: Interactive foil scratch card (canvas) revealing the Valima date.
 * Automatically reveals with a celebratory party confetti burst once 10% is scratched,
 * supports mouse and touch (touch-action: none), provides a keyboard-accessible
 * "Reveal date" button, aria-live announcement, and respects prefers-reduced-motion.
 */
export function ScratchDate() {
  const prefersReducedMotion = useReducedMotion();
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const confettiCanvasRef = useRef<HTMLCanvasElement | null>(null);
  const isDrawingRef = useRef(false);
  const lastPointRef = useRef<{ x: number; y: number } | null>(null);
  const strokesSinceCheckRef = useRef(0);

  const [revealed, setRevealed] = useState<boolean>(false);
  const isRevealed = revealed || Boolean(prefersReducedMotion);

  const triggerReveal = useCallback(() => {
    setRevealed(true);
  }, []);

  const handleAddToCalendar = useCallback(() => {
    const location = `${CONTENT.venue.name}, ${CONTENT.venue.address}`;
    const icsContent = [
      "BEGIN:VCALENDAR",
      "VERSION:2.0",
      "PRODID:-//Valima Invitation//EN",
      "CALSCALE:GREGORIAN",
      "BEGIN:VEVENT",
      "DTSTART:20261227T153000Z",
      "DTEND:20261227T183000Z",
      "SUMMARY:Valima Ceremony",
      `LOCATION:${location}`,
      `DESCRIPTION:Valima Ceremony - ${CONTENT.venue.date} at ${CONTENT.venue.time}`,
      "END:VEVENT",
      "END:VCALENDAR",
    ].join("\r\n");

    const blob = new Blob([icsContent], { type: "text/calendar;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = "valima-ceremony.ics";
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  }, []);

  // Paint the warm champagne-gold metallic foil surface onto the scratch canvas
  useEffect(() => {
    if (isRevealed) return;
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const dpr = window.devicePixelRatio || 1;
    canvas.width = CARD_WIDTH * dpr;
    canvas.height = CARD_HEIGHT * dpr;
    ctx.scale(dpr, dpr);

    const foilGrad = ctx.createLinearGradient(0, 0, CARD_WIDTH, CARD_HEIGHT);
    foilGrad.addColorStop(0, "#cbb38a");
    foilGrad.addColorStop(0.28, "#e3cfa9");
    foilGrad.addColorStop(0.55, "#b89a62");
    foilGrad.addColorStop(0.82, "#dfc9a2");
    foilGrad.addColorStop(1, "#aa8a52");
    ctx.fillStyle = foilGrad;
    ctx.fillRect(0, 0, CARD_WIDTH, CARD_HEIGHT);

    ctx.strokeStyle = "rgba(255, 248, 231, 0.24)";
    ctx.lineWidth = 1;
    for (let y = 4; y < CARD_HEIGHT; y += 5) {
      ctx.beginPath();
      ctx.moveTo(0, y);
      ctx.lineTo(CARD_WIDTH, y - 8);
      ctx.stroke();
    }

    ctx.strokeStyle = "rgba(90, 22, 39, 0.3)";
    ctx.lineWidth = 1;
    ctx.strokeRect(8, 8, CARD_WIDTH - 16, CARD_HEIGHT - 16);

    ctx.fillStyle = "rgba(90, 22, 39, 0.78)";
    ctx.font = 'bold 13px "Times New Roman", Times, Georgia, serif';
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.fillText("SCRATCH HERE", CARD_WIDTH / 2, CARD_HEIGHT / 2);
  }, [isRevealed]);

  // Celebratory party confetti burst when the user reveals the date
  useEffect(() => {
    if (!revealed || prefersReducedMotion) return;
    const canvas = confettiCanvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const parent = canvas.parentElement;
    const width = parent ? parent.clientWidth : 400;
    const height = parent ? parent.clientHeight : 640;
    const dpr = window.devicePixelRatio || 1;
    canvas.width = width * dpr;
    canvas.height = height * dpr;
    ctx.scale(dpr, dpr);

    const originX = width / 2;
    const originY = height * 0.48;

    const pieces: ConfettiPiece[] = Array.from({ length: 85 }, () => {
      const angle = -Math.PI / 2 + (Math.random() - 0.5) * 1.9;
      const speed = 3.5 + Math.random() * 7.5;
      return {
        x: originX + (Math.random() - 0.5) * 90,
        y: originY + (Math.random() - 0.5) * 24,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed - 1.5,
        w: 5 + Math.random() * 6,
        h: 3 + Math.random() * 4,
        color:
          CONFETTI_COLORS[Math.floor(Math.random() * CONFETTI_COLORS.length)],
        rotation: Math.random() * Math.PI * 2,
        vRot: (Math.random() - 0.5) * 0.22,
        opacity: 1,
        shape: Math.random() > 0.28 ? "rect" : "circle",
      };
    });

    let rafId = 0;
    const start = performance.now();
    const duration = 3400;

    const tick = (now: number) => {
      const elapsed = now - start;
      ctx.clearRect(0, 0, width, height);

      let anyVisible = false;
      for (const p of pieces) {
        p.vx *= 0.985;
        p.vy += 0.16; // gentle gravity
        p.x += p.vx;
        p.y += p.vy;
        p.rotation += p.vRot;

        if (elapsed > duration * 0.6) {
          p.opacity = Math.max(0, 1 - (elapsed - duration * 0.6) / (duration * 0.4));
        }

        if (p.opacity > 0.02 && p.y < height + 30) {
          anyVisible = true;
          ctx.save();
          ctx.globalAlpha = p.opacity;
          ctx.translate(p.x, p.y);
          ctx.rotate(p.rotation);
          ctx.fillStyle = p.color;
          if (p.shape === "circle") {
            ctx.beginPath();
            ctx.arc(0, 0, p.w * 0.42, 0, Math.PI * 2);
            ctx.fill();
          } else {
            ctx.fillRect(-p.w / 2, -p.h / 2, p.w, p.h);
          }
          ctx.restore();
        }
      }

      if (anyVisible && elapsed < duration) {
        rafId = window.requestAnimationFrame(tick);
      } else {
        ctx.clearRect(0, 0, width, height);
      }
    };

    rafId = window.requestAnimationFrame(tick);
    return () => window.cancelAnimationFrame(rafId);
  }, [revealed, prefersReducedMotion]);

  const computeClearedRatio = useCallback(() => {
    const canvas = canvasRef.current;
    if (!canvas) return 0;
    const ctx = canvas.getContext("2d");
    if (!ctx) return 0;

    const { width, height } = canvas;
    const imageData = ctx.getImageData(0, 0, width, height).data;
    let transparent = 0;
    let sampled = 0;

    const step = 12 * 4;
    for (let i = 3; i < imageData.length; i += step) {
      sampled += 1;
      if (imageData[i] < 128) {
        transparent += 1;
      }
    }

    return sampled > 0 ? transparent / sampled : 0;
  }, []);

  const scratchAt = useCallback(
    (clientX: number, clientY: number) => {
      if (isRevealed) return;
      const canvas = canvasRef.current;
      if (!canvas) return;
      const ctx = canvas.getContext("2d");
      if (!ctx) return;

      const rect = canvas.getBoundingClientRect();
      const x = ((clientX - rect.left) / rect.width) * CARD_WIDTH;
      const y = ((clientY - rect.top) / rect.height) * CARD_HEIGHT;

      ctx.save();
      ctx.globalCompositeOperation = "destination-out";
      ctx.lineCap = "round";
      ctx.lineJoin = "round";
      ctx.lineWidth = 36;

      ctx.beginPath();
      if (lastPointRef.current) {
        ctx.moveTo(lastPointRef.current.x, lastPointRef.current.y);
      } else {
        ctx.moveTo(x - 0.5, y - 0.5);
      }
      ctx.lineTo(x, y);
      ctx.stroke();
      ctx.restore();

      lastPointRef.current = { x, y };
      strokesSinceCheckRef.current += 1;

      if (strokesSinceCheckRef.current >= 3) {
        strokesSinceCheckRef.current = 0;
        if (computeClearedRatio() >= REVEAL_THRESHOLD) {
          triggerReveal();
        }
      }
    },
    [computeClearedRatio, isRevealed, triggerReveal]
  );

  const handlePointerDown = (e: React.PointerEvent<HTMLCanvasElement>) => {
    if (isRevealed) return;
    e.currentTarget.setPointerCapture(e.pointerId);
    isDrawingRef.current = true;
    lastPointRef.current = null;
    scratchAt(e.clientX, e.clientY);
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLCanvasElement>) => {
    if (!isDrawingRef.current || isRevealed) return;
    scratchAt(e.clientX, e.clientY);
  };

  const handlePointerUp = () => {
    isDrawingRef.current = false;
    lastPointRef.current = null;
    if (!isRevealed && computeClearedRatio() >= REVEAL_THRESHOLD) {
      triggerReveal();
    }
  };

  return (
    <PanelShell id="date" ariaLabel="Reveal the ceremony date">
      {/* Celebratory party confetti canvas overlay */}
      <canvas
        ref={confettiCanvasRef}
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-30 h-full w-full"
      />

      <div className="flex flex-1 flex-col items-center justify-center px-8 py-12 text-center">
        <p className="small-caps-label font-serif text-xs sm:text-[13px] font-bold tracking-[0.24em] text-[#5a1627]">
          {CONTENT.scratchDate.label}
        </p>

        {/* Scratch Card Container */}
        <div className="relative mt-7 h-[156px] w-[300px] overflow-hidden rounded-[18px] border border-[#5a1627]/35 bg-[#f4ece0] shadow-[inset_0_2px_10px_rgba(90,22,39,0.08),0_12px_28px_rgba(64,18,28,0.16)]">
          {/* Revealed Date Layer */}
          <div className="flex h-full w-full flex-col items-center justify-center px-4">
            <p className="small-caps-label font-serif text-xs font-bold tracking-[0.26em] text-[#6b1d2e]">
              {CONTENT.scratchDate.day}
            </p>
            <BurgundyRuleDate className="mt-2">
              <p className="font-serif text-xl sm:text-[22px] font-bold tracking-[0.03em] text-[#5a1627]">
                {CONTENT.scratchDate.date}
              </p>
            </BurgundyRuleDate>
          </div>

          {/* Foil Canvas Overlay */}
          <canvas
            ref={canvasRef}
            aria-label="Foil scratch card covering the wedding date"
            onPointerDown={handlePointerDown}
            onPointerMove={handlePointerMove}
            onPointerUp={handlePointerUp}
            onPointerCancel={handlePointerUp}
            style={{ touchAction: "none" }}
            className={`absolute inset-0 h-full w-full cursor-crosshair transition-opacity duration-500 ${
              isRevealed ? "pointer-events-none opacity-0" : "opacity-100"
            }`}
          />
        </div>

        {/* Accessible Reveal Button / Add to Calendar */}
        {!isRevealed ? (
          <button
            type="button"
            onClick={triggerReveal}
            className="focus-burgundy small-caps-label mt-6 cursor-pointer rounded-full border border-[#5a1627]/60 bg-[#f4ece0]/75 px-5 py-2 font-serif text-xs font-bold tracking-[0.22em] text-[#5a1627] transition-colors hover:bg-[#5a1627] hover:text-[#f4ece0]"
          >
            {CONTENT.scratchDate.revealButton}
          </button>
        ) : (
          <button
            type="button"
            onClick={handleAddToCalendar}
            className="focus-burgundy small-caps-label mt-6 inline-flex cursor-pointer items-center gap-2 rounded-full border border-[#5a1627]/60 bg-[#f4ece0]/85 px-5 py-2 font-serif text-xs font-bold tracking-[0.18em] text-[#5a1627] shadow-sm transition-colors hover:bg-[#5a1627] hover:text-[#f4ece0]"
          >
            <svg
              viewBox="0 0 24 24"
              className="h-3.5 w-3.5"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.8"
              aria-hidden="true"
            >
              <rect x="3" y="4" width="18" height="18" rx="2" />
              <line x1="16" y1="2" x2="16" y2="6" />
              <line x1="8" y1="2" x2="8" y2="6" />
              <line x1="3" y1="10" x2="21" y2="10" />
            </svg>
            <span>Add to Calendar</span>
          </button>
        )}

        {/* Screen-reader live announcement when date is revealed */}
        <div aria-live="polite" className="sr-only">
          {isRevealed
            ? `The Valima ceremony date is ${CONTENT.scratchDate.day}, ${CONTENT.scratchDate.date}.`
            : ""}
        </div>
      </div>
    </PanelShell>
  );
}
