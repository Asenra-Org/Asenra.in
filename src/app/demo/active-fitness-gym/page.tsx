import type { Metadata } from "next";
import {
  Activity,
  ArrowUpRight,
  Clock,
  Dumbbell,
  Flame,
  MapPin,
  Phone,
  ShieldCheck,
  Star,
  Target,
  Users,
} from "lucide-react";
import { DemoInquiryForm } from "@/components/demo/DemoInquiryForm";

export const metadata: Metadata = {
  title: "Active Fitness Gym | Strength, Conditioning & Personal Training in Surat",
  description:
    "Active Fitness Gym in Parvat Patia, Surat offers modern strength and cardio zones, personal training, weight loss programs, and custom diet guidance from 5:30 AM.",
};

const PROGRAMS = [
  {
    code: "01",
    title: "Strength & Free Weights Floor",
    description:
      "Commercial-grade power racks, calibrated dumbbells, benches, and plate-loaded stations engineered for progressive overload.",
  },
  {
    code: "02",
    title: "Cardio & Endurance Zone",
    description:
      "Modern treadmills, cross-trainers, and conditioning bikes calibrated for stamina building and fat-loss intervals.",
  },
  {
    code: "03",
    title: "One-on-One Personal Training",
    description:
      "Dedicated coaching sessions focused on posture correction, injury-safe form, and measurable strength milestones.",
  },
  {
    code: "04",
    title: "Weight Loss & Body Recomposition",
    description:
      "Structured assessment-led programs combining resistance training and metabolic conditioning for sustainable results.",
  },
  {
    code: "05",
    title: "Custom Diet & Nutrition Guidance",
    description:
      "Practical meal frameworks aligned to your daily routine, protein targets, and fat-loss or lean-muscle goals.",
  },
  {
    code: "06",
    title: "Unisex Training & Fitness Assessments",
    description:
      "Welcoming unisex floor environment with periodic body composition check-ins for men and women across Surat.",
  },
];

const WHY_ACTIVE = [
  {
    icon: Clock,
    title: "Early Morning Access from 5:30 AM",
    detail:
      "Doors open early so business owners, students, and working professionals across Parvat Patia can train before the day starts.",
  },
  {
    icon: Users,
    title: "Hands-On Coaching Support",
    detail:
      "Members highlight attentive floor guidance and dedicated trainers including Deepak Singh and Yuvraj for consistent accountability.",
  },
  {
    icon: ShieldCheck,
    title: "Clean, Spacious & Hygienic Setup",
    detail:
      "Well-maintained equipment and organized training zones right opposite Capital Square on the 2nd floor of The Palace.",
  },
  {
    icon: Target,
    title: "Goal-Tracked Fitness Assessments",
    detail:
      "Clear workout splits paired with realistic nutrition tracking rather than generic one-size-fits-all routines.",
  },
];

const MEMBER_FEEDBACK = [
  {
    focus: "Coaching & Accountability",
    quote:
      "Supportive, knowledgeable trainers—including Deepak Singh and Yuvraj—who actively check form and keep members consistent.",
    rating: "4.8 / 5",
  },
  {
    focus: "Equipment & Cleanliness",
    quote:
      "Modern, well-maintained machines across a clean, spacious unisex floor that stays motivating throughout morning and evening batches.",
    rating: "4.7 / 5",
  },
  {
    focus: "Transformation Environment",
    quote:
      "Structured weight management routines and practical diet guidance praised across dozens of verified local reviews in Parvat Patia.",
    rating: "50+ Reviews",
  },
];

const MAPS_URL =
  "https://www.google.com/maps/search/?api=1&query=Active+Fitness+Gym+The+Palace+Parvat+Patia+Surat";

