import type { Metadata } from "next";
import {
  DemoLandingPage,
  type DemoLandingData,
} from "@/components/demo/DemoLandingPage";

export const metadata: Metadata = {
  title:
    "Jyoti Dental Clinic | Dr. Dinesh Kumar Jain · Dental & Facial Surgery Care in Malviya Nagar, Jaipur",
  description:
    "Jyoti Dental Clinic (Jyothi Dental & Facial Surgery Speciality Clinic) led by Dr. Dinesh Kumar Jain in Malviya Nagar, Jaipur offers root canal treatments, wisdom tooth surgery, braces, and ceramic crowns.",
};

const DATA: DemoLandingData = {
  theme: "clinical",
  businessName: "Jyoti Dental Clinic",
  taglineLocation: "Dr. Dinesh Kumar Jain · Malviya Nagar · Jaipur",
  navServicesLabel: "Treatments",
  navContactLabel: "Book Visit",
  phoneDisplay: "+91 97722 22058",
  phoneHref: "+919772222058",
  email: "jomsclinic@gmail.com",
  mapsUrl:
    "https://www.google.com/maps/search/?api=1&query=Jyoti+Dental+Clinic+Balaji+Arcade+Balaji+Mod+Malviya+Nagar+Jaipur",
  address:
    "1st Floor, Balaji Arcade, Balaji Mod (Near Reliance Petrol Pump & D-Mart), Valmiki Colony, Malviya Nagar, Jaipur, Rajasthan 302017",
  hoursLabel: "Clinic Hours",
  hoursLines: [
    "Monday – Saturday: 9:30 AM – 8:00 PM",
    "Call ahead for confirmed surgical & consultation slots",
  ],
  heroBadge: "5.0 / 5 Rating · 43+ Verified Ratings · Malviya Nagar, Jaipur",
  heroTitleStart: "Gentle Precision",
  heroTitleAccent: "Dental & Facial Surgery",
  heroTitleEnd: "In Malviya Nagar.",
  heroDescription:
    "Led by Dr. Dinesh Kumar Jain at Balaji Arcade near Balaji Mod, Jyoti Dental & Facial Surgery Speciality Clinic provides root canal therapy, wisdom tooth extractions, braces, and restorative dental care with transparent guidance.",
  heroPrimaryCta: "Book Consultation",
  metrics: [
    { value: "5.0 / 5", label: "Patient Rating" },
    { value: "43+", label: "Verified Ratings" },
    { value: "Facial", label: "& Oral Surgery" },
  ],
  snapshotEyebrow: "Clinic Snapshot",
  snapshotTitle: "Dental & Maxillofacial Care",
  snapshotIcon: "stethoscope",
  snapshotItems: [
    {
      title: "Dr. Dinesh Kumar Jain",
      meta: "Dental & Facial Surgery Speciality Practitioner",
    },
    {
      title: "Root Canal & Ceramic Restorations",
      meta: "Endodontic RCT, tooth reshaping, ceramic crowns & bridges",
    },
    {
      title: "Oral & Wisdom Tooth Surgery",
      meta: "Impaction removal, surgical extractions & apicoectomy care",
    },
    {
      title: "Malviya Nagar Landmark Access",
      meta: "Balaji Arcade, Balaji Mod, near D-Mart & Reliance Petrol Pump",
    },
  ],
  aboutEyebrow: "About The Clinic",
  aboutHeading: "Calm, Transparent Dental & Oral Surgery Care In Jaipur.",
  aboutParagraphs: [
    "Located on the first floor of Balaji Arcade at Balaji Mod in Malviya Nagar, Jyoti Dental Clinic serves families, students, and working professionals across South Jaipur with comprehensive dental and facial surgical treatments.",
    "Under the care of Dr. Dinesh Kumar Jain, patients receive gentle clinical handling, clear treatment explanations, pocket-friendly fee guidance, and attentive support from routine tooth conservation to complex impacted wisdom tooth procedures.",
  ],
  servicesEyebrow: "Dental & Surgical Services",
  servicesHeading: "Restorative, Orthodontic & Maxillofacial Treatments.",
  services: [
    {
      code: "01",
      title: "Root Canal Treatment (RCT)",
      description:
        "Pain-managed endodontic therapy to clean infected canals, relieve acute toothache, and preserve natural tooth structure.",
    },
    {
      code: "02",
      title: "Wisdom Tooth & Surgical Extractions",
      description:
        "Careful removal of impacted wisdom molars and broken roots under strict sterilization and gentle local anesthesia.",
    },
    {
      code: "03",
      title: "Ceramic Crowns & Bridges",
      description:
        "Custom-shaded porcelain and ceramic crowns and fixed bridges engineered for natural bite alignment and lasting durability.",
    },
    {
      code: "04",
      title: "Dental Braces & Orthodontics",
      description:
        "Structured orthodontic alignment and bite correction plans for teenagers and adults seeking balanced smiles.",
    },
    {
      code: "05",
      title: "Oral & Maxillofacial Surgery",
      description:
        "Specialized surgical care including apicoectomy, alveolectomy, impaction removal, and dental trauma management.",
    },
    {
      code: "06",
      title: "Gum Care & Tooth Reshaping",
      description:
        "Targeted periodontal care for bleeding gums alongside conservative cosmetic reshaping for chipped or uneven teeth.",
    },
  ],
  whyEyebrow: "Why Choose Jyoti Dental Clinic",
  whyHeading: "5.0-Star Reputation Built On Patient Comfort & Skill.",
  differentiators: [
    {
      icon: "stethoscope",
      title: "Gentle, Careful Clinical Approach",
      detail:
        "Patients repeatedly commend Dr. Dinesh Kumar Jain for patient listening, calm explanations, and gentle procedural execution.",
    },
    {
      icon: "shield",
      title: "Specialized Oral & Facial Surgery",
      detail:
        "Equipped to handle both routine family dentistry and intricate surgical extractions, impactions, and dental trauma.",
    },
    {
      icon: "sparkles",
      title: "Clean Clinic & Pocket-Friendly Care",
      detail:
        "Reviewers consistently highlight the hygienic clinical setup, polite staff, and fair, transparent treatment charges.",
    },
    {
      icon: "award",
      title: "5.0 / 5 Rating Across Local Directories",
      detail:
        "Maintains a 5.0 out of 5 rating across Justdial and Magicpin from Malviya Nagar and Jaipur patients.",
    },
  ],
  reviewsEyebrow: "Patient Feedback",
  reviewsHeading: "5.0 Stars Across Malviya Nagar Patient Reviews.",
  reviewsBadge: "Verified Justdial & Magicpin Rating",
  reviews: [
    {
      category: "Careful & Expert Doctor",
      quote:
        "Patients highlight Dr. Dinesh Jain for his calm, attentive demeanor and clear guidance before starting any dental procedure.",
      source: "Magicpin & Justdial Summary",
    },
    {
      category: "Hygiene & Fair Pricing",
      quote:
        "Reviewers across Malviya Nagar appreciate the clean operatory standards, polite support staff, and reasonable treatment fees.",
      source: "Jaipur Patient Feedback",
    },
    {
      category: "5.0 Stars · 43+ Verified Ratings",
      quote:
        "Holds a 5.0 out of 5 rating across local directories for root canal treatments, wisdom tooth surgery, and family dental care.",
      source: "Verified Directory Benchmark",
    },
  ],
  contactEyebrow: "Book Appointment",
  contactHeading: "Visit Jyoti Dental Clinic In Malviya Nagar, Jaipur.",
  contactDescription:
    "Call the clinic directly or submit an appointment request for root canal evaluation, wisdom tooth consultation, crowns, braces, or routine checkups.",
  addressLabel: "Clinic Address",
  formSubmitLabel: "Request Dental Appointment",
  formServiceOptions: [
    "Root Canal Treatment (RCT)",
    "Wisdom Tooth & Surgical Extraction",
    "Ceramic Crowns & Bridges",
    "Dental Braces & Orthodontics",
    "Gum Treatment & Checkup",
  ],
  footerLine:
    "Jyoti Dental Clinic · Dr. Dinesh Kumar Jain · Balaji Arcade, Malviya Nagar, Jaipur",
};

export default function JyotiDentalClinicPage() {
  return <DemoLandingPage data={DATA} />;
}
