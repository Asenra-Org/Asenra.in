import type { Metadata } from "next";
import {
  DemoLandingPage,
  type DemoLandingData,
} from "@/components/demo/DemoLandingPage";

export const metadata: Metadata = {
  title:
    "Smile Planet Dental Clinic | Implants, Root Canal & Family Dentistry in Hadapsar, Pune",
  description:
    "Smile Planet Dental Clinic led by Dr. Shrinivas Panchal near Kalepadal Railway Gate, Hadapsar, Pune offers painless root canal treatment, dental implants, crowns, aligners, and restorative care.",
};

const DATA: DemoLandingData = {
  theme: "clinical",
  businessName: "Smile Planet Dental Clinic",
  taglineLocation: "Kalepadal · Hadapsar · Pune",
  navServicesLabel: "Treatments",
  navContactLabel: "Book Visit",
  phoneDisplay: "+91 89996 63411",
  phoneHref: "+918999663411",
  mapsUrl:
    "https://www.google.com/maps/search/?api=1&query=Smile+Planet+Dental+Clinic+Satyaraj+City+Society+Kalepadal+Hadapsar+Pune",
  address:
    "Satyaraj City Society, Near Kalepadal Railway Gate, Kalepadal, Hadapsar, Pune, Maharashtra 411028",
  hoursLabel: "Clinic Hours",
  hoursLines: [
    "Morning Session: 09:00 AM – 02:00 PM",
    "Evening Session: 05:00 PM – 10:00 PM (Alternate line: +91 99601 22132)",
  ],
  heroBadge: "5.0 Verified Rating · 129+ Patient Reviews · Hadapsar, Pune",
  heroTitleStart: "Restorative &",
  heroTitleAccent: "Painless Dental",
  heroTitleEnd: "Care in Hadapsar.",
  heroDescription:
    "Led by Dr. Shrinivas Kishanrao Panchal (BDS, Implantologist & Restorative Dentist), Smile Planet Dental Clinic delivers gentle endodontics, dental implants, ceramic crowns, and preventive family care across Hadapsar and Dattawadi in Pune.",
  heroPrimaryCta: "Request Dental Consultation",
  metrics: [
    { value: "5.0 / 5", label: "Patient Rating" },
    { value: "129+", label: "Justdial Reviews" },
    { value: "15+ Yrs", label: "Clinical Practice" },
  ],
  snapshotEyebrow: "Clinical Snapshot",
  snapshotTitle: "Dr. Shrinivas Panchal · Hadapsar",
  snapshotIcon: "stethoscope",
  snapshotItems: [
    {
      title: "Painless Root Canal Therapy",
      meta: "Modern rotary endodontics designed for single-sitting and comfortable care",
    },
    {
      title: "Dental Implants & Prosthetics",
      meta: "Permanent implant restorations, ceramic crowns, bridges, and partial dentures",
    },
    {
      title: "Clear Aligners & Smile Design",
      meta: "Aesthetic laminates, veneers, teeth whitening, and orthodontic alignment",
    },
    {
      title: "Morning & Late Evening Slots",
      meta: "Open 9:00 AM – 2:00 PM and 5:00 PM – 10:00 PM near Kalepadal Railway Gate",
    },
  ],
  aboutEyebrow: "About The Clinic",
  aboutHeading: "Trusted Implantology And Family Dentistry Across South-East Pune.",
  aboutParagraphs: [
    "Located at Satyaraj City Society near Kalepadal Railway Gate in Hadapsar, Smile Planet Dental Clinic combines clinical precision with clear, step-by-step treatment communication so every patient feels informed before care begins.",
    "Under the leadership of Dr. Shrinivas Kishanrao Panchal, with over 15 years of restorative and implant experience and an additional presence in Dattawadi, the clinic maintains strict sterilization protocols and extended evening hours up to 10:00 PM for working families.",
  ],
  servicesEyebrow: "Clinical Treatments",
  servicesHeading: "Comprehensive General, Endodontic, And Implant Care Under One Roof.",
  services: [
    {
      code: "01",
      title: "Painless Root Canal Treatment",
      description:
        "Precision cleaning and sealing of infected teeth using modern endodontic instruments to preserve natural tooth structure.",
    },
    {
      code: "02",
      title: "Dental Implants",
      description:
        "Biocompatible titanium implant placement and crown restoration to replace single or multiple missing teeth reliably.",
    },
    {
      code: "03",
      title: "Crowns, Bridges & Dentures",
      description:
        "Custom-shaded ceramic, zirconia, and cast partial prosthetics built for natural bite strength and long-term comfort.",
    },
    {
      code: "04",
      title: "Clear Aligners & Braces",
      description:
        "Discreet transparent aligners and conventional orthodontic options tailored to adolescent and adult bite alignment.",
    },
    {
      code: "05",
      title: "Cosmetic Smile Designing",
      description:
        "Porcelain veneers, composite laminates, tooth-colored fillings, and clinical whitening for balanced smile aesthetics.",
    },
    {
      code: "06",
      title: "Extractions & Gum Care",
      description:
        "Gentle simple and surgical tooth extractions alongside ultrasonic scaling, polishing, and periodontal therapy.",
    },
  ],
  whyEyebrow: "Why Patients Choose Us",
  whyHeading: "Rated 5.0 Stars For Hygiene, Clarity, And Gentle Chairside Care.",
  differentiators: [
    {
      icon: "award",
      title: "15+ Years Implant & Restorative Experience",
      detail:
        "Led by Dr. Shrinivas Kishanrao Panchal with a strong clinical focus on implants, crowns, and pain-managed root canals.",
    },
    {
      icon: "shield",
      title: "Strict Sterilization & Clean Operatory",
      detail:
        "Patients consistently commend the spotless clinic environment, organized instruments, and cooperative support staff.",
    },
    {
      icon: "clipboard",
      title: "Transparent Treatment Planning",
      detail:
        "Every procedure, timeline, and restorative option is explained clearly before work starts, avoiding surprises.",
    },
    {
      icon: "clock",
      title: "Convenient 10:00 PM Evening Availability",
      detail:
        "Split morning and late-evening sessions accommodate school schedules, office commuters, and urgent dental discomfort.",
    },
  ],
  reviewsEyebrow: "Patient Feedback",
  reviewsHeading: "Consistently Recommended On Justdial And Practo Across Pune.",
  reviewsBadge: "5.0 / 5 Rating · 129+ Justdial Reviews",
  reviews: [
    {
      category: "Painless Root Canals",
      quote:
        "Patients repeatedly highlight smooth, painless root canal and crown procedures handled with patience and care.",
      source: "Justdial & Practo Patient Consensus",
    },
    {
      category: "Hygiene & Staff Support",
      quote:
        "Reviewers praise the clean, hygienic clinic setup and courteous front-desk coordination at the Hadapsar branch.",
      source: "Pune Healthcare Directory Reviews",
    },
    {
      category: "Clear Clinical Guidance",
      quote:
        "Families appreciate how Dr. Panchal explains diagnosis options thoroughly before starting implant or restorative care.",
      source: "Hadapsar Local Patient Feedback",
    },
  ],
  contactEyebrow: "Book An Appointment",
  contactHeading: "Visit Smile Planet Dental Clinic In Hadapsar, Pune.",
  contactDescription:
    "Call +91 89996 63411 or +91 99601 22132 to confirm your morning or evening consultation slot at Kalepadal, Hadapsar.",
  addressLabel: "Hadapsar Clinic Address",
  formSubmitLabel: "Request Appointment Callback",
  formServiceOptions: [
    "Dental Consultation & Digital Checkup",
    "Painless Root Canal Treatment",
    "Dental Implants & Crown Evaluation",
    "Clear Aligners / Braces Consultation",
    "Scaling, Whitening & Preventive Care",
  ],
  footerLine:
    "Smile Planet Dental Clinic · Satyaraj City Society, Near Kalepadal Railway Gate, Hadapsar, Pune 411028",
};

export default function SmilePlanetDentalPunePage() {
  return <DemoLandingPage data={DATA} />;
}
