import type { Metadata } from "next";
import {
  ArrowUpRight,
  Award,
  BookOpenCheck,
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
    "Omnium Coaching & Training | K-12 Academics & Competitive Exam Prep on Kolar Road, Bhopal",
  description:
    "Omnium Coaching & Training at Sarvadharm Sector B, Kolar Road, Bhopal offers Classes 5 to 12 CBSE/State Board coaching, IIT-JEE, NEET, CLAT, SSC, and Spoken English in small batches.",
};

const PROGRAMS = [
  {
    code: "01",
    title: "Classes 5 to 12 School Coaching",
    description:
      "Structured CBSE and MP State Board tuition covering core Mathematics, Science, Science & Commerce streams with thorough syllabus mastery.",
  },
  {
    code: "02",
    title: "IIT-JEE & NEET Foundation",
    description:
      "Concept-first engineering and medical entrance preparation emphasizing problem-solving speed, analytical depth, and regular mock testing.",
  },
  {
    code: "03",
    title: "CLAT, CET & Entrance Exams",
    description:
      "Focused aptitude, legal reasoning, and quantitative guidance designed for students targeting national and state-level entrance tests.",
  },
  {
    code: "04",
    title: "SSC, Railways & CTET Preparation",
    description:
      "Targeted government and teaching eligibility coaching built around quantitative shortcuts, reasoning drills, and timed test series.",
  },
  {
    code: "05",
    title: "Spoken English & Communication",
    description:
      "Practical grammar, vocabulary, and fluency training helping school students and job aspirants communicate with confidence.",
  },
  {
    code: "06",
    title: "Small-Batch Mentorship & Testing",
    description:
      "Controlled classroom batch sizes paired with periodic assessments, dedicated doubt-clearing sessions, and parent progress updates.",
  },
];

const DIFFERENTIATORS = [
  {
    icon: BookOpenCheck,
    title: "Individual Attention In Small Batches",
    detail:
      "Deliberately capped batch sizes on Kolar Road ensure teachers know every student's strengths, pace, and weak topics personally.",
  },
  {
    icon: GraduationCap,
    title: "Experienced & Supportive Faculty",
    detail:
      "Students and parents highlight patient, accessible educators who explain complex concepts clearly across both school boards and entrance exams.",
  },
  {
    icon: ClipboardCheck,
    title: "School Boards + Competitive Readiness",
    detail:
      "Balanced study schedules align Class 5–12 board performance with early preparation for JEE, NEET, CLAT, and competitive tests.",
  },
  {
    icon: Award,
    title: "4.9-Star Reputation Across 300+ Reviews",
    detail:
      "Maintains a 4.9 out of 5 rating across 300+ Justdial ratings and strong Magicpin reviews from families across Kolar Road, Bhopal.",
  },
];

const STUDENT_REVIEWS = [
  {
    category: "Faculty & Individual Care",
    quote:
      "Parents and students consistently commend the supportive faculty, disciplined classroom atmosphere, and personal attention inside small batches.",
    source: "Justdial Bhopal Review Summary",
  },
  {
    category: "Conceptual Clarity",
    quote:
      "Reviews highlight steady academic improvement across Mathematics, Science, and competitive exam fundamentals through structured practice.",
    source: "Kolar Road Student Feedback",
  },
  {
    category: "4.9 Stars · 300+ Local Ratings",
    quote:
      "Rated 4.9 out of 5 across 300+ customer ratings on Justdial as one of Kolar Road's most reliable coaching centers.",
    source: "Verified Directory Benchmark",
  },
];

const MAPS_URL =
  "https://www.google.com/maps/search/?api=1&query=Omnium+Coaching+Sarvadharm+Sector+B+Kolar+Road+Bhopal";

