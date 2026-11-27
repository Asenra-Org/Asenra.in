"use client";

import React, { useState } from "react";
import { ArrowRight, CheckCircle2, Phone } from "lucide-react";

interface DemoInquiryFormProps {
  businessName: string;
  phone: string;
  submitLabel: string;
  serviceOptions: string[];
  theme: "stone" | "carbon" | "clinical" | "botanical" | "ivory";
}

const THEME_STYLES: Record<
  DemoInquiryFormProps["theme"],
  {
    card: string;
    label: string;
    input: string;
    button: string;
    successBox: string;
    heading: string;
    muted: string;
  }
> = {
  stone: {
    card: "bg-white border border-[#E5DFD5] shadow-sm",
    label: "text-[#5C544B]",
    input:
      "bg-[#FAF8F5] border border-[#DDD5C9] text-[#181615] placeholder:text-[#9B9186] focus:border-[#A47E4F]",
    button:
      "bg-[#181615] text-[#F7F4EF] hover:bg-[#A47E4F] hover:text-white",
    successBox: "bg-[#FAF8F5] border border-[#A47E4F]/40 text-[#181615]",
    heading: "text-[#181615]",
    muted: "text-[#6E655B]",
  },
  carbon: {
    card: "bg-[#121419] border border-white/10",
    label: "text-zinc-300",
    input:
      "bg-[#090A0C] border border-white/15 text-white placeholder:text-zinc-500 focus:border-[#FF5A1F]",
    button:
      "bg-[#FF5A1F] text-white hover:bg-[#FF7340]",
    successBox: "bg-[#090A0C] border border-[#FF5A1F]/40 text-white",
    heading: "text-white",
    muted: "text-zinc-400",
  },
  clinical: {
    card: "bg-white border border-[#D8E7E3] shadow-sm",
    label: "text-[#284743]",
    input:
      "bg-[#F5FAF9] border border-[#CBE0DB] text-[#0F2926] placeholder:text-[#789691] focus:border-[#0D9488]",
    button:
      "bg-[#0F2926] text-white hover:bg-[#0D9488]",
    successBox: "bg-[#F5FAF9] border border-[#0D9488]/40 text-[#0F2926]",
    heading: "text-[#0F2926]",
    muted: "text-[#4D6D68]",
  },
  botanical: {
    card: "bg-[#17231B] border border-[#C89B54]/25",
    label: "text-[#E6DEC8]",
    input:
      "bg-[#0E1611] border border-[#2D4234] text-[#F5EFE6] placeholder:text-[#7B8F80] focus:border-[#C89B54]",
    button:
      "bg-[#C89B54] text-[#111A14] hover:bg-[#D9B170]",
    successBox: "bg-[#0E1611] border border-[#C89B54]/40 text-[#F5EFE6]",
    heading: "text-[#F5EFE6]",
    muted: "text-[#B6C4B8]",
  },
  ivory: {
    card: "bg-white border border-[#E7DEC8] shadow-sm",
    label: "text-[#334155]",
    input:
      "bg-[#FFFDF8] border border-[#E2D6BC] text-[#1E293B] placeholder:text-[#94A3B8] focus:border-[#D97706]",
    button:
      "bg-[#1E293B] text-white hover:bg-[#D97706]",
    successBox: "bg-[#FFFDF8] border border-[#D97706]/40 text-[#1E293B]",
    heading: "text-[#1E293B]",
    muted: "text-[#475569]",
  },
};

