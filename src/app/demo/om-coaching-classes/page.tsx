import type { Metadata } from "next";
import {
  ArrowUpRight,
  Award,
  BookOpenCheck,
  Calculator,
  CheckCircle2,
  ClipboardCheck,
  Clock,
  GraduationCap,
  MapPin,
  Phone,
  Star,
  Target,
} from "lucide-react";
import { DemoInquiryForm } from "@/components/demo/DemoInquiryForm";

export const metadata: Metadata = {
  title:
    "Om Coaching Classes | School Tuitions & Board Exam Preparation in Scheme No. 51, Indore",
  description:
    "Om Coaching Classes at Avantika Nagar, Scheme No. 51, Indore offers structured school tuitions, board exam coaching, regular assessments, and personal mentorship.",
};

const PROGRAMS = [
  {
    code: "01",
    title: "Middle & High School Foundation",
    description:
      "Strong conceptual groundwork in core subjects for school students building daily study discipline and exam confidence.",
  },
  {
    code: "02",
    title: "Class 10 & 12 Board Preparation",
    description:
      "Focused syllabus completion, structured answer-writing practice, and previous-year board paper drills for CBSE and MP Board students.",
  },
  {
    code: "03",
    title: "Mathematics & Science Coaching",
    description:
      "Step-by-step problem solving in algebra, geometry, physics, chemistry, and biology with clear visual explanations.",
  },
  {
    code: "04",
    title: "Weekly Tests & Performance Audits",
    description:
      "Regular topic-wise assessments and score reviews so students spot weak chapters well ahead of school term exams.",
  },
  {
    code: "05",
    title: "Dedicated Doubt-Clearing Sessions",
    description:
      "Approachable faculty support ensuring every student resolves conceptual gaps without hesitation.",
  },
  {
    code: "06",
    title: "Small-Batch Academic Mentorship",
    description:
      "Focused classroom batch sizes with consistent attendance tracking and direct parent progress updates.",
  },
];

const DIFFERENTIATORS = [
  {
    icon: Award,
    title: "4.9-Star Student & Parent Trust",
    detail:
      "Rated 4.9 out of 5 across 439 Justdial reviews and 94 Magicpin ratings for reliable academic guidance in Scheme No. 51.",
  },
  {
    icon: BookOpenCheck,
    title: "Concept-First Teaching Method",
    detail:
      "Lessons focus on understanding fundamentals clearly rather than rote memorization, helping students handle tricky exam questions.",
  },
  {
    icon: ClipboardCheck,
    title: "Disciplined Testing Cadence",
    detail:
      "Scheduled unit tests, revision cycles, and answer-sheet feedback keep students exam-ready throughout the academic year.",
  },
  {
    icon: Target,
    title: "Accessible Neighbourhood Location",
    detail:
      "Conveniently situated at 1282, Avantika Nagar in Scheme No. 51 with daily operating availability Monday through Sunday.",
  },
];

const STUDENT_REVIEWS = [
  {
    category: "Faculty Support & Clarity",
    quote:
      "Students and parents in Scheme No. 51 consistently rate Om Coaching Classes highly for patient teaching and clear subject explanations.",
    source: "Justdial Student Review Summary",
  },
  {
    category: "Board & School Results",
    quote:
      "Reviewers appreciate the structured classroom discipline, regular test series, and consistent personal attention across batches.",
    source: "Indore Parent Feedback",
  },
  {
    category: "439+ Positive Local Reviews",
    quote:
      "Maintains a 4.9 out of 5 score across 439 Justdial reviews and 94 Magicpin ratings in Avantika Nagar, Indore.",
    source: "Verified Directory Benchmark",
  },
];

const MAPS_URL =
  "https://www.google.com/maps/search/?api=1&query=Om+Coaching+Classes+1282+Avantika+Nagar+Scheme+No+51+Indore";