export default function OmniumCoachingPage() {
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
              Omnium Coaching
            </span>
            <span
              className="text-[10px] uppercase tracking-[0.22em] text-[#B45309]"
              style={{ fontFamily: "var(--font-demo-mono), monospace" }}
            >
              Sarvadharm Sector B · Kolar Road · Bhopal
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
              Approach
            </a>
            <a href="#reviews" className="hover:text-[#1E293B] transition-colors">
              Reviews
            </a>
            <a href="#contact" className="hover:text-[#1E293B] transition-colors">
              Admissions
            </a>
          </nav>

          <a
            href="tel:+919406543764"
            className="inline-flex items-center gap-2 rounded-xl bg-[#1E293B] px-4 py-2.5 text-xs font-semibold text-white hover:bg-[#D97706] transition-colors"
          >
            <Phone className="h-3.5 w-3.5" />
            <span>+91 94065 43764</span>
          </a>
        </div>
      </header>

      {/* Hero Section */}
      <section id="top" className="relative overflow-hidden border-b border-[#E7DEC8]">
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_top_right,_rgba(217,119,6,0.12),_transparent_55%)]" />
        <div className="mx-auto grid max-w-7xl grid-cols-1 gap-12 px-6 py-20 md:px-10 lg:grid-cols-12 lg:py-28">
          <div className="lg:col-span-7 flex flex-col justify-center">
            <div className="mb-6 inline-flex w-fit items-center gap-2.5 rounded-full border border-[#E2D6BC] bg-white px-4 py-1.5 text-xs font-medium text-[#475569]">
              <Star className="h-3.5 w-3.5 fill-[#D97706] text-[#D97706]" />
              <span>4.9 / 5 Rating · 300+ Reviews · Kolar Road, Bhopal</span>
            </div>

            <h1
              className="text-4xl font-semibold leading-[1.08] tracking-tight text-[#1E293B] sm:text-6xl"
              style={{ fontFamily: "var(--font-demo-serif), serif" }}
            >
              Small-Batch Mentorship For{" "}
              <span className="italic text-[#B45309]">Boards &amp; Entrances.</span>
            </h1>

            <p className="mt-6 max-w-2xl text-base leading-relaxed text-[#475569] sm:text-lg">
              Located in Sarvadharm Sector B in front of Ramayan Garden on Kolar Road,
              Omnium Coaching &amp; Training guides Classes 5–12, IIT-JEE, NEET, CLAT,
              SSC, and Spoken English learners with dedicated faculty support.
            </p>

            <div className="mt-9 flex flex-wrap items-center gap-4">
              <a
                href="#contact"
                className="inline-flex items-center gap-2 rounded-xl bg-[#1E293B] px-7 py-3.5 text-sm font-semibold text-white hover:bg-[#D97706] transition-colors"
              >
                <span>Enquire About Batches</span>
                <ArrowUpRight className="h-4 w-4" />
              </a>
              <a
                href="tel:+919406543764"
                className="inline-flex items-center gap-2 rounded-xl border border-[#DFD2B7] bg-white px-6 py-3.5 text-sm font-semibold text-[#1E293B] hover:bg-[#FFF7E6] transition-colors"
              >
                <Phone className="h-4 w-4 text-[#D97706]" />
                <span>Call +91 94065 43764</span>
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
                  300+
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
                  Std 5–12
                </p>
                <p className="mt-1 text-xs uppercase tracking-wider text-[#64748B]">
                  + JEE / NEET / SSC
                </p>
              </div>
            </div>
          </div>

          <div className="lg:col-span-5 flex items-center">
            <div className="w-full rounded-3xl border border-[#E7DEC8] bg-white p-8 shadow-sm">
              <div className="flex items-center justify-between border-b border-[#EFE7D6] pb-5">
                <div>
                  <p
                    className="text-xs uppercase tracking-[0.2em] text-[#B45309]"
                    style={{ fontFamily: "var(--font-demo-mono), monospace" }}
                  >
                    Academic Tracks
                  </p>
                  <h2
                    className="mt-1 text-xl font-semibold text-[#1E293B]"
                    style={{ fontFamily: "var(--font-demo-serif), serif" }}
                  >
                    Structured Programs
                  </h2>
                </div>
                <Target className="h-6 w-6 text-[#D97706]" />
              </div>

              <div className="mt-6 space-y-4">
                {[
                  {
                    title: "Classes 5–12 (CBSE & MP Board)",
                    meta: "Science, Mathematics & Commerce streams with regular tests",
                  },
                  {
                    title: "IIT-JEE, NEET & CLAT Prep",
                    meta: "Concept clarity, problem sets & entrance exam strategy",
                  },
                  {
                    title: "SSC, Railways & CTET Batches",
                    meta: "Focused coaching for government & teaching exams",
                  },
                  {
                    title: "Small Batches & Spoken English",
                    meta: "Personal faculty attention & communication fluency",
                  },
                ].map((item) => (
                  <div
                    key={item.title}
                    className="flex items-start gap-3.5 rounded-2xl border border-[#EFE7D6] bg-[#FFFDF8] px-4 py-3.5"
                  >
                    <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-[#D97706]" />
                    <div>
                      <p className="text-sm font-semibold text-[#1E293B]">{item.title}</p>
                      <p className="mt-0.5 text-xs text-[#64748B]">{item.meta}</p>
                    </div>
                  </div>
                ))}
              </div>

              <div className="mt-6 rounded-2xl border border-[#E7DEC8] bg-[#FFF7E6] p-4 text-xs leading-relaxed text-[#475569]">
                Building No. 363 C-D, Sarvadharm Sector B, In front of Ramayan Garden,
                Kolar Road, Bhopal 462042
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
              About Omnium Coaching
            </p>
            <h2
              className="mt-3 text-3xl font-semibold tracking-tight text-[#1E293B] sm:text-4xl"
              style={{ fontFamily: "var(--font-demo-serif), serif" }}
            >
              Personal Academic Guidance In The Heart Of Kolar Road.
            </h2>
          </div>

          <div className="lg:col-span-7 space-y-5 text-base leading-relaxed text-[#475569]">
            <p>
              Situated on Colony Road near Milestone Public School in Sarvadharm Sector B,
              Omnium Coaching &amp; Training serves school learners and competitive exam
              aspirants across Kolar Road and South Bhopal.
            </p>
            <p>
              Rather than overcrowding classrooms, the institute prioritizes small,
              disciplined batches, experienced subject faculty, and regular assessments so
              every learner builds deep conceptual understanding across board exams and
              national entrances.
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
              Courses Offered
            </p>
            <h2
              className="mt-3 text-3xl font-semibold tracking-tight text-[#1E293B] sm:text-4xl"
              style={{ fontFamily: "var(--font-demo-serif), serif" }}
            >
              From School Foundations To Competitive Exam Success.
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
              Why Omnium Coaching
            </p>
            <h2
              className="mt-3 text-3xl font-semibold tracking-tight text-[#1E293B] sm:text-4xl"
              style={{ fontFamily: "var(--font-demo-serif), serif" }}
            >
              Disciplined Study Habits, Supportive Teachers &amp; Measurable Progress.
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
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-[#D97706]/15 text-[#B45309]">
                    <Icon className="h-6 w-6" />
                  </div>
                  <div>
                    <h3
                      className="text-lg font-semibold text-[#1E293B]"
                      style={{ fontFamily: "var(--font-demo-serif), serif" }}
                    >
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

      {/* Reviews Section */}
      <section id="reviews" className="border-b border-[#E7DEC8] py-20 md:py-24">
        <div className="mx-auto max-w-7xl px-6 md:px-10">
          <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
            <div>
              <p
                className="text-xs font-semibold uppercase tracking-[0.22em] text-[#B45309]"
                style={{ fontFamily: "var(--font-demo-mono), monospace" }}
              >
                Student &amp; Parent Reviews
              </p>
              <h2
                className="mt-3 text-3xl font-semibold tracking-tight text-[#1E293B] sm:text-4xl"
                style={{ fontFamily: "var(--font-demo-serif), serif" }}
              >
                4.9 Stars Across 300+ Bhopal Parent &amp; Student Ratings.
              </h2>
            </div>
            <div className="inline-flex items-center gap-2 rounded-xl border border-[#E7DEC8] bg-white px-4 py-2.5 text-sm font-semibold text-[#1E293B]">
              <Star className="h-4 w-4 fill-[#D97706] text-[#D97706]" />
              <span>Verified Justdial &amp; Magicpin Rating</span>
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
                <p className="mt-6 border-t border-[#EFE7D6] pt-4 text-xs font-medium text-[#64748B]">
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
              Admissions &amp; Counseling
            </p>
            <h2
              className="text-3xl font-semibold tracking-tight text-[#1E293B] sm:text-4xl"
              style={{ fontFamily: "var(--font-demo-serif), serif" }}
            >
              Visit Omnium Coaching &amp; Training On Kolar Road.
            </h2>
            <p className="text-sm leading-relaxed text-[#475569]">
              Call the academic desk directly or submit an inquiry below to check batch
              schedules, fee structures, or book a counseling session for your child.
            </p>

            <div className="space-y-4 pt-2">
              <div className="flex items-start gap-3.5 rounded-2xl border border-[#E7DEC8] bg-[#FFFDF8] p-4">
                <MapPin className="mt-0.5 h-5 w-5 shrink-0 text-[#D97706]" />
                <div className="text-sm">
                  <p className="font-semibold text-[#1E293B]">Institute Address</p>
                  <p className="mt-1 leading-relaxed text-[#475569]">
                    Building No. 363 C-D, Sarvadharm Sector B, In front of Ramayan Garden,
                    Colony Road, Kolar Road, Bhopal, Madhya Pradesh 462042
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3.5 rounded-2xl border border-[#E7DEC8] bg-[#FFFDF8] p-4">
                <Clock className="mt-0.5 h-5 w-5 shrink-0 text-[#D97706]" />
                <div className="text-sm">
                  <p className="font-semibold text-[#1E293B]">Admissions Desk</p>
                  <p className="mt-1 text-[#475569]">Phone: +91 94065 43764</p>
                  <p className="text-[#475569]">Morning &amp; Evening Batches Available</p>
                </div>
              </div>

              <div className="flex flex-wrap gap-3 pt-2">
                <a
                  href="tel:+919406543764"
                  className="inline-flex items-center gap-2 rounded-xl bg-[#1E293B] px-5 py-3 text-xs font-semibold uppercase tracking-wider text-white hover:bg-[#D97706] transition-colors"
                >
                  <Phone className="h-4 w-4" />
                  <span>+91 94065 43764</span>
                </a>
                <a
                  href={MAPS_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-xl border border-[#E7DEC8] bg-white px-5 py-3 text-xs font-semibold uppercase tracking-wider text-[#1E293B] hover:bg-[#FFF7E6] transition-colors"
                >
                  <span>Open in Maps</span>
                  <ArrowUpRight className="h-4 w-4" />
                </a>
              </div>
            </div>
          </div>

          <div className="lg:col-span-7">
            <DemoInquiryForm
              businessName="Omnium Coaching & Training"
              phone="+91 94065 43764"
              submitLabel="Request Batch & Admission Info"
              serviceOptions={[
                "Classes 5–12 School Tuition (CBSE / State Board)",
                "IIT-JEE & NEET Preparation",
                "CLAT / CET Entrance Coaching",
                "SSC / Railways / CTET Batches",
                "Spoken English & Communication",
              ]}
              theme="ivory"
            />
          </div>
        </div>
      </section>

      <footer className="border-t border-[#E7DEC8] py-8 text-center text-xs text-[#64748B]">
        <p>Omnium Coaching &amp; Training · Sarvadharm Sector B, Kolar Road, Bhopal 462042</p>
      </footer>
    </div>
  );
}
