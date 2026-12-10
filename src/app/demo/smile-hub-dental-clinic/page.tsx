import type { Metadata } from "next";
import {
  DemoLandingPage,
  type DemoLandingData,
} from "@/components/demo/DemoLandingPage";

export const metadata: Metadata = {
  title:
    "Smile Hub Dental Clinic | Dr. Shraddha · Root Canal, Crowns & Family Dentistry in Dhayari, Pune",
  description:
    "Smile Hub Dental Clinic at Shop No. 5, Dnyandeep Plaza, Dhayari Garmal Road, Dhayari Phata, Pune offers painless single-visit root canals, zirconia caps, pediatric dentistry, and preventive care.",
};

const DATA: DemoLandingData = {
  theme: "clinical",
  businessName: "Smile Hub Dental Clinic",
  taglineLocation: "Dhayari Phata · Pune",
  navServicesLabel: "Treatments",
  navContactLabel: "Book Visit",
  phoneDisplay: "+91 96515 05551",
  phoneHref: "+919651505551",
  mapsUrl:
    "https://www.google.com/maps/search/?api=1&query=Smile+Hub+Dental+Clinic+Dnyandeep+Plaza+Dhayari+Garmal+Road+Dhayari+Pune",
  address:
    "Shop No. 5, Dnyandeep Plaza, Near Rupali Tai Chakankar Office, Dhayari Garmal Road, Dhayari Phata, Pune, Maharashtra 411041",
  hoursLabel: "Clinic Hours",
  hoursLines: [
    "Monday – Sunday: 10:00 AM – 9:30 PM",
    "Call ahead to confirm slot availability",
  ],
  heroBadge: "5.0 / 5 Rating · 400+ Patient Reviews · Dhayari, Pune",
  heroTitleStart: "Gentle Precision,",
  heroTitleAccent: "Transparent Dental Care",
  heroTitleEnd: "In Dhayari.",
  heroDescription:
    "Led by Dr. Shraddha at Dnyandeep Plaza on Dhayari Garmal Road, Smile Hub Dental Clinic combines strict sterilization protocols with clear treatment explanations for comfortable root canals, zirconia crowns, and family dentistry.",
  heroPrimaryCta: "Book Dental Consultation",
  metrics: [
    { value: "5.0 / 5", label: "Patient Rating" },
    { value: "400+", label: "Verified Ratings" },
    { value: "10 AM–9:30", label: "Daily Clinic Hours" },
  ],
  snapshotEyebrow: "Clinical Focus",
  snapshotTitle: "Dhayari Phata Family Dentistry",
  snapshotIcon: "stethoscope",
  snapshotItems: [
    {
      title: "Single-Visit Root Canal Care",
      meta: "Gentle endodontic procedures designed for minimal discomfort",
    },
    {
      title: "Zirconia Caps & Restorative Crowns",
      meta: "Durable, natural-looking tooth restoration and crown fittings",
    },
    {
      title: "Pediatric & Family Check-Ups",
      meta: "Calm, welcoming chairside care for children and older adults",
    },
    {
      title: "Strict Sterilization Standards",
      meta: "Thoroughly sanitized instruments and clean clinical operatories",
    },
  ],
  aboutEyebrow: "About The Clinic",
  aboutHeading: "Trusted Neighborhood Dental Care Built On Clarity And Comfort.",
  aboutParagraphs: [
    "Located at Shop No. 5 in Dnyandeep Plaza near Rupali Tai Chakankar Office on Dhayari Garmal Road, Smile Hub Dental Clinic serves families, working professionals, and children across Dhayari Phata and Sinhagad Road.",
    "Patients consistently highlight Dr. Shraddha's calm approach, step-by-step explanation of every procedure before treatment begins, polite supporting staff, and accessible, transparent treatment pricing.",
  ],
  servicesEyebrow: "Dental Treatments",
  servicesHeading: "Comprehensive Oral Healthcare Under One Roof.",
  services: [
    {
      code: "01",
      title: "Root Canal Treatment (RCT)",
      description:
        "Smooth, low-discomfort single-visit and multi-visit root canal therapy focused on saving natural teeth.",
    },
    {
      code: "02",
      title: "Zirconia Crowns & Caps",
      description:
        "Precision-fitted zirconia caps and dental crowns restoring bite strength and natural tooth aesthetics.",
    },
    {
      code: "03",
      title: "Preventive Check-Ups & Scaling",
      description:
        "Routine oral examinations, ultrasonic plaque cleaning, and early cavity detection for long-term gum health.",
    },
    {
      code: "04",
      title: "Pediatric Dental Care",
      description:
        "Patient, reassuring dental visits tailored for children to build healthy oral hygiene habits early.",
    },
    {
      code: "05",
      title: "Tooth-Colored Restorations",
      description:
        "Seamless composite fillings and conservative cavity repairs matched to natural enamel shade.",
    },
    {
      code: "06",
      title: "Pain Management & Extractions",
      description:
        "Prompt relief for sudden toothaches, sensitivity, and careful extractions when clinically required.",
    },
  ],
  whyEyebrow: "Why Patients Choose Us",
  whyHeading: "Rated 5.0 Stars Across 400+ Dhayari Patient Ratings.",
  differentiators: [
    {
      icon: "shield",
      title: "Verified Sterilization Hygiene",
      detail:
        "Patients repeatedly commend the spotless clinic environment and strictly sterilized clinical instruments.",
    },
    {
      icon: "clipboard",
      title: "Clear Pre-Treatment Explanations",
      detail:
        "Dr. Shraddha walks every patient through clinical findings, options, and expected steps before starting care.",
    },
    {
      icon: "users",
      title: "Polite, Reassuring Staff",
      detail:
        "A welcoming support team helps anxious visitors and young children feel relaxed from check-in to recovery.",
    },
    {
      icon: "clock",
      title: "Extended 9:30 PM Evening Hours",
      detail:
        "Open daily from 10:00 AM to 9:30 PM at Dhayari Phata, making after-work and weekend visits effortless.",
    },
  ],
  reviewsEyebrow: "Patient Feedback",
  reviewsHeading: "Recognized Across Pune Directories For Gentle Dentistry.",
  reviewsBadge: "5.0 Stars · 400+ Justdial & Google Ratings",
  reviews: [
    {
      category: "Painless Root Canals",
      quote:
        "Patients highlight smooth single-visit root canal treatments and zirconia cap placements completed with minimal discomfort.",
      source: "Justdial Dhayari Consensus",
    },
    {
      category: "Doctor Clarity & Patience",
      quote:
        "Reviewers commend Dr. Shraddha for explaining every step patiently and offering honest, cost-effective treatment guidance.",
      source: "Pune Patient Feedback",
    },
    {
      category: "Clinic Cleanliness",
      quote:
        "Frequently praised for strict hygiene protocols, thoroughly sterilized tools, and a warm, family-friendly reception team.",
      source: "Verified Healthcare Directories",
    },
  ],
  contactEyebrow: "Schedule A Visit",
  contactHeading: "Visit Smile Hub Dental Clinic In Dhayari, Pune.",
  contactDescription:
    "Call +91 96515 05551 (alternate +91 70432 22909) or submit an appointment inquiry below to reserve your preferred consultation slot.",
  addressLabel: "Clinic Address",
  formSubmitLabel: "Request Appointment Slot",
  formServiceOptions: [
    "Dental Check-Up & Consultation",
    "Root Canal & Zirconia Crown",
    "Pediatric Dental Visit",
    "Teeth Cleaning & Pain Relief",
  ],
  footerLine:
    "Smile Hub Dental Clinic · Shop No. 5, Dnyandeep Plaza, Dhayari Garmal Road, Dhayari Phata, Pune",
};

export default function SmileHubDentalClinicPage() {
  return <DemoLandingPage data={DATA} />;
}
