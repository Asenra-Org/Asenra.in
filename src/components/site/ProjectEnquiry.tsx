"use client";

import { useState } from "react";
import { site } from "./site";

const projectTypes = [
  { id: "Single-Page Static (₹3,999)", short: "Single-Page · ₹3,999" },
  { id: "Multi-Page up to 10 Pages (₹6,999)", short: "Multi-Page · ₹6,999" },
  { id: "Dynamic + Admin Dashboard (₹9,999)", short: "Dynamic · ₹9,999" },
  { id: "Starter Web App (₹9,999)", short: "Starter App · ₹9,999" },
  { id: "Business Web App (₹12,999)", short: "Business App · ₹12,999" },
  { id: "Full Web App (₹14,999)", short: "Full App · ₹14,999" },
] as const;

const budgets = ["Under ₹5,000", "₹5,000–₹10,000", "₹10,000–₹15,000"] as const;

const fieldClass =
  "mt-2 block w-full rounded-[12px] border border-line bg-canvas px-4 py-3 text-[15px] text-ink placeholder:text-[#5c5c5c] transition-colors focus:border-accent focus:outline-none";
const labelClass = "text-[14px] text-muted";

function Choice({
  selected,
  onClick,
  children,
}: {
  selected: boolean;
  onClick: () => void;
  children: React.ReactNode;
}) {
  return (
    <button
      type="button"
      aria-pressed={selected}
      onClick={onClick}
      className={`rounded-[999px] border px-4 py-2.5 text-[13.5px] font-medium transition-colors ${
        selected
          ? "border-accent bg-accent text-white"
          : "border-line bg-canvas text-muted hover:border-white/25 hover:text-ink"
      }`}
    >
      {children}
    </button>
  );
}

export function ProjectEnquiry() {
  const [name, setName] = useState("");
  const [type, setType] = useState<string>(projectTypes[0].id);
  const [budget, setBudget] = useState<string>(budgets[0]);
  const [details, setDetails] = useState("");

  const brief = [
    `Hi Asenra, I'm ${name.trim() || "—"}.`,
    `Plan / Project: ${type}`,
    `Budget: ${budget}`,
    details.trim() ? `\n${details.trim()}` : "",
  ]
    .filter(Boolean)
    .join("\n");

  const whatsappHref = `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(brief)}`;
  const mailHref = `mailto:${site.email}?subject=${encodeURIComponent(
    `Project enquiry — ${type}`,
  )}&body=${encodeURIComponent(brief)}`;

  return (
    <form
      className="rounded-[24px] border-t border-line bg-surface p-6 md:p-10"
      onSubmit={(event) => {
        event.preventDefault();
        window.open(whatsappHref, "_blank", "noopener,noreferrer");
      }}
    >
      <div className="space-y-7">
        <label className="block">
          <span className={labelClass}>Your name &amp; business</span>
          <input
            type="text"
            name="name"
            autoComplete="name"
            value={name}
            onChange={(event) => setName(event.target.value)}
            className={fieldClass}
            placeholder="Rahul Verma, Verma Dental Clinic"
          />
        </label>

        <fieldset>
          <legend className={labelClass}>What are you building?</legend>
          <div className="mt-3 flex flex-wrap gap-2">
            {projectTypes.map((option) => (
              <Choice key={option.id} selected={type === option.id} onClick={() => setType(option.id)}>
                {option.short}
              </Choice>
            ))}
          </div>
        </fieldset>

        <fieldset>
          <legend className={labelClass}>Budget</legend>
          <div className="mt-3 flex flex-wrap gap-2">
            {budgets.map((option) => (
              <Choice key={option} selected={budget === option} onClick={() => setBudget(option)}>
                {option}
              </Choice>
            ))}
          </div>
        </fieldset>

        <label className="block">
          <span className={labelClass}>Project details</span>
          <textarea
            name="details"
            rows={4}
            value={details}
            onChange={(event) => setDetails(event.target.value)}
            className={`${fieldClass} resize-y`}
            placeholder="Your business type, current link (if any) and the features you want."
          />
        </label>
      </div>

      <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center">
        <button
          type="submit"
          className="cta-primary inline-flex h-12 items-center justify-center rounded-[999px] px-6 text-[15px] font-medium transition-[filter] hover:brightness-110"
        >
          Send on WhatsApp
        </button>
        <a
          href={mailHref}
          className="cta-glass inline-flex h-12 items-center justify-center rounded-[999px] px-6 text-[15px] font-medium transition-colors hover:bg-[rgba(30,30,30,0.6)]"
        >
          Send by email
        </a>
      </div>

      <div className="mt-6 flex flex-col gap-2 border-t border-line pt-6 text-[14px] text-muted sm:flex-row sm:items-center sm:justify-between">
        <p>Direct reply within 24 hours</p>
        <p className="flex flex-wrap gap-x-4">
          <a href={`https://wa.me/${site.whatsapp}`} className="hover:text-ink">
            {site.phoneDisplay}
          </a>
          <a href={`mailto:${site.email}`} className="hover:text-ink">
            {site.email}
          </a>
        </p>
      </div>
    </form>
  );
}
