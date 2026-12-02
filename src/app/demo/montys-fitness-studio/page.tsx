import type { Metadata } from "next";
import {
  ArrowUpRight,
  Clock,
  Dumbbell,
  Flame,
  HeartPulse,
  MapPin,
  Phone,
  ShieldCheck,
  Star,
  Target,
  Users,
  Zap,
} from "lucide-react";
import { DemoInquiryForm } from "@/components/demo/DemoInquiryForm";

export const metadata: Metadata = {
  title:
    "Monty's Fitness Studio | Strength, Cross-Functional Training & Group Classes in Ahmedabad",
  description:
    "Monty's Fitness Studio in Prahlad Nagar and Satellite, Ahmedabad offers unisex strength training, cross-functional conditioning, personal coaching, Zumba, aerobics, and yoga.",
};

const PROGRAMS = [
  {
    code: "01",
    title: "Strength & Resistance Training",
    description:
      "Full free-weight bays, compound lifting stations, and progressive resistance machines tailored for muscle building, body recomposition, and athletic strength.",
  },
  {
    code: "02",
    title: "Cross-Functional Conditioning",
    description:
      "High-output functional training circuits engineered to boost endurance, core stability, agility, and calorie burn under structured supervision.",
  },
  {
    code: "03",
    title: "One-on-One Personal Training",
    description:
      "Dedicated coaching focused on lifting biomechanics, customized weekly progression, injury prevention, and measurable transformation milestones.",
  },
  {
    code: "04",
    title: "Zumba & Group Cardio",
    description:
      "High-energy group Zumba sessions led by experienced instructors to keep cardiovascular conditioning engaging, social, and consistent.",
  },
  {
    code: "05",
    title: "Aerobics & Mobility Sessions",
    description:
      "Rhythmic aerobic conditioning and guided floor mobility classes built to improve stamina, flexibility, and daily energy levels.",
  },
  {
    code: "06",
    title: "Yoga & Recovery Practices",
    description:
      "Balanced yoga batches that complement heavy resistance workouts with posture alignment, breath control, and joint recovery.",
  },
];

const DIFFERENTIATORS = [
  {
    icon: Dumbbell,
    title: "Two Prime West Ahmedabad Hubs",
    detail:
      "Convenient access across Corporate Road in Prahlad Nagar and Prernatirth Derasar Cross Road in Satellite for daily pre-work or evening sessions.",
  },
  {
    icon: Users,
    title: "Community Energy & Hands-On Coaching",
    detail:
      "Members highlight a welcoming unisex workout environment paired with attentive coaches who keep form and consistency front and center.",
  },
  {
    icon: Zap,
    title: "Strength + Group Formats Under One Roof",
    detail:
      "Combines serious free-weight and cross-functional training with vibrant Zumba, aerobics, and yoga classes without needing separate studio memberships.",
  },
  {
    icon: ShieldCheck,
    title: "4.9-Star Rated Studio Reputation",
    detail:
      "Earned 4.9 out of 5 across 95+ verified local ratings on Justdial and GYMQOR for spacious floors, instructor quality, and tangible results.",
  },
];

const MEMBER_REVIEWS = [
  {
    category: "Training & Coaching Quality",
    quote:
      "Members consistently praise the experienced trainers, structured cross-functional workouts, and motivating personal guidance across sessions.",
    source: "Justdial & GYMQOR Review Summary",
  },
  {
    category: "Zumba & Group Vibe",
    quote:
      "Reviewers highlight the energetic community atmosphere, spacious training floor, and engaging Zumba and aerobics classes.",
    source: "Ahmedabad Member Feedback",
  },
  {
    category: "4.9 Stars · 95+ Local Reviews",
    quote:
      "Maintains a 4.9 out of 5 rating across 95+ verified reviews in Prahlad Nagar and Satellite for consistent cleanliness and member support.",
    source: "Verified Directory Benchmark",
  },
];

const MAPS_URL =
  "https://www.google.com/maps/search/?api=1&query=Monty%27s+Fitness+Studio+Ashirwad+Paras+Corporate+Road+Prahlad+Nagar+Ahmedabad";

