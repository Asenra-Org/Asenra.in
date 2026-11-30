import type { Metadata } from "next";
import {
  ArrowUpRight,
  CalendarCheck,
  Clock,
  HeartHandshake,
  MapPin,
  Phone,
  ShieldCheck,
  Sparkles,
  Star,
  Stethoscope,
} from "lucide-react";
import { DemoInquiryForm } from "@/components/demo/DemoInquiryForm";

export const metadata: Metadata = {
  title: "Anikethana Oral Care | Family & Implant Dentistry in JP Nagar, Mysuru",
  description:
    "Anikethana Oral Care in JP Nagar 2nd Stage, Mysuru provides gentle family dental care, dental implants, root canal care, and crowns led by Dr. Shankar Prasad.",
};

const SERVICES = [
  {
    code: "01",
    title: "Dental Implants & Prosthodontics",
    description:
      "Predictable single-tooth and multi-unit dental implant restorations designed for long-term chewing stability and natural appearance.",
  },
  {
    code: "02",
    title: "Painless Root Canal Care",
    description:
      "Calm, gentle endodontic treatments focused on relieving toothache while preserving your natural tooth structure comfortably.",
  },
  {
    code: "03",
    title: "Custom Crowns & Bridges",
    description:
      "Precision-crafted ceramic and zirconia crowns that restore bite alignment, strength, and seamless shade matching.",
  },
  {
    code: "04",
    title: "Family & Preventive Dentistry",
    description:
      "Routine oral examinations, ultrasonic scaling, cavity prevention, and gentle care suited for children, adults, and seniors.",
  },
  {
    code: "05",
    title: "Cosmetic Smile Enhancements",
    description:
      "Composite bonding, conservative tooth-colored restorations, and alignment consultations to refine your natural smile.",
  },
  {
    code: "06",
    title: "Emergency & Urgent Tooth Care",
    description:
      "Dedicated emergency support for sudden dental pain, fractured teeth, or swelling with prior phone coordination.",
  },
];

const DIFFERENTIATORS = [
  {
    icon: Stethoscope,
    title: "Unhurried Clinical Attention",
    detail:
      "Led by Dr. Shankar Prasad, daily appointments are paced thoughtfully so every patient receives calm explanations without rush.",
  },
  {
    icon: HeartHandshake,
    title: "Gentle Care For Anxious Patients",
    detail:
      "Patients regularly note the reassuring chairside manner and transparent communication before every procedure.",
  },
  {
    icon: ShieldCheck,
    title: "Clinical Hygiene & Sterilization",
    detail:
      "Strict sterilization protocols, spotless operatories, and supportive clinical staff in the heart of JP Nagar 2nd Stage.",
  },
  {
    icon: Clock,
    title: "Accessible 10 AM – 8 PM Hours",
    detail:
      "Open Monday through Saturday from 10:00 AM to 8:00 PM, plus Sunday emergency availability by prior call.",
  },
];

const REVIEW_HIGHLIGHTS = [
  {
    category: "Gentle & Reassuring Doctor",
    quote:
      "Patients commend Dr. Shankar Prasad for an unhurried, gentle, and reassuring approach that puts nervous dental visitors completely at ease.",
    source: "Magicpin Patient Review Summary",
  },
  {
    category: "Hygiene & Clinical Comfort",
    quote:
      "Clean, modern clinic interiors and attentive support staff make routine check-ups, crowns, and implant visits straightforward and stress-free.",
    source: "Mysuru Local Clinic Feedback",
  },
  {
    category: "4.9-Star Patient Trust",
    quote:
      "Rated 4.9 out of 5 across 26+ verified online ratings for transparent treatment guidance and dependable family oral care.",
    source: "Verified Directory Rating",
  },
];

const MAPS_URL =
  "https://www.google.com/maps/search/?api=1&query=Anikethana+Oral+Care+264+21st+Main+Rd+JP+Nagar+2nd+Stage+Mysuru";

