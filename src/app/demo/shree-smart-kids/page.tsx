import type { Metadata } from "next";
import {
  ArrowUpRight,
  Award,
  BookOpen,
  Clock,
  GraduationCap,
  Heart,
  MapPin,
  Phone,
  Sparkles,
  Star,
} from "lucide-react";
import { DemoInquiryForm } from "@/components/demo/DemoInquiryForm";

export const metadata: Metadata = {
  title: "Shree Smart Kids Coaching Classes | Phonics & Early Learning in Baner, Pune",
  description:
    "Shree Smart Kids Coaching Classes (The Phonics Nest) in Baner, Pune specializes in structured phonics, reading fluency, spelling mastery, and individualized early learning.",
};

const PROGRAMS = [
  {
    code: "01",
    title: "Structured Synthetic Phonics",
    description:
      "Step-by-step sound-to-letter mastery helping young learners decode new words independently rather than memorizing by sight.",
  },
  {
    code: "02",
    title: "Reading Fluency & Comprehension",
    description:
      "Guided reading sessions that build natural pace, expression, and clear understanding of age-appropriate stories.",
  },
  {
    code: "03",
    title: "Spelling & Phonetic Breakdown",
    description:
      "Practical blending and segmenting rules that empower children to spell unfamiliar words with accuracy and confidence.",
  },
  {
    code: "04",
    title: "Pronunciation & Clear Articulation",
    description:
      "Focused sound drills and spoken practice to sharpen clarity, listening precision, and classroom speaking confidence.",
  },
  {
    code: "05",
    title: "Early Writing Foundations",
    description:
      "Transitioning smoothly from spoken sounds to neat word formation, simple sentence building, and dictation practice.",
  },
  {
    code: "06",
    title: "Individualized Skill Support",
    description:
      "Small-batch pacing tailored around each child's comfort level so every student progresses without feeling rushed.",
  },
];

const PARENT_REASONS = [
  {
    icon: Heart,
    title: "Patient, Child-Friendly Faculty",
    detail:
      "Parents consistently highlight warm, approachable guidance that makes young learners excited to attend every session.",
  },
  {
    icon: BookOpen,
    title: "Step-by-Step Phonetics Curriculum",
    detail:
      "A clear, structured methodology designed to deliver noticeable improvement in reading speed and pronunciation.",
  },
  {
    icon: Award,
    title: "Personalized Student Attention",
    detail:
      "Close monitoring of each child's phonetic grasp ensures foundational gaps are resolved early.",
  },
  {
    icon: Clock,
    title: "Convenient Baner Weekday Batches",
    detail:
      "Consistent Monday to Friday schedule (9:30 AM – 8:00 PM) right off Pashan Highway Side Road opposite the Audi Showroom.",
  },
];

const PARENT_REVIEWS = [
  {
    theme: "Reading & Pronunciation Growth",
    quote:
      "Parents notice clear improvement in how confidently children decode words, read aloud, and pronounce tricky sounds.",
    source: "Verified Justdial & Magicpin Feedback",
  },
  {
    theme: "Patient Teaching Approach",
    quote:
      "Faculty members are praised for being approachable, encouraging, and attentive to young students' individual learning speeds.",
    source: "Baner Parent Review Summary",
  },
  {
    theme: "Strong Parent Trust",
    quote:
      "Maintains a 4.8 to 4.9 out of 5 rating across 88+ local parent reviews in Baner and Sus Gaon.",
    source: "Magicpin Rating Benchmark",
  },
];

const MAPS_URL =
  "https://www.google.com/maps/search/?api=1&query=Shree+Smart+Kids+Coaching+Classes+Baner+Pune";