export function DemoInquiryForm({
  businessName,
  phone,
  submitLabel,
  serviceOptions,
  theme,
}: DemoInquiryFormProps) {
  const [name, setName] = useState("");
  const [visitorPhone, setVisitorPhone] = useState("");
  const [selectedService, setSelectedService] = useState(serviceOptions[0] || "");
  const [notes, setNotes] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const styles = THEME_STYLES[theme];

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !visitorPhone.trim()) return;
    setSubmitted(true);
  };

  if (submitted) {
    return (
      <div className={`rounded-2xl p-8 md:p-10 ${styles.successBox}`}>
        <CheckCircle2 className="h-10 w-10 mb-5 opacity-90" />
        <h3 className={`text-2xl font-semibold tracking-tight mb-2 ${styles.heading}`}>
          Request Noted for {businessName}
        </h3>
        <p className={`text-sm leading-relaxed mb-6 ${styles.muted}`}>
          Thank you, {name}. For immediate confirmation regarding{" "}
          <span className="font-medium">{selectedService}</span>, please call the
          desk directly at{" "}
          <a href={`tel:${phone.replace(/[^+\d]/g, "")}`} className="underline font-medium">
            {phone}
          </a>
          .
        </p>
        <div className="flex flex-wrap items-center gap-3">
          <a
            href={`tel:${phone.replace(/[^+\d]/g, "")}`}
            className={`inline-flex items-center gap-2 rounded-xl px-5 py-3 text-sm font-semibold transition-colors ${styles.button}`}
          >
            <Phone className="h-4 w-4" />
            Call {phone}
          </a>
          <button
            type="button"
            onClick={() => {
              setSubmitted(false);
              setName("");
              setVisitorPhone("");
              setNotes("");
            }}
            className={`text-sm font-medium underline underline-offset-4 ${styles.muted}`}
          >
            Submit another inquiry
          </button>
        </div>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className={`rounded-2xl p-7 md:p-9 space-y-5 ${styles.card}`}>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div className="space-y-2">
          <label htmlFor="demo-name" className={`block text-xs font-semibold uppercase tracking-wider ${styles.label}`}>
            Full Name
          </label>
          <input
            id="demo-name"
            type="text"
            required
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Your name"
            className={`w-full rounded-xl px-4 py-3 text-sm outline-none transition-colors ${styles.input}`}
          />
        </div>
        <div className="space-y-2">
          <label htmlFor="demo-phone" className={`block text-xs font-semibold uppercase tracking-wider ${styles.label}`}>
            Phone Number
          </label>
          <input
            id="demo-phone"
            type="tel"
            required
            value={visitorPhone}
            onChange={(e) => setVisitorPhone(e.target.value)}
            placeholder="+91 98XXX XXXXX"
            className={`w-full rounded-xl px-4 py-3 text-sm outline-none transition-colors ${styles.input}`}
          />
        </div>
      </div>

      <div className="space-y-2">
        <label htmlFor="demo-service" className={`block text-xs font-semibold uppercase tracking-wider ${styles.label}`}>
          Area of Interest
        </label>
        <select
          id="demo-service"
          value={selectedService}
          onChange={(e) => setSelectedService(e.target.value)}
          className={`w-full rounded-xl px-4 py-3 text-sm outline-none transition-colors ${styles.input}`}
        >
          {serviceOptions.map((opt) => (
            <option key={opt} value={opt}>
              {opt}
            </option>
          ))}
        </select>
      </div>

      <div className="space-y-2">
        <label htmlFor="demo-notes" className={`block text-xs font-semibold uppercase tracking-wider ${styles.label}`}>
          Preferred Timing or Details
        </label>
        <textarea
          id="demo-notes"
          rows={3}
          value={notes}
          onChange={(e) => setNotes(e.target.value)}
          placeholder="Share preferred callback time or specific requirements"
          className={`w-full rounded-xl px-4 py-3 text-sm outline-none transition-colors resize-none ${styles.input}`}
        />
      </div>

      <button
        type="submit"
        className={`w-full inline-flex items-center justify-center gap-2 rounded-xl px-6 py-3.5 text-sm font-semibold transition-colors cursor-pointer ${styles.button}`}
      >
        <span>{submitLabel}</span>
        <ArrowRight className="h-4 w-4" />
      </button>
    </form>
  );
}
