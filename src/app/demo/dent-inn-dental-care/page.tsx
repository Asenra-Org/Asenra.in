import type { Metadata } from "next";
import {
  DemoLandingPage,
  type DemoLandingData,
} from "@/components/demo/DemoLandingPage";

export const metadata: Metadata = {
  title:
    "Dent Inn Family Dental Care | Endodontics, Implants & Periodontics in Jaydev Vihar, Bhubaneswar",
  description:
    "Dent Inn Family Dental Care at Plot No. 100, Jaydev Vihar, Bhubaneswar is led by MDS specialists Dr. Lora Mishra and Dr. Manoj Kumar for root canal treatment, dental implants, gum care, and family dentistry.",
};

const DATA: DemoLandingData = {
  theme: "clinical",
  businessName: "Dent Inn Family Dental Care",
  taglineLocation: "Jaydev Vihar · Bhubaneswar · Odisha",
  navServicesLabel: "Treatments",
  navContactLabel: "Book Visit",
  phoneDisplay: "+91 99372 55588",
  phoneHref: "+919937255588",
  mapsUrl:
    "https://www.google.com/maps/search/?api=1&query=Dent+Inn+Family+Dental+Care+Plot+100+Jaydev+Vihar+Bhubaneswar",
  address:
    "Plot No. 100, Ground Floor, Inside Paris Bakery Building, Near Pal Heights Road (connecting Swarna Hospital & Nandankanan Road), Jaydev Vihar, Bhubaneswar, Odisha 751013",
  hoursLabel: "Clinic Hours",
  hoursLines: [
    "Monday – Saturday: 4:30 PM – 9:00 PM",
    "Sunday: 9:00 AM – 9:00 PM",
  ],
  heroBadge: "4.9 / 5 Rating · 150+ Reviews · Jaydev Vihar, Bhubaneswar",
  heroTitleStart: "Specialist Family",
  heroTitleAccent: "Dental & Implant",
  heroTitleEnd: "Care In Bhubaneswar.",
  heroDescription:
    "Led by MDS specialists Dr. Lora Mishra (Conservative Dentistry & Endodontics) and Dr. Manoj Kumar (Periodontics), Dent Inn Family Dental Care delivers ethical, sterilized dental care in the heart of Jaydev Vihar.",
  heroPrimaryCta: "Book Consultation",
  metrics: [
    { value: "4.9 / 5", label: "Patient Rating" },
    { value: "150+", label: "Patient Reviews" },
    { value: "2 MDS", label: "Principal Specialists" },
  ],
  snapshotEyebrow: "Clinical Focus",
  snapshotTitle: "Ethical Multi-Specialty Care",
  snapshotIcon: "stethoscope",
  snapshotItems: [
    {
      title: "Dr. Lora Mishra · BDS, MDS (Endodontics)",
      meta: "Conservative dentistry, painless root canal care & restorative aesthetics",
    },
    {
      title: "Dr. Manoj Kumar · BDS, MDS (Periodontics)",
      meta: "Gum disease therapy, keyhole dental implants & full-mouth rehabilitation",
    },
    {
      title: "Sunday Full-Day Availability",
      meta: "Open 9:00 AM – 9:00 PM on Sundays plus evening weekday slots",
    },
    {
      title: "Strict Sterilization Protocols",
      meta: "Clean ground-floor clinic near Pal Heights with transparent treatment plans",
    },
  ],
  aboutEyebrow: "About The Clinic",
  aboutHeading: "Two MDS Specialists Committed To Conservative, Transparent Dentistry.",
  aboutParagraphs: [
    "Situated inside the Paris Bakery complex near Pal Heights in Jaydev Vihar, Dent Inn Family Dental Care combines specialist-level clinical training with calm, unhurried patient communication for families across Bhubaneswar.",
    "With Dr. Lora Mishra leading Conservative Dentistry and Endodontics alongside Dr. Manoj Kumar in Periodontics and Implantology, every diagnosis prioritizes preserving natural tooth structure, strict hygiene, and clear treatment planning.",
  ],
  servicesEyebrow: "Dental Treatments",
  servicesHeading: "Comprehensive General, Endodontic & Implant Dentistry.",
  services: [
    {
      code: "01",
      title: "Root Canal Treatment (RCT)",
      description:
        "Precision endodontic therapy performed by an MDS Endodontist to relieve pain, eliminate infection, and preserve natural teeth.",
    },
    {
      code: "02",
      title: "Dental Implants & Keyhole Implants",
      description:
        "Single-tooth implants, implant-supported bridges, overdentures, and minimally invasive keyhole implant placement.",
    },
    {
      code: "03",
      title: "Periodontics & Gum Care",
      description:
        "Specialist management of bleeding gums, periodontal pockets, scaling, root planing, and long-term gum stability.",
    },
    {
      code: "04",
      title: "Full-Mouth Reconstruction",
      description:
        "Coordinated restorative and prosthetic rehabilitation designed to restore comfortable chewing function and balanced bite alignment.",
    },
    {
      code: "05",
      title: "Teeth Whitening & Restorative Fillings",
      description:
        "Tooth-colored composite restorations, preventive sealants, and clinical whitening tailored for natural aesthetics.",
    },
    {
      code: "06",
      title: "Family & Kids Dental Care",
      description:
        "Routine oral check-ups, preventive cleanings, and gentle pediatric guidance in an accessible ground-floor clinic.",
    },
  ],
  whyEyebrow: "Why Choose Dent Inn",
  whyHeading: "Specialist Credentials Backed By Patient-First Ethics.",
  differentiators: [
    {
      icon: "award",
      title: "Principal MDS Specialists",
      detail:
        "Care is led directly by Dr. Lora Mishra (MDS, Endodontics) and Dr. Manoj Kumar (MDS, Periodontics) rather than rotating general staff.",
    },
    {
      icon: "shield",
      title: "Sterilized Clinical Hygiene",
      detail:
        "Patients consistently note strict instrument sterilization, spotless treatment rooms, and calm chairside care.",
    },
    {
      icon: "clipboard",
      title: "Ethical, Transparent Plans",
      detail:
        "Clear clinical explanations and honest treatment recommendations before any procedure begins.",
    },
    {
      icon: "clock",
      title: "Convenient Evening & Sunday Hours",
      detail:
        "Weekday evening sessions from 4:30 PM – 9:00 PM and full-day Sunday hours (9:00 AM – 9:00 PM) accommodate working professionals and families.",
    },
  ],
  reviewsEyebrow: "Patient Feedback",
  reviewsHeading: "Trusted Across Jaydev Vihar & Central Bhubaneswar.",
  reviewsBadge: "4.9 Stars · 150+ Reviews",
  reviews: [
    {
      category: "Ethical & Clear Diagnosis",
      quote:
        "Patients appreciate thorough explanations of treatment options, conservative care recommendations, and calm follow-up.",
      source: "Justdial & Practo Patient Summary",
    },
    {
      category: "Sterilization & Hygiene",
      quote:
        "Reviewers highlight the clean ground-floor clinic setup near Pal Heights, strict hygiene standards, and attentive specialist care.",
      source: "Bhubaneswar Patient Feedback",
    },
    {
      category: "4.9 Stars · 150+ Verified Ratings",
      quote:
        "Consistently rated 4.9 out of 5 on Justdial for endodontics, gum treatments, implants, and family dental care.",
      source: "Verified Directory Benchmark",
    },
  ],
  contactEyebrow: "Book An Appointment",
  contactHeading: "Schedule Your Visit At Dent Inn, Jaydev Vihar.",
  contactDescription:
    "Call ahead for evening weekday appointments or Sunday full-day consultations with Dr. Lora Mishra and Dr. Manoj Kumar.",
  addressLabel: "Clinic Address",
  formSubmitLabel: "Request Dental Appointment",
  formServiceOptions: [
    "Root Canal & Pain Consultation",
    "Dental Implants & Bridges",
    "Gum Care & Scaling",
    "Family & Kids Dental Check-Up",
    "Teeth Whitening & Restorative Care",
  ],
  footerLine:
    "Dent Inn Family Dental Care · Plot No. 100, Jaydev Vihar, Bhubaneswar",
};

export default function DentInnDentalCarePage() {
  return <DemoLandingPage data={DATA} />;
}