export default function MontysFitnessStudioPage() {
  return (
    <div
      className="min-h-screen bg-[#090A0C] text-zinc-100 antialiased selection:bg-[#FF5A1F] selection:text-white"
      style={{ fontFamily: "var(--font-demo-sans), sans-serif" }}
    >
      {/* Header */}
      <header className="sticky top-0 z-40 border-b border-white/10 bg-[#090A0C]/92 backdrop-blur-md">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4 md:px-10">
          <a href="#top" className="flex flex-col">
            <span
              className="text-xl font-bold uppercase tracking-wider text-white"
              style={{ fontFamily: "var(--font-demo-display), sans-serif" }}
            >
              Monty&apos;s Fitness Studio
            </span>
            <span
              className="text-[10px] uppercase tracking-[0.22em] text-zinc-400"
              style={{ fontFamily: "var(--font-demo-mono), monospace" }}
            >
              Prahlad Nagar &amp; Satellite · Ahmedabad
            </span>
          </a>

          <nav className="hidden items-center gap-8 text-xs font-semibold uppercase tracking-[0.16em] text-zinc-400 md:flex">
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
            href="tel:+919099912191"
            className="inline-flex items-center gap-2 rounded-xl bg-[#FF5A1F] px-4 py-2.5 text-xs font-bold uppercase tracking-wider text-white hover:bg-[#FF7340] transition-colors"
          >
            <Phone className="h-3.5 w-3.5" />
            <span>+91 90999 12191</span>
          </a>
        </div>
      </header>

      {/* Hero Section */}
      <section id="top" className="relative overflow-hidden border-b border-white/10">
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_top_right,_rgba(255,90,31,0.16),_transparent_52%)]" />
        <div className="mx-auto grid max-w-7xl grid-cols-1 gap-12 px-6 py-20 md:px-10 lg:grid-cols-12 lg:py-28">
          <div className="lg:col-span-7 flex flex-col justify-center">
            <div className="mb-6 inline-flex w-fit items-center gap-2.5 rounded-full border border-white/15 bg-white/5 px-4 py-1.5 text-xs font-medium text-zinc-300">
              <Star className="h-3.5 w-3.5 fill-[#FF5A1F] text-[#FF5A1F]" />
              <span>4.9 / 5 Rating · 95+ Reviews · Prahlad Nagar &amp; Satellite</span>
            </div>

            <h1
              className="text-4xl font-bold uppercase leading-[1.02] tracking-tight text-white sm:text-6xl"
              style={{ fontFamily: "var(--font-demo-display), sans-serif" }}
            >
              High-Energy Fitness In{" "}
              <span className="text-[#FF5A1F]">Prahlad Nagar &amp; Satellite.</span>
            </h1>

            <p className="mt-6 max-w-2xl text-base leading-relaxed text-zinc-300 sm:text-lg">
              Monty&apos;s Fitness Studio brings together unisex strength training,
              cross-functional conditioning, personal coaching, Zumba, aerobics, and yoga
              across two accessible West Ahmedabad locations.
            </p>

            <div className="mt-9 flex flex-wrap items-center gap-4">
              <a
                href="#contact"
                className="inline-flex items-center gap-2 rounded-xl bg-[#FF5A1F] px-7 py-3.5 text-sm font-bold uppercase tracking-wider text-white hover:bg-[#FF7340] transition-colors"
              >
                <span>Book a Trial Session</span>
                <ArrowUpRight className="h-4 w-4" />
              </a>
              <a
                href="tel:+918153002888"
                className="inline-flex items-center gap-2 rounded-xl border border-white/20 bg-white/5 px-6 py-3.5 text-sm font-semibold text-white hover:bg-white/10 transition-colors"
              >
                <Phone className="h-4 w-4 text-[#FF5A1F]" />
                <span>Satellite: +91 81530 02888</span>
              </a>
            </div>

            <div className="mt-12 grid max-w-xl grid-cols-3 gap-6 border-t border-white/10 pt-8">
              <div>
                <p
                  className="text-2xl font-bold text-white sm:text-3xl"
                  style={{ fontFamily: "var(--font-demo-display), sans-serif" }}
                >
                  4.9 / 5
                </p>
                <p className="mt-1 text-xs uppercase tracking-wider text-zinc-400">
                  Member Rating
                </p>
              </div>
              <div>
                <p
                  className="text-2xl font-bold text-white sm:text-3xl"
                  style={{ fontFamily: "var(--font-demo-display), sans-serif" }}
                >
                  95+
                </p>
                <p className="mt-1 text-xs uppercase tracking-wider text-zinc-400">
                  Verified Reviews
                </p>
              </div>
              <div>
                <p
                  className="text-2xl font-bold text-white sm:text-3xl"
                  style={{ fontFamily: "var(--font-demo-display), sans-serif" }}
                >
                  2 Hubs
                </p>
                <p className="mt-1 text-xs uppercase tracking-wider text-zinc-400">
                  West Ahmedabad
                </p>
              </div>
            </div>
          </div>

          <div className="lg:col-span-5 flex items-center">
            <div className="w-full rounded-3xl border border-white/10 bg-[#121419] p-8 shadow-2xl">
              <div className="flex items-center justify-between border-b border-white/10 pb-5">
                <div>
                  <p
                    className="text-xs uppercase tracking-[0.2em] text-[#FF5A1F]"
                    style={{ fontFamily: "var(--font-demo-mono), monospace" }}
                  >
                    Studio Breakdown
                  </p>
                  <h2
                    className="mt-1 text-xl font-bold text-white"
                    style={{ fontFamily: "var(--font-demo-display), sans-serif" }}
                  >
                    Training Formats
                  </h2>
                </div>
                <Flame className="h-6 w-6 text-[#FF5A1F]" />
              </div>

              <div className="mt-6 space-y-4">
                {[
                  {
                    icon: Dumbbell,
                    label: "Unisex Strength Floor",
                    meta: "Free weights, racks & resistance stations",
                  },
                  {
                    icon: Zap,
                    label: "Cross-Functional Training",
                    meta: "Conditioning circuits & athletic drills",
                  },
                  {
                    icon: HeartPulse,
                    label: "Zumba, Aerobics & Yoga",
                    meta: "Instructor-led group fitness batches",
                  },
                  {
                    icon: Target,
                    label: "Personal Coaching",
                    meta: "Goal-aligned 1-on-1 training plans",
                  },
                ].map((item) => {
                  const Icon = item.icon;
                  return (
                    <div
                      key={item.label}
                      className="flex items-center justify-between rounded-2xl border border-white/10 bg-[#090A0C] px-4 py-3.5"
                    >
                      <div className="flex items-center gap-3.5">
                        <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#FF5A1F]/15 text-[#FF5A1F]">
                          <Icon className="h-5 w-5" />
                        </div>
                        <div>
                          <p className="text-sm font-semibold text-white">{item.label}</p>
                          <p className="text-xs text-zinc-400">{item.meta}</p>
                        </div>
                      </div>
                      <span
                        className="text-[11px] uppercase tracking-wider text-zinc-500"
                        style={{ fontFamily: "var(--font-demo-mono), monospace" }}
                      >
                        Studio
                      </span>
                    </div>
                  );
                })}
              </div>

              <div className="mt-6 rounded-2xl border border-[#FF5A1F]/25 bg-[#FF5A1F]/10 p-4 text-xs leading-relaxed text-zinc-200">
                Prahlad Nagar: 403, Ashirwad Paras, Corporate Rd · Satellite: 12, Ratnadeep
                Complex, Prernatirth Derasar Cross Rd
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="border-b border-white/10 py-20 md:py-24">
        <div className="mx-auto grid max-w-7xl grid-cols-1 gap-12 px-6 md:px-10 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <p
              className="text-xs font-semibold uppercase tracking-[0.22em] text-[#FF5A1F]"
              style={{ fontFamily: "var(--font-demo-mono), monospace" }}
            >
              About The Studio
            </p>
            <h2
              className="mt-3 text-3xl font-bold uppercase tracking-tight text-white sm:text-4xl"
              style={{ fontFamily: "var(--font-demo-display), sans-serif" }}
            >
              Built For Consistency, Community Energy &amp; Real Progression.
            </h2>
          </div>

          <div className="lg:col-span-7 space-y-5 text-base leading-relaxed text-zinc-300">
            <p>
              Serving residents and working professionals across Corporate Road, Prahlad
              Nagar, Jodhpur, and Satellite, Monty&apos;s Fitness Studio offers a spacious,
              well-equipped training floor designed for every fitness starting point.
            </p>
            <p>
              Whether your goal is structured strength progression, fat loss through
              cross-functional conditioning, or staying active with high-energy Zumba,
              aerobics, and yoga batches, experienced instructors guide every session with
              hands-on accountability.
            </p>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section id="services" className="border-b border-white/10 bg-[#0D0F13] py-20 md:py-24">
        <div className="mx-auto max-w-7xl px-6 md:px-10">
          <div className="max-w-2xl">
            <p
              className="text-xs font-semibold uppercase tracking-[0.22em] text-[#FF5A1F]"
              style={{ fontFamily: "var(--font-demo-mono), monospace" }}
            >
              Programs &amp; Coaching
            </p>
            <h2
              className="mt-3 text-3xl font-bold uppercase tracking-tight text-white sm:text-4xl"
              style={{ fontFamily: "var(--font-demo-display), sans-serif" }}
            >
              Strength, Functional Training &amp; Group Fitness.
            </h2>
          </div>

          <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {PROGRAMS.map((program) => (
              <div
                key={program.code}
                className="rounded-2xl border border-white/10 bg-[#121419] p-7 transition-colors hover:border-[#FF5A1F]"
              >
                <span
                  className="text-xs font-semibold text-[#FF5A1F]"
                  style={{ fontFamily: "var(--font-demo-mono), monospace" }}
                >
                  /{program.code}
                </span>
                <h3
                  className="mt-3 text-xl font-bold text-white"
                  style={{ fontFamily: "var(--font-demo-display), sans-serif" }}
                >
                  {program.title}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-zinc-400">
                  {program.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section id="why-us" className="border-b border-white/10 py-20 md:py-24">
        <div className="mx-auto max-w-7xl px-6 md:px-10">
          <div className="max-w-2xl">
            <p
              className="text-xs font-semibold uppercase tracking-[0.22em] text-[#FF5A1F]"
              style={{ fontFamily: "var(--font-demo-mono), monospace" }}
            >
              Why Monty&apos;s Fitness Studio
            </p>
            <h2
              className="mt-3 text-3xl font-bold uppercase tracking-tight text-white sm:text-4xl"
              style={{ fontFamily: "var(--font-demo-display), sans-serif" }}
            >
              Serious Workouts Backed By A Supportive Studio Culture.
            </h2>
          </div>

          <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2">
            {DIFFERENTIATORS.map((item) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.title}
                  className="flex gap-5 rounded-2xl border border-white/10 bg-[#121419] p-7"
                >
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-[#FF5A1F]/15 text-[#FF5A1F]">
                    <Icon className="h-6 w-6" />
                  </div>
                  <div>
                    <h3
                      className="text-lg font-bold text-white"
                      style={{ fontFamily: "var(--font-demo-display), sans-serif" }}
                    >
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

      {/* Reviews Section */}
      <section id="reviews" className="border-b border-white/10 bg-[#0D0F13] py-20 md:py-24">
        <div className="mx-auto max-w-7xl px-6 md:px-10">
          <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
            <div>
              <p
                className="text-xs font-semibold uppercase tracking-[0.22em] text-[#FF5A1F]"
                style={{ fontFamily: "var(--font-demo-mono), monospace" }}
              >
                Member Reviews
              </p>
              <h2
                className="mt-3 text-3xl font-bold uppercase tracking-tight text-white sm:text-4xl"
                style={{ fontFamily: "var(--font-demo-display), sans-serif" }}
              >
                4.9 Stars Across 95+ Ahmedabad Member Ratings.
              </h2>
            </div>
            <div className="inline-flex items-center gap-2 rounded-xl border border-white/15 bg-[#121419] px-4 py-2.5 text-sm font-semibold text-white">
              <Star className="h-4 w-4 fill-[#FF5A1F] text-[#FF5A1F]" />
              <span>Verified Justdial &amp; GYMQOR Rating</span>
            </div>
          </div>

          <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-3">
            {MEMBER_REVIEWS.map((review) => (
              <div
                key={review.category}
                className="flex flex-col justify-between rounded-2xl border border-white/10 bg-[#121419] p-7"
              >
                <div>
                  <p
                    className="text-xs font-semibold uppercase tracking-wider text-[#FF5A1F]"
                    style={{ fontFamily: "var(--font-demo-mono), monospace" }}
                  >
                    {review.category}
                  </p>
                  <p className="mt-4 text-sm leading-relaxed text-zinc-300">
                    &ldquo;{review.quote}&rdquo;
                  </p>
                </div>
                <p className="mt-6 border-t border-white/10 pt-4 text-xs font-medium text-zinc-500">
                  {review.source}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-20 md:py-24">
        <div className="mx-auto grid max-w-7xl grid-cols-1 gap-12 px-6 md:px-10 lg:grid-cols-12">
          <div className="lg:col-span-5 space-y-6">
            <p
              className="text-xs font-semibold uppercase tracking-[0.22em] text-[#FF5A1F]"
              style={{ fontFamily: "var(--font-demo-mono), monospace" }}
            >
              Start Training
            </p>
            <h2
              className="text-3xl font-bold uppercase tracking-tight text-white sm:text-4xl"
              style={{ fontFamily: "var(--font-demo-display), sans-serif" }}
            >
              Visit Monty&apos;s Fitness Studio In Prahlad Nagar Or Satellite.
            </h2>
            <p className="text-sm leading-relaxed text-zinc-400">
              Call either branch directly or submit an inquiry below to schedule a studio
              walkthrough, check Zumba and yoga batch timings, or explore membership plans.
            </p>

            <div className="space-y-4 pt-2">
              <div className="flex items-start gap-3.5 rounded-2xl border border-white/10 bg-[#121419] p-4">
                <MapPin className="mt-0.5 h-5 w-5 shrink-0 text-[#FF5A1F]" />
                <div className="text-sm">
                  <p className="font-semibold text-white">Studio Addresses</p>
                  <p className="mt-1 leading-relaxed text-zinc-400">
                    Prahlad Nagar: 403, Ashirwad Paras, Behind Sales India, Corporate
                    Road, Ahmedabad, Gujarat 380015
                  </p>
                  <p className="mt-1.5 leading-relaxed text-zinc-400">
                    Satellite: 12, Ratnadeep Complex, Above Planet Health, Prernatirth
                    Derasar Cross Road, Jodhpur, Ahmedabad 380015
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3.5 rounded-2xl border border-white/10 bg-[#121419] p-4">
                <Clock className="mt-0.5 h-5 w-5 shrink-0 text-[#FF5A1F]" />
                <div className="text-sm">
                  <p className="font-semibold text-white">Direct Contact Lines</p>
                  <p className="mt-1 text-zinc-400">Prahlad Nagar: +91 90999 12191</p>
                  <p className="text-zinc-400">Satellite: +91 81530 02888</p>
                </div>
              </div>

              <div className="flex flex-wrap gap-3 pt-2">
                <a
                  href="tel:+919099912191"
                  className="inline-flex items-center gap-2 rounded-xl bg-[#FF5A1F] px-5 py-3 text-xs font-bold uppercase tracking-wider text-white hover:bg-[#FF7340] transition-colors"
                >
                  <Phone className="h-4 w-4" />
                  <span>+91 90999 12191</span>
                </a>
                <a
                  href={MAPS_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-xl border border-white/15 bg-white/5 px-5 py-3 text-xs font-semibold uppercase tracking-wider text-white hover:bg-white/10 transition-colors"
                >
                  <span>Open in Maps</span>
                  <ArrowUpRight className="h-4 w-4" />
                </a>
              </div>
            </div>
          </div>

          <div className="lg:col-span-7">
            <DemoInquiryForm
              businessName="Monty's Fitness Studio"
              phone="+91 90999 12191"
              submitLabel="Request Trial & Membership Details"
              serviceOptions={[
                "Strength & Gym Membership",
                "Cross-Functional Training",
                "Personal Training Coaching",
                "Zumba & Aerobics Batches",
                "Yoga & Mobility Classes",
              ]}
              theme="carbon"
            />
          </div>
        </div>
      </section>

      <footer className="border-t border-white/10 py-8 text-center text-xs text-zinc-500">
        <p>Monty&apos;s Fitness Studio · Prahlad Nagar &amp; Satellite, Ahmedabad 380015</p>
      </footer>
    </div>
  );
}
