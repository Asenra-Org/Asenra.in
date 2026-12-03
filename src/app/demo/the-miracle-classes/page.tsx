import type { Metadata } from "next";
import {
  ArrowUpRight,
  Award,
  BookOpenCheck,
  CheckCircle2,
  ClipboardCheck,
  GraduationCap,
  Mail,
  MapPin,
  Phone,
  Star,
} from "lucide-react";
import { DemoInquiryForm } from "@/components/demo/DemoInquiryForm";

export const metadata: Metadata = {
  title:
    "The Miracle Classes | Class 10–12 Board, IIT-JEE & NEET Coaching in Kankarbagh, Patna",
  description:
    "The Miracle Classes led by L.K. Rai in Hanuman Nagar, Kankarbagh, Patna offers focused coaching for Class 10, 11 & 12 board exams alongside IIT-JEE and NEET entrance preparation.",
};

const PROGRAMS = [
  {
    code: "01",
    title: "Class 11 & 12 Science Coaching",
    description:
      "In-depth board and conceptual preparation across Physics, Chemistry, Mathematics, and Biology built for strong Class 11–12 mastery.",
  },
  {
    code: "02",
    title: "IIT-JEE (Main & Advanced) Track",
    description:
      "Analytical problem-solving workshops, graded numerical drills, and full-length timed mock tests tailored for engineering aspirants.",
  },
  {
    code: "03",
    title: "NEET-UG Medical Entrance Prep",
    description:
      "NCERT-aligned Biology, Chemistry, and Physics instruction paired with high-frequency MCQ practice and accuracy improvement tracking.",
  },
  {
    code: "04",
    title: "Class 10 Foundation Batch",
    description:
      "Structured Science and Mathematics foundation modules designed to strengthen board scores and bridge smoothly into Class 11–12 streams.",
  },
  {
    code: "05",
    title: "Dedicated Doubt-Clearing Routines",
    description:
      "Regular one-on-one concept review sessions led by L.K. Rai and core faculty so students never carry unresolved doubts forward.",
  },
  {
    code: "06",
    title: "Controlled Small-Batch Mentoring",
    description:
      "Disciplined classroom sizes ensuring every learner receives direct faculty attention, weekly performance checks, and steady mentorship.",
  },
];

const DIFFERENTIATORS = [
  {
    icon: GraduationCap,
    title: "Guided By L.K. Rai & Core Faculty",
    detail:
      "Students consistently highlight L.K. Rai's clear teaching methodology that breaks down complex Science and Mathematics concepts step by step.",
  },
  {
    icon: BookOpenCheck,
    title: "Controlled Batch Sizes In Kankarbagh",
    detail:
      "Unlike overcrowded test-prep halls, small structured batches ensure faculty track individual comprehension and attendance closely.",
  },
  {
    icon: ClipboardCheck,
    title: "Regular Tests & Doubt Resolution",
    detail:
      "Periodic chapter assessments and dedicated doubt-clearing routines build exam temperament for both board exams and JEE/NEET.",
  },
  {
    icon: Award,
    title: "4.9-Star Rating Across 206+ Reviews",
    detail:
      "Trusted by Patna families with a 4.9 out of 5 rating across 206+ verified reviews on Justdial.",
  },
];

const STUDENT_REVIEWS = [
  {
    category: "Concept Clarity & Faculty Support",
    quote:
      "Students and parents praise L.K. Rai and the teaching team for simplifying difficult Physics, Chemistry, and Math chapters with patient doubt clearing.",
    source: "Justdial Patna Review Summary",
  },
  {
    category: "Focused Small-Batch Environment",
    quote:
      "Reviewers appreciate the disciplined study atmosphere in Hanuman Nagar, Kankarbagh and regular test feedback that keeps students consistent.",
    source: "Kankarbagh Student Feedback",
  },
  {
    category: "4.9 Stars · 206+ Verified Reviews",
    quote:
      "Maintains a 4.9 out of 5 rating across more than 200 Justdial reviews as a dependable center for Classes 10–12, JEE, and NEET preparation.",
    source: "Verified Directory Benchmark",
  },
];

const MAPS_URL =
  "https://www.google.com/maps/search/?api=1&query=The+Miracle+Classes+Shiv+Jaynandan+Complex+Hanuman+Nagar+Kankarbagh+Patna";

