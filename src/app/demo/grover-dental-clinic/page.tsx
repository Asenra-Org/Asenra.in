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
  Stethoscope,
  Star,
} from "lucide-react";
import { DemoInquiryForm } from "@/components/demo/DemoInquiryForm";

export const metadata: Metadata = {
  title:
    "Grover Dental Clinic | Four Generations of Dental Care in Adarsh Nagar & Raja Park, Jaipur",
  description:
    "Established in 1948, Grover Dental Clinic in Adarsh Nagar and Raja Park, Jaipur offers dental implants, braces, clear aligners, single-visit RCT, and restorative dentistry.",
};

const TREATMENTS = [
  {
    code: "01",
    title: "Dental Implants & Prosthodontics",
    description:
      "Precision single-tooth and full-arch dental implants planned by MDS prosthodontic specialists for natural chewing function and long-term durability.",
  },
  {
    code: "02",
    title: "Braces & Clear Aligners",
    description:
      "Modern orthodontic alignment programs including clear aligner trays and ceramic or metal braces tailored for teens and working adults.",
  },
  {
    code: "03",
    title: "Single-Visit Root Canal Treatment",
    description:
      "Pain-free endodontic therapy designed to preserve natural teeth comfortably with sterilized instruments and calm chairside care.",
  },
  {
    code: "04",
    title: "Wisdom Tooth & Surgical Extractions",
    description:
      "Carefully managed impacted wisdom tooth removals and gentle extractions backed by clear post-operative guidance.",
  },
  {
    code: "05",
    title: "Post & Core Crowns and Bridges",
    description:
      "Custom-fitted ceramic and zirconia crowns, bridges, and restorative work engineered for accurate bite comfort and natural aesthetics.",
  },
  {
    code: "06",
    title: "Preventive & Family Dentistry",
    description:
      "Comprehensive oral check-ups, ultrasonic scaling, tooth-colored fillings, and long-term preventive guidance across generations.",
  },
];

const DIFFERENTIATORS = [
  {
    icon: Award,
    title: "Serving Jaipur Since 1948",
    detail:
      "Founded by Dr. M.L. Grover and carried forward across four generations including Dr. K.D. Grover, Dr. Vandana Grover, Dr. Mihir Grover, Dr. Harshpreet Grover, and Dr. Ishan Grover.",
  },
  {
    icon: ShieldCheck,
    title: "Modern Sterilization & Pain-Free Protocols",
    detail:
      "Patients consistently recognize the spotless clinical environment, sterilized instrumentation, and gentle execution during root canals and extractions.",
  },
  {
    icon: Stethoscope,
    title: "Two Central Jaipur Clinics",
    detail:
      "Conveniently accessible at Bees Dukan in Adarsh Nagar (Acharya Kriplani Marg) and Raja Park (Corner of Deepak Marg) for families across East and Central Jaipur.",
  },
  {
    icon: Sparkles,
    title: "5.0-Star Reputation Across 1,100+ Reviews",
    detail:
      "One of Jaipur's most trusted dental practices, maintaining a 5.0-star rating across over 1,100 patient reviews on Google and Justdial.",
  },
];

const PATIENT_REVIEWS = [
  {
    category: "Gentle & Pain-Free Procedures",
    quote:
      "Patients consistently praise the doctors for calm, unhurried consultations and painless root canal treatments, scaling, and wisdom tooth extractions.",
    source: "Google & Justdial Review Summary",
  },
  {
    category: "Four Generations of Trust",
    quote:
      "Jaipur families highlight decades of multi-generational care, clear treatment explanations, and honest clinical recommendations without unnecessary procedures.",
    source: "Jaipur Patient Feedback",
  },
  {
    category: "5.0 Stars · 1,100+ Verified Reviews",
    quote:
      "Maintains a 5.0 out of 5 rating across 1,100+ local reviews recognizing pristine hygiene, modern dental equipment, and attentive clinical staff.",
    source: "Verified Directory Benchmark",
  },
];

const MAPS_URL =
  "https://www.google.com/maps/search/?api=1&query=Grover+Dental+Clinic+633+Acharya+Kriplani+Marg+Bees+Dukan+Adarsh+Nagar+Jaipur";

