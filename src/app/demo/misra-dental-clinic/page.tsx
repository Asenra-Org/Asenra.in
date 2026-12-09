import type { Metadata } from "next";
import {
  DemoLandingPage,
  type DemoLandingData,
} from "@/components/demo/DemoLandingPage";

export const metadata: Metadata = {
  title:
    "Misra Dental Clinic | Endodontics, Implants & Family Dentistry in Gomti Nagar, Lucknow",
  description:
    "Misra Dental Clinic at #3/268, Sector-3, Vivek Khand, Gomti Nagar, Lucknow offers specialist root canal therapy, dental implants, restorative dentistry, and preventive oral care led by Dr. Pradyumna Misra (MDS) and Dr. Neeta Misra.",
};

const DATA: DemoLandingData = {
  theme: "clinical",
  businessName: "Misra Dental Clinic",
  taglineLocation: "Vivek Khand · Gomti Nagar · Lucknow",
  navServicesLabel: "Treatments",
  navContactLabel: "Book Visit",
  phoneDisplay: "+91 99367 65958",
  phoneHref: "+919936765958",
  mapsUrl:
    "https://www.google.com/maps/search/?api=1&query=Misra+Dental+Clinic+3+268+Sector+3+Vivek+Khand+Gomti+Nagar+Lucknow",
  address:
    "#3/268, Sector-3, Vivek Khand, Gomti Nagar, Near Neelkanth Sweets / Ford Hospital Road, Lucknow, Uttar Pradesh 226010",
  hoursLabel: "Clinic Hours",
  hoursLines: [
    "Monday – Saturday: 10:00 AM – 1:00 PM & 6:00 PM – 9:00 PM",
    "Sunday: 10:00 AM – 1:00 PM",
  ],
  heroBadge: "4.6 / 5 Rating · 150+ Patient Reviews · Gomti Nagar, Lucknow",
  heroTitleStart: "Specialist Endodontics &",
  heroTitleAccent: "Gentle Dental Care",
  heroTitleEnd: "In Gomti Nagar.",
  heroDescription:
    "Led by Dr. Pradyumna Misra (BDS, MDS) and Dr. Neeta Misra at Sector-3, Vivek Khand, Misra Dental Clinic delivers ethical diagnostics, root canal treatment, dental implants, and comprehensive family dentistry in a calm, hygienic clinical setting.",
  heroPrimaryCta: "Book An Appointment",
  metrics: [
    { value: "4.6 / 5", label: "Patient Rating" },
    { value: "150+", label: "Verified Reviews" },
    { value: "7 Days", label: "Morning & Evening Slots" },
  ],
  snapshotEyebrow: "Clinical Practice",
  snapshotTitle: "Gomti Nagar Dental Centre",
  snapshotIcon: "stethoscope",
  snapshotItems: [
    {
      title: "MDS Endodontist & Implantologist",
      meta: "Specialist care led by Dr. Pradyumna Misra and Dr. Neeta Misra",
    },
    {
      title: "Root Canal & Restorative Focus",
      meta: "Precision RCT, tooth-colored composite fillings, crowns & bridges",
    },
    {
      title: "Transparent & Ethical Guidance",
      meta: "Clear treatment explanations prior to every clinical procedure",
    },
    {
      title: "Morning, Evening & Sunday Hours",
      meta: "Open daily in Vivek Khand near Neelkanth Sweets for working families",
    },
  ],
  aboutEyebrow: "About The Clinic",
  aboutHeading: "Trusted Neighborhood Dentistry Built On Clarity, Hygiene, And Clinical Precision.",
  aboutParagraphs: [
    "Situated in Sector-3, Vivek Khand near Neelkanth Sweets and Ford Hospital Road, Misra Dental Clinic has become a trusted dental care destination for families across Gomti Nagar and Lucknow.",
    "Led by Dr. Pradyumna Misra (BDS, MDS — Endodontist & Implantologist) alongside Dr. Neeta Misra, the practice combines calm chairside communication, strict sterilization protocols, and appointment-led scheduling across both morning and evening sessions including Sunday mornings.",
  ],
  servicesEyebrow: "Clinical Treatments",
  servicesHeading: "Comprehensive Oral Care From Preventive Cleanings To Dental Implants.",
  services: [
    {
      code: "01",
      title: "Root Canal Treatment (RCT)",
      description:
        "Specialist endodontic therapy designed to relieve tooth pain, eliminate deep infection, and preserve natural tooth structure with gentle precision.",
    },
    {
      code: "02",
      title: "Dental Implants & Prosthetics",
      description:
        "Permanent implant restorations, porcelain-fused and zirconia crowns, and fixed bridges engineered for natural bite function.",
    },
    {
      code: "03",
      title: "Tooth-Colored Composite Fillings",
      description:
        "Aesthetic cavity restorations and structural repairs matched seamlessly to natural enamel shade.",
    },
    {
      code: "04",
      title: "Scaling, Polishing & Gum Care",
      description:
        "Ultrasonic plaque and tartar removal paired with preventive periodontal check-ups for long-term gum health.",
    },
    {
      code: "05",
      title: "Cosmetic Smile Corrections",
      description:
        "Conservative aesthetic enhancements including teeth whitening, contouring, and front-tooth restorations.",
    },
    {
      code: "06",
      title: "Safe Extractions & Family Care",
      description:
        "Comfortable management of decayed or wisdom teeth alongside routine dental check-ups for children and seniors.",
    },
  ],
  whyEyebrow: "Why Patients Choose Us",
  whyHeading: "Patient-First Dentistry With Clear Diagnosis And Zero Unnecessary Procedures.",
  differentiators: [
    {
      icon: "award",
      title: "MDS Specialist Expertise",
      detail:
        "Complex root canals and restorative cases are evaluated and treated directly by Dr. Pradyumna Misra (MDS) and Dr. Neeta Misra.",
    },
    {
      icon: "shield",
      title: "Systematic Clinical Hygiene",
      detail:
        "Patients consistently highlight the clean operatory, sterilized instruments, and calm, well-organized clinic atmosphere.",
    },
    {
      icon: "clipboard",
      title: "Honest Treatment Explanations",
      detail:
        "Every procedure, timeline, and restorative option is walked through clearly so patients feel confident before starting care.",
    },
    {
      icon: "clock",
      title: "Convenient 7-Day Availability",
      detail:
        "Morning and evening weekday slots plus Sunday 10:00 AM – 1:00 PM hours make follow-ups easy for working professionals.",
    },
  ],
  reviewsEyebrow: "Patient Feedback",
  reviewsHeading: "Recognized Across Lucknow Healthcare Directories For Gentle, Ethical Care.",
  reviewsBadge: "4.6 / 5 Across 150+ Patient Reviews",
  reviews: [
    {
      category: "Root Canal Care",
      quote:
        "Dr. Pradyumna Misra explains every step politely and completes root canal and crown procedures smoothly without rushing.",
      source: "Patient Review · Justdial & Practo",
    },
    {
      category: "Clinical Hygiene",
      quote:
        "Very systematic, clean clinic environment in Vivek Khand with soft-spoken doctors and minimal waiting when booked in advance.",
      source: "Patient Review · Eka Care & Justdial",
    },
    {
      category: "Ethical Guidance",
      quote:
        "Honest diagnosis and practical restorative options without pushing unnecessary treatments—highly dependable for family dental visits.",
      source: "Patient Review · Practo & Drlogy",
    },
  ],
  contactEyebrow: "Visit & Appointments",
  contactHeading: "Schedule Your Dental Consultation In Vivek Khand, Gomti Nagar.",
  contactDescription:
    "Call ahead or request an appointment slot below for morning, evening, or Sunday morning consultations at Misra Dental Clinic.",
  addressLabel: "Clinic Address",
  formSubmitLabel: "Request Dental Appointment",
  formServiceOptions: [
    "Root Canal Treatment (RCT)",
    "Dental Implants & Crowns",
    "Scaling & Preventive Check-Up",
    "Composite Fillings & Cosmetic Care",
    "Tooth Extraction / Pain Relief",
  ],
  footerLine:
    "Misra Dental Clinic · #3/268, Sector-3, Vivek Khand, Gomti Nagar, Lucknow · +91 99367 65958",
};

export default function MisraDentalClinicDemoPage() {
  return <DemoLandingPage data={DATA} />;
}
