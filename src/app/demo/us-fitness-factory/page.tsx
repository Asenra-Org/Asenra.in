import type { Metadata } from "next";
import {
  ArrowUpRight,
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
  title: "US Fitness Factory | Strength, CrossFit & Indoor Track Gym in Warje, Pune",
  description:
    "US Fitness Factory near Jijai Garden on Tapodham Road, Warje, Pune offers strength training, CrossFit conditioning, an indoor track, yoga classes, and personal coaching.",
};

const PROGRAMS = [
  {
    code: "01",
    title: "Strength & Hypertrophy Training",
    description:
      "Heavy-duty free weights, squat racks, cable machines, and progressive overload setups built for serious muscle and strength gains.",
  },
  {
    code: "02",
    title: "CrossFit Conditioning Zone",
    description:
      "Dedicated functional training area with rigs, kettlebells, battle ropes, and high-output athletic conditioning circuits.",
  },
  {
    code: "03",
    title: "Indoor Sprint & Warm-Up Track",
    description:
      "Purpose-built indoor track supporting sled pushes, agility drills, warm-up sprints, and year-round cardio conditioning.",
  },
  {
    code: "04",
    title: "Certified Personal Training",
    description:
      "One-on-one coaching from certified trainers focused on lifting technique, injury-free progression, and consistent accountability.",
  },
  {
    code: "05",
    title: "Yoga & Mobility Sessions",
    description:
      "Guided yoga classes designed to complement heavy resistance sessions with improved posture, joint mobility, and recovery.",
  },
  {
    code: "06",
    title: "Goal-Oriented Diet Guidance",
    description:
      "Practical nutrition and meal-planning advice aligned with fat loss, lean muscle gain, or athletic stamina goals.",
  },
];

const DIFFERENTIATORS = [
  {
    icon: Dumbbell,
    title: "Spacious Hardcore & Unisex Floor",
    detail:
      "Expansive Warje layout combining heavy strength stations, a CrossFit zone, and an indoor track without cramped walkways.",
  },
  {
    icon: Users,
    title: "Certified Trainers & Active Ownership",
    detail:
      "Members highlight attentive floor trainers and personal owner involvement in keeping form, discipline, and floor standards high.",
  },
  {
    icon: Zap,
    title: "Modern, Well-Maintained Equipment",
    detail:
      "Clean, well-kept machines and full dumbbell runs suited for both first-time gym-goers and experienced lifters.",
  },
  {
    icon: ShieldCheck,
    title: "4.6-Star Warje Reputation",
    detail:
      "Trusted across 180+ Justdial reviews and 82+ Magicpin ratings for value-for-money memberships and supportive coaching.",
  },
];

const MEMBER_REVIEWS = [
  {
    category: "Facility Space & Equipment",
    quote:
      "Members praise the spacious training floor, variety of modern machines, dedicated CrossFit area, and indoor running track in Warje.",
    source: "Magicpin Member Review Summary",
  },
  {
    category: "Coaching & Owner Involvement",
    quote:
      "Reviews consistently recognize the certified trainers and active personal involvement from gym management to guide member progress.",
    source: "Justdial Pune Fitness Reviews",
  },
  {
    category: "180+ Local Member Reviews",
    quote:
      "Maintains a 4.6 to 4.7 rating across 180+ Justdial reviews and 82+ Magicpin ratings for clean upkeep and strong membership value.",
    source: "Verified Directory Benchmark",
  },
];

const MAPS_URL =
  "https://www.google.com/maps/search/?api=1&query=US+Fitness+Factory+Jijai+Garden+Tapodham+Road+Warje+Pune";

