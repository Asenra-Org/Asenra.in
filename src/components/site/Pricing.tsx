"use client";

import { useLayoutEffect, useRef, useState } from "react";
import Link from "next/link";
import { motion, useReducedMotion } from "motion/react";
import { Sparkle } from "./ui";

interface Plan {
  name: string;
  price: number;
  lead: string;
  timeline: string;
  features: string[];
}

const shared = ["SEO, GEO & AEO built in", "Under 1.2s load on 4G", "Premium, mobile-first UI/UX", "100% code & domain ownership"];

const groups: { id: string; label: string; plans: Plan[] }[] = [
  {
    id: "websites",
    label: "Websites",
    plans: [
      {
        name: "Single-Page Static",
        price: 3999,
        lead: "One fast landing page built to turn visitors into calls and WhatsApp enquiries.",
        timeline: "3–4 days",
        features: ["1 complete static page", "WhatsApp, call & enquiry CTAs", "Cloudflare edge hosting setup"],
      },
      {
        name: "Multi-Page",
        price: 6999,
        lead: "Up to 10 pages for services, proof and every Google search you want to win.",
        timeline: "5–7 days",
        features: ["Up to 10 static pages", "Page-wise SEO & schema", "Enquiry forms on every page"],
      },
      {
        name: "Dynamic + Admin",
        price: 9999,
        lead: "Frontend, backend, database and a private dashboard to manage content and leads.",
        timeline: "7–10 days",
        features: ["Custom admin dashboard & login", "Edit blogs, services & gallery", "Lead inbox with export"],
      },
    ],
  },
  {
    id: "apps",
    label: "Web Apps",
    plans: [
      {
        name: "Starter Web App",
        price: 9999,
        lead: "One focused browser app — booking system, quote calculator or status tracker.",
        timeline: "7–10 days",
        features: ["One core workflow", "Login & real-time database", "Mobile-first app UI"],
      },
      {
        name: "Business Web App",
        price: 12999,
        lead: "Role-based portal for staff, clients and admins with dashboards for each.",
        timeline: "10–14 days",
        features: ["Up to 3 user roles", "Client & staff portals", "Notifications & reports"],
      },
      {
        name: "Full Web App",
        price: 14999,
        lead: "Complete product with UPI payments, APIs and integrations, ready to scale.",
        timeline: "14–21 days",
        features: ["UPI & Razorpay payments", "Third-party API integrations", "Multi-role dashboards"],
      },
    ],
  },
];

const care = [
  { id: "none", label: "No care", price: 0, note: "Static sites run on Cloudflare for ₹0/month. Add care any time." },
  {
    id: "site",
    label: "Website Care",
    price: 299,
    note: "Uptime & SSL monitoring, backups and 2–3 small text or photo updates every month.",
  },
  {
    id: "app",
    label: "Dynamic & App Care",
    price: 699,
    note: "Database & login monitoring, bug fixes, small UI tweaks and a monthly SEO, GEO & speed check.",
  },
] as const;

const inr = (n: number) => `₹${n.toLocaleString("en-IN")}`;

const ease = [0.22, 1, 0.36, 1] as const;

