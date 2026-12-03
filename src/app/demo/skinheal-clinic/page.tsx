import type { Metadata } from "next";
import {
  ArrowUpRight,
  Award,
  CheckCircle2,
  Clock,
  MapPin,
  Phone,
  ShieldCheck,
  Sparkles,
  Star,
  Stethoscope,
} from "lucide-react";
import { DemoInquiryForm } from "@/components/demo/DemoInquiryForm";

export const metadata: Metadata = {
  title:
    "Skinheal Clinic | Dr. Ankush Ajbani (MD Dermatology) · Skin, Hair & Laser Care in Gotri, Vadodara",
  description:
    "Skinheal Clinic led by Dr. Ankush Ajbani (MBBS, MD Dermatology) in Gotri, Vadodara offers medical dermatology, laser hair reduction, pigmentation care, chemical peels, HydraFacial, and hair loss treatments.",
};

const TREATMENTS = [
  {
    code: "01",
    title: "Clinical & Medical Dermatology",
    description:
      "Evidence-based diagnosis and treatment for acne, chronic fungal infections, eczema, dermatitis, and recurring skin allergies with clear follow-up plans.",
  },
  {
    code: "02",
    title: "Pigmentation & Tone Correction",
    description:
      "Targeted dermatological protocols for melasma, post-acne marks, sun damage, and uneven skin tone tailored to Indian skin phototypes.",
  },
  {
    code: "03",
    title: "Laser Hair Reduction",
    description:
      "Supervised medical-grade laser sessions designed for safe, progressive hair reduction across facial and body zones with minimal downtime.",
  },
  {
    code: "04",
    title: "Chemical Peels & HydraFacial",
    description:
      "Dermatologist-calibrated clinical peels and HydraFacial medi-facials that restore skin clarity, hydration, and barrier balance.",
  },
  {
    code: "05",
    title: "Hair Loss & Alopecia Care",
    description:
      "Root-cause scalp evaluation and structured medical therapy for hair thinning, pattern hair loss, dandruff, and nail disorders.",
  },
  {
    code: "06",
    title: "Skin Tag & Mole Removal",
    description:
      "Precision in-clinic dermatological procedures for safe removal of benign skin tags, warts, and unwanted growths under sterile conditions.",
  },
];

const DIFFERENTIATORS = [
  {
    icon: Stethoscope,
    title: "Led By Dr. Ankush Ajbani (MD Dermatology)",
    detail:
      "Every consultation is personally guided by Dr. Ankush Ajbani (MBBS, M.D. Dermatology, Aesthetic Physician), combining clinical dermatology with aesthetic precision.",
  },
  {
    icon: ShieldCheck,
    title: "Medical-Grade Sterility & Honest Protocols",
    detail:
      "Patients consistently value straightforward diagnoses, transparent medication schedules, and zero unnecessary add-on procedures.",
  },
  {
    icon: Sparkles,
    title: "Dermatology + Aesthetics Under One Roof",
    detail:
      "Seamless care spanning everyday skin and hair disorders alongside advanced laser reduction, chemical peels, and medi-facial treatments.",
  },
  {
    icon: Award,
    title: "4.9-Star Rating Across 1,000+ Reviews",
    detail:
      "Recognized across Vadodara with a 4.9 out of 5 rating across 1,000+ verified patient reviews on Google and Justdial.",
  },
];

const PATIENT_REVIEWS = [
  {
    category: "Thorough Clinical Diagnosis",
    quote:
      "Patients consistently praise Dr. Ankush Ajbani for listening patiently, explaining root causes clearly, and prescribing effective skin and hair regimens.",
    source: "Google & Justdial Review Summary",
  },
  {
    category: "Visible Acne & Pigmentation Results",
    quote:
      "Reviewers across Gotri and West Vadodara highlight steady, lasting improvements in acne, fungal infections, and uneven pigmentation without harsh routines.",
    source: "Vadodara Patient Feedback",
  },
  {
    category: "4.9 Stars · 1,000+ Verified Reviews",
    quote:
      "Maintains a 4.9 out of 5 rating across more than 1,000 patient reviews recognizing clinic hygiene, attentive staff, and dependable aesthetic care.",
    source: "Verified Directory Benchmark",
  },
];

const MAPS_URL =
  "https://www.google.com/maps/search/?api=1&query=Skinheal+Clinic+402+Krisil+Tower+Gotri+Main+Road+Vadodara";