export default function AnikethanaOralCarePage() {
  return (
    <div
      className="min-h-screen bg-[#F5FAF9] text-[#0F2926] antialiased selection:bg-[#0D9488] selection:text-white"
      style={{ fontFamily: "var(--font-demo-jakarta), sans-serif" }}
    >
      {/* Header */}
      <header className="sticky top-0 z-40 border-b border-[#CBE0DB] bg-[#F5FAF9]/90 backdrop-blur-md">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4 md:px-10">
          <a href="#top" className="flex flex-col">
            <span
              className="text-2xl font-semibold tracking-tight text-[#0F2926]"
              style={{ fontFamily: "var(--font-demo-serif), serif" }}
            >
              Anikethana Oral Care
            </span>
            <span className="text-[10px] uppercase tracking-[0.22em] text-[#0D9488]">
              JP Nagar 2nd Stage · Mysuru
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
              Care Standard
            </a>
            <a href="#reviews" className="hover:text-[#0F2926] transition-colors">
              Reviews
            </a>
            <a href="#contact" className="hover:text-[#0F2926] transition-colors">
              Book Visit
            </a>
          </nav>

          <a
            href="tel:+917760411265"
            className="inline-flex items-center gap-2 rounded-xl bg-[#0F2926] px-4 py-2.5 text-xs font-semibold text-white hover:bg-[#0D9488] transition-colors"
          >
            <Phone className="h-3.5 w-3.5" />
            <span>+91 77604 11265</span>
          </a>
        </div>
      </header>

      {/* Hero Section */}
      <section id="top" className="border-b border-[#CBE0DB] bg-gradient-to-b from-white to-[#F5FAF9]">
        <div className="mx-auto grid max-w-7xl grid-cols-1 gap-12 px-6 py-20 md:px-10 lg:grid-cols-12 lg:py-28">
          <div className="lg:col-span-7 flex flex-col justify-center">
            <div className="mb-6 inline-flex w-fit items-center gap-2 rounded-full border border-[#CBE0DB] bg-white px-4 py-1.5 text-xs font-semibold text-[#284743] shadow-xs">
              <Star className="h-3.5 w-3.5 fill-[#0D9488] text-[#0D9488]" />
              <span>4.9 / 5 Patient Rating · Led by Dr. Shankar Prasad</span>
            </div>

            <h1
              className="text-4xl font-semibold leading-[1.08] tracking-tight text-[#0F2926] sm:text-6xl"
              style={{ fontFamily: "var(--font-demo-serif), serif" }}
            >
              Calm, Unhurried Dental Care In{" "}
              <span className="text-[#0D9488]">JP Nagar, Mysuru.</span>
            </h1>

            <p className="mt-6 max-w-2xl text-base leading-relaxed text-[#355A55] sm:text-lg">
              Anikethana Oral Care delivers gentle family dentistry, dental implants, custom
              crowns, and preventive oral care with dedicated one-on-one attention from Dr.
              Shankar Prasad at #264, 21st Main Road, JP Nagar 2nd Stage.
            </p>

            <div className="mt-9 flex flex-wrap items-center gap-4">
              <a
                href="#contact"
                className="inline-flex items-center gap-2 rounded-xl bg-[#0F2926] px-7 py-3.5 text-sm font-semibold text-white hover:bg-[#0D9488] transition-colors"
              >
                <span>Request an Appointment</span>
                <ArrowUpRight className="h-4 w-4" />
              </a>
              <a
                href="https://www.instagram.com/a_dental.clinic/"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-xl border border-[#CBE0DB] bg-white px-6 py-3.5 text-sm font-semibold text-[#0F2926] hover:border-[#0D9488] transition-colors"
              >
                <Sparkles className="h-4 w-4 text-[#0D9488]" />
                <span>@a_dental.clinic</span>
              </a>
            </div>

            <div className="mt-12 grid grid-cols-3 gap-6 border-t border-[#CBE0DB] pt-8 max-w-xl">
              <div>
                <p
                  className="text-2xl font-semibold text-[#0F2926] sm:text-3xl"
                  style={{ fontFamily: "var(--font-demo-serif), serif" }}
                >
                  4.9 / 5
                </p>
                <p className="mt-1 text-xs uppercase tracking-wider text-[#4D6D68]">
                  Online Patient Rating
                </p>
              </div>
              <div>
                <p
                  className="text-2xl font-semibold text-[#0F2926] sm:text-3xl"
                  style={{ fontFamily: "var(--font-demo-serif), serif" }}
                >
                  10–8 PM
                </p>
                <p className="mt-1 text-xs uppercase tracking-wider text-[#4D6D68]">
                  Mon–Sat Clinic Hours
                </p>
              </div>
              <div>
                <p
                  className="text-2xl font-semibold text-[#0F2926] sm:text-3xl"
                  style={{ fontFamily: "var(--font-demo-serif), serif" }}
                >
                  Mysuru
                </p>
                <p className="mt-1 text-xs uppercase tracking-wider text-[#4D6D68]">
                  JP Nagar 2nd Stage
                </p>
              </div>
            </div>
          </div>

          <div className="lg:col-span-5 flex items-center">
            <div className="w-full rounded-3xl border border-[#CBE0DB] bg-white p-8 shadow-sm">
              <div className="flex items-center justify-between border-b border-[#E5F1EE] pb-5">
                <div>
                  <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#0D9488]">
                    Clinical Overview
                  </p>
                  <h2
                    className="mt-1 text-2xl font-semibold text-[#0F2926]"
                    style={{ fontFamily: "var(--font-demo-serif), serif" }}
                  >
                    Patient Care Protocol
                  </h2>
                </div>
                <CalendarCheck className="h-6 w-6 text-[#0D9488]" />
              </div>

              <div className="mt-6 space-y-4">
                {[
                  {
                    step: "01",
                    title: "Thorough Diagnosis",
                    detail: "Clear visual assessment and unhurried consultation",
                  },
                  {
                    step: "02",
                    title: "Transparent Treatment Options",
                    detail: "Restorative, crown, and implant choices explained upfront",
                  },
                  {
                    step: "03",
                    title: "Gentle Execution",
                    detail: "Focused, low-stress chairside care by Dr. Shankar Prasad",
                  },
                  {
                    step: "04",
                    title: "Long-Term Follow-Up",
                    detail: "Preventive check-ups and post-care guidance for families",
                  },
                ].map((item) => (
                  <div
                    key={item.step}
                    className="flex items-start gap-4 rounded-2xl border border-[#E5F1EE] bg-[#F5FAF9] p-4"
                  >
                    <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-[#0D9488]/15 text-xs font-bold text-[#0D9488]">
                      {item.step}
                    </span>
                    <div>
                      <p className="text-sm font-semibold text-[#0F2926]">{item.title}</p>
                      <p className="mt-0.5 text-xs text-[#4D6D68]">{item.detail}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="border-b border-[#CBE0DB] py-20 md:py-24">
        <div className="mx-auto grid max-w-7xl grid-cols-1 gap-12 px-6 md:px-10 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#0D9488]">
              About The Clinic
            </p>
            <h2
              className="mt-3 text-3xl font-semibold tracking-tight text-[#0F2926] sm:text-4xl"
              style={{ fontFamily: "var(--font-demo-serif), serif" }}
            >
              Dentistry Guided By Patience, Hygiene & Trust.
            </h2>
          </div>

          <div className="lg:col-span-7 space-y-5 text-base leading-relaxed text-[#355A55]">
            <p>
              Located near the Police Booth on 21st Main Road in JP Nagar 2nd Stage,
              Anikethana Oral Care is built around a simple clinical promise: limit daily
              bookings so every patient receives unhurried, attentive treatment.
            </p>
            <p>
              Under the guidance of Dr. Shankar Prasad, the clinic welcomes families across
              JP Nagar and Vidyaranyapuram for preventive dentistry, painless restorative
              procedures, custom crowns, and dental implants in a spotless, reassuring
              setting.
            </p>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section id="services" className="border-b border-[#CBE0DB] bg-white py-20 md:py-24">
        <div className="mx-auto max-w-7xl px-6 md:px-10">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#0D9488]">
              Dental Treatments
            </p>
            <h2
              className="mt-3 text-3xl font-semibold tracking-tight text-[#0F2926] sm:text-4xl"
              style={{ fontFamily: "var(--font-demo-serif), serif" }}
            >
              Comprehensive Oral Care For Every Stage Of Life.
            </h2>
          </div>

          <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {SERVICES.map((service) => (
              <div
                key={service.code}
                className="rounded-2xl border border-[#CBE0DB] bg-[#F5FAF9] p-7 transition-colors hover:border-[#0D9488]"
              >
                <span className="text-xs font-bold tracking-widest text-[#0D9488]">
                  {service.code}
                </span>
                <h3
                  className="mt-3 text-xl font-semibold text-[#0F2926]"
                  style={{ fontFamily: "var(--font-demo-serif), serif" }}
                >
                  {service.title}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-[#355A55]">
                  {service.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section id="why-us" className="border-b border-[#CBE0DB] py-20 md:py-24">
        <div className="mx-auto max-w-7xl px-6 md:px-10">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#0D9488]">
              Why Families Choose Us
            </p>
            <h2
              className="mt-3 text-3xl font-semibold tracking-tight text-[#0F2926] sm:text-4xl"
              style={{ fontFamily: "var(--font-demo-serif), serif" }}
            >
              Thoughtful Appointments Without Clinic Rush.
            </h2>
          </div>

          <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2">
            {DIFFERENTIATORS.map((item) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.title}
                  className="flex gap-5 rounded-2xl border border-[#CBE0DB] bg-white p-7 shadow-xs"
                >
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-[#0D9488]/10 text-[#0D9488]">
                    <Icon className="h-6 w-6" />
                  </div>
                  <div>
                    <h3
                      className="text-lg font-semibold text-[#0F2926]"
                      style={{ fontFamily: "var(--font-demo-serif), serif" }}
                    >
                      {item.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-[#355A55]">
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
      <section id="reviews" className="border-b border-[#CBE0DB] bg-white py-20 md:py-24">
        <div className="mx-auto max-w-7xl px-6 md:px-10">
          <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#0D9488]">
                Patient Experience
              </p>
              <h2
                className="mt-3 text-3xl font-semibold tracking-tight text-[#0F2926] sm:text-4xl"
                style={{ fontFamily: "var(--font-demo-serif), serif" }}
              >
                Rated 4.9 / 5 In Mysuru.
              </h2>
            </div>
            <div className="inline-flex items-center gap-2 rounded-xl border border-[#CBE0DB] bg-[#F5FAF9] px-4 py-2.5 text-sm font-semibold text-[#0F2926]">
              <Star className="h-4 w-4 fill-[#0D9488] text-[#0D9488]" />
              <span>26+ Verified Online Ratings</span>
            </div>
          </div>

          <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-3">
            {REVIEW_HIGHLIGHTS.map((review) => (
              <div
                key={review.category}
                className="flex flex-col justify-between rounded-2xl border border-[#CBE0DB] bg-[#F5FAF9] p-7"
              >
                <div>
                  <p className="text-xs font-bold uppercase tracking-wider text-[#0D9488]">
                    {review.category}
                  </p>
                  <p className="mt-4 text-sm leading-relaxed text-[#284743]">
                    &ldquo;{review.quote}&rdquo;
                  </p>
                </div>
                <p className="mt-6 border-t border-[#CBE0DB] pt-4 text-xs font-medium text-[#4D6D68]">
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
            <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#0D9488]">
              Schedule Your Visit
            </p>
            <h2
              className="text-3xl font-semibold tracking-tight text-[#0F2926] sm:text-4xl"
              style={{ fontFamily: "var(--font-demo-serif), serif" }}
            >
              Book A Consultation With Dr. Shankar Prasad.
            </h2>
            <p className="text-sm leading-relaxed text-[#355A55]">
              Call the clinic desk directly or submit your preferred visit slot below for a
              calm, unhurried consultation in JP Nagar 2nd Stage.
            </p>

            <div className="space-y-4 pt-2">
              <div className="flex items-start gap-3.5 rounded-2xl border border-[#CBE0DB] bg-white p-4">
                <MapPin className="mt-0.5 h-5 w-5 shrink-0 text-[#0D9488]" />
                <div className="text-sm">
                  <p className="font-semibold text-[#0F2926]">Clinic Address</p>
                  <p className="mt-1 leading-relaxed text-[#4D6D68]">
                    #264, Anikethana, 20th Cross, 21st Main Road, Near Police Booth, JP Nagar
                    2nd Stage, Mysuru, Karnataka 570031
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3.5 rounded-2xl border border-[#CBE0DB] bg-white p-4">
                <Clock className="mt-0.5 h-5 w-5 shrink-0 text-[#0D9488]" />
                <div className="text-sm">
                  <p className="font-semibold text-[#0F2926]">Clinic Timings</p>
                  <p className="mt-1 text-[#4D6D68]">Mon – Sat: 10:00 AM – 8:00 PM</p>
                  <p className="text-[#4D6D68]">Sunday: Emergency & Prior Appointment</p>
                </div>
              </div>

              <div className="flex flex-wrap gap-3 pt-2">
                <a
                  href="tel:+917760411265"
                  className="inline-flex items-center gap-2 rounded-xl bg-[#0F2926] px-5 py-3 text-xs font-semibold text-white hover:bg-[#0D9488] transition-colors"
                >
                  <Phone className="h-4 w-4" />
                  <span>+91 77604 11265</span>
                </a>
                <a
                  href={MAPS_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-xl border border-[#CBE0DB] bg-white px-5 py-3 text-xs font-semibold text-[#0F2926] hover:border-[#0D9488] transition-colors"
                >
                  <span>Open in Maps</span>
                  <ArrowUpRight className="h-4 w-4" />
                </a>
              </div>
            </div>
          </div>

          <div className="lg:col-span-7">
            <DemoInquiryForm
              businessName="Anikethana Oral Care"
              phone="+91 77604 11265"
              submitLabel="Request Clinic Appointment"
              serviceOptions={[
                "Routine Check-up & Cleaning",
                "Dental Implants Consultation",
                "Root Canal & Pain Relief",
                "Crowns, Bridges & Cosmetic Care",
              ]}
              theme="clinical"
            />
          </div>
        </div>
      </section>

      <footer className="border-t border-[#CBE0DB] bg-white py-8 text-center text-xs text-[#4D6D68]">
        <p>Anikethana Oral Care · JP Nagar 2nd Stage, Mysuru, Karnataka 570031</p>
      </footer>
    </div>
  );
}