/** Animates its own height to follow the natural height of its content. */
function AutoHeight({ children }: { children: React.ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);
  const [height, setHeight] = useState<number | "auto">("auto");

  useLayoutEffect(() => {
    const el = ref.current;
    if (!el) return;
    const observer = new ResizeObserver(() => setHeight(el.offsetHeight));
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <motion.div
      className="relative z-10 overflow-hidden"
      initial={false}
      animate={{ height }}
      transition={{ duration: 0.45, ease }}
    >
      <div ref={ref}>{children}</div>
    </motion.div>
  );
}

/** Cross-fades content whenever its key changes. */
function Fade({ children, className }: { children: React.ReactNode; className?: string }) {
  const reduce = useReducedMotion();
  return (
    <motion.div
      className={className}
      initial={reduce ? false : { opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, ease }}
    >
      {children}
    </motion.div>
  );
}

const toggleBtn = (active: boolean) =>
  `relative rounded-[999px] px-4 py-2 text-[14px] font-medium transition-colors ${
    active ? "bg-[#1a1a1a] text-ink shadow-[0_0_0_1px_rgba(255,255,255,0.08)]" : "text-muted hover:text-ink"
  }`;

export function Pricing() {
  const [groupId, setGroupId] = useState(groups[0].id);
  const [planIndex, setPlanIndex] = useState(1);
  const [careId, setCareId] = useState<(typeof care)[number]["id"]>("none");

  const group = groups.find((g) => g.id === groupId) ?? groups[0];
  const plan = group.plans[planIndex];
  const carePlan = care.find((c) => c.id === careId) ?? care[0];

  return (
    <div className="mx-auto mt-14 max-w-[960px]">
      {/* Category toggle */}
      <div className="flex justify-center">
        <div role="tablist" aria-label="Plan type" className="glass inline-flex rounded-[999px] border border-line p-1">
          {groups.map((g) => (
            <button
              key={g.id}
              type="button"
              role="tab"
              aria-selected={g.id === groupId}
              onClick={() => {
                setGroupId(g.id);
                setPlanIndex(1);
                setCareId(g.id === "apps" ? "app" : "none");
              }}
              className={toggleBtn(g.id === groupId)}
            >
              {g.label}
            </button>
          ))}
        </div>
      </div>

      {/* Plan selector */}
      <div role="radiogroup" aria-label="Plan" className="mt-6 grid gap-3 sm:grid-cols-3">
        {group.plans.map((p, i) => {
          const active = i === planIndex;
          return (
            <button
              key={p.name}
              type="button"
              role="radio"
              aria-checked={active}
              onClick={() => setPlanIndex(i)}
              className={`rounded-[24px] border-t bg-surface px-5 py-4 text-left transition-[box-shadow,border-color] ${
                active
                  ? "border-accent/70 shadow-[0_0_0_1px_rgba(229,72,27,0.55)]"
                  : "border-line hover:shadow-[0_0_0_1px_rgba(255,255,255,0.08)]"
              }`}
            >
              <span className="block text-[15px] text-ink">{p.name}</span>
              <span className="mt-1 block text-[14px] text-muted tabular-nums">
                {inr(p.price)} · {p.timeline}
              </span>
            </button>
          );
        })}
      </div>

      {/* Main card */}
      <article className="relative mt-4 overflow-hidden rounded-[24px] border-t border-line bg-surface">
        <video
          src="/videos/pricing-wave.mp4"
          autoPlay
          loop
          muted
          playsInline
          preload="auto"
          aria-hidden
          className="video-tint pointer-events-none absolute inset-0 h-full w-full object-cover opacity-90 [mask-image:linear-gradient(to_bottom,rgba(0,0,0,0)_10%,rgba(0,0,0,0.2)_30%,rgba(0,0,0,0.7)_70%,rgba(0,0,0,1)_90%)]"
        />
        <AutoHeight>
          <div className="grid md:grid-cols-[1.1fr_1fr]">
            <div className="p-7 md:p-10">
              <Fade key={`${plan.name}-${careId}`}>
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <h3 className="text-[22px] text-ink">{plan.name}</h3>
                  <p className="rounded-[50px] border border-line px-3 py-1 text-[13px] text-muted">
                    {plan.timeline}
                  </p>
                </div>
                <p className="mt-3 text-[15px] text-muted">{plan.lead}</p>

                <p className="mt-8 flex flex-wrap items-baseline gap-x-2" aria-live="polite">
                  <span className="text-[48px] font-medium leading-none tracking-[-0.05em] text-ink tabular-nums">
                    {inr(plan.price)}
                  </span>
                  <span className="text-[16px] text-muted">one-time</span>
                  {carePlan.price > 0 ? (
                    <span className="text-[16px] text-muted tabular-nums">+ {inr(carePlan.price)}/mo</span>
                  ) : null}
                </p>
                <p className="mt-2 text-[14px] text-muted">
                  {carePlan.price > 0
                    ? `First month total ${inr(plan.price + carePlan.price)} · care is month-to-month, cancel anytime.`
                    : `Fixed quote. Live in ${plan.timeline}. No hidden invoices.`}
                </p>
              </Fade>

              <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                <Link
                  href="/#contact"
                  className="cta-primary inline-flex h-12 flex-1 items-center justify-center rounded-[999px] px-6 text-[15px] font-medium transition-[filter] hover:brightness-110"
                >
                  Start a project
                </Link>
                <Link
                  href="/#contact"
                  className="cta-glass inline-flex h-12 flex-1 items-center justify-center rounded-[999px] px-6 text-[15px] font-medium transition-colors hover:bg-[rgba(30,30,30,0.6)]"
                >
                  Book a call
                </Link>
              </div>

              {/* Care toggle */}
              <div id="care" className="mt-8 border-t border-line pt-6">
                <p className="text-[14px] text-ink">Optional monthly care</p>
                <div
                  role="radiogroup"
                  aria-label="Monthly care"
                  className="mt-3 flex w-full flex-wrap gap-1 rounded-[999px] border border-line bg-canvas p-1 sm:flex-nowrap"
                >
                  {care.map((c) => (
                    <button
                      key={c.id}
                      type="button"
                      role="radio"
                      aria-checked={c.id === careId}
                      onClick={() => setCareId(c.id)}
                      className={`${toggleBtn(c.id === careId)} flex-1 whitespace-nowrap text-[13px]`}
                    >
                      {c.price ? `+ ${inr(c.price)}/mo` : c.label}
                    </button>
                  ))}
                </div>
                <Fade key={careId}>
                  <p className="mt-3 text-[14px] text-muted">
                    {carePlan.price > 0 ? <span className="text-ink">{carePlan.label}: </span> : null}
                    {carePlan.note}
                  </p>
                </Fade>
              </div>
            </div>

            <div className="border-t border-line p-7 md:border-l md:border-t-0 md:p-10">
              <p className="text-[14px] text-muted">What&apos;s included</p>
              <Fade key={plan.name}>
                <ul className="mt-5 space-y-4">
                  {[...plan.features, ...shared].map((f) => (
                    <li key={f} className="flex items-center gap-3 text-[15px] text-ink">
                      <Sparkle className="size-3.5 shrink-0 text-ink" />
                      {f}
                    </li>
                  ))}
                  <li className="flex items-center gap-3 text-[15px] text-ink">
                    <Sparkle className="size-3.5 shrink-0 text-ink" />
                    30 days of free bug fixes
                  </li>
                </ul>
              </Fade>
            </div>
          </div>
        </AutoHeight>
      </article>
    </div>
  );
}
