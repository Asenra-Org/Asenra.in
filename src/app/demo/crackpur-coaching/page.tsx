import type { Metadata } from "next";
import {
  ArrowUpRight,
  Award,
  BookOpenCheck,
  Calculator,
  CheckCircle2,
  ClipboardCheck,
  GraduationCap,
  MapPin,
  Phone,
  Star,
  Target,
} from "lucide-react";
import { DemoInquiryForm } from "@/components/demo/DemoInquiryForm";

export const metadata: Metadata = {
  title: "Crackpur Coaching Centre | SSC, UP Police & State Exam Prep in Lucknow",
  description:
    "Crackpur Coaching Centre at Matiyari Chauraha, Chinhat, Lucknow offers structured classroom preparation for SSC, UPSI, UP Police, UPSSSC, and TET exams.",
};

const COURSES = [
  {
    code: "01",
    title: "SSC CGL, CHSL, MTS & GD",
    description:
      "Complete tier-wise syllabus coverage with high-speed quantitative shortcuts, reasoning drills, English practice, and general awareness.",
  },
  {
    code: "02",
    title: "UP Police Constable & UPSI",
    description:
      "Dedicated Daroga and Constable batches covering Mool Vidhi, Constitution, Hindi, numerical aptitude, and state exam patterns.",
  },
  {
    code: "03",
    title: "UPSSSC PET, Lekhpal, VDO & RO/ARO",
    description:
      "Targeted Uttar Pradesh state recruitment preparation built around previous year paper trends and disciplined topic completion.",
  },
  {
    code: "04",
    title: "UP TET & Super TET Foundation",
    description:
      "Structured pedagogy, child development, language, and subject mastery modules tailored for teaching eligibility aspirants.",
  },
  {
    code: "05",
    title: "Special Mathematics & Reasoning",
    description:
      "Focused skill batches led by Amrendra Sir emphasizing fast calculation techniques, concept clarity, and accuracy under timer pressure.",
  },
  {
    code: "06",
    title: "Weekly Mock Tests & Analysis",
    description:
      "Regular exam-simulated test series with score breakdowns, error reviews, and speed improvement feedback for every batch.",
  },
];

const DIFFERENTIATORS = [
  {
    icon: Calculator,
    title: "Shortcut Mastery & Concept Clarity",
    detail:
      "Led by Amrendra Sir, classroom sessions break down tricky quantitative and reasoning problems into repeatable exam-day methods.",
  },
  {
    icon: ClipboardCheck,
    title: "Frequent Evaluation & Test Series",
    detail:
      "Weekly topic assessments and full-length mock tests keep aspirants accountable and track real score progression.",
  },
  {
    icon: BookOpenCheck,
    title: "Focused One-Day Exam Curriculum",
    detail:
      "Dedicated morning, afternoon, and evening batches calibrated for SSC, UP Police, UPSSSC, and state government recruitment calendars.",
  },
  {
    icon: Award,
    title: "4.8-Star Chinhat Reputation",
    detail:
      "Trusted by 170+ Justdial reviewers and 73+ Magicpin ratings for approachable faculty, transparent fees, and exam-focused study.",
  },
];

const REVIEW_HIGHLIGHTS = [
  {
    category: "Maths & Reasoning Faculty",
    quote:
      "Students consistently praise the teaching clarity in Mathematics and Reasoning, noting how helpful faculty make complex questions easy to solve.",
    source: "Justdial Student Review Summary",
  },
  {
    category: "Regular Tests & Discipline",
    quote:
      "Aspirants highlight periodic evaluations, structured batch schedules, and a focused study environment near Matiyari Chauraha.",
    source: "Magicpin & Local Directory Feedback",
  },
  {
    category: "Strong Local Rating",
    quote:
      "Maintains a 4.8 out of 5 rating across 170+ Justdial reviews and 73 Magicpin ratings for accessible, result-oriented coaching in Chinhat.",
    source: "Verified Directory Benchmark",
  },
];

const MAPS_URL =
  "https://www.google.com/maps/search/?api=1&query=Crackpur+Coaching+Centre+Matiyari+Chauraha+Chinhat+Lucknow";