export default function SkinhealClinicPage() {
  return (
    <div
      className="min-h-screen bg-[#F5FAF9] text-[#0F2926] antialiased selection:bg-[#0D9488] selection:text-white"
      style={{ fontFamily: "var(--font-demo-jakarta), sans-serif" }}
    >
      {/* Header */}
      <header className="sticky top-0 z-40 border-b border-[#CBE0DB] bg-[#F5FAF9]/92 backdrop-blur-md">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4 md:px-10">
          <a href="#top" className="flex flex-col">
            <span
              className="text-2xl font-semibold tracking-tight text-[#0F2926]"
              style={{ fontFamily: "var(--font-demo-serif), serif" }}
            >
              Skinheal Clinic
            </span>
            <span
              className="text-[10px] uppercase tracking-[0.22em] text-[#0D9488]"
              style={{ fontFamily: "var(--font-demo-mono), monospace" }}
            >
              Dr. Ankush Ajbani · Gotri · Vadodara
            </span>
          </a>

          <nav className="hidden items-center gap-8 text-xs font-semibold uppercase tracking-[0.15em] text-[#355A55] md:flex">
            <a href="#about" className="hover:text-[#0F2926] transition-colors">
              About
            </a>
            <a href="#services" className="hover:text-[#0F2926] transition-colors">
              Treatments
            </a>
            <a href="#why-us" className="hover:text-[#0F2926] transition-colors">
              Why Us
            </a>
            <a href="#reviews" className="hover:text-[#0F2926] transition-colors">
              Reviews
            </a>
            <a href="#contact" className="hover:text-[#0F2926] transition-colors">
              Book Visit
            </a>
          </nav>

          <a
            href="tel:+917777907223"
            className="inline-flex items-center gap-2 rounded-xl bg-[#0F2926] px-4 py-2.5 text-xs font-semibold text-white hover:bg-[#0D9488] transition-colors"
          >
            <Phone className="h-3.5 w-3.5" />
            <span>+91 77779 07223</span>
          </a>
        </div>
      </header>

      {/* Hero Section */}
      <section id="top" className="relative overflow-hidden border-b border-[#CBE0DB]">
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_top_left,_rgba(13,148,136,0.12),_transparent_55%)]" />
        <div className="mx-auto grid max-w-7xl grid-cols-1 gap-12 px-6 py-20 md:px-10 lg:grid-cols-12 lg:py-28">
          <div className="lg:col-span-7 flex flex-col justify-center">
            <div className="mb-6 inline-flex w-fit items-center gap-2.5 rounded-full border border-[#CBE0DB] bg-white px-4 py-1.5 text-xs font-medium text-[#284743]">
              <Star className="h-3.5 w-3.5 fill-[#0D9488] text-[#0D9488]" />
              <span>4.9 / 5 Rating · 1,000+ Patient Reviews · Gotri, Vadodara</span>
            </div>

            <h1
              className="text-4xl font-semibold leading-[1.08] tracking-tight text-[#0F2926] sm:text-6xl"
              style={{ fontFamily: "var(--font-demo-serif), serif" }}
            >
              Evidence-Based{" "}
              <span className="italic text-[#0D9488]">Skin, Hair &amp; Laser</span> Care
              In Vadodara.
            </h1>

            <p className="mt-6 max-w-2xl text-base leading-relaxed text-[#355A55] sm:text-lg">
              Led by Dr. Ankush Ajbani (MBBS, MD Dermatology) at Krisil Tower on Gotri
              Main Road, Skinheal Clinic delivers clinical dermatology, hair restoration,
              laser reduction, and medical aesthetic treatments grounded in honest science.
            </p>

            <div className="mt-9 flex flex-wrap items-center gap-4">
              <a
                href="#contact"
                className="inline-flex items-center gap-2 rounded-xl bg-[#0F2926] px-7 py-3.5 text-sm font-semibold text-white hover:bg-[#0D9488] transition-colors"
              >
                <span>Book Consultation</span>
                <ArrowUpRight className="h-4 w-4" />
              </a>
              <a
                href="tel:+917777907223"
                className="inline-flex items-center gap-2 rounded-xl border border-[#B7D6CE] bg-white px-6 py-3.5 text-sm font-semibold text-[#0F2926] hover:bg-[#E7F4F1] transition-colors"
              >
                <Phone className="h-4 w-4 text-[#0D9488]" />
                <span>Call +91 77779 07223</span>
              </a>
            </div>

            <div className="mt-12 grid max-w-xl grid-cols-3 gap-6 border-t border-[#CBE0DB] pt-8">
              <div>
                <p
                  className="text-2xl font-semibold text-[#0F2926] sm:text-3xl"
                  style={{ fontFamily: "var(--font-demo-serif), serif" }}
                >
                  4.9 / 5
                </p>
                <p className="mt-1 text-xs uppercase tracking-wider text-[#4D6D68]">
                  Patient Rating
                </p>
              </div>
              <div>
                <p
                  className="text-2xl font-semibold text-[#0F2926] sm:text-3xl"
                  style={{ fontFamily: "var(--font-demo-serif), serif" }}
                >
                  1,000+
                </p>
                <p className="mt-1 text-xs uppercase tracking-wider text-[#4D6D68]">
                  Verified Reviews
                </p>
              </div>
              <div>
                <p
                  className="text-2xl font-semibold text-[#0F2926] sm:text-3xl"
                  style={{ fontFamily: "var(--font-demo-serif), serif" }}
                >
                  MD Skin
                </p>
                <p className="mt-1 text-xs uppercase tracking-wider text-[#4D6D68]">
                  Specialist Led
                </p>
              </div>
            </div>
          </div>

          <div className="lg:col-span-5 flex items-center">
            <div className="w-full rounded-3xl border border-[#CBE0DB] bg-white p-8 shadow-sm">
              <div className="flex items-center justify-between border-b border-[#E5F1EE] pb-5">
                <div>
                  <p
                    className="text-xs uppercase tracking-[0.2em] text-[#0D9488]"
                    style={{ fontFamily: "var(--font-demo-mono), monospace" }}
                  >
                    Clinic Snapshot
                  </p>
                  <h2
                    className="mt-1 text-xl font-semibold text-[#0F2926]"
                    style={{ fontFamily: "var(--font-demo-serif), serif" }}
                  >
                    Dermatology &amp; Aesthetic Center
                  </h2>
                </div>
                <Sparkles className="h-6 w-6 text-[#0D9488]" />
              </div>

              <div className="mt-6 space-y-4">
                {[
                  {
                    title: "Dr. Ankush Ajbani (MD Dermatology)",
                    meta: "Consultant Dermatologist, Venereologist & Aesthetic Physician",
                  },
                  {
                    title: "Clinical Skin, Hair & Nail Care",
                    meta: "Acne, pigmentation, eczema, alopecia & chronic skin conditions",
                  },
                  {
                    title: "Laser, Peels & Medi-Facials",
                    meta: "Laser hair reduction, chemical peels, HydraFacial & tag removal",
                  },
                  {
                    title: "Mon – Sat Consultation Slots",
                    meta: "1:15 PM – 2:00 PM & 5:20 PM – 8:00 PM (Sat till 8:15 PM)",
                  },
                ].map((item) => (
                  <div
                    key={item.title}
                    className="flex items-start gap-3.5 rounded-2xl border border-[#E5F1EE] bg-[#F5FAF9] px-4 py-3.5"
                  >
                    <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-[#0D9488]" />
                    <div>
                      <p className="text-sm font-semibold text-[#0F2926]">{item.title}</p>
                      <p className="mt-0.5 text-xs text-[#4D6D68]">{item.meta}</p>
                    </div>
                  </div>
                ))}
              </div>

              <div className="mt-6 rounded-2xl border border-[#CBE0DB] bg-[#EBF7F4] p-4 text-xs leading-relaxed text-[#284743]">
                402, Krisil Tower, Near Iscon Heights, Above Kotak Mahindra Bank, Gotri
                Main Road, Gotri, Vadodara 390007
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="border-b border-[#CBE0DB] bg-white py-20 md:py-24">
        <div className="mx-auto grid max-w-7xl grid-cols-1 gap-12 px-6 md:px-10 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <p
              className="text-xs font-semibold uppercase tracking-[0.22em] text-[#0D9488]"
              style={{ fontFamily: "var(--font-demo-mono), monospace" }}
            >
              About The Clinic
            </p>
            <h2
              className="mt-3 text-3xl font-semibold tracking-tight text-[#0F2926] sm:text-4xl"
              style={{ fontFamily: "var(--font-demo-serif), serif" }}
            >
              Specialist Dermatology Rooted In Clarity, Precision &amp; Trust.
            </h2>
          </div>

          <div className="lg:col-span-7 space-y-5 text-base leading-relaxed text-[#355A55]">
            <p>
              Located at Krisil Tower on Gotri Main Road in Vadodara, Skinheal Clinic is
              dedicated to diagnosing and treating complex skin, hair, and nail disorders
              alongside medically supervised aesthetic care.
            </p>
            <p>
              Under the guidance of Dr. Ankush Ajbani (MBBS, M.D. Dermatology), every
              patient receives an unhurried clinical evaluation, realistic treatment
              timelines, and customized care spanning medical prescriptions, targeted
              chemical peels, HydraFacials, and laser hair reduction.
            </p>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section id="services" className="border-b border-[#CBE0DB] py-20 md:py-24">
        <div className="mx-auto max-w-7xl px-6 md:px-10">
          <div className="max-w-2xl">
            <p
              className="text-xs font-semibold uppercase tracking-[0.22em] text-[#0D9488]"
              style={{ fontFamily: "var(--font-demo-mono), monospace" }}
            >
              Dermatology &amp; Aesthetic Services
            </p>
            <h2
              className="mt-3 text-3xl font-semibold tracking-tight text-[#0F2926] sm:text-4xl"
              style={{ fontFamily: "var(--font-demo-serif), serif" }}
            >
              Comprehensive Care For Healthy Skin, Hair &amp; Nails.
            </h2>
          </div>

          <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {TREATMENTS.map((treatment) => (
              <div
                key={treatment.code}
                className="rounded-2xl border border-[#CBE0DB] bg-white p-7 transition-colors hover:border-[#0D9488]"
              >
                <span
                  className="text-xs font-semibold text-[#0D9488]"
                  style={{ fontFamily: "var(--font-demo-mono), monospace" }}
                >
                  /{treatment.code}
                </span>
                <h3
                  className="mt-3 text-xl font-semibold text-[#0F2926]"
                  style={{ fontFamily: "var(--font-demo-serif), serif" }}
                >
                  {treatment.title}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-[#4D6D68]">
                  {treatment.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section id="why-us" className="border-b border-[#CBE0DB] bg-white py-20 md:py-24">
        <div className="mx-auto max-w-7xl px-6 md:px-10">
          <div className="max-w-2xl">
            <p
              className="text-xs font-semibold uppercase tracking-[0.22em] text-[#0D9488]"
              style={{ fontFamily: "var(--font-demo-mono), monospace" }}
            >
              Why Choose Skinheal Clinic
            </p>
            <h2
              className="mt-3 text-3xl font-semibold tracking-tight text-[#0F2926] sm:text-4xl"
              style={{ fontFamily: "var(--font-demo-serif), serif" }}
            >
              Trusted Across Vadodara For Honest Clinical Outcomes.
            </h2>
          </div>

          <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2">
            {DIFFERENTIATORS.map((item) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.title}
                  className="flex gap-5 rounded-2xl border border-[#D8E7E3] bg-[#F5FAF9] p-7"
                >
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-[#0D9488]/15 text-[#0D9488]">
                    <Icon className="h-6 w-6" />
                  </div>
                  <div>
                    <h3
                      className="text-lg font-semibold text-[#0F2926]"
                      style={{ fontFamily: "var(--font-demo-serif), serif" }}
                    >
                      {item.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-[#4D6D68]">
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
      <section id="reviews" className="border-b border-[#CBE0DB] py-20 md:py-24">
        <div className="mx-auto max-w-7xl px-6 md:px-10">
          <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
            <div>
              <p
                className="text-xs font-semibold uppercase tracking-[0.22em] text-[#0D9488]"
                style={{ fontFamily: "var(--font-demo-mono), monospace" }}
              >
                Patient Reviews
              </p>
              <h2
                className="mt-3 text-3xl font-semibold tracking-tight text-[#0F2926] sm:text-4xl"
                style={{ fontFamily: "var(--font-demo-serif), serif" }}
              >
                4.9 Stars Across 1,000+ Vadodara Patient Ratings.
              </h2>
            </div>
            <div className="inline-flex items-center gap-2 rounded-xl border border-[#CBE0DB] bg-white px-4 py-2.5 text-sm font-semibold text-[#0F2926]">
              <Star className="h-4 w-4 fill-[#0D9488] text-[#0D9488]" />
              <span>Verified Google &amp; Justdial Rating</span>
            </div>
          </div>

          <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-3">
            {PATIENT_REVIEWS.map((review) => (
              <div
                key={review.category}
                className="flex flex-col justify-between rounded-2xl border border-[#CBE0DB] bg-white p-7"
              >
                <div>
                  <p
                    className="text-xs font-semibold uppercase tracking-wider text-[#0D9488]"
                    style={{ fontFamily: "var(--font-demo-mono), monospace" }}
                  >
                    {review.category}
                  </p>
                  <p className="mt-4 text-sm leading-relaxed text-[#355A55]">
                    &ldquo;{review.quote}&rdquo;
                  </p>
                </div>
                <p className="mt-6 border-t border-[#E5F1EE] pt-4 text-xs font-medium text-[#5B7B76]">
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
              className="text-xs font-semibold uppercase tracking-[0.22em] text-[#0D9488]"
              style={{ fontFamily: "var(--font-demo-mono), monospace" }}
            >
              Book Consultation
            </p>
            <h2
              className="text-3xl font-semibold tracking-tight text-[#0F2926] sm:text-4xl"
              style={{ fontFamily: "var(--font-demo-serif), serif" }}
            >
              Visit Skinheal Clinic In Gotri, Vadodara.
            </h2>
            <p className="text-sm leading-relaxed text-[#4D6D68]">
              Call the clinic desk directly or submit an appointment request for clinical
              dermatology, hair loss evaluation, laser hair reduction, or skin
              rejuvenation sessions.
            </p>

            <div className="space-y-4 pt-2">
              <div className="flex items-start gap-3.5 rounded-2xl border border-[#D8E7E3] bg-[#F5FAF9] p-4">
                <MapPin className="mt-0.5 h-5 w-5 shrink-0 text-[#0D9488]" />
                <div className="text-sm">
                  <p className="font-semibold text-[#0F2926]">Clinic Address</p>
                  <p className="mt-1 leading-relaxed text-[#4D6D68]">
                    402, Krisil Tower, Near Iscon Heights, Above Kotak Mahindra Bank,
                    Gotri Main Road, Gotri, Vadodara, Gujarat 390007
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3.5 rounded-2xl border border-[#D8E7E3] bg-[#F5FAF9] p-4">
                <Clock className="mt-0.5 h-5 w-5 shrink-0 text-[#0D9488]" />
                <div className="text-sm">
                  <p className="font-semibold text-[#0F2926]">Consultation Timings</p>
                  <p className="mt-1 text-[#4D6D68]">
                    Mon – Fri: 1:15 PM – 2:00 PM &amp; 5:20 PM – 8:00 PM
                  </p>
                  <p className="text-[#4D6D68]">
                    Saturday: 1:15 PM – 2:00 PM &amp; 5:20 PM – 8:15 PM · Sunday: Closed
                  </p>
                </div>
              </div>

              <div className="flex flex-wrap gap-3 pt-2">
                <a
                  href="tel:+917777907223"
                  className="inline-flex items-center gap-2 rounded-xl bg-[#0F2926] px-5 py-3 text-xs font-semibold uppercase tracking-wider text-white hover:bg-[#0D9488] transition-colors"
                >
                  <Phone className="h-4 w-4" />
                  <span>+91 77779 07223</span>
                </a>
                <a
                  href={MAPS_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-xl border border-[#CBE0DB] bg-white px-5 py-3 text-xs font-semibold uppercase tracking-wider text-[#0F2926] hover:bg-[#EBF7F4] transition-colors"
                >
                  <span>Open in Maps</span>
                  <ArrowUpRight className="h-4 w-4" />
                </a>
                <a
                  href="https://www.instagram.com/skinhealvadodara/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-xl border border-[#CBE0DB] bg-white px-5 py-3 text-xs font-semibold uppercase tracking-wider text-[#0F2926] hover:bg-[#EBF7F4] transition-colors"
                >
                  <span>Instagram (@skinhealvadodara)</span>
                  <ArrowUpRight className="h-4 w-4 text-[#0D9488]" />
                </a>
              </div>
            </div>
          </div>

          <div className="lg:col-span-7">
            <DemoInquiryForm
              businessName="Skinheal Clinic"
              phone="+91 77779 07223"
              submitLabel="Request Skin Consultation"
              serviceOptions={[
                "Acne, Fungal & Clinical Dermatology",
                "Pigmentation & Uneven Skin Tone",
                "Laser Hair Reduction",
                "Chemical Peels & HydraFacial",
                "Hair Loss & Scalp Treatment",
              ]}
              theme="clinical"
            />
          </div>
        </div>
      </section>

      <footer className="border-t border-[#CBE0DB] py-8 text-center text-xs text-[#5B7B76]">
        <p>
          Skinheal Clinic · Dr. Ankush Ajbani (MD Dermatology) · Gotri Main Road,
          Vadodara
        </p>
      </footer>
    </div>
  );
}