export default function GroverDentalClinicPage() {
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
              Grover Dental Clinic
            </span>
            <span
              className="text-[10px] uppercase tracking-[0.22em] text-[#0D9488]"
              style={{ fontFamily: "var(--font-demo-mono), monospace" }}
            >
              Est. 1948 · Adarsh Nagar &amp; Raja Park · Jaipur
            </span>
          </a>

          <nav className="hidden items-center gap-8 text-xs font-semibold uppercase tracking-[0.15em] text-[#355A55] md:flex">
            <a href="#about" className="hover:text-[#0F2926] transition-colors">
              Heritage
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
            href="tel:+917041539054"
            className="inline-flex items-center gap-2 rounded-xl bg-[#0F2926] px-4 py-2.5 text-xs font-semibold text-white hover:bg-[#0D9488] transition-colors"
          >
            <Phone className="h-3.5 w-3.5" />
            <span>+91 70415 39054</span>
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
              <span>5.0 / 5 Rating · 1,100+ Reviews · Serving Jaipur Since 1948</span>
            </div>

            <h1
              className="text-4xl font-semibold leading-[1.08] tracking-tight text-[#0F2926] sm:text-6xl"
              style={{ fontFamily: "var(--font-demo-serif), serif" }}
            >
              Four Generations Of{" "}
              <span className="italic text-[#0D9488]">Precision Dentistry</span> In Jaipur.
            </h1>

            <p className="mt-6 max-w-2xl text-base leading-relaxed text-[#355A55] sm:text-lg">
              Founded in 1948 and trusted by Jaipur families across Adarsh Nagar and Raja
              Park, Grover Dental Clinic pairs specialist prosthodontics, implants,
              aligners, and single-visit root canals with gentle clinical care.
            </p>

            <div className="mt-9 flex flex-wrap items-center gap-4">
              <a
                href="#contact"
                className="inline-flex items-center gap-2 rounded-xl bg-[#0F2926] px-7 py-3.5 text-sm font-semibold text-white hover:bg-[#0D9488] transition-colors"
              >
                <span>Book an Appointment</span>
                <ArrowUpRight className="h-4 w-4" />
              </a>
              <a
                href="tel:+919024717319"
                className="inline-flex items-center gap-2 rounded-xl border border-[#B7D6CE] bg-white px-6 py-3.5 text-sm font-semibold text-[#0F2926] hover:bg-[#E7F4F1] transition-colors"
              >
                <Phone className="h-4 w-4 text-[#0D9488]" />
                <span>Call +91 90247 17319</span>
              </a>
            </div>

            <div className="mt-12 grid max-w-xl grid-cols-3 gap-6 border-t border-[#CBE0DB] pt-8">
              <div>
                <p
                  className="text-2xl font-semibold text-[#0F2926] sm:text-3xl"
                  style={{ fontFamily: "var(--font-demo-serif), serif" }}
                >
                  5.0 / 5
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
                  1,100+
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
                  Est. 1948
                </p>
                <p className="mt-1 text-xs uppercase tracking-wider text-[#4D6D68]">
                  4th Gen Legacy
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
                    Multi-Specialty Dental Team
                  </h2>
                </div>
                <Sparkles className="h-6 w-6 text-[#0D9488]" />
              </div>

              <div className="mt-6 space-y-4">
                {[
                  {
                    title: "4 Generations of Dental Specialists",
                    meta: "Dr. K.D., Dr. Vandana, Dr. Mihir (MDS), Dr. Harshpreet & Dr. Ishan Grover",
                  },
                  {
                    title: "Implants, Braces & Clear Aligners",
                    meta: "Specialist restorative, orthodontic, and prosthodontic care",
                  },
                  {
                    title: "Single-Visit Root Canal & Extractions",
                    meta: "Comfort-focused procedures with high sterilization standards",
                  },
                  {
                    title: "Open 7 Days in Central Jaipur",
                    meta: "Mon–Sat: 9:30 AM – 1:30 PM & 5:30 PM – 8:00 PM · Sun: 11 AM – 1:30 PM",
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
                Adarsh Nagar: 633, Acharya Kriplani Marg, Bees Dukan · Raja Park: 362/1,
                Corner of Deepak Marg, Jaipur 302004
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
              A 75+ Year Jaipur Legacy Built On Honest Clinical Excellence.
            </h2>
          </div>

          <div className="lg:col-span-7 space-y-5 text-base leading-relaxed text-[#355A55]">
            <p>
              Originally established in 1948 by Dr. M.L. Grover, Grover Dental Clinic &amp;
              Smile Improvement Centre has cared for multiple generations of Jaipur
              households across Adarsh Nagar, Bees Dukan, and Raja Park.
            </p>
            <p>
              Today, a multidisciplinary family team led by senior doctors and fourth-generation
              specialists combines conservative diagnosis, digital precision, and strict
              sterilization protocols across implants, clear aligners, single-visit RCTs,
              and comprehensive family dentistry.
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
              Comprehensive Dental &amp; Smile Care Under One Roof.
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
              Why Choose Grover Dental
            </p>
            <h2
              className="mt-3 text-3xl font-semibold tracking-tight text-[#0F2926] sm:text-4xl"
              style={{ fontFamily: "var(--font-demo-serif), serif" }}
            >
              Legacy Trust Paired With Modern Specialist Dentistry.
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
                5.0 Stars Across 1,100+ Jaipur Patient Ratings.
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
              Visit Grover Dental Clinic In Adarsh Nagar Or Raja Park.
            </h2>
            <p className="text-sm leading-relaxed text-[#4D6D68]">
              Call the clinic desk directly or submit an appointment request for dental
              implants, braces and clear aligners, root canals, or family oral care.
            </p>

            <div className="space-y-4 pt-2">
              <div className="flex items-start gap-3.5 rounded-2xl border border-[#D8E7E3] bg-[#F5FAF9] p-4">
                <MapPin className="mt-0.5 h-5 w-5 shrink-0 text-[#0D9488]" />
                <div className="text-sm">
                  <p className="font-semibold text-[#0F2926]">Jaipur Clinic Locations</p>
                  <p className="mt-1 leading-relaxed text-[#4D6D68]">
                    Adarsh Nagar: 633, Acharya Kriplani Marg, Anand Puri, Bees Dukan,
                    Jaipur 302004
                  </p>
                  <p className="mt-1 leading-relaxed text-[#4D6D68]">
                    Raja Park: 362/1, Raja Park, Corner of Deepak Marg, Jaipur 302004
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3.5 rounded-2xl border border-[#D8E7E3] bg-[#F5FAF9] p-4">
                <Clock className="mt-0.5 h-5 w-5 shrink-0 text-[#0D9488]" />
                <div className="text-sm">
                  <p className="font-semibold text-[#0F2926]">Clinic Timings</p>
                  <p className="mt-1 text-[#4D6D68]">
                    Mon – Sat: 9:30 AM – 1:30 PM &amp; 5:30 PM – 8:00 PM
                  </p>
                  <p className="text-[#4D6D68]">Sunday: 11:00 AM – 1:30 PM</p>
                </div>
              </div>

              <div className="flex flex-wrap gap-3 pt-2">
                <a
                  href="tel:+917041539054"
                  className="inline-flex items-center gap-2 rounded-xl bg-[#0F2926] px-5 py-3 text-xs font-semibold uppercase tracking-wider text-white hover:bg-[#0D9488] transition-colors"
                >
                  <Phone className="h-4 w-4" />
                  <span>+91 70415 39054</span>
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
                  href="https://www.instagram.com/grover.dental.clinic/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-xl border border-[#CBE0DB] bg-white px-5 py-3 text-xs font-semibold uppercase tracking-wider text-[#0F2926] hover:bg-[#EBF7F4] transition-colors"
                >
                  <span>Instagram (@grover.dental.clinic)</span>
                  <ArrowUpRight className="h-4 w-4 text-[#0D9488]" />
                </a>
              </div>
            </div>
          </div>

          <div className="lg:col-span-7">
            <DemoInquiryForm
              businessName="Grover Dental Clinic"
              phone="+91 70415 39054"
              submitLabel="Request Dental Appointment"
              serviceOptions={[
                "Dental Implants & Prosthodontics",
                "Braces & Clear Aligners",
                "Single-Visit Root Canal Treatment",
                "Wisdom Tooth & Extraction Care",
                "Preventive Check-Up & Scaling",
              ]}
              theme="clinical"
            />
          </div>
        </div>
      </section>

      <footer className="border-t border-[#CBE0DB] py-8 text-center text-xs text-[#5B7B76]">
        <p>Grover Dental Clinic · Est. 1948 · Adarsh Nagar &amp; Raja Park, Jaipur</p>
      </footer>
    </div>
  );
}