export default function OmCoachingClassesPage() {
  return (
    <div
      className="min-h-screen bg-[#FFFDF8] text-[#1E293B] antialiased selection:bg-[#D97706] selection:text-white"
      style={{ fontFamily: "var(--font-demo-jakarta), sans-serif" }}
    >
      {/* Header */}
      <header className="sticky top-0 z-40 border-b border-[#E7DEC8] bg-[#FFFDF8]/92 backdrop-blur-md">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4 md:px-10">
          <a href="#top" className="flex flex-col">
            <span
              className="text-2xl font-semibold tracking-tight text-[#1E293B]"
              style={{ fontFamily: "var(--font-demo-serif), serif" }}
            >
              Om Coaching Classes
            </span>
            <span
              className="text-[10px] uppercase tracking-[0.22em] text-[#B45309]"
              style={{ fontFamily: "var(--font-demo-mono), monospace" }}
            >
              Scheme No. 51 · Avantika Nagar · Indore
            </span>
          </a>

          <nav className="hidden items-center gap-8 text-xs font-semibold uppercase tracking-[0.15em] text-[#475569] md:flex">
            <a href="#about" className="hover:text-[#1E293B] transition-colors">
              About
            </a>
            <a href="#services" className="hover:text-[#1E293B] transition-colors">
              Courses
            </a>
            <a href="#why-us" className="hover:text-[#1E293B] transition-colors">
              Why Us
            </a>
            <a href="#reviews" className="hover:text-[#1E293B] transition-colors">
              Reviews
            </a>
            <a href="#contact" className="hover:text-[#1E293B] transition-colors">
              Admissions
            </a>
          </nav>

          <a
            href="tel:+917000920972"
            className="inline-flex items-center gap-2 rounded-xl bg-[#1E293B] px-4 py-2.5 text-xs font-semibold text-white hover:bg-[#D97706] transition-colors"
          >
            <Phone className="h-3.5 w-3.5" />
            <span>+91 70009 20972</span>
          </a>
        </div>
      </header>

      {/* Hero Section */}
      <section id="top" className="relative overflow-hidden border-b border-[#E7DEC8]">
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_top_right,_rgba(217,119,6,0.12),_transparent_52%)]" />
        <div className="mx-auto grid max-w-7xl grid-cols-1 gap-12 px-6 py-20 md:px-10 lg:grid-cols-12 lg:py-28">
          <div className="lg:col-span-7 flex flex-col justify-center">
            <div className="mb-6 inline-flex w-fit items-center gap-2.5 rounded-full border border-[#E2D6BC] bg-white px-4 py-1.5 text-xs font-medium text-[#475569]">
              <Star className="h-3.5 w-3.5 fill-[#D97706] text-[#D97706]" />
              <span>4.9 / 5 Rating · 439+ Justdial Reviews · Indore</span>
            </div>

            <h1
              className="text-4xl font-semibold leading-[1.06] tracking-tight text-[#1E293B] sm:text-6xl"
              style={{ fontFamily: "var(--font-demo-serif), serif" }}
            >
              Structured Academic Coaching Built For{" "}
              <span className="italic text-[#B45309]">Confident Results.</span>
            </h1>

            <p className="mt-6 max-w-2xl text-base leading-relaxed text-[#475569] sm:text-lg">
              Serving students in Avantika Nagar and Scheme No. 51, Indore, Om Coaching
              Classes combines clear conceptual instruction, regular practice tests, and
              personal academic mentorship across school and board classes.
            </p>

            <div className="mt-9 flex flex-wrap items-center gap-4">
              <a
                href="#contact"
                className="inline-flex items-center gap-2 rounded-xl bg-[#1E293B] px-7 py-3.5 text-sm font-semibold text-white hover:bg-[#D97706] transition-colors"
              >
                <span>Enquire About New Batches</span>
                <ArrowUpRight className="h-4 w-4" />
              </a>
              <a
                href="tel:+917000920972"
                className="inline-flex items-center gap-2 rounded-xl border border-[#E2D6BC] bg-white px-6 py-3.5 text-sm font-semibold text-[#1E293B] hover:bg-[#FEF3C7]/40 transition-colors"
              >
                <Phone className="h-4 w-4 text-[#D97706]" />
                <span>Call +91 70009 20972</span>
              </a>
            </div>

            <div className="mt-12 grid max-w-xl grid-cols-3 gap-6 border-t border-[#E7DEC8] pt-8">
              <div>
                <p
                  className="text-2xl font-semibold text-[#1E293B] sm:text-3xl"
                  style={{ fontFamily: "var(--font-demo-serif), serif" }}
                >
                  4.9 / 5
                </p>
                <p className="mt-1 text-xs uppercase tracking-wider text-[#64748B]">
                  Student Rating
                </p>
              </div>
              <div>
                <p
                  className="text-2xl font-semibold text-[#1E293B] sm:text-3xl"
                  style={{ fontFamily: "var(--font-demo-serif), serif" }}
                >
                  439+
                </p>
                <p className="mt-1 text-xs uppercase tracking-wider text-[#64748B]">
                  Justdial Reviews
                </p>
              </div>
              <div>
                <p
                  className="text-2xl font-semibold text-[#1E293B] sm:text-3xl"
                  style={{ fontFamily: "var(--font-demo-serif), serif" }}
                >
                  7 Days
                </p>
                <p className="mt-1 text-xs uppercase tracking-wider text-[#64748B]">
                  Open Daily
                </p>
              </div>
            </div>
          </div>

          <div className="lg:col-span-5 flex items-center">
            <div className="w-full rounded-3xl border border-[#E7DEC8] bg-white p-8 shadow-sm">
              <div className="flex items-center justify-between border-b border-[#F1EBD9] pb-5">
                <div>
                  <p
                    className="text-xs uppercase tracking-[0.2em] text-[#B45309]"
                    style={{ fontFamily: "var(--font-demo-mono), monospace" }}
                  >
                    Academic Framework
                  </p>
                  <h2
                    className="mt-1 text-xl font-semibold text-[#1E293B]"
                    style={{ fontFamily: "var(--font-demo-serif), serif" }}
                  >
                    Classroom Pillars
                  </h2>
                </div>
                <GraduationCap className="h-6 w-6 text-[#D97706]" />
              </div>

              <div className="mt-6 space-y-4">
                {[
                  {
                    icon: Calculator,
                    title: "School & Board Syllabus Mastery",
                    meta: "Structured chapter-by-chapter pacing",
                  },
                  {
                    icon: ClipboardCheck,
                    title: "Periodic Tests & Revision Cycles",
                    meta: "Score tracking & exam-pattern practice",
                  },
                  {
                    icon: CheckCircle2,
                    title: "Personal Doubt Resolution",
                    meta: "Direct faculty guidance for every learner",
                  },
                  {
                    icon: Clock,
                    title: "Flexible Batch Schedules",
                    meta: "Morning & evening slots in Scheme No. 51",
                  },
                ].map((item) => {
                  const Icon = item.icon;
                  return (
                    <div
                      key={item.title}
                      className="flex items-center gap-3.5 rounded-2xl border border-[#F1EBD9] bg-[#FFFDF8] px-4 py-3.5"
                    >
                      <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#D97706]/12 text-[#B45309]">
                        <Icon className="h-5 w-5" />
                      </div>
                      <div>
                        <p className="text-sm font-semibold text-[#1E293B]">{item.title}</p>
                        <p className="text-xs text-[#64748B]">{item.meta}</p>
                      </div>
                    </div>
                  );
                })}
              </div>

              <div className="mt-6 rounded-2xl border border-[#E7DEC8] bg-[#FEF7E8] p-4 text-xs leading-relaxed text-[#475569]">
                1282, Avantika Nagar, Scheme No. 51, Indore, Madhya Pradesh 452006
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="border-b border-[#E7DEC8] bg-white py-20 md:py-24">
        <div className="mx-auto grid max-w-7xl grid-cols-1 gap-12 px-6 md:px-10 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <p
              className="text-xs font-semibold uppercase tracking-[0.22em] text-[#B45309]"
              style={{ fontFamily: "var(--font-demo-mono), monospace" }}
            >
              About The Institute
            </p>
            <h2
              className="mt-3 text-3xl font-semibold tracking-tight text-[#1E293B] sm:text-4xl"
              style={{ fontFamily: "var(--font-demo-serif), serif" }}
            >
              Consistent Guidance For Indore Students & Families.
            </h2>
          </div>

          <div className="lg:col-span-7 space-y-5 text-base leading-relaxed text-[#475569]">
            <p>
              Located at 1282, Avantika Nagar in Scheme No. 51, Om Coaching Classes has
              built a long-standing reputation among Indore parents and students for
              attentive classroom teaching and steady academic outcomes.
            </p>
            <p>
              Rather than overcrowding lecture halls, batches stay structured around clear
              concept delivery, consistent homework follow-ups, weekly tests, and
              dedicated revision ahead of school and board examinations.
            </p>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section id="services" className="border-b border-[#E7DEC8] py-20 md:py-24">
        <div className="mx-auto max-w-7xl px-6 md:px-10">
          <div className="max-w-2xl">
            <p
              className="text-xs font-semibold uppercase tracking-[0.22em] text-[#B45309]"
              style={{ fontFamily: "var(--font-demo-mono), monospace" }}
            >
              Academic Programs
            </p>
            <h2
              className="mt-3 text-3xl font-semibold tracking-tight text-[#1E293B] sm:text-4xl"
              style={{ fontFamily: "var(--font-demo-serif), serif" }}
            >
              Focused Batches Across Grades, Subjects & Board Exams.
            </h2>
          </div>

          <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {PROGRAMS.map((program) => (
              <div
                key={program.code}
                className="rounded-2xl border border-[#E7DEC8] bg-white p-7 transition-colors hover:border-[#D97706]"
              >
                <span
                  className="text-xs font-semibold text-[#B45309]"
                  style={{ fontFamily: "var(--font-demo-mono), monospace" }}
                >
                  /{program.code}
                </span>
                <h3
                  className="mt-3 text-xl font-semibold text-[#1E293B]"
                  style={{ fontFamily: "var(--font-demo-serif), serif" }}
                >
                  {program.title}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-[#475569]">
                  {program.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section id="why-us" className="border-b border-[#E7DEC8] bg-white py-20 md:py-24">
        <div className="mx-auto max-w-7xl px-6 md:px-10">
          <div className="max-w-2xl">
            <p
              className="text-xs font-semibold uppercase tracking-[0.22em] text-[#B45309]"
              style={{ fontFamily: "var(--font-demo-mono), monospace" }}
            >
              Why Parents Trust Us
            </p>
            <h2
              className="mt-3 text-3xl font-semibold tracking-tight text-[#1E293B] sm:text-4xl"
              style={{ fontFamily: "var(--font-demo-serif), serif" }}
            >
              Disciplined Study Habits Backed By Approachable Faculty.
            </h2>
          </div>

          <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2">
            {DIFFERENTIATORS.map((item) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.title}
                  className="flex gap-5 rounded-2xl border border-[#E7DEC8] bg-[#FFFDF8] p-7"
                >
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-[#D97706]/12 text-[#B45309]">
                    <Icon className="h-6 w-6" />
                  </div>
                  <div>
                    <h3
                      className="text-lg font-semibold text-[#1E293B]"
                      style={{ fontFamily: "var(--font-demo-serif), serif" }}
                    >
                      {item.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-[#475569]">{item.detail}</p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Reviews Section */}
      <section id="reviews" className="border-b border-[#E7DEC8] py-20 md:py-24">
        <div className="mx-auto max-w-7xl px-6 md:px-10">
          <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
            <div>
              <p
                className="text-xs font-semibold uppercase tracking-[0.22em] text-[#B45309]"
                style={{ fontFamily: "var(--font-demo-mono), monospace" }}
              >
                Student & Parent Reviews
              </p>
              <h2
                className="mt-3 text-3xl font-semibold tracking-tight text-[#1E293B] sm:text-4xl"
                style={{ fontFamily: "var(--font-demo-serif), serif" }}
              >
                4.9 Stars Across 439+ Verified Indore Reviews.
              </h2>
            </div>
            <div className="inline-flex items-center gap-2 rounded-xl border border-[#E2D6BC] bg-white px-4 py-2.5 text-sm font-semibold text-[#1E293B]">
              <Star className="h-4 w-4 fill-[#D97706] text-[#D97706]" />
              <span>Verified Justdial & Magicpin Ratings</span>
            </div>
          </div>

          <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-3">
            {STUDENT_REVIEWS.map((review) => (
              <div
                key={review.category}
                className="flex flex-col justify-between rounded-2xl border border-[#E7DEC8] bg-white p-7"
              >
                <div>
                  <p
                    className="text-xs font-semibold uppercase tracking-wider text-[#B45309]"
                    style={{ fontFamily: "var(--font-demo-mono), monospace" }}
                  >
                    {review.category}
                  </p>
                  <p className="mt-4 text-sm leading-relaxed text-[#475569]">
                    &ldquo;{review.quote}&rdquo;
                  </p>
                </div>
                <p className="mt-6 border-t border-[#F1EBD9] pt-4 text-xs font-medium text-[#64748B]">
                  {review.source}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="bg-white py-20 md:py-24">
        <div className="mx-auto grid max-w-7xl grid-cols-1 gap-12 px-6 md:px-10 lg:grid-cols-12">
          <div className="lg:col-span-5 space-y-6">
            <p
              className="text-xs font-semibold uppercase tracking-[0.22em] text-[#B45309]"
              style={{ fontFamily: "var(--font-demo-mono), monospace" }}
            >
              Admissions & Batch Timings
            </p>
            <h2
              className="text-3xl font-semibold tracking-tight text-[#1E293B] sm:text-4xl"
              style={{ fontFamily: "var(--font-demo-serif), serif" }}
            >
              Visit Om Coaching Classes In Scheme No. 51.
            </h2>
            <p className="text-sm leading-relaxed text-[#475569]">
              Call ahead or send an admission inquiry to confirm current batch timings,
              subject combinations, and seat availability for the upcoming term.
            </p>

            <div className="space-y-4 pt-2">
              <div className="flex items-start gap-3.5 rounded-2xl border border-[#E7DEC8] bg-[#FFFDF8] p-4">
                <MapPin className="mt-0.5 h-5 w-5 shrink-0 text-[#D97706]" />
                <div className="text-sm">
                  <p className="font-semibold text-[#1E293B]">Institute Address</p>
                  <p className="mt-1 leading-relaxed text-[#475569]">
                    1282, Avantika Nagar, Scheme No. 51, Indore, Madhya Pradesh 452006
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3.5 rounded-2xl border border-[#E7DEC8] bg-[#FFFDF8] p-4">
                <Clock className="mt-0.5 h-5 w-5 shrink-0 text-[#D97706]" />
                <div className="text-sm">
                  <p className="font-semibold text-[#1E293B]">Schedule</p>
                  <p className="mt-1 text-[#475569]">
                    Open Monday through Sunday (Call for grade-wise batch timings)
                  </p>
                </div>
              </div>

              <div className="flex flex-wrap gap-3 pt-2">
                <a
                  href="tel:+917000920972"
                  className="inline-flex items-center gap-2 rounded-xl bg-[#1E293B] px-5 py-3 text-xs font-semibold uppercase tracking-wider text-white hover:bg-[#D97706] transition-colors"
                >
                  <Phone className="h-4 w-4" />
                  <span>+91 70009 20972</span>
                </a>
                <a
                  href={MAPS_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-xl border border-[#E2D6BC] bg-white px-5 py-3 text-xs font-semibold uppercase tracking-wider text-[#1E293B] hover:bg-[#FFFDF8] transition-colors"
                >
                  <span>Open in Maps</span>
                  <ArrowUpRight className="h-4 w-4" />
                </a>
              </div>
            </div>
          </div>

          <div className="lg:col-span-7">
            <DemoInquiryForm
              businessName="Om Coaching Classes"
              phone="+91 70009 20972"
              submitLabel="Request Batch & Fee Details"
              serviceOptions={[
                "Class 10 Board Preparation",
                "Class 12 Board Coaching",
                "Middle School Tuitions (Classes 6–9)",
                "Mathematics & Science Batch",
              ]}
              theme="ivory"
            />
          </div>
        </div>
      </section>

      <footer className="border-t border-[#E7DEC8] py-8 text-center text-xs text-[#64748B]">
        <p>Om Coaching Classes · 1282, Avantika Nagar, Scheme No. 51, Indore 452006</p>
      </footer>
    </div>
  );
}
