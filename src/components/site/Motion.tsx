"use client";

import { useRef } from "react";
import { motion, useReducedMotion, useScroll, useTransform } from "motion/react";

const ease = [0.22, 1, 0.36, 1] as const;

const revealTags = { div: motion.div, li: motion.li } as const;

/** Scroll-triggered slide-up used on headings, cards, list items and forms. */
export function Reveal({
  children,
  delay = 0,
  as = "div",
  className,
}: {
  children: React.ReactNode;
  delay?: number;
  as?: keyof typeof revealTags;
  className?: string;
}) {
  const reduce = useReducedMotion();
  const Tag = revealTags[as];
  return (
    <Tag
      className={className}
      initial={reduce ? false : { opacity: 0, y: 36, transformPerspective: 1200 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.12 }}
      transition={{ duration: 0.72, delay, ease }}
    >
      {children}
    </Tag>
  );
}

/** Mount-time entrance for one line of the hero. */
function Appear({ children, delay }: { children: React.ReactNode; delay: number }) {
  const reduce = useReducedMotion();
  return (
    <motion.div
      initial={reduce ? false : { opacity: 0, y: 26 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.9, delay, ease }}
    >
      {children}
    </motion.div>
  );
}

/**
 * Hero text block. Headline, subtitle and CTAs stagger in on mount; as the
 * page scrolls the block drifts down 200px and fades so it recedes behind
 * the z-[3] showcase card that follows it.
 */
export function HeroParallax({
  title,
  subtitle,
  actions,
  className,
}: {
  title: React.ReactNode;
  subtitle: React.ReactNode;
  actions: React.ReactNode;
  className?: string;
}) {
  const reduce = useReducedMotion();
  const { scrollY } = useScroll();
  const y = useTransform(scrollY, [0, 600], [0, 200]);
  const opacity = useTransform(scrollY, [0, 520], [1, 0]);

  return (
    <motion.div className={`relative z-[1] ${className ?? ""}`} style={reduce ? undefined : { y, opacity }}>
      <Appear delay={0}>{title}</Appear>
      <Appear delay={0.08}>{subtitle}</Appear>
      <Appear delay={0.16}>{actions}</Appear>
    </motion.div>
  );
}

/**
 * Hero showcase card. The card settles from 1.04 to 1 as it scrolls into
 * place, and the centred wordmark overlay fades in and back out as the card
 * crosses the viewport.
 */
export function ShowcaseCard({
  children,
  overlay,
  className,
}: {
  children: React.ReactNode;
  overlay: React.ReactNode;
  className?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const scale = useTransform(scrollYProgress, [0, 0.5], [1.04, 1]);
  const overlayOpacity = useTransform(scrollYProgress, [0.1, 0.4, 0.75, 1], [0.35, 1, 1, 0.4]);

  return (
    <motion.div
      id="video"
      ref={ref}
      className={`relative z-[3] overflow-hidden ${className ?? ""}`}
      style={reduce ? undefined : { scale, transformPerspective: 1200 }}
    >
      {children}
      <motion.div
        className="absolute inset-0 flex flex-col items-center justify-center gap-5 px-6"
        style={reduce ? undefined : { opacity: overlayOpacity }}
      >
        {overlay}
      </motion.div>
    </motion.div>
  );
}