export default function TheMiracleClassesPage() {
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
              The Miracle Classes
            </span>
            <span
              className="text-[10px] uppercase tracking-[0.22em] text-[#B45309]"
              style={{ fontFamily: "var(--font-demo-mono), monospace" }}
            >
              Hanuman Nagar · Kankarbagh · Patna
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
            href="tel:+918579003281"
            className="inline-flex items-center gap-2 rounded-xl bg-[#1E293B] px-4 py-2.5 text-xs font-semibold text-white hover:bg-[#D97706] transition-colors"
          >
            <Phone className="h-3.5 w-3.5" />
            <span>+91 85790 03281</span>
          </a>
        </div>
      </header>

      {/* Hero Section */}
      <section id="top" className="relative overflow-hidden border-b border-[#E7DEC8]">
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_top_left,_rgba(217,119,6,0.10),_transparent_55%)]" />
        <div className="mx-auto grid max-w-7xl grid-cols-1 gap-12 px-6 py-20 md:px-10 lg:grid-cols-12 lg:py-28">
          <div className="lg:col-span-7 flex flex-col justify-center">
            <div className="mb-6 inline-flex w-fit items-center gap-2.5 rounded-full border border-[#E7DEC8] bg-white px-4 py-1.5 text-xs font-medium text-[#475569]">
              <Star className="h-3.5 w-3.5 fill-[#D97706] text-[#D97706]" />
              <span>4.9 / 5 Rating · 206+ Reviews · Kankarbagh, Patna</span>
            </div>

            <h1
              className="text-4xl font-semibold leading-[1.08] tracking-tight text-[#1E293B] sm:text-6xl"
              style={{ fontFamily: "var(--font-demo-serif), serif" }}
            >
              Concept-First{" "}
              <span className="italic text-[#B45309]">Board, JEE &amp; NEET</span>{" "}
              Mentorship In Patna.
            </h1>

            <p className="mt-6 max-w-2xl text-base leading-relaxed text-[#475569] sm:text-lg">
              Led by L.K. Rai in Hanuman Nagar, Kankarbagh, The Miracle Classes equips
              Classes 10, 11, and 12 students with crystal-clear Science and Mathematics
              fundamentals, controlled batch sizes, and structured competitive test prep.
            </p>

            <div className="mt-9 flex flex-wrap items-center gap-4">
              <a
                href="#contact"
                className="inline-flex items-center gap-2 rounded-xl bg-[#1E293B] px-7 py-3.5 text-sm font-semibold text-white hover:bg-[#D97706] transition-colors"
              >
                <span>Enquire For Admissions</span>
                <ArrowUpRight className="h-4 w-4" />
              </a>
              <a
                href="tel:+919006589350"
                className="inline-flex items-center gap-2 rounded-xl border border-[#DFD2B6] bg-white px-6 py-3.5 text-sm font-semibold text-[#1E293B] hover:bg-[#FBF6E8] transition-colors"
              >
                <Phone className="h-4 w-4 text-[#B45309]" />
                <span>Call +91 90065 89350</span>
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
                  206+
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
                  10th – 12th
                </p>
                <p className="mt-1 text-xs uppercase tracking-wider text-[#64748B]">
                  Boards, JEE &amp; NEET
                </p>
              </div>
            </div>
          </div>

          <div className="lg:col-span-5 flex items-center">
            <div className="w-full rounded-3xl border border-[#E7DEC8] bg-white p-8 shadow-sm">
              <div className="flex items-center justify-between border-b border-[#EFE8D6] pb-5">
                <div>
                  <p
                    className="text-xs uppercase tracking-[0.2em] text-[#B45309]"
                    style={{ fontFamily: "var(--font-demo-mono), monospace" }}
                  >
                    Academic Snapshot
                  </p>
                  <h2
                    className="mt-1 text-xl font-semibold text-[#1E293B]"
                    style={{ fontFamily: "var(--font-demo-serif), serif" }}
                  >
                    Focused Kankarbagh Center
                  </h2>
                </div>
                <GraduationCap className="h-6 w-6 text-[#B45309]" />
              </div>

              <div className="mt-6 space-y-4">
                {[
                  {
                    title: "Mentorship Under L.K. Rai",
                    meta: "Direct faculty guidance across Physics, Chemistry, Math & Biology",
                  },
                  {
                    title: "Classes 10, 11 & 12 Boards",
                    meta: "Strong conceptual foundations & exam-oriented writing practice",
                  },
                  {
                    title: "IIT-JEE & NEET Preparation",
                    meta: "Problem-solving drills, NCERT mastery & periodic test series",
                  },
                  {
                    title: "Small Batches Near Malahi Pakari",
                    meta: "Personal attention & regular doubt-clearing sessions",
                  },
                ].map((item) => (
                  <div
                    key={item.title}
                    className="flex items-start gap-3.5 rounded-2xl border border-[#EFE8D6] bg-[#FFFDF8] px-4 py-3.5"
                  >
                    <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-[#B45309]" />
                    <div>
                      <p className="text-sm font-semibold text-[#1E293B]">{item.title}</p>
                      <p className="mt-0.5 text-xs text-[#64748B]">{item.meta}</p>
                    </div>
                  </div>
                ))}
              </div>

              <div className="mt-6 rounded-2xl border border-[#E7DEC8] bg-[#FBF6E8] p-4 text-xs leading-relaxed text-[#475569]">
                3rd Floor, Shiv Jaynandan Complex, Above Girja Khadi Collection, Main Road
                Hanuman Nagar, Near Malahi Pakari Chowk, Kankarbagh, Patna 800020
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
              Structured Mentoring Where Every Student Is Known By Name.
            </h2>
          </div>

          <div className="lg:col-span-7 space-y-5 text-base leading-relaxed text-[#475569]">
            <p>
              Located at Shiv Jaynandan Complex in Hanuman Nagar, Kankarbagh, The Miracle
              Classes has built a 4.9-star reputation in Patna by prioritizing conceptual
              clarity over rote memorization.
            </p>
            <p>
              Led by L.K. Rai and dedicated subject educators, the institute pairs
              disciplined Class 10, 11, and 12 board preparation with targeted IIT-JEE and
              NEET coaching inside manageable classroom batches and regular doubt-clearing
              clinics.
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
              Courses &amp; Programs
            </p>
            <h2
              className="mt-3 text-3xl font-semibold tracking-tight text-[#1E293B] sm:text-4xl"
              style={{ fontFamily: "var(--font-demo-serif), serif" }}
            >
              Academic Batches Built For Board &amp; Entrance Success.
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
                <p className="mt-3 text-sm leading-relaxed text-[#64748B]">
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
              Why Choose The Miracle Classes
            </p>
            <h2
              className="mt-3 text-3xl font-semibold tracking-tight text-[#1E293B] sm:text-4xl"
              style={{ fontFamily: "var(--font-demo-serif), serif" }}
            >
              Personal Attention Backed By Consistent Testing.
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
                    <p className="mt-2 text-sm leading-relaxed text-[#64748B]">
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
                4.9 Stars Across 206+ Kankarbagh Student Ratings.
              </h2>
            </div>
            <div className="inline-flex items-center gap-2 rounded-xl border border-[#E7DEC8] bg-white px-4 py-2.5 text-sm font-semibold text-[#1E293B]">
              <Star className="h-4 w-4 fill-[#D97706] text-[#D97706]" />
              <span>Verified Justdial Rating</span>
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
                <p className="mt-6 border-t border-[#EFE8D6] pt-4 text-xs font-medium text-[#64748B]">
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
              Visit The Miracle Classes In Kankarbagh, Patna.
            </h2>
            <p className="text-sm leading-relaxed text-[#64748B]">
              Call the institute desk directly or submit an admission inquiry for upcoming
              Class 10, Class 11–12 Science, IIT-JEE, and NEET batches.
            </p>

            <div className="space-y-4 pt-2">
              <div className="flex items-start gap-3.5 rounded-2xl border border-[#E7DEC8] bg-[#FFFDF8] p-4">
                <MapPin className="mt-0.5 h-5 w-5 shrink-0 text-[#B45309]" />
                <div className="text-sm">
                  <p className="font-semibold text-[#1E293B]">Institute Address</p>
                  <p className="mt-1 leading-relaxed text-[#64748B]">
                    3rd Floor, Shiv Jaynandan Complex, Above Girja Khadi Collection, Main
                    Road Hanuman Nagar, Near Malahi Pakari Chowk, Kankarbagh, Patna,
                    Bihar 800020
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3.5 rounded-2xl border border-[#E7DEC8] bg-[#FFFDF8] p-4">
                <Mail className="mt-0.5 h-5 w-5 shrink-0 text-[#B45309]" />
                <div className="text-sm">
                  <p className="font-semibold text-[#1E293B]">Direct Contact</p>
                  <p className="mt-1 text-[#64748B]">
                    Phones: +91 85790 03281 · +91 90065 89350
                  </p>
                  <p className="text-[#64748B]">Email: lav24id@gmail.com</p>
                </div>
              </div>

              <div className="flex flex-wrap gap-3 pt-2">
                <a
                  href="tel:+918579003281"
                  className="inline-flex items-center gap-2 rounded-xl bg-[#1E293B] px-5 py-3 text-xs font-semibold uppercase tracking-wider text-white hover:bg-[#D97706] transition-colors"
                >
                  <Phone className="h-4 w-4" />
                  <span>+91 85790 03281</span>
                </a>
                <a
                  href={MAPS_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-xl border border-[#E7DEC8] bg-white px-5 py-3 text-xs font-semibold uppercase tracking-wider text-[#1E293B] hover:bg-[#FBF6E8] transition-colors"
                >
                  <span>Open in Maps</span>
                  <ArrowUpRight className="h-4 w-4" />
                </a>
              </div>
            </div>
          </div>

          <div className="lg:col-span-7">
            <DemoInquiryForm
              businessName="The Miracle Classes"
              phone="+91 85790 03281"
              submitLabel="Request Batch Details"
              serviceOptions={[
                "Class 11 & 12 Science Board Coaching",
                "IIT-JEE Preparation Batch",
                "NEET-UG Medical Entrance Batch",
                "Class 10 Foundation Batch",
                "Doubt-Clearing & Academic Counseling",
              ]}
              theme="ivory"
            />
          </div>
        </div>
      </section>

      <footer className="border-t border-[#E7DEC8] py-8 text-center text-xs text-[#64748B]">
        <p>The Miracle Classes · Hanuman Nagar, Kankarbagh · Patna, Bihar</p>
      </footer>
    </div>
  );
}
