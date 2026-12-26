"use client";

import { useState } from "react";
import Image from "next/image";
import { motion, useMotionValue, useReducedMotion, useTransform } from "motion/react";
import { AsenraSerif } from "./ui";

const ease = [0.22, 1, 0.36, 1] as const;
const liftEase = [0.76, 0, 0.24, 1] as const;

/** Reveal length (s); the lift adds 0.65s for ~1.25s total. */
const REVEAL = 0.6;

/**
 * Mini welcome overlay. Sits on top of the fully SSR'd page and lifts away,
 * so the Hero HTML underneath is never hidden from crawlers or delayed.
 */
export function WelcomeIntro() {
  const reduce = useReducedMotion();
  const [phase, setPhase] = useState<"reveal" | "lift" | "done">("reveal");
  const progress = useMotionValue(0);
  const counter = useTransform(progress, (v) => String(Math.round(v * 100)).padStart(2, "0"));

  if (reduce || phase === "done") return null;

  const lifting = phase === "lift";

  return (
    <motion.div
      aria-hidden
      initial={false}
      animate={{ y: lifting ? "-100%" : "0%" }}
      transition={{ duration: 0.65, ease: liftEase }}
      onAnimationComplete={() => lifting && setPhase("done")}
      className={`fixed inset-0 z-[100] grid place-items-center rounded-b-[32px] bg-[#0A0A0A] shadow-[0_24px_64px_rgba(0,0,0,0.85)] md:rounded-b-[56px] ${
        lifting ? "pointer-events-none" : ""
      }`}
    >
      <div className="flex flex-col items-center">
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, ease }}
          className="flex items-center gap-3 text-[28px] leading-none text-ink"
        >
          <Image src="/brand-mark.png" alt="" width={229} height={203} priority className="h-7 w-auto" />
          <AsenraSerif />
          <span className="size-1.5 self-end bg-accent" />
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.3, delay: 0.1, ease }}
          className="mt-5 flex flex-col items-center gap-2.5"
        >
          <div className="h-[1.5px] w-44 overflow-hidden rounded-full bg-white/10">
            <motion.div
              initial={{ scaleX: 0 }}
              animate={{ scaleX: 1 }}
              transition={{ duration: REVEAL - 0.1, delay: 0.1, ease }}
              onUpdate={(latest) => {
                if (typeof latest.scaleX === "number") progress.set(latest.scaleX);
              }}
              onAnimationComplete={() => setPhase("lift")}
              className="h-full w-full origin-left bg-accent"
            />
          </div>
          <p className="flex w-44 justify-between text-[10px] font-medium uppercase tracking-[0.2em] text-[#999999] tabular-nums">
            <span>Websites &amp; Web Apps</span>
            <motion.span>{counter}</motion.span>
          </p>
        </motion.div>
      </div>
    </motion.div>
  );
}