export default function CrackpurCoachingPage() {
  return (
    <div
      className="min-h-screen bg-[#FFFDF8] text-[#1E293B] antialiased selection:bg-[#D97706] selection:text-white"
      style={{ fontFamily: "var(--font-demo-jakarta), sans-serif" }}
    >
      {/* Header */}
      <header className="sticky top-0 z-40 border-b border-[#E7DEC8] bg-[#FFFDF8]/90 backdrop-blur-md">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4 md:px-10">
          <a href="#top" className="flex flex-col">
            <span
              className="text-xl font-bold tracking-tight text-[#1E293B]"
              style={{ fontFamily: "var(--font-demo-display), sans-serif" }}
            >
              Crackpur Coaching Centre
            </span>
            <span className="text-[10px] font-semibold uppercase tracking-[0.2em] text-[#B45309]">
              Matiyari, Chinhat · Lucknow
            </span>
          </a>

          <nav className="hidden items-center gap-8 text-xs font-semibold uppercase tracking-[0.15em] text-[#475569] md:flex">
            <a href="#about" className="hover:text-[#1E293B] transition-colors">
              About
            </a>
            <a href="#services" className="hover:text-[#1E293B] transition-colors">
              Batches
            </a>
            <a href="#why-us" className="hover:text-[#1E293B] transition-colors">
              Methodology
            </a>
            <a href="#reviews" className="hover:text-[#1E293B] transition-colors">
              Reviews
            </a>
            <a href="#contact" className="hover:text-[#1E293B] transition-colors">
              Admissions
            </a>
          </nav>

          <a
            href="tel:+917800019306"
            className="inline-flex items-center gap-2 rounded-xl bg-[#1E293B] px-4 py-2.5 text-xs font-semibold text-white hover:bg-[#D97706] transition-colors"
          >
            <Phone className="h-3.5 w-3.5" />
            <span>+91 78000 19306</span>
          </a>
        </div>
      </header>

      {/* Hero Section */}
      <section id="top" className="border-b border-[#E7DEC8] bg-gradient-to-b from-white to-[#FFFDF8]">
        <div className="mx-auto grid max-w-7xl grid-cols-1 gap-12 px-6 py-20 md:px-10 lg:grid-cols-12 lg:py-28">
          <div className="lg:col-span-7 flex flex-col justify-center">
            <div className="mb-6 inline-flex w-fit items-center gap-2 rounded-full border border-[#E7DEC8] bg-white px-4 py-1.5 text-xs font-semibold text-[#334155]">
              <Star className="h-3.5 w-3.5 fill-[#D97706] text-[#D97706]" />
              <span>4.8 / 5 Student Rating · 170+ Reviews · Matiyari Chauraha</span>
            </div>

            <h1
              className="text-4xl font-bold leading-[1.06] tracking-tight text-[#1E293B] sm:text-6xl"
              style={{ fontFamily: "var(--font-demo-display), sans-serif" }}
            >
              Disciplined Preparation For{" "}
              <span className="text-[#D97706]">SSC, UPSI & State Exams.</span>
            </h1>

            <p className="mt-6 max-w-2xl text-base leading-relaxed text-[#475569] sm:text-lg">
              Crackpur Coaching Centre in Chinhat, Lucknow equips government job aspirants
              with crisp concept clarity, Mathematics and Reasoning shortcuts led by Amrendra
              Sir, and regular offline mock evaluations.
            </p>

            <div className="mt-9 flex flex-wrap items-center gap-4">
              <a
                href="#contact"
                className="inline-flex items-center gap-2 rounded-xl bg-[#1E293B] px-7 py-3.5 text-sm font-semibold text-white hover:bg-[#D97706] transition-colors"
              >
                <span>Enquire For New Batches</span>
                <ArrowUpRight className="h-4 w-4" />
              </a>
              <a
                href="tel:+917800019306"
                className="inline-flex items-center gap-2 rounded-xl border border-[#E2D6BC] bg-white px-6 py-3.5 text-sm font-semibold text-[#1E293B] hover:border-[#D97706] transition-colors"
              >
                <Phone className="h-4 w-4 text-[#D97706]" />
                <span>Call +91 78000 19306</span>
              </a>
            </div>

            <div className="mt-12 grid grid-cols-3 gap-6 border-t border-[#E7DEC8] pt-8 max-w-xl">
              <div>
                <p
                  className="text-2xl font-bold text-[#1E293B] sm:text-3xl"
                  style={{ fontFamily: "var(--font-demo-display), sans-serif" }}
                >
                  4.8 / 5
                </p>
                <p className="mt-1 text-xs uppercase tracking-wider text-[#64748B]">
                  170+ Student Reviews
                </p>
              </div>
              <div>
                <p
                  className="text-2xl font-bold text-[#1E293B] sm:text-3xl"
                  style={{ fontFamily: "var(--font-demo-display), sans-serif" }}
                >
                  6 Tracks
                </p>
                <p className="mt-1 text-xs uppercase tracking-wider text-[#64748B]">
                  SSC, UP Police & State
                </p>
              </div>
              <div>
                <p
                  className="text-2xl font-bold text-[#1E293B] sm:text-3xl"
                  style={{ fontFamily: "var(--font-demo-display), sans-serif" }}
                >
                  3 Shifts
                </p>
                <p className="mt-1 text-xs uppercase tracking-wider text-[#64748B]">
                  Morning · Day · Evening
                </p>
              </div>
            </div>
          </div>

          <div className="lg:col-span-5 flex items-center">
            <div className="w-full rounded-3xl border border-[#E7DEC8] bg-white p-8 shadow-sm">
              <div className="flex items-center justify-between border-b border-[#F3EBDD] pb-5">
                <div>
                  <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#D97706]">
                    Exam Blueprint
                  </p>
                  <h2
                    className="mt-1 text-2xl font-bold text-[#1E293B]"
                    style={{ fontFamily: "var(--font-demo-display), sans-serif" }}
                  >
                    Active Target Batches
                  </h2>
                </div>
                <GraduationCap className="h-6 w-6 text-[#D97706]" />
              </div>

              <div className="mt-6 space-y-3.5">
                {[
                  "SSC CGL, CHSL, MTS & GD Foundation",
                  "UP Police Constable & UPSI Special",
                  "UPSSSC PET, Lekhpal, VDO & RO/ARO",
                  "UP TET & Super TET Classroom Track",
                  "Dedicated Maths & Reasoning Shortcut Batch",
                ].map((track) => (
                  <div
                    key={track}
                    className="flex items-center gap-3 rounded-2xl border border-[#F1E8D6] bg-[#FFFDF8] px-4 py-3.5"
                  >
                    <CheckCircle2 className="h-4 w-4 shrink-0 text-[#D97706]" />
                    <span className="text-sm font-medium text-[#1E293B]">{track}</span>
                  </div>
                ))}
              </div>

              <div className="mt-6 rounded-2xl border border-[#E7DEC8] bg-[#FFF8EB] p-4 text-xs leading-relaxed text-[#475569]">
                <span className="font-semibold text-[#1E293B]">Campus Landmark:</span>{" "}
                Above Family Restaurant, Matiyari Chauraha, Faizabad Road, Chinhat, Lucknow
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="border-b border-[#E7DEC8] py-20 md:py-24">
        <div className="mx-auto grid max-w-7xl grid-cols-1 gap-12 px-6 md:px-10 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#D97706]">
              About The Institute
            </p>
            <h2
              className="mt-3 text-3xl font-bold tracking-tight text-[#1E293B] sm:text-4xl"
              style={{ fontFamily: "var(--font-demo-display), sans-serif" }}
            >
              Focused Classroom Coaching In Chinhat, Lucknow.
            </h2>
          </div>

          <div className="lg:col-span-7 space-y-5 text-base leading-relaxed text-[#475569]">
            <p>
              Positioned along Faizabad Road at Matiyari Chauraha, Crackpur Coaching Centre
              was built to give aspirants in East Lucknow high-accountability classroom
              preparation without having to commute across the city.
            </p>
            <p>
              Guided by Amrendra Sir, batches focus on building rock-solid speed in
              Mathematics, Reasoning, Hindi, and General Studies through clear conceptual
              breakdowns, practical fee structures, and disciplined weekly mock testing.
            </p>
          </div>
        </div>
      </section>

      {/* Courses Section */}
      <section id="services" className="border-b border-[#E7DEC8] bg-white py-20 md:py-24">
        <div className="mx-auto max-w-7xl px-6 md:px-10">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#D97706]">
              Courses & Batches
            </p>
            <h2
              className="mt-3 text-3xl font-bold tracking-tight text-[#1E293B] sm:text-4xl"
              style={{ fontFamily: "var(--font-demo-display), sans-serif" }}
            >
              Structured Tracks For Central & State Exams.
            </h2>
          </div>

          <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {COURSES.map((course) => (
              <div
                key={course.code}
                className="rounded-2xl border border-[#E7DEC8] bg-[#FFFDF8] p-7 transition-colors hover:border-[#D97706]"
              >
                <span className="text-xs font-bold tracking-widest text-[#D97706]">
                  {course.code}
                </span>
                <h3
                  className="mt-3 text-xl font-bold text-[#1E293B]"
                  style={{ fontFamily: "var(--font-demo-display), sans-serif" }}
                >
                  {course.title}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-[#475569]">
                  {course.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section id="why-us" className="border-b border-[#E7DEC8] py-20 md:py-24">
        <div className="mx-auto max-w-7xl px-6 md:px-10">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#D97706]">
              Why Aspirants Join
            </p>
            <h2
              className="mt-3 text-3xl font-bold tracking-tight text-[#1E293B] sm:text-4xl"
              style={{ fontFamily: "var(--font-demo-display), sans-serif" }}
            >
              Built Around Speed, Accuracy & Weekly Testing.
            </h2>
          </div>

          <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2">
            {DIFFERENTIATORS.map((item) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.title}
                  className="flex gap-5 rounded-2xl border border-[#E7DEC8] bg-white p-7 shadow-xs"
                >
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-[#D97706]/10 text-[#D97706]">
                    <Icon className="h-6 w-6" />
                  </div>
                  <div>
                    <h3
                      className="text-lg font-bold text-[#1E293B]"
                      style={{ fontFamily: "var(--font-demo-display), sans-serif" }}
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
      <section id="reviews" className="border-b border-[#E7DEC8] bg-white py-20 md:py-24">
        <div className="mx-auto max-w-7xl px-6 md:px-10">
          <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#D97706]">
                Student Feedback
              </p>
              <h2
                className="mt-3 text-3xl font-bold tracking-tight text-[#1E293B] sm:text-4xl"
                style={{ fontFamily: "var(--font-demo-display), sans-serif" }}
              >
                4.8 Stars Across 170+ Student Reviews.
              </h2>
            </div>
            <div className="inline-flex items-center gap-2 rounded-xl border border-[#E7DEC8] bg-[#FFFDF8] px-4 py-2.5 text-sm font-semibold text-[#1E293B]">
              <Star className="h-4 w-4 fill-[#D97706] text-[#D97706]" />
              <span>Justdial & Magicpin Verified Listings</span>
            </div>
          </div>

          <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-3">
            {REVIEW_HIGHLIGHTS.map((review) => (
              <div
                key={review.category}
                className="flex flex-col justify-between rounded-2xl border border-[#E7DEC8] bg-[#FFFDF8] p-7"
              >
                <div>
                  <p className="text-xs font-bold uppercase tracking-wider text-[#D97706]">
                    {review.category}
                  </p>
                  <p className="mt-4 text-sm leading-relaxed text-[#334155]">
                    &ldquo;{review.quote}&rdquo;
                  </p>
                </div>
                <p className="mt-6 border-t border-[#E7DEC8] pt-4 text-xs font-medium text-[#64748B]">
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
            <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#D97706]">
              Admissions Desk
            </p>
            <h2
              className="text-3xl font-bold tracking-tight text-[#1E293B] sm:text-4xl"
              style={{ fontFamily: "var(--font-demo-display), sans-serif" }}
            >
              Attend A Demo Class In Chinhat.
            </h2>
            <p className="text-sm leading-relaxed text-[#475569]">
              Call the counseling desk or share your target examination below to get
              upcoming batch timings, fee structure, and seat availability.
            </p>

            <div className="space-y-4 pt-2">
              <div className="flex items-start gap-3.5 rounded-2xl border border-[#E7DEC8] bg-white p-4">
                <MapPin className="mt-0.5 h-5 w-5 shrink-0 text-[#D97706]" />
                <div className="text-sm">
                  <p className="font-semibold text-[#1E293B]">Centre Address</p>
                  <p className="mt-1 leading-relaxed text-[#475569]">
                    Above Family Restaurant, Yashoda Nagar Colony, Matiyari Chauraha,
                    Faizabad Road, Chinhat, Lucknow, Uttar Pradesh 226028
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3.5 rounded-2xl border border-[#E7DEC8] bg-white p-4">
                <Target className="mt-0.5 h-5 w-5 shrink-0 text-[#D97706]" />
                <div className="text-sm">
                  <p className="font-semibold text-[#1E293B]">Batch Timings</p>
                  <p className="mt-1 text-[#475569]">
                    Morning, Afternoon & Evening Offline Batches
                  </p>
                </div>
              </div>

              <div className="flex flex-wrap gap-3 pt-2">
                <a
                  href="tel:+917800019306"
                  className="inline-flex items-center gap-2 rounded-xl bg-[#1E293B] px-5 py-3 text-xs font-semibold text-white hover:bg-[#D97706] transition-colors"
                >
                  <Phone className="h-4 w-4" />
                  <span>+91 78000 19306</span>
                </a>
                <a
                  href={MAPS_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-xl border border-[#E7DEC8] bg-white px-5 py-3 text-xs font-semibold text-[#1E293B] hover:border-[#D97706] transition-colors"
                >
                  <span>Open in Maps</span>
                  <ArrowUpRight className="h-4 w-4" />
                </a>
              </div>
            </div>
          </div>

          <div className="lg:col-span-7">
            <DemoInquiryForm
              businessName="Crackpur Coaching Centre"
              phone="+91 78000 19306"
              submitLabel="Request Batch Timings & Fee Details"
              serviceOptions={[
                "SSC CGL / CHSL / MTS / GD Batch",
                "UP Police Constable & UPSI Batch",
                "UPSSSC PET / Lekhpal / RO-ARO",
                "UP TET / Super TET & Special Maths",
              ]}
              theme="ivory"
            />
          </div>
        </div>
      </section>

      <footer className="border-t border-[#E7DEC8] bg-white py-8 text-center text-xs text-[#64748B]">
        <p>Crackpur Coaching Centre · Matiyari Chauraha, Chinhat, Lucknow 226028</p>
      </footer>
    </div>
  );
}
