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
  title: "Being Fit Fitness | Multi-Floor Unisex Gym in Basaveshwar Nagar, Bengaluru",
  description:
    "Being Fit Fitness is a three-floor unisex gym in Basaveshwar Nagar, Bengaluru offering strength training, CrossFit, aerobics, and personal coaching.",
};

const SERVICES = [
  {
    code: "01",
    title: "Strength & Plate-Loaded Training",
    description:
      "Dedicated strength floors equipped with plate-loaded machines, heavy-duty squat racks, benches, and structured progressive overload zones.",
  },
  {
    code: "02",
    title: "Free Weights & Hypertrophy Zone",
    description:
      "Full dumbbell runs, Olympic barbells, and cable stations engineered for muscle building, functional power, and balanced physique development.",
  },
  {
    code: "03",
    title: "CrossFit & Functional Conditioning",
    description:
      "High-output metabolic conditioning, kettlebell circuits, sled work, and agility drills designed to build stamina and athletic mobility.",
  },
  {
    code: "04",
    title: "Aerobics & Group Endurance",
    description:
      "Energetic group aerobics and fat-burn sessions calibrated for cardiovascular endurance, rhythm, and sustainable calorie expenditure.",
  },
  {
    code: "05",
    title: "One-on-One Personal Training",
    description:
      "Structured coaching from dedicated floor trainers focused on safe lifting mechanics, form correction, and measurable weekly milestones.",
  },
  {
    code: "06",
    title: "Customized Nutrition & Diet Support",
    description:
      "Practical Indian meal plans and macro guidance paired with your training split to support fat loss, lean gain, or athletic performance.",
  },
];

const DIFFERENTIATORS = [
  {
    icon: Dumbbell,
    title: "Three Dedicated Training Floors",
    detail:
      "Expansive multi-floor layout separating cardio, free weights, and functional training so members have room to move and lift.",
  },
  {
    icon: Users,
    title: "Committed Floor Coaches",
    detail:
      "Hands-on guidance from experienced trainers including Vijay, Santosh, and Rajendran who keep form sharp and sessions accountable.",
  },
  {
    icon: Clock,
    title: "5:00 AM to 10:00 PM Schedule",
    detail:
      "Open Monday through Saturday from 5:00 AM to 10:00 PM plus Sunday morning sessions from 7:00 AM to 12:00 PM.",
  },
  {
    icon: ShieldCheck,
    title: "4.5-Star Basaveshwar Nagar Reputation",
    detail:
      "Trusted by 130+ local reviewers across Justdial and Magicpin for clean workout zones, diverse equipment, and steady support.",
  },
];

const REVIEW_HIGHLIGHTS = [
  {
    category: "Coaching & Personal Attention",
    quote:
      "Members consistently commend trainers Vijay, Santosh, and Rajendran for motivating guidance, attentive form checks, and practical workout plans.",
    source: "Magicpin Member Feedback Summary",
  },
  {
    category: "Multi-Floor Equipment Range",
    quote:
      "Reviewers highlight the spacious three-floor layout, clean training environment, and broad selection of plate-loaded machines and free weights.",
    source: "Justdial & Local Fitness Reviews",
  },
  {
    category: "Consistent Local Rating",
    quote:
      "Rated 4.5 out of 5 across 130+ local reviews in Basaveshwar Nagar for dependable unisex facilities and early-morning accessibility.",
    source: "Verified Directory Benchmark",
  },
];

const MAPS_URL =
  "https://www.google.com/maps/search/?api=1&query=Being+Fit+Fitness+333+3rd+Cross+Rd+Basaveshwar+Nagar+Bengaluru";

