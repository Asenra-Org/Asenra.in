import type { Metadata } from "next";
import {
  ArrowUpRight,
  CalendarClock,
  CheckCircle2,
  Clock,
  HeartHandshake,
  MapPin,
  Phone,
  ShieldCheck,
  Sparkles,
  Stethoscope,
  Star,
} from "lucide-react";
import { DemoInquiryForm } from "@/components/demo/DemoInquiryForm";

export const metadata: Metadata = {
  title:
    "Vedic Dental Clinic | Gentle Family & Multispeciality Dentistry in Peer Muchalla, Zirakpur",
  description:
    "Vedic Dental Clinic led by Dr. Ankita on Peer Muchalla Road (adjoining Sector 20, Panchkula) provides painless root canals, dental implants, preventive care, and restorative dentistry.",
};

const TREATMENTS = [
  {
    code: "01",
    title: "Painless Root Canal Treatment",
    description:
      "Precision endodontic care designed to relieve acute toothache, preserve natural tooth structure, and keep anxious patients completely comfortable.",
  },
  {
    code: "02",
    title: "Dental Implants & Restorations",
    description:
      "Durable single-tooth and multi-tooth implant solutions that restore natural chewing function, jaw alignment, and long-term confidence.",
  },
  {
    code: "03",
    title: "Wisdom Tooth & Gentle Extractions",
    description:
      "Carefully planned surgical and simple extractions backed by clear pre-procedure explanations and calm chairside guidance.",
  },
  {
    code: "04",
    title: "Crowns, Bridges & Prosthetics",
    description:
      "Custom-matched ceramic and zirconia crowns and bridges crafted for accurate bite fit, strength, and seamless aesthetics.",
  },
  {
    code: "05",
    title: "Preventive Scaling & Family Check-Ups",
    description:
      "Routine oral examinations, ultrasonic scaling, cavity fillings, and preventive guidance for children, adults, and senior family members.",
  },
  {
    code: "06",
    title: "Cosmetic Smile Care",
    description:
      "Tooth-colored composite restorations, enamel polishing, and tailored aesthetic dentistry planned around conservative care.",
  },
];

const DIFFERENTIATORS = [
  {
    icon: HeartHandshake,
    title: "Dr. Ankita's Gentle, Pain-Free Approach",
    detail:
      "Patients across the Tricity consistently commend Dr. Ankita for calm communication, patient listening, and anxiety-free dental procedures.",
  },
  {
    icon: Stethoscope,
    title: "Clear Step-by-Step Diagnosis",
    detail:
      "Every treatment option, timeline, and expected cost is explained openly before any procedure begins so families can decide with clarity.",
  },
  {
    icon: ShieldCheck,
    title: "Transparent & Reasonable Fee Structure",
    detail:
      "Built on honest clinical recommendations and fair neighbourhood pricing without unnecessary procedures or hidden surprises.",
  },
  {
    icon: CalendarClock,
    title: "Extended 7-Day Tricity Hours",
    detail:
      "Open Monday to Saturday from 8:00 AM to 9:00 PM, plus Sunday clinic hours from 10:00 AM to 8:00 PM by appointment.",
  },
];

const PATIENT_REVIEWS = [
  {
    category: "Pain-Free Root Canal & Extractions",
    quote:
      "Patients repeatedly praise Dr. Ankita for handling root canal treatments and wisdom tooth extractions gently while keeping nervous visitors completely at ease.",
    source: "Justdial Patient Review Summary",
  },
  {
    category: "Honest Guidance & Fair Pricing",
    quote:
      "Reviewers highlight how clearly every procedure is explained beforehand, paired with clean clinical hygiene and reasonable treatment charges.",
    source: "Tricity Patient Feedback",
  },
  {
    category: "4.9-Star Tricity Reputation",
    quote:
      "Rated 4.9 out of 5 across 439+ verified ratings on Justdial and Magicpin from families in Peer Muchalla, Zirakpur, and Sector 20 Panchkula.",
    source: "Verified Directory Benchmark",
  },
];

const MAPS_URL =
  "https://www.google.com/maps/search/?api=1&query=Vedic+Dental+Clinic+BR+Tower+Peer+Muchalla+Road+Zirakpur";