export default function UsFitnessFactoryPage() {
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
              US Fitness Factory
            </span>
            <span
              className="text-[10px] uppercase tracking-[0.22em] text-zinc-400"
              style={{ fontFamily: "var(--font-demo-mono), monospace" }}
            >
              Tapodham Road · Warje · Pune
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
              Facility
            </a>
            <a href="#reviews" className="hover:text-white transition-colors">
              Reviews
            </a>
            <a href="#contact" className="hover:text-white transition-colors">
              Join
            </a>
          </nav>

          <a
            href="tel:+918669585007"
            className="inline-flex items-center gap-2 rounded-xl bg-[#FF5A1F] px-4 py-2.5 text-xs font-bold uppercase tracking-wider text-white hover:bg-[#FF7340] transition-colors"
          >
            <Phone className="h-3.5 w-3.5" />
            <span>+91 86695 85007</span>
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
              <span>4.6 / 5 Rating · 180+ Reviews · Warje, Pune</span>
            </div>

            <h1
              className="text-4xl font-bold uppercase leading-[1.02] tracking-tight text-white sm:text-6xl"
              style={{ fontFamily: "var(--font-demo-display), sans-serif" }}
            >
              Serious Training Floor In{" "}
              <span className="text-[#FF5A1F]">Warje &amp; Manik Baug.</span>
            </h1>

            <p className="mt-6 max-w-2xl text-base leading-relaxed text-zinc-300 sm:text-lg">
              Located near Jijai Garden and Bombay Cambridge School on Tapodham Road, US
              Fitness Factory delivers a spacious strength floor, CrossFit zone, indoor
              track, yoga sessions, and certified personal coaching.
            </p>

            <div className="mt-9 flex flex-wrap items-center gap-4">
              <a
                href="#contact"
                className="inline-flex items-center gap-2 rounded-xl bg-[#FF5A1F] px-7 py-3.5 text-sm font-bold uppercase tracking-wider text-white hover:bg-[#FF7340] transition-colors"
              >
                <span>Book a Gym Tour</span>
                <ArrowUpRight className="h-4 w-4" />
              </a>
              <a
                href="tel:+918669585007"
                className="inline-flex items-center gap-2 rounded-xl border border-white/20 bg-white/5 px-6 py-3.5 text-sm font-semibold text-white hover:bg-white/10 transition-colors"
              >
                <Phone className="h-4 w-4 text-[#FF5A1F]" />
                <span>Call +91 86695 85007</span>
              </a>
            </div>

            <div className="mt-12 grid max-w-xl grid-cols-3 gap-6 border-t border-white/10 pt-8">
              <div>
                <p
                  className="text-2xl font-bold text-white sm:text-3xl"
                  style={{ fontFamily: "var(--font-demo-display), sans-serif" }}
                >
                  4.6 / 5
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
                  180+
                </p>
                <p className="mt-1 text-xs uppercase tracking-wider text-zinc-400">
                  Justdial Reviews
                </p>
              </div>
              <div>
                <p
                  className="text-2xl font-bold text-white sm:text-3xl"
                  style={{ fontFamily: "var(--font-demo-display), sans-serif" }}
                >
                  CrossFit
                </p>
                <p className="mt-1 text-xs uppercase tracking-wider text-zinc-400">
                  + Indoor Track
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
                    Training Zones
                  </p>
                  <h2
                    className="mt-1 text-xl font-bold text-white"
                    style={{ fontFamily: "var(--font-demo-display), sans-serif" }}
                  >
                    Facility Breakdown
                  </h2>
                </div>
                <Flame className="h-6 w-6 text-[#FF5A1F]" />
              </div>

              <div className="mt-6 space-y-4">
                {[
                  {
                    icon: Dumbbell,
                    label: "Strength & Free Weights",
                    meta: "Modern machines + heavy racks",
                  },
                  {
                    icon: Zap,
                    label: "CrossFit & Functional Area",
                    meta: "Athletic circuits + sled drills",
                  },
                  {
                    icon: HeartPulse,
                    label: "Indoor Track & Yoga",
                    meta: "Sprint conditioning + mobility",
                  },
                  {
                    icon: Target,
                    label: "Certified Personal Trainers",
                    meta: "Form coaching + diet guidance",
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
                        Warje
                      </span>
                    </div>
                  );
                })}
              </div>

              <div className="mt-6 rounded-2xl border border-[#FF5A1F]/25 bg-[#FF5A1F]/10 p-4 text-xs leading-relaxed text-zinc-200">
                Jijai Garden, Tapodham Road, Near Bombay Cambridge School, Warje, Pune,
                Maharashtra 411058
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
              About The Gym
            </p>
            <h2
              className="mt-3 text-3xl font-bold uppercase tracking-tight text-white sm:text-4xl"
              style={{ fontFamily: "var(--font-demo-display), sans-serif" }}
            >
              Spacious Equipment, Certified Coaches & Zero Shortcuts.
            </h2>
          </div>

          <div className="lg:col-span-7 space-y-5 text-base leading-relaxed text-zinc-300">
            <p>
              Serving Warje, Tapodham, Anand Colony, and Manik Baug, US Fitness Factory is
              built for members who want room to train properly across strength
              machines, Olympic lifting stations, CrossFit rigs, and an indoor track.
            </p>
            <p>
              With certified floor trainers, yoga classes, unisex programs, and hands-on
              guidance from gym leadership, both beginners and experienced athletes find
              consistent structure and measurable progression under one roof.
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
              Training Programs
            </p>
            <h2
              className="mt-3 text-3xl font-bold uppercase tracking-tight text-white sm:text-4xl"
              style={{ fontFamily: "var(--font-demo-display), sans-serif" }}
            >
              Strength, Conditioning, Mobility & Personal Coaching.
            </h2>
          </div>

          <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {PROGRAMS.map((program) => (
              <div
                key={program.code}
                className="rounded-2xl border border-white/10 bg-[#121419] p-7 transition-colors hover:border-[#FF5A1F]/45"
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
              Why Members Train Here
            </p>
            <h2
              className="mt-3 text-3xl font-bold uppercase tracking-tight text-white sm:text-4xl"
              style={{ fontFamily: "var(--font-demo-display), sans-serif" }}
            >
              Built For Results Without Overcrowded Compromises.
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
                    <p className="mt-2 text-sm leading-relaxed text-zinc-400">{item.detail}</p>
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
                Member Feedback
              </p>
              <h2
                className="mt-3 text-3xl font-bold uppercase tracking-tight text-white sm:text-4xl"
                style={{ fontFamily: "var(--font-demo-display), sans-serif" }}
              >
                4.6 Stars Across 180+ Warje Member Reviews.
              </h2>
            </div>
            <div className="inline-flex items-center gap-2 rounded-xl border border-white/15 bg-[#121419] px-4 py-2.5 text-sm font-semibold text-white">
              <Star className="h-4 w-4 fill-[#FF5A1F] text-[#FF5A1F]" />
              <span>Verified Justdial & Magicpin Listings</span>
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
              Visit Or Call
            </p>
            <h2
              className="text-3xl font-bold uppercase tracking-tight text-white sm:text-4xl"
              style={{ fontFamily: "var(--font-demo-display), sans-serif" }}
            >
              Tour US Fitness Factory In Warje.
            </h2>
            <p className="text-sm leading-relaxed text-zinc-400">
              Call the front desk or submit an inquiry to check membership plans,
              personal training availability, and CrossFit / yoga batch schedules.
            </p>

            <div className="space-y-4 pt-2">
              <div className="flex items-start gap-3.5 rounded-2xl border border-white/10 bg-[#121419] p-4">
                <MapPin className="mt-0.5 h-5 w-5 shrink-0 text-[#FF5A1F]" />
                <div className="text-sm text-zinc-300">
                  <p className="font-semibold text-white">Gym Address</p>
                  <p className="mt-1 leading-relaxed text-zinc-400">
                    Jijai Garden, Tapodham Road, Near Bombay Cambridge School &amp; Awale
                    Petrol Pump, Warje, Pune, Maharashtra 411058
                  </p>
                </div>
              </div>

              <div className="flex flex-wrap gap-3 pt-2">
                <a
                  href="tel:+918669585007"
                  className="inline-flex items-center gap-2 rounded-xl bg-white px-5 py-3 text-xs font-bold uppercase tracking-wider text-[#090A0C] hover:bg-zinc-200 transition-colors"
                >
                  <Phone className="h-4 w-4" />
                  <span>+91 86695 85007</span>
                </a>
                <a
                  href={MAPS_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-xl border border-white/20 px-5 py-3 text-xs font-bold uppercase tracking-wider text-white hover:bg-white/10 transition-colors"
                >
                  <span>Open in Maps</span>
                  <ArrowUpRight className="h-4 w-4" />
                </a>
              </div>
            </div>
          </div>

          <div className="lg:col-span-7">
            <DemoInquiryForm
              businessName="US Fitness Factory"
              phone="+91 86695 85007"
              submitLabel="Request Membership & Trial Details"
              serviceOptions={[
                "General Gym & Strength Membership",
                "Certified Personal Training",
                "CrossFit & Indoor Track Conditioning",
                "Yoga & Mobility Classes",
              ]}
              theme="carbon"
            />
          </div>
        </div>
      </section>

      <footer className="border-t border-white/10 py-8 text-center text-xs text-zinc-500">
        <p>US Fitness Factory · Jijai Garden, Tapodham Road, Warje, Pune 411058</p>
      </footer>
    </div>
  );
}
