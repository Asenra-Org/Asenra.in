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
  Stethoscope,
  Star,
} from "lucide-react";
import { DemoInquiryForm } from "@/components/demo/DemoInquiryForm";

export const metadata: Metadata = {
  title: "Dental Studio by Dr. Komal | Multi-Specialty Dental Clinic in Indore",
  description:
    "Dental Studio by Dr. Komal in Sri Mangal Nagar, Indore offers painless root canals, dental implants, clear aligners, smile makeovers, and pediatric dentistry 7 days a week.",
};

const TREATMENTS = [
  {
    code: "01",
    title: "Dental Implants & Rehabilitation",
    description:
      "Precision implant placement and crown restorations engineered to restore natural chewing strength and aesthetics.",
  },
  {
    code: "02",
    title: "Painless Root Canal Treatment",
    description:
      "Gentle endodontic care designed to relieve toothache comfortably and preserve your natural tooth structure.",
  },
  {
    code: "03",
    title: "Clear Aligners & Braces",
    description:
      "Customized orthodontic alignment plans for teens and adults seeking discreet, predictable smile correction.",
  },
  {
    code: "04",
    title: "Smile Makeovers & Teeth Whitening",
    description:
      "Cosmetic enamel brightening, composite bonding, and aesthetic contouring tailored to facial harmony.",
  },
  {
    code: "05",
    title: "Crowns, Bridges & Restorations",
    description:
      "Durable ceramic and zirconia prosthetics crafted for exact bite fit, stain resistance, and long-term comfort.",
  },
  {
    code: "06",
    title: "Pediatric Dental Care & Scaling",
    description:
      "Calm, child-friendly checkups, preventive cleanings, and routine oral hygiene visits for the entire family.",
  },
];

const CLINICAL_PILLARS = [
  {
    icon: ShieldCheck,
    title: "Strict Clinical Hygiene & Sterilization",
    detail:
      "Consistent patient praise for sanitized operatories, sterilized instruments, and calm chairside protocols.",
  },
  {
    icon: HeartHandshake,
    title: "Gentle, Transparent Consultations",
    detail:
      "Dr. Komal and the clinical team explain every diagnosis clearly before treatment begins so patients feel completely at ease.",
  },
  {
    icon: Clock,
    title: "Open 7 Days a Week (8 AM – 10 PM)",
    detail:
      "Extended morning and evening availability Monday through Sunday for working professionals, students, and families.",
  },
  {
    icon: Star,
    title: "5.0-Star Reputation in Indore",
    detail:
      "Backed by 113+ five-star patient reviews across Justdial and Magicpin from families in Sri Mangal Nagar and Bicholi Road.",
  },
];

const PATIENT_HIGHLIGHTS = [
  {
    topic: "Patient Comfort & Care",
    quote:
      "Polite, friendly team and gentle handling during procedures—even anxious first-time visitors report stress-free appointments.",
    badge: "5.0 / 5 Patient Rating",
  },
  {
    topic: "Hygiene & Clinic Environment",
    quote:
      "Frequently commended across Indore reviews for spotless treatment rooms, modern equipment, and strict sanitization.",
    badge: "113+ Verified Reviews",
  },
  {
    topic: "Clear Diagnosis & Expertise",
    quote:
      "Patients appreciate Dr. Komal's thorough explanations for root canals, aligners, implants, and preventive dental care.",
    badge: "Justdial & Magicpin",
  },
];

const MAPS_URL =
  "https://www.google.com/maps/search/?api=1&query=Dental+Studio+by+Dr.+Komal+377+Sri+Mangal+Nagar+Indore";

