import type { Metadata } from "next";
import {
  DemoLandingPage,
  type DemoLandingData,
} from "@/components/demo/DemoLandingPage";

export const metadata: Metadata = {
  title:
    "Dr. Patil's General and Dental Multispeciality Clinic | Dr. Chirag Patil · Dental & Oral Surgery in Ashirwad Nagar, Nagpur",
  description:
    "Dr. Patil's General and Dental Multispeciality Clinic led by Dr. Chirag Patil at 289, NIT Market, Roopsagar Road, Near Bada Tajbagh, Ashirwad Nagar, Nagpur offers painless root canal care, oral surgery, tooth extractions, and general clinical care.",
};

const DATA: DemoLandingData = {
  theme: "clinical",
  businessName: "Dr. Patil's Dental & Multispeciality Clinic",
  taglineLocation: "Ashirwad Nagar · Near Bada Tajbagh · Nagpur",
  navServicesLabel: "Treatments",
  navContactLabel: "Book Visit",
  phoneDisplay: "+91 72763 58858",
  phoneHref: "+917276358858",
  mapsUrl:
    "https://www.google.com/maps/search/?api=1&query=Dr+Patils+General+and+Dental+Multispeciality+Clinic+289+NIT+Market+Roopsagar+Road+Ashirwad+Nagar+Nagpur",
  address:
    "289, NIT Market, Dargah, Roopsagar Road, Near Bada Tajbagh, Malagi Nagar, Ashirwad Nagar, Nagpur, Maharashtra 440024",
  hoursLabel: "Clinic Hours",
  hoursLines: [
    "Monday – Saturday: Opens at 10:00 AM",
    "Call +91 72763 58858 ahead to confirm OPD slots & Sunday availability",
  ],
  heroBadge: "5.0 / 5 Rating · 385+ Patient Reviews · Ashirwad Nagar, Nagpur",
  heroTitleStart: "Gentle Dentistry &",
  heroTitleAccent: "Multispeciality Care",
  heroTitleEnd: "In Nagpur.",
  heroDescription:
    "Located at NIT Market near Bada Tajbagh in Ashirwad Nagar, Dr. Patil's General and Dental Multispeciality Clinic combines Dr. Chirag Patil's dental and oral surgery expertise with accessible, hygiene-first general healthcare.",
  heroPrimaryCta: "Schedule Clinic Appointment",
  metrics: [
    { value: "5.0 / 5", label: "Patient Rating" },
    { value: "385+", label: "Justdial Reviews" },
    { value: "Multi-Care", label: "Dental & General" },
  ],
  snapshotEyebrow: "Clinical Focus",
  snapshotTitle: "Roopsagar Road Dental & Oral Surgery",
  snapshotIcon: "stethoscope",
  snapshotItems: [
    {
      title: "Painless Root Canal Treatment (RCT)",
      meta: "Precision endodontic care designed to relieve toothache and save natural teeth",
    },
    {
      title: "Oral & Maxillofacial Surgery",
      meta: "Safe surgical tooth extractions and specialized oral procedures by Dr. Chirag Patil",
    },
    {
      title: "General Dentistry & Fillings",
      meta: "Preventive dental check-ups, scaling, restorations, and family oral care",
    },
    {
      title: "General Healthcare Consultations",
      meta: "Convenient primary medical attention alongside comprehensive dental services",
    },
  ],
  aboutEyebrow: "About The Clinic",
  aboutHeading: "Accessible, Hygiene-First Care Near Bada Tajbagh.",
  aboutParagraphs: [
    "Situated at 289, NIT Market on Roopsagar Road in Malagi Nagar and Ashirwad Nagar, Dr. Patil's General and Dental Multispeciality Clinic serves families across South Nagpur with reliable dental treatments and general clinical consultations under one roof.",
    "Led on the dental and oral surgery front by Dr. Chirag Patil, the clinic is consistently praised by local patients for maintaining strict sterilization standards, transparent and affordable treatment fees, and a calm, attentive staff.",
  ],
  servicesEyebrow: "Clinical Services",
  servicesHeading: "Comprehensive Dental & Primary Care Solutions.",
  services: [
    {
      code: "01",
      title: "Root Canal Treatment (RCT)",
      description:
        "Careful, low-discomfort endodontic procedures aimed at eliminating dental infection while preserving natural tooth structure.",
    },
    {
      code: "02",
      title: "Oral & Maxillofacial Surgery",
      description:
        "Focused surgical care including impacted wisdom tooth removal and minor oral surgical interventions with clear recovery guidance.",
    },
    {
      code: "03",
      title: "Painless Tooth Extractions",
      description:
        "Gentle, controlled removal of severely decayed or damaged teeth prioritizing patient comfort and clean healing.",
    },
    {
      code: "04",
      title: "Restorative Fillings & Scaling",
      description:
        "Routine ultrasonic dental cleanings, cavity restorations, and enamel protection for adults and children.",
    },
    {
      code: "05",
      title: "Prosthetic & Crown Care",
      description:
        "Functional crowns, bridges, and bite rehabilitation tailored to restore comfortable chewing and smile aesthetics.",
    },
    {
      code: "06",
      title: "General Multispeciality OPD",
      description:
        "Integrated everyday medical consultations providing neighborhood families with dependable diagnostic and treatment support.",
    },
  ],
  whyEyebrow: "Why Patients Choose Us",
  whyHeading: "Rated 5.0 Stars Across Nearly 400 Nagpur Patient Reviews.",
  differentiators: [
    {
      icon: "stethoscope",
      title: "Specialized Oral Surgery Expertise",
      detail:
        "Dr. Chirag Patil brings focused dental and oral surgical proficiency to complex extractions and restorative cases.",
    },
    {
      icon: "shield",
      title: "Clean & Hygienic Clinical Setup",
      detail:
        "Patients repeatedly commend the clinic's neat, well-sanitized operatories and disciplined hygiene protocols.",
    },
    {
      icon: "award",
      title: "Transparent & Affordable Care",
      detail:
        "Honest treatment recommendations and accessible neighborhood pricing without compromising clinical quality.",
    },
    {
      icon: "users",
      title: "Supportive, Friendly Staff",
      detail:
        "Attentive support staff guide patients smoothly from check-in through post-procedure follow-up.",
    },
  ],
  reviewsEyebrow: "Patient Feedback",
  reviewsHeading: "Recognized Across Nagpur For Painless, Honest Treatment.",
  reviewsBadge: "5.0 Stars · 385+ Verified Justdial Reviews",
  reviews: [
    {
      category: "Painless Dental Care",
      quote:
        "Patients consistently note how smoothly root canal treatments and tooth extractions are handled with minimal discomfort.",
      source: "Justdial Nagpur Consensus",
    },
    {
      category: "Doctor & Staff Warmth",
      quote:
        "Reviewers highlight Dr. Chirag Patil's calm clinical guidance alongside friendly, supportive assistance from the clinic team.",
      source: "Ashirwad Nagar Patient Feedback",
    },
    {
      category: "Hygiene & Affordability",
      quote:
        "Frequently praised across healthcare directories for spotless hygiene standards and reasonable, transparent treatment charges.",
      source: "Verified Directory Listings",
    },
  ],
  contactEyebrow: "Book An Appointment",
  contactHeading: "Visit Dr. Patil's Clinic In Ashirwad Nagar, Nagpur.",
  contactDescription:
    "Call +91 72763 58858 to confirm same-day consultation slots or submit your preferred treatment and timing below.",
  addressLabel: "Clinic Address",
  formSubmitLabel: "Request Clinic Callback",
  formServiceOptions: [
    "Root Canal Treatment (RCT)",
    "Oral Surgery / Wisdom Tooth",
    "Dental Check-Up & Scaling",
    "Tooth Extraction / Filling",
    "General Medical Consultation",
  ],
  footerLine:
    "Dr. Patil's General and Dental Multispeciality Clinic · 289, NIT Market, Roopsagar Road, Ashirwad Nagar, Nagpur 440024",
};

export default function DrPatilsDentalClinicPage() {
  return <DemoLandingPage data={DATA} />;
}