export default function VedicDentalClinicPage() {
  return (
    <div
      className="min-h-screen bg-[#F5FAF9] text-[#0F2926] antialiased selection:bg-[#0D9488] selection:text-white"
      style={{ fontFamily: "var(--font-demo-jakarta), sans-serif" }}
    >
      {/* Top Bar */}
      <header className="sticky top-0 z-40 border-b border-[#CBE0DB] bg-[#F5FAF9]/92 backdrop-blur-md">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4 md:px-10">
          <a href="#top" className="flex flex-col">
            <span
              className="text-2xl font-semibold tracking-tight text-[#0F2926]"
              style={{ fontFamily: "var(--font-demo-serif), serif" }}
            >
              Vedic Dental Clinic
            </span>
            <span
              className="text-[10px] uppercase tracking-[0.22em] text-[#0D9488]"
              style={{ fontFamily: "var(--font-demo-mono), monospace" }}
            >
              Peer Muchalla · Zirakpur · Tricity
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
            href="tel:+918219210492"
            className="inline-flex items-center gap-2 rounded-xl bg-[#0F2926] px-4 py-2.5 text-xs font-semibold text-white hover:bg-[#0D9488] transition-colors"
          >
            <Phone className="h-3.5 w-3.5" />
            <span>+91 82192 10492</span>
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
              <span>4.9 / 5 Rating · 439+ Reviews · Led by Dr. Ankita</span>
            </div>

            <h1
              className="text-4xl font-semibold leading-[1.08] tracking-tight text-[#0F2926] sm:text-6xl"
              style={{ fontFamily: "var(--font-demo-serif), serif" }}
            >
              Calm, Pain-Free Dentistry For{" "}
              <span className="italic text-[#0D9488]">Every Generation.</span>
            </h1>

            <p className="mt-6 max-w-2xl text-base leading-relaxed text-[#355A55] sm:text-lg">
              Located at BR Tower on Peer Muchalla Road adjoining Sector 20 Panchkula,
              Vedic Dental Clinic pairs Dr. Ankita&apos;s gentle chairside approach with
              modern restorative, endodontic, and preventive dental care.
            </p>

            <div className="mt-9 flex flex-wrap items-center gap-4">
              <a
                href="#contact"
                className="inline-flex items-center gap-2 rounded-xl bg-[#0F2926] px-7 py-3.5 text-sm font-semibold text-white hover:bg-[#0D9488] transition-colors"
              >
                <span>Schedule an Appointment</span>
                <ArrowUpRight className="h-4 w-4" />
              </a>
              <a
                href="tel:+918219210492"
                className="inline-flex items-center gap-2 rounded-xl border border-[#B7D6CE] bg-white px-6 py-3.5 text-sm font-semibold text-[#0F2926] hover:bg-[#E7F4F1] transition-colors"
              >
                <Phone className="h-4 w-4 text-[#0D9488]" />
                <span>Call +91 82192 10492</span>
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
                  439+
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
                  7 Days
                </p>
                <p className="mt-1 text-xs uppercase tracking-wider text-[#4D6D68]">
                  8 AM – 9 PM Mon–Sat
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
                    Patient Care Standards
                  </h2>
                </div>
                <Sparkles className="h-6 w-6 text-[#0D9488]" />
              </div>

              <div className="mt-6 space-y-4">
                {[
                  {
                    title: "Dr. Ankita · Lead Dental Surgeon",
                    meta: "Known across Peer Muchalla & Sector 20 for gentle, reassuring care",
                  },
                  {
                    title: "Endodontics & Implant Dentistry",
                    meta: "Root canals, crowns, bridges, and missing tooth replacement",
                  },
                  {
                    title: "Sterilized & Hygienic Clinical Setup",
                    meta: "Strict instrument sterilization and clean operatory standards",
                  },
                  {
                    title: "Flexible Morning & Evening Timings",
                    meta: "8:00 AM – 9:00 PM (Mon–Sat) · Sunday by appointment",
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
                BR Tower, Peer Muchalla Road, Adjoining Sector 20 Panchkula, Zirakpur,
                Punjab 160104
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
              Trusted Family Oral Care On The Panchkula–Zirakpur Border.
            </h2>
          </div>

          <div className="lg:col-span-7 space-y-5 text-base leading-relaxed text-[#355A55]">
            <p>
              Vedic Dental Clinic serves families, working professionals, and senior
              residents across Peer Muchalla, Sector 20 Panchkula, and the broader
              Chandigarh Tricity with attentive, ethical dentistry.
            </p>
            <p>
              Led by Dr. Ankita, the clinic has earned a 4.9-star reputation across more
              than 439 patient reviews by keeping appointments unhurried, explaining
              clinical X-rays and treatment choices in plain language, and delivering
              dependable pain-free care at transparent prices.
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
              Clinical Services
            </p>
            <h2
              className="mt-3 text-3xl font-semibold tracking-tight text-[#0F2926] sm:text-4xl"
              style={{ fontFamily: "var(--font-demo-serif), serif" }}
            >
              Preventive, Restorative & Implant Care Under One Roof.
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
              Why Choose Vedic Dental
            </p>
            <h2
              className="mt-3 text-3xl font-semibold tracking-tight text-[#0F2926] sm:text-4xl"
              style={{ fontFamily: "var(--font-demo-serif), serif" }}
            >
              Built Around Comfort, Clinical Precision & Honesty.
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
                    <p className="mt-2 text-sm leading-relaxed text-[#4D6D68]">{item.detail}</p>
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
                4.9 Stars Across 439+ Tricity Patient Ratings.
              </h2>
            </div>
            <div className="inline-flex items-center gap-2 rounded-xl border border-[#CBE0DB] bg-white px-4 py-2.5 text-sm font-semibold text-[#0F2926]">
              <Star className="h-4 w-4 fill-[#0D9488] text-[#0D9488]" />
              <span>Verified Justdial & Magicpin Reviews</span>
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
              Visit Vedic Dental Clinic In Peer Muchalla.
            </h2>
            <p className="text-sm leading-relaxed text-[#4D6D68]">
              Call the clinic desk directly or submit an appointment request below for
              root canal evaluations, implant consultations, or routine dental check-ups.
            </p>

            <div className="space-y-4 pt-2">
              <div className="flex items-start gap-3.5 rounded-2xl border border-[#D8E7E3] bg-[#F5FAF9] p-4">
                <MapPin className="mt-0.5 h-5 w-5 shrink-0 text-[#0D9488]" />
                <div className="text-sm">
                  <p className="font-semibold text-[#0F2926]">Clinic Address</p>
                  <p className="mt-1 leading-relaxed text-[#4D6D68]">
                    BR Tower, Peer Muchalla Road (Adjoining Sector 20 Panchkula),
                    Zirakpur, Punjab 160104
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3.5 rounded-2xl border border-[#D8E7E3] bg-[#F5FAF9] p-4">
                <Clock className="mt-0.5 h-5 w-5 shrink-0 text-[#0D9488]" />
                <div className="text-sm">
                  <p className="font-semibold text-[#0F2926]">Consultation Hours</p>
                  <p className="mt-1 text-[#4D6D68]">Mon – Sat: 8:00 AM – 9:00 PM</p>
                  <p className="text-[#4D6D68]">Sunday: 10:00 AM – 8:00 PM (By Appointment)</p>
                </div>
              </div>

              <div className="flex flex-wrap gap-3 pt-2">
                <a
                  href="tel:+918219210492"
                  className="inline-flex items-center gap-2 rounded-xl bg-[#0F2926] px-5 py-3 text-xs font-semibold uppercase tracking-wider text-white hover:bg-[#0D9488] transition-colors"
                >
                  <Phone className="h-4 w-4" />
                  <span>+91 82192 10492</span>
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
              </div>
            </div>
          </div>

          <div className="lg:col-span-7">
            <DemoInquiryForm
              businessName="Vedic Dental Clinic"
              phone="+91 82192 10492"
              submitLabel="Request Dental Appointment"
              serviceOptions={[
                "Routine Check-Up & Scaling",
                "Painless Root Canal Consultation",
                "Dental Implants & Crowns",
                "Wisdom Tooth & Extraction Care",
                "Cosmetic & Family Dentistry",
              ]}
              theme="clinical"
            />
          </div>
        </div>
      </section>

      <footer className="border-t border-[#CBE0DB] py-8 text-center text-xs text-[#5B7B76]">
        <p>Vedic Dental Clinic · Peer Muchalla, Zirakpur, Punjab 160104</p>
      </footer>
    </div>
  );
}