export default function DentalStudioDrKomalPage() {
  return (
    <div
      className="min-h-screen bg-[#FAFCFB] text-[#0F2926] antialiased selection:bg-[#0D9488] selection:text-white"
      style={{ fontFamily: "var(--font-demo-jakarta), sans-serif" }}
    >
      {/* Navigation */}
      <header className="sticky top-0 z-40 border-b border-[#DCEAE6] bg-[#FAFCFB]/95 backdrop-blur-md">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4 md:px-10">
          <a href="#top" className="flex items-center gap-3">
            <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#0F2926] text-[#5EEAD4]">
              <Stethoscope className="h-4 w-4" />
            </span>
            <div className="leading-tight">
              <span className="block text-base font-bold tracking-tight text-[#0F2926] sm:text-lg">
                Dental Studio by Dr. Komal
              </span>
              <span className="text-[11px] font-medium text-[#4D6D68]">
                Sri Mangal Nagar · Indore
              </span>
            </div>
          </a>

          <nav className="hidden items-center gap-7 text-xs font-semibold uppercase tracking-[0.14em] text-[#4D6D68] md:flex">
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
              Book
            </a>
          </nav>

          <a
            href="tel:+917230095361"
            className="inline-flex items-center gap-2 rounded-full bg-[#0F2926] px-4 py-2.5 text-xs font-semibold text-white transition-colors hover:bg-[#0D9488]"
          >
            <Phone className="h-3.5 w-3.5" />
            <span>+91 72300 95361</span>
          </a>
        </div>
      </header>

      {/* Hero Section */}
      <section id="top" className="border-b border-[#DCEAE6] bg-gradient-to-b from-[#F2F9F7] to-[#FAFCFB] pt-14 pb-20 md:pt-24 md:pb-28">
        <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-12 px-6 md:px-10 lg:grid-cols-12">
          <div className="lg:col-span-7 space-y-6">
            <div className="inline-flex items-center gap-2.5 rounded-full border border-[#CBE0DB] bg-white px-4 py-1.5 text-xs font-semibold text-[#0F2926]">
              <Star className="h-3.5 w-3.5 fill-[#0D9488] text-[#0D9488]" />
              <span>5.0 Rating · 113+ Patient Reviews · Open 7 Days</span>
            </div>

            <h1 className="text-4xl font-extrabold leading-[1.06] tracking-tight text-[#0F2926] sm:text-5xl lg:text-6xl">
              Gentle, Precision Dentistry for Confident Smiles in Indore.
            </h1>

            <p className="max-w-xl text-base leading-relaxed text-[#4D6D68] md:text-lg">
              Comprehensive oral care at Sri Mangal Nagar near Ashish Nagar and
              Bicholi Hapsi Road—combining painless procedures, strict hygiene
              standards, and attentive care by Dr. Komal.
            </p>

            <div className="flex flex-wrap items-center gap-4 pt-2">
              <a
                href="#contact"
                className="inline-flex items-center gap-2 rounded-full bg-[#0F2926] px-7 py-3.5 text-sm font-semibold text-white transition-colors hover:bg-[#0D9488]"
              >
                <span>Schedule Appointment</span>
                <CalendarCheck className="h-4 w-4" />
              </a>
              <a
                href="tel:+917230095361"
                className="inline-flex items-center gap-2 rounded-full border border-[#CBE0DB] bg-white px-7 py-3.5 text-sm font-semibold text-[#0F2926] transition-colors hover:border-[#0F2926]"
              >
                <Phone className="h-4 w-4 text-[#0D9488]" />
                <span>Call +91 72300 95361</span>
              </a>
            </div>
          </div>

          {/* Clinical Trust Card */}
          <div className="lg:col-span-5">
            <div className="rounded-3xl border border-[#CBE0DB] bg-white p-8 shadow-lg shadow-[#0F2926]/5">
              <div className="mb-6 flex items-center justify-between border-b border-[#E6F0ED] pb-5">
                <div>
                  <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#0D9488]">
                    Clinic Schedule & Care
                  </p>
                  <p className="mt-1 text-xl font-bold text-[#0F2926]">
                    Dental Studio by Dr. Komal
                  </p>
                </div>
                <Sparkles className="h-6 w-6 text-[#0D9488]" />
              </div>

              <div className="space-y-3.5 text-sm">
                <div className="flex items-center justify-between rounded-xl bg-[#F5FAF9] px-4 py-3.5">
                  <span className="font-medium text-[#284743]">Clinic Hours</span>
                  <span className="font-semibold text-[#0F2926]">
                    8:00 AM – 10:00 PM
                  </span>
                </div>
                <div className="flex items-center justify-between rounded-xl bg-[#F5FAF9] px-4 py-3.5">
                  <span className="font-medium text-[#284743]">Days Open</span>
                  <span className="font-semibold text-[#0F2926]">
                    Monday – Sunday
                  </span>
                </div>
                <div className="flex items-center justify-between rounded-xl bg-[#F5FAF9] px-4 py-3.5">
                  <span className="font-medium text-[#284743]">Location</span>
                  <span className="font-semibold text-[#0F2926]">
                    377, Sri Mangal Nagar
                  </span>
                </div>
                <div className="flex items-center justify-between rounded-xl bg-[#F5FAF9] px-4 py-3.5">
                  <span className="font-medium text-[#284743]">Patient Score</span>
                  <span className="font-semibold text-[#0D9488]">
                    5.0 / 5.0 (113+ Reviews)
                  </span>
                </div>
              </div>

              <div className="mt-6 rounded-2xl bg-[#0F2926] p-5 text-white">
                <p className="text-xs uppercase tracking-[0.16em] text-[#5EEAD4]">
                  Direct Desk Lines
                </p>
                <p className="mt-1.5 text-lg font-bold">
                  +91 72300 95361 · +91 93033 59622
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="border-b border-[#DCEAE6] py-20 md:py-28">
        <div className="mx-auto grid max-w-7xl grid-cols-1 gap-12 px-6 md:px-10 lg:grid-cols-12">
          <div className="lg:col-span-5 space-y-4">
            <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#0D9488]">
              About the Clinic
            </p>
            <h2 className="text-3xl font-bold tracking-tight text-[#0F2926] md:text-4xl">
              Modern Oral Healthcare Built Around Patient Comfort.
            </h2>
          </div>

          <div className="lg:col-span-7 space-y-5 text-[#4D6D68] leading-relaxed">
            <p className="text-base md:text-lg text-[#284743]">
              Situated at 377, Sri Mangal Nagar near Ashish Nagar and Bicholi
              Hapsi Main Road in Indore, Dental Studio by Dr. Komal serves
              patients seeking reliable, hygienic, and unhurried dental care.
            </p>
            <p className="text-base">
              From routine checkups and pediatric dentistry to clear aligners,
              painless root canals, and implant rehabilitation, every procedure
              prioritizes clinical transparency, gentle technique, and lasting
              oral health.
            </p>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section id="services" className="border-b border-[#DCEAE6] bg-white py-20 md:py-28">
        <div className="mx-auto max-w-7xl px-6 md:px-10">
          <div className="mb-14 flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#0D9488]">
                Dental Treatments
              </p>
              <h2 className="mt-2 text-3xl font-bold tracking-tight text-[#0F2926] md:text-4xl">
                Comprehensive Care Under One Roof
              </h2>
            </div>
            <p className="max-w-md text-sm text-[#4D6D68]">
              Tailored preventive, restorative, and cosmetic dental treatments
              for children, adults, and senior patients.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {TREATMENTS.map((treatment) => (
              <div
                key={treatment.code}
                className="rounded-2xl border border-[#DCEAE6] bg-[#FAFCFB] p-7 transition-colors hover:border-[#0D9488]"
              >
                <span
                  className="text-xs font-semibold tracking-[0.18em] text-[#0D9488]"
                  style={{ fontFamily: "var(--font-demo-mono), monospace" }}
                >
                  {treatment.code}
                </span>
                <h3 className="mt-4 text-lg font-bold text-[#0F2926]">
                  {treatment.title}
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-[#4D6D68]">
                  {treatment.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section id="why-us" className="border-b border-[#DCEAE6] py-20 md:py-28">
        <div className="mx-auto max-w-7xl px-6 md:px-10">
          <div className="mb-14 max-w-2xl">
            <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#0D9488]">
              Why Choose Us
            </p>
            <h2 className="mt-2 text-3xl font-bold tracking-tight text-[#0F2926] md:text-4xl">
              Clinical Excellence Recognized Across Indore
            </h2>
          </div>

          <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
            {CLINICAL_PILLARS.map((item) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.title}
                  className="flex gap-5 rounded-2xl border border-[#DCEAE6] bg-white p-7"
                >
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-[#EBF7F5] text-[#0D9488]">
                    <Icon className="h-5 w-5" />
                  </div>
                  <div>
                    <h3 className="text-lg font-bold text-[#0F2926]">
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

      {/* Reviews / Testimonials */}
      <section id="reviews" className="border-b border-[#DCEAE6] bg-[#0F2926] py-20 text-white md:py-28">
        <div className="mx-auto max-w-7xl px-6 md:px-10">
          <div className="mb-14 flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#5EEAD4]">
                Patient Testimonials
              </p>
              <h2 className="mt-2 text-3xl font-bold tracking-tight text-white md:text-4xl">
                Consistent 5.0-Star Care Across 113+ Reviews
              </h2>
            </div>

            <div className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/10 px-5 py-2.5 text-sm font-semibold">
              <Star className="h-4 w-4 fill-[#5EEAD4] text-[#5EEAD4]" />
              <span>5.0 / 5.0 Verified Patient Score</span>
            </div>
          </div>

          <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
            {PATIENT_HIGHLIGHTS.map((item) => (
              <div
                key={item.topic}
                className="flex flex-col justify-between rounded-2xl border border-white/10 bg-[#163834] p-7"
              >
                <div>
                  <span className="text-xs font-bold uppercase tracking-wider text-[#5EEAD4]">
                    {item.topic}
                  </span>
                  <p className="mt-4 text-sm leading-relaxed text-[#E3F1EE]">
                    &ldquo;{item.quote}&rdquo;
                  </p>
                </div>
                <p className="mt-6 border-t border-white/10 pt-4 text-xs font-medium text-[#9AC2BC]">
                  {item.badge}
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
            <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#0D9488]">
              Book a Visit
            </p>
            <h2 className="text-3xl font-bold tracking-tight text-[#0F2926] md:text-4xl">
              Visit Dental Studio by Dr. Komal
            </h2>
            <p className="text-sm leading-relaxed text-[#4D6D68]">
              Call ahead or send an appointment request for checkups, pain
              relief, orthodontics, or cosmetic smile consultations.
            </p>

            <div className="space-y-4 pt-2">
              <div className="flex items-start gap-3.5">
                <MapPin className="mt-0.5 h-5 w-5 shrink-0 text-[#0D9488]" />
                <div>
                  <p className="text-xs font-bold uppercase tracking-wider text-[#4D6D68]">
                    Clinic Address
                  </p>
                  <p className="mt-1 text-sm font-medium text-[#0F2926]">
                    377, Sri Mangal Nagar, Bicholi Hapsi Main Road, near Ashish
                    Nagar, Indore, Madhya Pradesh 452016
                  </p>
                  <a
                    href={MAPS_URL}
                    target="_blank"
                    rel="noreferrer"
                    className="mt-1.5 inline-flex items-center gap-1 text-xs font-semibold text-[#0D9488] hover:underline"
                  >
                    <span>Open Clinic Directions</span>
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-3.5">
                <Phone className="mt-0.5 h-5 w-5 shrink-0 text-[#0D9488]" />
                <div>
                  <p className="text-xs font-bold uppercase tracking-wider text-[#4D6D68]">
                    Appointment Numbers
                  </p>
                  <a
                    href="tel:+917230095361"
                    className="mt-1 block text-base font-bold text-[#0F2926] hover:text-[#0D9488]"
                  >
                    +91 72300 95361
                  </a>
                  <a
                    href="tel:+919303359622"
                    className="mt-0.5 block text-sm font-medium text-[#4D6D68] hover:text-[#0D9488]"
                  >
                    Alternate: +91 93033 59622
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-3.5">
                <Clock className="mt-0.5 h-5 w-5 shrink-0 text-[#0D9488]" />
                <div>
                  <p className="text-xs font-bold uppercase tracking-wider text-[#4D6D68]">
                    Timings & Social
                  </p>
                  <p className="mt-1 text-sm text-[#0F2926]">
                    Monday – Sunday · 8:00 AM – 10:00 PM
                  </p>
                  <a
                    href="https://www.instagram.com/dentalstudiobydrkomal/"
                    target="_blank"
                    rel="noreferrer"
                    className="mt-1 inline-block text-xs font-semibold text-[#0D9488] underline underline-offset-4"
                  >
                    Instagram: @dentalstudiobydrkomal
                  </a>
                </div>
              </div>
            </div>
          </div>

          <div className="lg:col-span-7">
            <DemoInquiryForm
              businessName="Dental Studio by Dr. Komal"
              phone="+91 72300 95361"
              submitLabel="Request Dental Appointment"
              serviceOptions={[
                "Routine Checkup & Scaling",
                "Painless Root Canal Treatment",
                "Dental Implants Consultation",
                "Clear Aligners & Braces",
                "Smile Makeover & Whitening",
                "Pediatric Dental Visit",
              ]}
              theme="clinical"
            />
          </div>
        </div>
      </section>

      <footer className="border-t border-[#DCEAE6] bg-[#F2F9F7] py-8">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-3 px-6 text-xs text-[#4D6D68] sm:flex-row md:px-10">
          <span>Dental Studio by Dr. Komal · Sri Mangal Nagar, Indore, MP</span>
          <span>Design Preview Prepared by Asenra</span>
        </div>
      </footer>
    </div>
  );
}
