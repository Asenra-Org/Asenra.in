import type { Metadata } from "next";
import {
  DemoLandingPage,
  type DemoLandingData,
} from "@/components/demo/DemoLandingPage";

export const metadata: Metadata = {
  title:
    "City Dental Clinic | Dr. Randheer Kumar · Root Canal, Implants & Dental Care in Sodala, Jaipur",
  description:
    "City Dental Clinic led by Dr. Randheer Kumar (BDS) at A-1, Sunder Singh Bhandari Nagar, Swej Farm, New Sanganer Road, Sodala, Jaipur offers painless root canal treatments, dental implants, orthodontics, dentures, and family dental care.",
};

const DATA: DemoLandingData = {
  theme: "clinical",
  businessName: "City Dental Clinic",
  taglineLocation: "Sodala · New Sanganer Road · Jaipur",
  navServicesLabel: "Treatments",
  navContactLabel: "Book Visit",
  phoneDisplay: "+91 98283 82842",
  phoneHref: "+919828382842",
  mapsUrl:
    "https://www.google.com/maps/search/?api=1&query=City+Dental+Clinic+A-1+Sunder+Singh+Bhandari+Nagar+Swej+Farm+Sodala+Jaipur",
  address:
    "A-1, Sunder Singh Bhandari Nagar, Swej Farm, New Sanganer Road, Near Jyoti Rao College Circle, Sodala, Jaipur, Rajasthan 302019",
  hoursLabel: "Clinic Hours",
  hoursLines: [
    "Monday – Saturday: 5:00 PM – 8:30 PM (Evening OPD)",
    "Sunday: Closed (Call ahead to confirm appointment slots)",
  ],
  heroBadge: "5.0 / 5 Rating · 150+ Patient Reviews · Sodala, Jaipur",
  heroTitleStart: "Precision Dentistry,",
  heroTitleAccent: "Gentle Clinical Care",
  heroTitleEnd: "In Sodala.",
  heroDescription:
    "Led by Dr. Randheer Kumar (BDS) with over a decade of clinical experience at Swej Farm, New Sanganer Road, City Dental Clinic delivers painless root canal treatments, dental implants, orthodontics, and hygiene-first oral care.",
  heroPrimaryCta: "Schedule Dental Consultation",
  metrics: [
    { value: "5.0 / 5", label: "Patient Rating" },
    { value: "150+", label: "Justdial Reviews" },
    { value: "10+ Yrs", label: "Clinical Practice" },
  ],
  snapshotEyebrow: "Clinical Focus",
  snapshotTitle: "Swej Farm Family & Implant Dentistry",
  snapshotIcon: "stethoscope",
  snapshotItems: [
    {
      title: "Painless Root Canal Treatment (RCT)",
      meta: "Precision endodontic care designed to preserve natural teeth comfortably",
    },
    {
      title: "Dental Implants & BPS Dentures",
      meta: "Durable single-tooth implants and well-fitted complete or partial dentures",
    },
    {
      title: "Orthodontics & Teeth Whitening",
      meta: "Structured braces, aligners, and clinical bleaching for confident smiles",
    },
    {
      title: "Hygienic Clinical Standards",
      meta: "Clean operatories with modern dental apparatus and clear step-by-step guidance",
    },
  ],
  aboutEyebrow: "About The Clinic",
  aboutHeading: "Trusted Neighborhood Dental Care Built On Clarity And Comfort.",
  aboutParagraphs: [
    "Located at A-1, Sunder Singh Bhandari Nagar in Swej Farm near Jyoti Rao College Circle and Anukampa Group Grandeur Residency, City Dental Clinic serves families, students, and working professionals across Sodala and New Sanganer Road in Jaipur.",
    "Patients consistently recognize Dr. Randheer Kumar for his calm chairside manner, thorough explanation of diagnosis and treatment options before every procedure, and a spotless clinic equipped for restorative and surgical dentistry.",
  ],
  servicesEyebrow: "Dental Treatments",
  servicesHeading: "Comprehensive Oral Care Under One Roof.",
  services: [
    {
      code: "01",
      title: "Root Canal Treatment (RCT)",
      description:
        "Careful, low-discomfort endodontic therapy aimed at relieving tooth pain and preserving infected or damaged natural teeth.",
    },
    {
      code: "02",
      title: "Dental Implants",
      description:
        "Permanent artificial tooth replacement solutions engineered for natural bite strength, aesthetics, and long-term stability.",
    },
    {
      code: "03",
      title: "Wisdom Tooth Extractions",
      description:
        "Smooth, controlled removal of impacted or painful wisdom teeth with attentive post-procedure recovery guidance.",
    },
    {
      code: "04",
      title: "Orthodontics & Aligners",
      description:
        "Tailored braces and alignment plans to correct bite irregularities and crowding for teenagers and adults.",
    },
    {
      code: "05",
      title: "Complete & BPS Dentures",
      description:
        "Precision-crafted partial, complete, and BPS dentures restoring comfortable chewing function and facial support.",
    },
    {
      code: "06",
      title: "Teeth Whitening & Check-Ups",
      description:
        "Clinical bleaching, routine dental diagnostics, and preventive consultations for lasting enamel and gum health.",
    },
  ],
  whyEyebrow: "Why Patients Choose Us",
  whyHeading: "Rated 5.0 Stars Across 150+ Sodala Patient Reviews.",
  differentiators: [
    {
      icon: "stethoscope",
      title: "10+ Years Of Surgical Experience",
      detail:
        "Dr. Randheer Kumar brings over a decade of hands-on dental surgery and restorative expertise to every consultation.",
    },
    {
      icon: "clipboard",
      title: "Clear Pre-Treatment Explanations",
      detail:
        "Patients appreciate being walked patiently through every diagnostic finding and treatment stage before work begins.",
    },
    {
      icon: "shield",
      title: "Clean & Modern Operatory",
      detail:
        "Consistently commended across healthcare directories for neat clinical premises, strict hygiene, and modern equipment.",
    },
    {
      icon: "clock",
      title: "Convenient Evening Appointments",
      detail:
        "Regular 5:00 PM – 8:30 PM evening OPD Monday through Saturday near New Sanganer Road, with prior slot booking by phone.",
    },
  ],
  reviewsEyebrow: "Patient Feedback",
  reviewsHeading: "Recognized Across Jaipur Directories For Gentle Dentistry.",
  reviewsBadge: "5.0 Stars · 150+ Verified Directory Reviews",
  reviews: [
    {
      category: "Painless Procedures",
      quote:
        "Patients repeatedly highlight how smoothly root canal treatments and extractions are completed with minimal discomfort.",
      source: "Justdial Sodala Consensus",
    },
    {
      category: "Doctor Clarity & Patience",
      quote:
        "Reviewers commend Dr. Randheer Kumar for his polite demeanor and thorough explanation of every step of the treatment plan.",
      source: "Jaipur Patient Feedback",
    },
    {
      category: "Hygiene & Equipment",
      quote:
        "Frequently praised for maintaining a neat, hygienic clinical setup equipped with reliable modern dental instruments.",
      source: "Verified Healthcare Listings",
    },
  ],
  contactEyebrow: "Book An Appointment",
  contactHeading: "Visit City Dental Clinic In Sodala, Jaipur.",
  contactDescription:
    "Call ahead to confirm available consultation slots or submit your preferred treatment and timing below.",
  addressLabel: "Clinic Address",
  formSubmitLabel: "Request Clinic Callback",
  formServiceOptions: [
    "Root Canal Treatment (RCT)",
    "Dental Implants Consultation",
    "Wisdom Tooth Extraction",
    "Braces / Orthodontics",
    "Dentures & Restorations",
    "Teeth Whitening / Check-Up",
  ],
  footerLine:
    "City Dental Clinic · Dr. Randheer Kumar · A-1, Sunder Singh Bhandari Nagar, Swej Farm, Sodala, Jaipur 302019",
};

export default function CityDentalClinicPage() {
  return <DemoLandingPage data={DATA} />;
}