export default function ShreeSmartKidsPage() {
  return (
    <div
      className="min-h-screen bg-[#FFFDF8] text-[#1E293B] antialiased selection:bg-[#D97706] selection:text-white"
      style={{ fontFamily: "var(--font-demo-jakarta), sans-serif" }}
    >
      {/* Navigation */}
      <header className="sticky top-0 z-40 border-b border-[#EDE4D0] bg-[#FFFDF8]/95 backdrop-blur-md">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4 md:px-10">
          <a href="#top" className="flex items-center gap-3">
            <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#1E293B] text-[#FBBF24]">
              <GraduationCap className="h-5 w-5" />
            </span>
            <div className="leading-tight">
              <span className="block text-base font-bold tracking-tight text-[#1E293B] sm:text-lg">
                Shree Smart Kids
              </span>
              <span className="text-[11px] font-medium text-[#64748B]">
                Phonics &amp; Coaching · Baner, Pune
              </span>
            </div>
          </a>

          <nav className="hidden items-center gap-7 text-xs font-semibold uppercase tracking-[0.14em] text-[#475569] md:flex">
            <a href="#about" className="hover:text-[#1E293B] transition-colors">
              About
            </a>
            <a href="#services" className="hover:text-[#1E293B] transition-colors">
              Programs
            </a>
            <a href="#why-us" className="hover:text-[#1E293B] transition-colors">
              Why Us
            </a>
            <a href="#reviews" className="hover:text-[#1E293B] transition-colors">
              Reviews
            </a>
            <a href="#contact" className="hover:text-[#1E293B] transition-colors">
              Enroll
            </a>
          </nav>

          <a
            href="tel:+919579657701"
            className="inline-flex items-center gap-2 rounded-full bg-[#1E293B] px-4 py-2.5 text-xs font-semibold text-white transition-colors hover:bg-[#D97706]"
          >
            <Phone className="h-3.5 w-3.5" />
            <span>+91 95796 57701</span>
          </a>
        </div>
      </header>

      {/* Hero Section */}
      <section id="top" className="border-b border-[#EDE4D0] bg-gradient-to-b from-[#FEF7E6] to-[#FFFDF8] pt-14 pb-20 md:pt-24 md:pb-28">
        <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-12 px-6 md:px-10 lg:grid-cols-12">
          <div className="lg:col-span-7 space-y-6">
            <div className="inline-flex items-center gap-2.5 rounded-full border border-[#E7DEC8] bg-white px-4 py-1.5 text-xs font-semibold text-[#1E293B]">
              <Star className="h-3.5 w-3.5 fill-[#D97706] text-[#D97706]" />
              <span>4.8 Rating · 88+ Parent Reviews · Baner &amp; Sus Gaon</span>
            </div>

            <h1 className="text-4xl font-extrabold leading-[1.06] tracking-tight text-[#1E293B] sm:text-5xl lg:text-6xl">
              Building Confident Young Readers Through Structured Phonics.
            </h1>

            <p className="max-w-xl text-base leading-relaxed text-[#475569] md:text-lg">
              Shree Smart Kids Coaching Classes (The Phonics Nest) in Baner, Pune
              equips children with clear phonetic foundations, accurate spelling,
              and joyful reading fluency.
            </p>

            <div className="flex flex-wrap items-center gap-4 pt-2">
              <a
                href="#contact"
                className="inline-flex items-center gap-2 rounded-full bg-[#1E293B] px-7 py-3.5 text-sm font-semibold text-white transition-colors hover:bg-[#D97706]"
              >
                <span>Book a Demo Session</span>
                <ArrowUpRight className="h-4 w-4" />
              </a>
              <a
                href="tel:+919579657701"
                className="inline-flex items-center gap-2 rounded-full border border-[#D8CBB0] bg-white px-7 py-3.5 text-sm font-semibold text-[#1E293B] transition-colors hover:border-[#1E293B]"
              >
                <Phone className="h-4 w-4 text-[#D97706]" />
                <span>Call +91 95796 57701</span>
              </a>
            </div>
          </div>

          {/* Learning Milestones Card */}
          <div className="lg:col-span-5">
            <div className="rounded-3xl border border-[#E7DEC8] bg-white p-8 shadow-lg shadow-[#1E293B]/5">
              <div className="mb-6 flex items-center justify-between border-b border-[#F3ECDC] pb-5">
                <div>
                  <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#D97706]">
                    Learning Progression
                  </p>
                  <p className="mt-1 text-xl font-bold text-[#1E293B]">
                    The Phonics Nest Method
                  </p>
                </div>
                <Sparkles className="h-6 w-6 text-[#D97706]" />
              </div>

              <div className="space-y-3.5 text-sm">
                {[
                  { stage: "Stage 01 · Sound Awareness", note: "Letter-sound mapping" },
                  { stage: "Stage 02 · Blending & Decoding", note: "Independent word reading" },
                  { stage: "Stage 03 · Spelling Rules", note: "Phonetic breakdown" },
                  { stage: "Stage 04 · Fluent Expression", note: "Story reading & dictation" },
                ].map((item) => (
                  <div
                    key={item.stage}
                    className="flex items-center justify-between rounded-xl bg-[#FFFDF8] border border-[#EFE6D2] px-4 py-3.5"
                  >
                    <span className="font-semibold text-[#1E293B]">
                      {item.stage}
                    </span>
                    <span className="text-xs font-medium text-[#B45309]">
                      {item.note}
                    </span>
                  </div>
                ))}
              </div>

              <div className="mt-6 grid grid-cols-3 gap-4 border-t border-[#F3ECDC] pt-6">
                <div>
                  <p className="text-2xl font-bold text-[#1E293B]">4.8</p>
                  <p className="text-[11px] uppercase tracking-wider text-[#64748B]">
                    Rating
                  </p>
                </div>
                <div>
                  <p className="text-2xl font-bold text-[#1E293B]">88+</p>
                  <p className="text-[11px] uppercase tracking-wider text-[#64748B]">
                    Reviews
                  </p>
                </div>
                <div>
                  <p className="text-2xl font-bold text-[#1E293B]">Mon–Fri</p>
                  <p className="text-[11px] uppercase tracking-wider text-[#64748B]">
                    9:30–8 PM
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="border-b border-[#EDE4D0] py-20 md:py-28">
        <div className="mx-auto grid max-w-7xl grid-cols-1 gap-12 px-6 md:px-10 lg:grid-cols-12">
          <div className="lg:col-span-5 space-y-4">
            <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#D97706]">
              About the Center
            </p>
            <h2 className="text-3xl font-bold tracking-tight text-[#1E293B] md:text-4xl">
              Strong Language Foundations Start Early.
            </h2>
          </div>

          <div className="lg:col-span-7 space-y-5 text-[#475569] leading-relaxed">
            <p className="text-base md:text-lg text-[#334155]">
              Conveniently situated at A-Wing on Pashan Highway Side Road
              opposite the Audi Showroom in Baner, Pune, Shree Smart Kids Coaching
              Classes creates an encouraging classroom atmosphere where young
              learners master reading without rote memorization.
            </p>
            <p className="text-base">
              With attentive mentoring and a step-by-step phonetics curriculum,
              children develop lasting confidence in pronunciation, spelling,
              comprehension, and classroom communication.
            </p>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section id="services" className="border-b border-[#EDE4D0] bg-white py-20 md:py-28">
        <div className="mx-auto max-w-7xl px-6 md:px-10">
          <div className="mb-14 flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#D97706]">
                Programs Offered
              </p>
              <h2 className="mt-2 text-3xl font-bold tracking-tight text-[#1E293B] md:text-4xl">
                Interactive Phonics & Early Skill Tracks
              </h2>
            </div>
            <p className="max-w-md text-sm text-[#475569]">
              Thoughtfully paced sessions tailored for young learners across
              Baner, Pashan, and Sus Gaon.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {PROGRAMS.map((program) => (
              <div
                key={program.code}
                className="rounded-2xl border border-[#EDE4D0] bg-[#FFFDF8] p-7 transition-colors hover:border-[#D97706]"
              >
                <span
                  className="text-xs font-semibold tracking-[0.18em] text-[#D97706]"
                  style={{ fontFamily: "var(--font-demo-mono), monospace" }}
                >
                  {program.code}
                </span>
                <h3 className="mt-4 text-lg font-bold text-[#1E293B]">
                  {program.title}
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-[#475569]">
                  {program.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section id="why-us" className="border-b border-[#EDE4D0] py-20 md:py-28">
        <div className="mx-auto max-w-7xl px-6 md:px-10">
          <div className="mb-14 max-w-2xl">
            <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#D97706]">
              Why Parents Trust Us
            </p>
            <h2 className="mt-2 text-3xl font-bold tracking-tight text-[#1E293B] md:text-4xl">
              Patience, Structure, and Visible Progress.
            </h2>
          </div>

          <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
            {PARENT_REASONS.map((item) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.title}
                  className="flex gap-5 rounded-2xl border border-[#EDE4D0] bg-white p-7"
                >
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-[#FEF3C7] text-[#B45309]">
                    <Icon className="h-5 w-5" />
                  </div>
                  <div>
                    <h3 className="text-lg font-bold text-[#1E293B]">
                      {item.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-[#475569]">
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
      <section id="reviews" className="border-b border-[#EDE4D0] bg-[#1E293B] py-20 text-white md:py-28">
        <div className="mx-auto max-w-7xl px-6 md:px-10">
          <div className="mb-14 flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#FBBF24]">
                Parent Feedback
              </p>
              <h2 className="mt-2 text-3xl font-bold tracking-tight text-white md:text-4xl">
                4.8 / 5.0 Rated Across 88+ Parent Reviews
              </h2>
            </div>

            <div className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/10 px-5 py-2.5 text-sm font-semibold">
              <Star className="h-4 w-4 fill-[#FBBF24] text-[#FBBF24]" />
              <span>Top-Rated Phonics Coaching in Baner</span>
            </div>
          </div>

          <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
            {PARENT_REVIEWS.map((review) => (
              <div
                key={review.theme}
                className="flex flex-col justify-between rounded-2xl border border-white/10 bg-[#273549] p-7"
              >
                <div>
                  <span className="text-xs font-bold uppercase tracking-wider text-[#FBBF24]">
                    {review.theme}
                  </span>
                  <p className="mt-4 text-sm leading-relaxed text-slate-200">
                    &ldquo;{review.quote}&rdquo;
                  </p>
                </div>
                <p className="mt-6 border-t border-white/10 pt-4 text-xs text-slate-400">
                  {review.source}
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
            <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#D97706]">
              Admissions &amp; Trial Classes
            </p>
            <h2 className="text-3xl font-bold tracking-tight text-[#1E293B] md:text-4xl">
              Connect With Shree Smart Kids in Baner
            </h2>
            <p className="text-sm leading-relaxed text-[#475569]">
              Call or submit an inquiry to check age-group batch availability,
              timings, and trial assessment sessions.
            </p>

            <div className="space-y-4 pt-2">
              <div className="flex items-start gap-3.5">
                <MapPin className="mt-0.5 h-5 w-5 shrink-0 text-[#D97706]" />
                <div>
                  <p className="text-xs font-bold uppercase tracking-wider text-[#64748B]">
                    Center Address
                  </p>
                  <p className="mt-1 text-sm font-medium text-[#1E293B]">
                    A-Wing, Pashan Highway Side Road, Opposite Audi Showroom,
                    Baner / Sus Gaon, Pune, Maharashtra 411069
                  </p>
                  <a
                    href={MAPS_URL}
                    target="_blank"
                    rel="noreferrer"
                    className="mt-1.5 inline-flex items-center gap-1 text-xs font-semibold text-[#D97706] hover:underline"
                  >
                    <span>Open in Google Maps</span>
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-3.5">
                <Phone className="mt-0.5 h-5 w-5 shrink-0 text-[#D97706]" />
                <div>
                  <p className="text-xs font-bold uppercase tracking-wider text-[#64748B]">
                    Phone
                  </p>
                  <a
                    href="tel:+919579657701"
                    className="mt-1 block text-base font-bold text-[#1E293B] hover:text-[#D97706]"
                  >
                    +91 95796 57701
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-3.5">
                <Clock className="mt-0.5 h-5 w-5 shrink-0 text-[#D97706]" />
                <div>
                  <p className="text-xs font-bold uppercase tracking-wider text-[#64748B]">
                    Schedule &amp; Social
                  </p>
                  <p className="mt-1 text-sm text-[#1E293B]">
                    Monday – Friday · 9:30 AM – 8:00 PM (Sat &amp; Sun Closed)
                  </p>
                  <a
                    href="https://www.instagram.com/the_phonicsnest_pune"
                    target="_blank"
                    rel="noreferrer"
                    className="mt-1 inline-block text-xs font-semibold text-[#D97706] underline underline-offset-4"
                  >
                    Instagram: @the_phonicsnest_pune
                  </a>
                </div>
              </div>
            </div>
          </div>

          <div className="lg:col-span-7">
            <DemoInquiryForm
              businessName="Shree Smart Kids Coaching Classes"
              phone="+91 95796 57701"
              submitLabel="Request Trial Class Details"
              serviceOptions={[
                "Structured Synthetic Phonics",
                "Reading Fluency & Comprehension",
                "Spelling & Phonetic Breakdown",
                "Pronunciation & Early Writing Support",
              ]}
              theme="ivory"
            />
          </div>
        </div>
      </section>

      <footer className="border-t border-[#EDE4D0] bg-[#FEF7E6] py-8">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-3 px-6 text-xs text-[#64748B] sm:flex-row md:px-10">
          <span>Shree Smart Kids Coaching Classes · Baner, Pune, Maharashtra</span>
          <span>Design Preview Prepared by Asenra</span>
        </div>
      </footer>
    </div>
  );
}
