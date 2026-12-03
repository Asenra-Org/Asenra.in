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
  title:
    "Reps Fitness | Multi-Floor Strength, Personal Training & Conditioning in Ramdaspeth, Nagpur",
  description:
    "Reps Fitness near Anil Golhar Hospital in Ramdaspeth, Nagpur offers multi-floor strength training, cardio conditioning, personal coaching, group classes, and nutrition guidance.",
};

const PROGRAMS = [
  {
    code: "01",
    title: "Strength & Hypertrophy Training",
    description:
      "Dedicated free-weight racks, compound lifting stations, and ergonomic resistance machines designed for progressive muscle gain and strength development.",
  },
  {
    code: "02",
    title: "Cardio & Endurance Conditioning",
    description:
      "Structured cardiovascular zones built to elevate aerobic capacity, accelerate fat loss, and support sustainable metabolic conditioning.",
  },
  {
    code: "03",
    title: "One-on-One Personal Coaching",
    description:
      "Certified personal trainers tracking lifting mechanics, weekly overload targets, posture correction, and consistent transformation milestones.",
  },
  {
    code: "04",
    title: "Group Classes & Functional Batches",
    description:
      "High-energy group training formats including Zumba and functional circuits engineered to keep workouts dynamic and community-driven.",
  },
  {
    code: "05",
    title: "Fitness Assessments & Body Composition",
    description:
      "Baseline body fat analysis and movement screening so members train against measurable benchmarks rather than guesswork.",
  },
  {
    code: "06",
    title: "Nutrition Guidance & Recovery Support",
    description:
      "Practical Indian meal structuring alongside mobility and physiotherapy-informed recovery protocols tailored to your schedule.",
  },
];

const DIFFERENTIATORS = [
  {
    icon: Dumbbell,
    title: "Multi-Floor Ramdaspeth Training Space",
    detail:
      "Spanning the 1st and 2nd floors in central Ramdaspeth with dedicated separation between free weights, selectorized machines, and cardio zones.",
  },
  {
    icon: Users,
    title: "Attentive, Certified Floor Trainers",
    detail:
      "Members frequently highlight knowledgeable, motivating trainers who actively monitor form and support beginners and experienced lifters alike.",
  },
  {
    icon: Activity,
    title: "Clean, Well-Sanitized Equipment",
    detail:
      "Consistent upkeep, hygienic workout floors, and ergonomic modern machines ensure every early-morning or late-evening session runs smoothly.",
  },
  {
    icon: ShieldCheck,
    title: "4.9-Star Rating Across 180+ Reviews",
    detail:
      "Maintains a 4.9 out of 5 rating across 180+ verified Google and Justdial reviews as one of Ramdaspeth's top-rated independent gyms.",
  },
];

const MEMBER_REVIEWS = [
  {
    category: "Coaching & Floor Support",
    quote:
      "Members consistently praise the motivating trainers, individualized workout plans, and approachable coaching atmosphere on every shift.",
    source: "Google & Justdial Review Summary",
  },
  {
    category: "Hygiene & Equipment Quality",
    quote:
      "Reviewers across Nagpur highlight the spotless workout floor, well-maintained machines, and balanced pricing for serious daily training.",
    source: "Ramdaspeth Member Feedback",
  },
  {
    category: "4.9 Stars · 180+ Verified Reviews",
    quote:
      "Rated 4.9 out of 5 across 180+ local reviews for community energy, dependable trainer guidance, and visible transformation results.",
    source: "Verified Directory Benchmark",
  },
];

const MAPS_URL =
  "https://www.google.com/maps/search/?api=1&query=Reps+Fitness+135+Ramdaspeth+Near+Anil+Golhar+Hospital+Nagpur";

