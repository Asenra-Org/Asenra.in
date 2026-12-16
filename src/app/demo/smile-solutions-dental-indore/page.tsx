import type { Metadata } from "next";
import {
  DemoLandingPage,
  type DemoLandingData,
} from "@/components/demo/DemoLandingPage";

export const metadata: Metadata = {
  title:
    "Smile Solutions Dental Clinic | Dr. Sonal Jain · Khajrana Main Road, Indore",
  description:
    "Smile Solutions Dental Clinic led by Dr. Sonal Jain near Little Flower School, Khajrana Main Road, Indore offers painless root canals, dental implants, braces, crowns, and scaling.",
};

const DATA: DemoLandingData = {
  theme: "clinical",
  businessName: "Smile Solutions Dental Clinic",
  taglineLocation: "Khajrana · Menon Colony · Indore",
  navServicesLabel: "Treatments",
  navContactLabel: "Book Visit",
  phoneDisplay: "+91 98276 60429",
  phoneHref: "+919827660429",
  mapsUrl:
    "https://www.google.com/maps/search/?api=1&query=Smile+Solutions+Dental+Clinic+5-B+Khajrana+Main+Road+Menon+Colony+Indore",
  address:
    "5-B, Khajrana Main Road, Near Little Flower School, Menon Colony, Indore, Madhya Pradesh 452016",
  hoursLabel: "Clinic Hours",
  hoursLines: [
    "Monday – Saturday: 10:30 AM – 08:30 PM",
    "Sunday: By prior phone confirmation",
  ],
  heroBadge: "4.8 Verified Rating · 59+ Patient Reviews · Khajrana, Indore",
  heroTitleStart: "Gentle &",
  heroTitleAccent: "Modern Dental",
  heroTitleEnd: "Care in Indore.",
  heroDescription:
    "Led by Dr. Sonal Jain at Khajrana Main Road in Menon Colony, Smile Solutions Dental Clinic delivers painless root canal treatments, dental implants, braces, ceramic crowns, and preventive family care in a clean, patient-first setting.",
  heroPrimaryCta: "Book Dental Consultation",
  metrics: [
    { value: "4.8 / 5", label: "Justdial Rating" },
    { value: "59+", label: "Patient Reviews" },
    { value: "10:30–8:30", label: "Daily Clinic Hours" },
  ],
  snapshotEyebrow: "Clinical Snapshot",
  snapshotTitle: "Dr. Sonal Jain · Indore",
  snapshotIcon: "stethoscope",
  snapshotItems: [
    {
      title: "Painless Root Canal & Restoration",
      meta: "Conservative endodontic procedures designed for comfort and long-term tooth preservation",
    },
    {
      title: "Dental Implants & Ceramic Crowns",
      meta: "Functional tooth replacement, zirconia crowns, bridges, and oral rehabilitation",
    },
    {
      title: "Braces, Aligners & Smile Care",
      meta: "Orthodontic alignment, ultrasonic scaling, polishing, and cosmetic fillings",
    },
    {
      title: "Transparent Family Pricing",
      meta: "Conveniently situated near Little Flower School with clear treatment explanations",
    },
  ],
  aboutEyebrow: "About The Clinic",
  aboutHeading: "Clean, Patient-Centered Dentistry Serving Khajrana And East Indore.",
  aboutParagraphs: [
    "Located at 5-B Khajrana Main Road near Little Flower School in Menon Colony, Smile Solutions Dental Clinic is built around calm consultations, transparent treatment options, and hygienic operatory standards.",
    "Dr. Sonal Jain is widely appreciated across Indore healthcare directories for polite chairside communication, painless clinical execution, and accessible pricing across routine preventive visits and specialized restorative care.",
  ],
  servicesEyebrow: "Dental Treatments",
  servicesHeading: "Complete Preventive, Orthodontic, And Restorative Care.",
  services: [
    {
      code: "01",
      title: "Root Canal Treatment",
      description:
        "Pain-managed root canal therapy to eliminate infection, relieve toothache, and save natural teeth comfortably.",
    },
    {
      code: "02",
      title: "Dental Implants",
      description:
        "Durable titanium implant placement and prosthetic restorations engineered to restore natural chewing function.",
    },
    {
      code: "03",
      title: "Crowns, Bridges & Rehabilitation",
      description:
        "Precision-fitted ceramic and tooth-colored crowns and bridges tailored for natural aesthetics and bite balance.",
    },
    {
      code: "04",
      title: "Braces & Clear Aligners",
      description:
        "Structured orthodontic care for teenagers and adults addressing crowding, spacing, and bite alignment.",
    },
    {
      code: "05",
      title: "Scaling & Teeth Polishing",
      description:
        "Ultrasonic plaque and tartar removal with enamel polishing to maintain healthy gums and fresh breath.",
    },
    {
      code: "06",
      title: "Cosmetic & General Dentistry",
      description:
        "Digital oral checkups, tooth-colored fillings, and gentle extractions guided by clear clinical advice.",
    },
  ],
  whyEyebrow: "Why Patients Choose Us",
  whyHeading: "Rated 4.8 Stars For Hygiene, Courtesy, And Budget-Friendly Care.",
  differentiators: [
    {
      icon: "award",
      title: "Experienced Lead Practitioner",
      detail:
        "Consultations and procedures are personally overseen by Dr. Sonal Jain with attentive follow-up.",
    },
    {
      icon: "shield",
      title: "Clean, Well-Maintained Operatory",
      detail:
        "Patients consistently highlight the clinic's spotless ambience, modern instruments, and calm environment.",
    },
    {
      icon: "clipboard",
      title: "Painless & Transparent Approach",
      detail:
        "Procedures, timelines, and budget-friendly options are explained clearly before treatment begins.",
    },
    {
      icon: "clock",
      title: "Full-Day Scheduling Across Indore",
      detail:
        "Open from 10:30 AM to 8:30 PM on Khajrana Main Road, making appointments easy around work and school hours.",
    },
  ],
  reviewsEyebrow: "Patient Feedback",
  reviewsHeading: "Trusted Across Justdial, Lybrate, And Dentee In Indore.",
  reviewsBadge: "4.8 / 5 Rating · 59+ Justdial Reviews",
  reviews: [
    {
      category: "Painless Treatment",
      quote:
        "Patients repeatedly commend Dr. Sonal Jain for gentle, virtually painless dental procedures and calm reassurance.",
      source: "Justdial Indore Patient Consensus",
    },
    {
      category: "Clean & Modern Setup",
      quote:
        "Reviewers highlight the clean, hygienic clinic ambience and courteous staff coordination at Khajrana Main Road.",
      source: "Local Healthcare Directory Feedback",
    },
    {
      category: "Honest Pricing",
      quote:
        "Families value the clear diagnosis and reasonable, transparent fees for crowns, cleaning, and consultations.",
      source: "Indore Verified Patient Reviews",
    },
  ],
  contactEyebrow: "Schedule A Visit",
  contactHeading: "Book Your Appointment At Smile Solutions Dental Clinic.",
  contactDescription:
    "Call +91 98276 60429 or send an inquiry below to reserve your morning, afternoon, or evening slot near Khajrana Square, Indore.",
  addressLabel: "Clinic Address",
  formSubmitLabel: "Request Dental Appointment",
  formServiceOptions: [
    "General Dental Checkup & Consultation",
    "Root Canal & Tooth Pain Evaluation",
    "Dental Implants & Crown Fixing",
    "Braces / Clear Aligners Assessment",
    "Scaling, Polishing & Gum Care",
  ],
  footerLine:
    "Smile Solutions Dental Clinic · 5-B, Khajrana Main Road, Near Little Flower School, Indore, MP 452016",
};

export default function SmileSolutionsDentalIndorePage() {
  return <DemoLandingPage data={DATA} />;
}