export default function ActiveFitnessGymPage() {
  return (
    <div
      className="min-h-screen bg-[#090A0C] text-zinc-100 antialiased selection:bg-[#FF5A1F] selection:text-white"
      style={{ fontFamily: "var(--font-demo-jakarta), sans-serif" }}
    >
      {/* Navigation */}
      <header className="sticky top-0 z-40 border-b border-white/10 bg-[#090A0C]/90 backdrop-blur-md">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4 md:px-10">
          <a href="#top" className="flex items-center gap-3">
            <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-[#FF5A1F] text-white">
              <Dumbbell className="h-4 w-4" />
            </span>
            <div className="leading-none">
              <span
                className="block text-xl font-bold uppercase tracking-wide text-white"
                style={{ fontFamily: "var(--font-demo-display), sans-serif" }}
              >
                Active Fitness Gym
              </span>
              <span className="text-[10px] uppercase tracking-[0.2em] text-zinc-400">
                Parvat Patia · Surat
              </span>
            </div>
          </a>

          <nav className="hidden items-center gap-7 text-xs font-semibold uppercase tracking-[0.14em] text-zinc-400 md:flex">
            <a href="#about" className="hover:text-white transition-colors">
              About
            </a>
            <a href="#services" className="hover:text-white transition-colors">
              Programs
            </a>
            <a href="#why-us" className="hover:text-white transition-colors">
              Why Us
            </a>
            <a href="#reviews" className="hover:text-white transition-colors">
              Reviews
            </a>
            <a href="#contact" className="hover:text-white transition-colors">
              Join
            </a>
          </nav>

          <a
            href="tel:+917600161118"
            className="inline-flex items-center gap-2 rounded-lg bg-[#FF5A1F] px-4 py-2.5 text-xs font-bold uppercase tracking-wider text-white transition-colors hover:bg-[#FF7340]"
          >
            <Phone className="h-3.5 w-3.5" />
            <span>+91 76001 61118</span>
          </a>
        </div>
      </header>

      {/* Hero Section */}
      <section id="top" className="relative overflow-hidden border-b border-white/10 pt-14 pb-20 md:pt-24 md:pb-28">
        <div className="pointer-events-none absolute -top-24 right-0 h-96 w-96 rounded-full bg-[#FF5A1F]/15 blur-[140px]" />
        <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-12 px-6 md:px-10 lg:grid-cols-12">
          <div className="lg:col-span-7 space-y-6">
            <div className="inline-flex items-center gap-2.5 rounded-full border border-white/15 bg-white/5 px-4 py-1.5 text-xs font-semibold text-zinc-200">
              <Flame className="h-3.5 w-3.5 text-[#FF5A1F]" />
              <span>4.7+ Rated Unisex Gym · Opens 5:30 AM Daily</span>
            </div>

            <h1
              className="text-6xl font-extrabold uppercase leading-[0.94] tracking-tight text-white sm:text-7xl lg:text-8xl"
              style={{ fontFamily: "var(--font-demo-display), sans-serif" }}
            >
              Train With Purpose. Build Real Strength.
            </h1>

            <p className="max-w-xl text-base leading-relaxed text-zinc-400 md:text-lg">
              Parvat Patia&apos;s high-energy unisex training floor opposite
              Capital Square. Equipped with modern strength machines, dedicated
              cardio zones, personal coaches, and structured nutrition support.
            </p>

            <div className="flex flex-wrap items-center gap-4 pt-2">
              <a
                href="#contact"
                className="inline-flex items-center gap-2 rounded-xl bg-[#FF5A1F] px-7 py-3.5 text-sm font-bold uppercase tracking-wider text-white transition-colors hover:bg-[#FF7340]"
              >
                <span>Book a Walk-In Trial</span>
                <ArrowUpRight className="h-4 w-4" />
              </a>
              <a
                href="tel:+917600161118"
                className="inline-flex items-center gap-2 rounded-xl border border-white/15 bg-white/5 px-7 py-3.5 text-sm font-semibold text-white transition-colors hover:border-white/30"
              >
                <Phone className="h-4 w-4 text-[#FF5A1F]" />
                <span>Call Front Desk</span>
              </a>
            </div>
          </div>

          {/* Performance Telemetry Visual */}
          <div className="lg:col-span-5">
            <div className="rounded-3xl border border-white/10 bg-[#121419] p-8 shadow-2xl">
              <div className="mb-6 flex items-center justify-between border-b border-white/10 pb-5">
                <div>
                  <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#FF5A1F]">
                    Training Floor Specs
                  </p>
                  <p
                    className="mt-1 text-2xl font-bold uppercase text-white"
                    style={{ fontFamily: "var(--font-demo-display), sans-serif" }}
                  >
                    The Palace · 2nd Floor
                  </p>
                </div>
                <Activity className="h-6 w-6 text-[#FF5A1F]" />
              </div>

              <div className="space-y-4">
                {[
                  { label: "Strength & Free Weight Zone", metric: "Unisex Access" },
                  { label: "Cardio & Conditioning", metric: "Morning & Evening" },
                  { label: "1-on-1 Personal Coaching", metric: "Custom Splits" },
                  { label: "Diet & Transformation Plan", metric: "Progress Tracked" },
                ].map((row) => (
                  <div
                    key={row.label}
                    className="flex items-center justify-between rounded-xl border border-white/10 bg-[#090A0C] px-4 py-3.5"
                  >
                    <span className="text-sm font-medium text-zinc-200">
                      {row.label}
                    </span>
                    <span className="text-xs font-semibold uppercase tracking-wider text-[#FF5A1F]">
                      {row.metric}
                    </span>
                  </div>
                ))}
              </div>

              <div className="mt-7 grid grid-cols-3 gap-4 border-t border-white/10 pt-6">
                <div>
                  <p className="text-2xl font-bold text-white">4.7+</p>
                  <p className="text-[11px] uppercase tracking-wider text-zinc-400">
                    Member Rating
                  </p>
                </div>
                <div>
                  <p className="text-2xl font-bold text-white">5:30 AM</p>
                  <p className="text-[11px] uppercase tracking-wider text-zinc-400">
                    Opens Early
                  </p>
                </div>
                <div>
                  <p className="text-2xl font-bold text-white">Surat</p>
                  <p className="text-[11px] uppercase tracking-wider text-zinc-400">
                    Parvat Gam
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="border-b border-white/10 py-20 md:py-28">
        <div className="mx-auto grid max-w-7xl grid-cols-1 gap-12 px-6 md:px-10 lg:grid-cols-12">
          <div className="lg:col-span-5 space-y-4">
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#FF5A1F]">
              About the Gym
            </p>
            <h2
              className="text-4xl font-bold uppercase tracking-tight text-white md:text-5xl"
              style={{ fontFamily: "var(--font-demo-display), sans-serif" }}
            >
              Built for Consistency in Parvat Patia.
            </h2>
          </div>

          <div className="lg:col-span-7 space-y-5 text-zinc-400 leading-relaxed">
            <p className="text-base md:text-lg text-zinc-300">
              Located on the 2nd Floor of The Palace opposite Capital Square in
              Parvat Gam, Shakti Nagar, Active Fitness Gym provides a focused,
              hygienic training environment for both men and women.
            </p>
            <p className="text-base">
              Whether your focus is fat loss, functional strength, athletic
              stamina, or structured hypertrophy, our trainers pair organized
              floor equipment with personalized workout and diet guidance so
              members stay on track week after week.
            </p>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section id="services" className="border-b border-white/10 bg-[#0E1014] py-20 md:py-28">
        <div className="mx-auto max-w-7xl px-6 md:px-10">
          <div className="mb-14 flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#FF5A1F]">
                Training Programs
              </p>
              <h2
                className="mt-3 text-4xl font-bold uppercase tracking-tight text-white md:text-5xl"
                style={{ fontFamily: "var(--font-demo-display), sans-serif" }}
              >
                Facilities & Coaching Disciplines
              </h2>
            </div>
            <p className="max-w-md text-sm text-zinc-400">
              Everything required for safe progression, strength conditioning,
              and guided weight management under one roof.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {PROGRAMS.map((item) => (
              <div
                key={item.code}
                className="rounded-2xl border border-white/10 bg-[#121419] p-7 transition-colors hover:border-[#FF5A1F]/60"
              >
                <span
                  className="text-xs font-semibold tracking-[0.2em] text-[#FF5A1F]"
                  style={{ fontFamily: "var(--font-demo-mono), monospace" }}
                >
                  {item.code}
                </span>
                <h3 className="mt-4 text-xl font-bold text-white">
                  {item.title}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-zinc-400">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section id="why-us" className="border-b border-white/10 py-20 md:py-28">
        <div className="mx-auto max-w-7xl px-6 md:px-10">
          <div className="mb-14 max-w-2xl">
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#FF5A1F]">
              Why Choose Us
            </p>
            <h2
              className="mt-3 text-4xl font-bold uppercase tracking-tight text-white md:text-5xl"
              style={{ fontFamily: "var(--font-demo-display), sans-serif" }}
            >
              A Training Culture That Keeps You Showing Up.
            </h2>
          </div>

          <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
            {WHY_ACTIVE.map((item) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.title}
                  className="flex gap-5 rounded-2xl border border-white/10 bg-[#121419] p-7"
                >
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-[#FF5A1F]/15 text-[#FF5A1F]">
                    <Icon className="h-5 w-5" />
                  </div>
                  <div>
                    <h3 className="text-lg font-bold text-white">
                      {item.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-zinc-400">
                      {item.detail}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Reviews / Testimonials */}
      <section id="reviews" className="border-b border-white/10 bg-[#0E1014] py-20 md:py-28">
        <div className="mx-auto max-w-7xl px-6 md:px-10">
          <div className="mb-14 flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#FF5A1F]">
                Member Reviews
              </p>
              <h2
                className="mt-3 text-4xl font-bold uppercase tracking-tight text-white md:text-5xl"
                style={{ fontFamily: "var(--font-demo-display), sans-serif" }}
              >
                Rated 4.7 – 4.8 Across Surat Directories
              </h2>
            </div>

            <div className="inline-flex items-center gap-2.5 rounded-xl border border-white/15 bg-white/5 px-4 py-2.5">
              <Star className="h-4 w-4 fill-[#FF5A1F] text-[#FF5A1F]" />
              <span className="text-sm font-bold text-white">
                4.7 / 5.0 · 50+ Verified Ratings
              </span>
            </div>
          </div>

          <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
            {MEMBER_FEEDBACK.map((fb) => (
              <div
                key={fb.focus}
                className="flex flex-col justify-between rounded-2xl border border-white/10 bg-[#121419] p-7"
              >
                <div>
                  <span className="text-xs font-bold uppercase tracking-wider text-[#FF5A1F]">
                    {fb.focus}
                  </span>
                  <p className="mt-4 text-sm leading-relaxed text-zinc-300">
                    &ldquo;{fb.quote}&rdquo;
                  </p>
                </div>
                <p className="mt-6 border-t border-white/10 pt-4 text-xs font-semibold text-zinc-400">
                  Local Member Benchmark · {fb.rating}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-20 md:py-28">
        <div className="mx-auto grid max-w-7xl grid-cols-1 gap-12 px-6 md:px-10 lg:grid-cols-12">
          <div className="lg:col-span-5 space-y-6">
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#FF5A1F]">
              Visit the Club
            </p>
            <h2
              className="text-4xl font-bold uppercase tracking-tight text-white md:text-5xl"
              style={{ fontFamily: "var(--font-demo-display), sans-serif" }}
            >
              Book a Floor Tour or Trial Session
            </h2>
            <p className="text-sm leading-relaxed text-zinc-400">
              Drop by during open hours or request a callback to explore
              membership plans and personal coaching slots.
            </p>

            <div className="space-y-4 pt-2">
              <div className="flex items-start gap-3.5">
                <MapPin className="mt-0.5 h-5 w-5 shrink-0 text-[#FF5A1F]" />
                <div>
                  <p className="text-xs font-bold uppercase tracking-wider text-zinc-400">
                    Address
                  </p>
                  <p className="mt-1 text-sm font-medium text-zinc-100">
                    2nd Floor, The Palace, Opposite Capital Square, Parvat Gam,
                    Shakti Nagar, Parvat Patia, Surat, Gujarat 395010
                  </p>
                  <a
                    href={MAPS_URL}
                    target="_blank"
                    rel="noreferrer"
                    className="mt-1.5 inline-flex items-center gap-1 text-xs font-semibold text-[#FF5A1F] hover:underline"
                  >
                    <span>Get Directions on Google Maps</span>
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-3.5">
                <Phone className="mt-0.5 h-5 w-5 shrink-0 text-[#FF5A1F]" />
                <div>
                  <p className="text-xs font-bold uppercase tracking-wider text-zinc-400">
                    Phone
                  </p>
                  <a
                    href="tel:+917600161118"
                    className="mt-1 block text-base font-bold text-white hover:text-[#FF5A1F]"
                  >
                    +91 76001 61118
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-3.5">
                <Clock className="mt-0.5 h-5 w-5 shrink-0 text-[#FF5A1F]" />
                <div>
                  <p className="text-xs font-bold uppercase tracking-wider text-zinc-400">
                    Opening Hours
                  </p>
                  <p className="mt-1 text-sm text-zinc-200">
                    Opens 5:30 AM Daily (Call for batch timings)
                  </p>
                </div>
              </div>
            </div>
          </div>

          <div className="lg:col-span-7">
            <DemoInquiryForm
              businessName="Active Fitness Gym"
              phone="+91 76001 61118"
              submitLabel="Request Trial Pass & Callback"
              serviceOptions={[
                "General Gym Membership (Strength + Cardio)",
                "One-on-One Personal Training",
                "Weight Loss & Transformation Program",
                "Custom Diet & Nutrition Plan",
                "Walk-In Floor Tour",
              ]}
              theme="carbon"
            />
          </div>
        </div>
      </section>

      <footer className="border-t border-white/10 bg-[#050608] py-8">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-3 px-6 text-xs text-zinc-500 sm:flex-row md:px-10">
          <span>Active Fitness Gym · Parvat Patia, Surat, Gujarat</span>
          <span>Design Preview Prepared by Asenra</span>
        </div>
      </footer>
    </div>
  );
}