export default function BeingFitFitnessPage() {
  return (
    <div
      className="min-h-screen bg-[#090A0C] text-zinc-100 antialiased selection:bg-[#FF5A1F] selection:text-white"
      style={{ fontFamily: "var(--font-demo-sans), sans-serif" }}
    >
      {/* Top Bar */}
      <header className="sticky top-0 z-40 border-b border-white/10 bg-[#090A0C]/90 backdrop-blur-md">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4 md:px-10">
          <a href="#top" className="flex flex-col">
            <span
              className="text-xl font-bold uppercase tracking-wider text-white"
              style={{ fontFamily: "var(--font-demo-display), sans-serif" }}
            >
              Being Fit Fitness
            </span>
            <span
              className="text-[10px] uppercase tracking-[0.22em] text-zinc-400"
              style={{ fontFamily: "var(--font-demo-mono), monospace" }}
            >
              Basaveshwar Nagar · Bengaluru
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
              Contact
            </a>
          </nav>

          <a
            href="tel:+919090797936"
            className="inline-flex items-center gap-2 rounded-xl bg-[#FF5A1F] px-4 py-2.5 text-xs font-bold uppercase tracking-wider text-white hover:bg-[#FF7340] transition-colors"
          >
            <Phone className="h-3.5 w-3.5" />
            <span>+91 90907 97936</span>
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
              <span>4.5 / 5 Rating · 130+ Reviews · 3-Floor Unisex Gym</span>
            </div>

            <h1
              className="text-4xl font-bold uppercase leading-[1.02] tracking-tight text-white sm:text-6xl"
              style={{ fontFamily: "var(--font-demo-display), sans-serif" }}
            >
              Built For Serious Strength In{" "}
              <span className="text-[#FF5A1F]">Basaveshwar Nagar.</span>
            </h1>

            <p className="mt-6 max-w-2xl text-base leading-relaxed text-zinc-300 sm:text-lg">
              Being Fit Fitness delivers three expansive floors of plate-loaded strength
              machines, free weights, CrossFit conditioning, aerobics, and personal coaching
              from 5:00 AM daily in Shakthi Ganapathi Nagar, Bengaluru.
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
                href="tel:+919090797936"
                className="inline-flex items-center gap-2 rounded-xl border border-white/20 bg-white/5 px-6 py-3.5 text-sm font-semibold text-white hover:bg-white/10 transition-colors"
              >
                <Phone className="h-4 w-4 text-[#FF5A1F]" />
                <span>Call +91 90907 97936</span>
              </a>
            </div>

            <div className="mt-12 grid grid-cols-3 gap-6 border-t border-white/10 pt-8 max-w-xl">
              <div>
                <p
                  className="text-2xl font-bold text-white sm:text-3xl"
                  style={{ fontFamily: "var(--font-demo-display), sans-serif" }}
                >
                  3 Floors
                </p>
                <p className="mt-1 text-xs uppercase tracking-wider text-zinc-400">
                  Dedicated Training Zones
                </p>
              </div>
              <div>
                <p
                  className="text-2xl font-bold text-white sm:text-3xl"
                  style={{ fontFamily: "var(--font-demo-display), sans-serif" }}
                >
                  5 AM
                </p>
                <p className="mt-1 text-xs uppercase tracking-wider text-zinc-400">
                  Mon–Sat Opening Hour
                </p>
              </div>
              <div>
                <p
                  className="text-2xl font-bold text-white sm:text-3xl"
                  style={{ fontFamily: "var(--font-demo-display), sans-serif" }}
                >
                  4.5 / 5
                </p>
                <p className="mt-1 text-xs uppercase tracking-wider text-zinc-400">
                  130+ Local Reviews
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
                    Floor Architecture
                  </p>
                  <h2
                    className="mt-1 text-xl font-bold text-white"
                    style={{ fontFamily: "var(--font-demo-display), sans-serif" }}
                  >
                    Training Disciplines
                  </h2>
                </div>
                <Flame className="h-6 w-6 text-[#FF5A1F]" />
              </div>

              <div className="mt-6 space-y-4">
                {[
                  {
                    icon: Dumbbell,
                    label: "Strength & Free Weights",
                    meta: "Plate-Loaded + Olympic Racks",
                  },
                  {
                    icon: Zap,
                    label: "CrossFit & Functional",
                    meta: "Metabolic Conditioning",
                  },
                  {
                    icon: HeartPulse,
                    label: "Aerobics & Cardio",
                    meta: "Fat Loss & Stamina",
                  },
                  {
                    icon: Target,
                    label: "Personal Coaching",
                    meta: "Workout + Diet Guidance",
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
                        Active
                      </span>
                    </div>
                  );
                })}
              </div>

              <div className="mt-6 rounded-2xl border border-[#FF5A1F]/25 bg-[#FF5A1F]/10 p-4 text-xs text-zinc-200 leading-relaxed">
                Location: #333, 3rd Cross Road, 4th Block, Shakthi Ganapathi Nagar,
                Basaveshwar Nagar, Bengaluru 560079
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
              Three Floors Built Around Consistent Progression.
            </h2>
          </div>

          <div className="lg:col-span-7 space-y-5 text-base leading-relaxed text-zinc-300">
            <p>
              Located at 3rd Cross Road in 4th Block, Shakthi Ganapathi Nagar, Being Fit
              Fitness serves working professionals, students, and strength athletes across
              Basaveshwar Nagar with a structured, unisex training environment.
            </p>
            <p>
              Instead of cramming cardio, free weights, and functional turf into one room,
              the gym spans three dedicated floors. Whether you train at 5:00 AM before
              your commute or wind down after work until 10:00 PM, experienced trainers like
              Vijay, Santosh, and Rajendran help keep your technique, split, and nutrition on
              track.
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
              Everything Needed For Strength, Fat Loss & Conditioning.
            </h2>
          </div>

          <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {SERVICES.map((service) => (
              <div
                key={service.code}
                className="rounded-2xl border border-white/10 bg-[#121419] p-7 transition-colors hover:border-[#FF5A1F]/45"
              >
                <span
                  className="text-xs font-semibold text-[#FF5A1F]"
                  style={{ fontFamily: "var(--font-demo-mono), monospace" }}
                >
                  /{service.code}
                </span>
                <h3
                  className="mt-3 text-xl font-bold text-white"
                  style={{ fontFamily: "var(--font-demo-display), sans-serif" }}
                >
                  {service.title}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-zinc-400">
                  {service.description}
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
              Why Members Stay
            </p>
            <h2
              className="mt-3 text-3xl font-bold uppercase tracking-tight text-white sm:text-4xl"
              style={{ fontFamily: "var(--font-demo-display), sans-serif" }}
            >
              Space, Equipment & Coaching Without Guesswork.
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
                4.5 Stars Across 130+ Local Reviews.
              </h2>
            </div>
            <div className="inline-flex items-center gap-2 rounded-xl border border-white/15 bg-[#121419] px-4 py-2.5 text-sm font-semibold text-white">
              <Star className="h-4 w-4 fill-[#FF5A1F] text-[#FF5A1F]" />
              <span>Verified Justdial & Magicpin Listings</span>
            </div>
          </div>

          <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-3">
            {REVIEW_HIGHLIGHTS.map((review) => (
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
              Start Your Walk-In Trial In Basaveshwar Nagar.
            </h2>
            <p className="text-sm leading-relaxed text-zinc-400">
              Drop by for a guided tour of all three floors or call the front desk to check
              membership plans, personal training slots, and morning batch availability.
            </p>

            <div className="space-y-4 pt-2">
              <div className="flex items-start gap-3.5 rounded-2xl border border-white/10 bg-[#121419] p-4">
                <MapPin className="mt-0.5 h-5 w-5 shrink-0 text-[#FF5A1F]" />
                <div className="text-sm text-zinc-300">
                  <p className="font-semibold text-white">Gym Address</p>
                  <p className="mt-1 leading-relaxed text-zinc-400">
                    #333, 3rd Cross Road, 4th Block, Shakthi Ganapathi Nagar, Basaveshwar
                    Nagar, Bengaluru, Karnataka 560079
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3.5 rounded-2xl border border-white/10 bg-[#121419] p-4">
                <Clock className="mt-0.5 h-5 w-5 shrink-0 text-[#FF5A1F]" />
                <div className="text-sm text-zinc-300">
                  <p className="font-semibold text-white">Operating Hours</p>
                  <p className="mt-1 text-zinc-400">Mon – Sat: 5:00 AM – 10:00 PM</p>
                  <p className="text-zinc-400">Sunday: 7:00 AM – 12:00 PM</p>
                </div>
              </div>

              <div className="flex flex-wrap gap-3 pt-2">
                <a
                  href="tel:+919090797936"
                  className="inline-flex items-center gap-2 rounded-xl bg-white px-5 py-3 text-xs font-bold uppercase tracking-wider text-[#090A0C] hover:bg-zinc-200 transition-colors"
                >
                  <Phone className="h-4 w-4" />
                  <span>+91 90907 97936</span>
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
              businessName="Being Fit Fitness"
              phone="+91 90907 97936"
              submitLabel="Request Trial & Membership Info"
              serviceOptions={[
                "Strength & General Membership",
                "One-on-One Personal Training",
                "CrossFit & Conditioning",
                "Aerobics & Fat Loss Program",
              ]}
              theme="carbon"
            />
          </div>
        </div>
      </section>

      <footer className="border-t border-white/10 py-8 text-center text-xs text-zinc-500">
        <p>Being Fit Fitness · Basaveshwar Nagar, Bengaluru, Karnataka 560079</p>
      </footer>
    </div>
  );
}