export default function RepsFitnessPage() {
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
              Reps Fitness
            </span>
            <span
              className="text-[10px] uppercase tracking-[0.22em] text-zinc-400"
              style={{ fontFamily: "var(--font-demo-mono), monospace" }}
            >
              Ramdaspeth · Nagpur
            </span>
          </a>

          <nav className="hidden items-center gap-8 text-xs font-semibold uppercase tracking-[0.16em] text-zinc-400 md:flex">
            <a href="#about" className="hover:text-white transition-colors">
              Facility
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
            href="tel:+917397872218"
            className="inline-flex items-center gap-2 rounded-xl bg-[#FF5A1F] px-4 py-2.5 text-xs font-semibold uppercase tracking-wider text-white hover:bg-[#FF7340] transition-colors"
          >
            <Phone className="h-3.5 w-3.5" />
            <span>+91 73978 72218</span>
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
              <span>4.9 / 5 Rating · 180+ Reviews · Ramdaspeth, Nagpur</span>
            </div>

            <h1
              className="text-4xl font-bold uppercase leading-[1.03] tracking-tight text-white sm:text-6xl"
              style={{ fontFamily: "var(--font-demo-display), sans-serif" }}
            >
              Train With Purpose At{" "}
              <span className="text-[#FF5A1F]">Reps Fitness</span> Nagpur.
            </h1>

            <p className="mt-6 max-w-2xl text-base leading-relaxed text-zinc-300 sm:text-lg">
              Located near Anil Golhar Hospital in Ramdaspeth, Reps Fitness pairs a clean
              two-floor strength and cardio setup with certified coaches, personal
              training, fitness assessments, and daily hours from 6:00 AM to 10:30 PM.
            </p>

            <div className="mt-9 flex flex-wrap items-center gap-4">
              <a
                href="#contact"
                className="inline-flex items-center gap-2 rounded-xl bg-[#FF5A1F] px-7 py-3.5 text-sm font-semibold uppercase tracking-wider text-white hover:bg-[#FF7340] transition-colors"
              >
                <span>Book A Trial Pass</span>
                <ArrowUpRight className="h-4 w-4" />
              </a>
              <a
                href="tel:+917397872218"
                className="inline-flex items-center gap-2 rounded-xl border border-white/15 bg-white/5 px-6 py-3.5 text-sm font-semibold text-white hover:bg-white/10 transition-colors"
              >
                <Phone className="h-4 w-4 text-[#FF5A1F]" />
                <span>Call +91 73978 72218</span>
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
                  180+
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
                  6 AM – 10:30
                </p>
                <p className="mt-1 text-xs uppercase tracking-wider text-zinc-400">
                  Open 7 Days
                </p>
              </div>
            </div>
          </div>

          <div className="lg:col-span-5 flex items-center">
            <div className="w-full rounded-3xl border border-white/10 bg-[#121419] p-8">
              <div className="flex items-center justify-between border-b border-white/10 pb-5">
                <div>
                  <p
                    className="text-xs uppercase tracking-[0.2em] text-[#FF5A1F]"
                    style={{ fontFamily: "var(--font-demo-mono), monospace" }}
                  >
                    Floor Overview
                  </p>
                  <h2
                    className="mt-1 text-xl font-bold text-white"
                    style={{ fontFamily: "var(--font-demo-display), sans-serif" }}
                  >
                    Ramdaspeth Training Hub
                  </h2>
                </div>
                <Flame className="h-6 w-6 text-[#FF5A1F]" />
              </div>

              <div className="mt-6 space-y-4">
                {[
                  {
                    title: "2-Floor Strength & Cardio Layout",
                    meta: "1st & 2nd floor zones with modern machines & free weights",
                  },
                  {
                    title: "Personal Training & Diet Plans",
                    meta: "Structured fat loss, strength & body composition tracking",
                  },
                  {
                    title: "Group Conditioning & Functional Sessions",
                    meta: "Dynamic group classes alongside individualized gym floor plans",
                  },
                  {
                    title: "Open All 7 Days in Central Nagpur",
                    meta: "Monday – Sunday: 6:00 AM – 10:30 PM",
                  },
                ].map((item) => (
                  <div
                    key={item.title}
                    className="flex items-start gap-3.5 rounded-2xl border border-white/10 bg-[#090A0C] px-4 py-3.5"
                  >
                    <Target className="mt-0.5 h-5 w-5 shrink-0 text-[#FF5A1F]" />
                    <div>
                      <p className="text-sm font-semibold text-white">{item.title}</p>
                      <p className="mt-0.5 text-xs text-zinc-400">{item.meta}</p>
                    </div>
                  </div>
                ))}
              </div>

              <div className="mt-6 rounded-2xl border border-[#FF5A1F]/30 bg-[#FF5A1F]/10 p-4 text-xs leading-relaxed text-zinc-200">
                135, 1st &amp; 2nd Floor, Tinayas Hotel Building, Near Anil Golhar
                Hospital, Ramdaspeth, Nagpur 440010
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="border-b border-white/10 bg-[#0E1014] py-20 md:py-24">
        <div className="mx-auto grid max-w-7xl grid-cols-1 gap-12 px-6 md:px-10 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <p
              className="text-xs font-semibold uppercase tracking-[0.22em] text-[#FF5A1F]"
              style={{ fontFamily: "var(--font-demo-mono), monospace" }}
            >
              About Reps Fitness
            </p>
            <h2
              className="mt-3 text-3xl font-bold tracking-tight text-white sm:text-4xl"
              style={{ fontFamily: "var(--font-demo-display), sans-serif" }}
            >
              Built For Consistency, Clean Form &amp; Real Progress.
            </h2>
          </div>

          <div className="lg:col-span-7 space-y-5 text-base leading-relaxed text-zinc-300">
            <p>
              Situated in the heart of Ramdaspeth near Anil Golhar Hospital, Reps Fitness
              is an independent neighborhood gym built around spacious training zones,
              well-maintained equipment, and hands-on trainer guidance.
            </p>
            <p>
              Whether you train early at 6:00 AM before work or prefer evening strength and
              cardio sessions, our coaches support every goal with structured assessments,
              form supervision, and practical nutrition advice.
            </p>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section id="services" className="border-b border-white/10 py-20 md:py-24">
        <div className="mx-auto max-w-7xl px-6 md:px-10">
          <div className="max-w-2xl">
            <p
              className="text-xs font-semibold uppercase tracking-[0.22em] text-[#FF5A1F]"
              style={{ fontFamily: "var(--font-demo-mono), monospace" }}
            >
              Training Programs
            </p>
            <h2
              className="mt-3 text-3xl font-bold tracking-tight text-white sm:text-4xl"
              style={{ fontFamily: "var(--font-demo-display), sans-serif" }}
            >
              Every Tool You Need To Build Strength &amp; Stamina.
            </h2>
          </div>

          <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {PROGRAMS.map((program) => (
              <div
                key={program.code}
                className="rounded-2xl border border-white/10 bg-[#121419] p-7 transition-colors hover:border-[#FF5A1F]/50"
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
      <section id="why-us" className="border-b border-white/10 bg-[#0E1014] py-20 md:py-24">
        <div className="mx-auto max-w-7xl px-6 md:px-10">
          <div className="max-w-2xl">
            <p
              className="text-xs font-semibold uppercase tracking-[0.22em] text-[#FF5A1F]"
              style={{ fontFamily: "var(--font-demo-mono), monospace" }}
            >
              Why Choose Reps Fitness
            </p>
            <h2
              className="mt-3 text-3xl font-bold tracking-tight text-white sm:text-4xl"
              style={{ fontFamily: "var(--font-demo-display), sans-serif" }}
            >
              A Focused Training Environment In Central Nagpur.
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
      <section id="reviews" className="border-b border-white/10 py-20 md:py-24">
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
                className="mt-3 text-3xl font-bold tracking-tight text-white sm:text-4xl"
                style={{ fontFamily: "var(--font-demo-display), sans-serif" }}
              >
                4.9 Stars Across 180+ Nagpur Member Ratings.
              </h2>
            </div>
            <div className="inline-flex items-center gap-2 rounded-xl border border-white/15 bg-[#121419] px-4 py-2.5 text-sm font-semibold text-white">
              <Star className="h-4 w-4 fill-[#FF5A1F] text-[#FF5A1F]" />
              <span>Verified Google &amp; Justdial Rating</span>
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
      <section id="contact" className="bg-[#0E1014] py-20 md:py-24">
        <div className="mx-auto grid max-w-7xl grid-cols-1 gap-12 px-6 md:px-10 lg:grid-cols-12">
          <div className="lg:col-span-5 space-y-6">
            <p
              className="text-xs font-semibold uppercase tracking-[0.22em] text-[#FF5A1F]"
              style={{ fontFamily: "var(--font-demo-mono), monospace" }}
            >
              Start Training
            </p>
            <h2
              className="text-3xl font-bold tracking-tight text-white sm:text-4xl"
              style={{ fontFamily: "var(--font-demo-display), sans-serif" }}
            >
              Visit Reps Fitness In Ramdaspeth, Nagpur.
            </h2>
            <p className="text-sm leading-relaxed text-zinc-400">
              Call the front desk or book a gym tour and trial workout to explore our
              two-floor strength and cardio zones with a certified trainer.
            </p>

            <div className="space-y-4 pt-2">
              <div className="flex items-start gap-3.5 rounded-2xl border border-white/10 bg-[#121419] p-4">
                <MapPin className="mt-0.5 h-5 w-5 shrink-0 text-[#FF5A1F]" />
                <div className="text-sm">
                  <p className="font-semibold text-white">Gym Address</p>
                  <p className="mt-1 leading-relaxed text-zinc-400">
                    135, 1st &amp; 2nd Floor, Tinayas Hotel Building, Near Anil Golhar
                    Hospital, Ramdaspeth, Nagpur, Maharashtra 440010
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3.5 rounded-2xl border border-white/10 bg-[#121419] p-4">
                <Clock className="mt-0.5 h-5 w-5 shrink-0 text-[#FF5A1F]" />
                <div className="text-sm">
                  <p className="font-semibold text-white">Operating Hours</p>
                  <p className="mt-1 text-zinc-400">
                    Monday – Sunday: 6:00 AM – 10:30 PM
                  </p>
                </div>
              </div>

              <div className="flex flex-wrap gap-3 pt-2">
                <a
                  href="tel:+917397872218"
                  className="inline-flex items-center gap-2 rounded-xl bg-[#FF5A1F] px-5 py-3 text-xs font-semibold uppercase tracking-wider text-white hover:bg-[#FF7340] transition-colors"
                >
                  <Phone className="h-4 w-4" />
                  <span>+91 73978 72218</span>
                </a>
                <a
                  href={MAPS_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-xl border border-white/15 bg-[#121419] px-5 py-3 text-xs font-semibold uppercase tracking-wider text-white hover:bg-white/10 transition-colors"
                >
                  <span>Open in Maps</span>
                  <ArrowUpRight className="h-4 w-4" />
                </a>
              </div>
            </div>
          </div>

          <div className="lg:col-span-7">
            <DemoInquiryForm
              businessName="Reps Fitness"
              phone="+91 73978 72218"
              submitLabel="Book Trial Session"
              serviceOptions={[
                "Monthly / Annual Gym Membership",
                "One-on-One Personal Training",
                "Fat Loss & Conditioning Program",
                "Strength & Muscle Building",
                "Fitness Assessment & Diet Guidance",
              ]}
              theme="carbon"
            />
          </div>
        </div>
      </section>

      <footer className="border-t border-white/10 py-8 text-center text-xs text-zinc-500">
        <p>Reps Fitness · Ramdaspeth · Nagpur, Maharashtra</p>
      </footer>
    </div>
  );
}
