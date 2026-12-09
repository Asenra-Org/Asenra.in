import type { Metadata } from "next";
import {
  DemoLandingPage,
  type DemoLandingData,
} from "@/components/demo/DemoLandingPage";

export const metadata: Metadata = {
  title:
    "Johari's Dental Care & Maxillofacial Centre | Dr. Samarth Johari, Dehradun",
  description:
    "Johari's Dental Care & Maxillofacial Centre in Panditwari, Dehradun led by Dr. Samarth Johari offers painless root canals, dental implants, wisdom tooth surgery, maxillofacial care, orthodontics, and digital X-rays.",
};

const DATA: DemoLandingData = {
  theme: "clinical",
  businessName: "Johari's Dental Care & Maxillofacial Centre",
  taglineLocation: "Panditwari · Bhoor · Dehradun",
  navServicesLabel: "Treatments",
  navContactLabel: "Book Visit",
  phoneDisplay: "+91 80775 07427",
  phoneHref: "+918077507427",
  mapsUrl:
    "https://www.google.com/maps/search/?api=1&query=Johari+Dental+Care+and+Maxillofacial+Centre+234+Panditwari+Dehradun",
  address:
    "234, Near Lovely Market, Bhoor, Panditwari, Dehradun, Uttarakhand 248007",
  hoursLabel: "Clinic Hours",
  hoursLines: [
    "Monday – Saturday: 10:00 AM – 2:00 PM & 4:00 PM – 9:00 PM",
    "Sunday: Closed",
  ],
  heroBadge: "5.0 / 5 Rating · 200+ Patient Reviews · Panditwari, Dehradun",
  heroTitleStart: "Gentle Dentistry,",
  heroTitleAccent: "Maxillofacial Precision",
  heroTitleEnd: "In Panditwari.",
  heroDescription:
    "Led by Dr. Samarth Johari near Lovely Market in Panditwari, Dehradun, our practice combines pain-managed endodontics, dental implants, and specialized oral and maxillofacial surgery inside an immaculate, modern clinical suite.",
  heroPrimaryCta: "Book Dental Appointment",
  metrics: [
    { value: "5.0 / 5", label: "Patient Rating" },
    { value: "200+", label: "Verified Reviews" },
    { value: "9:00 PM", label: "Evening Hours" },
  ],
  snapshotEyebrow: "Clinical Overview",
  snapshotTitle: "Dr. Samarth Johari & Team",
  snapshotIcon: "stethoscope",
  snapshotItems: [
    {
      title: "Oral & Maxillofacial Surgery",
      meta: "Impacted wisdom teeth, jaw trauma, cyst care, and TMJ management",
    },
    {
      title: "Painless Root Canal & Restorative Care",
      meta: "Endodontic therapy, tooth-colored fillings, and custom crowns and bridges",
    },
    {
      title: "Dental Implants & Orthodontics",
      meta: "Fixed tooth replacement and alignment care tailored to long-term bite health",
    },
    {
      title: "Digital X-Ray & Hygiene Protocols",
      meta: "In-clinic diagnostic imaging paired with strict sterilization standards",
    },
  ],
  aboutEyebrow: "About The Clinic",
  aboutHeading: "Transparent Diagnosis And Calm Chairside Care In Dehradun.",
  aboutParagraphs: [
    "Located at 234, Bhoor near Lovely Market in Panditwari, Johari's Dental Care & Maxillofacial Centre serves families, students, and senior patients across west Dehradun with unhurried, specialist-led dental treatment.",
    "Patients repeatedly commend Dr. Samarth Johari for walking through every X-ray and treatment option clearly before beginning care, putting anxious first-time visitors at ease across both routine cleanings and complex surgical extractions.",
  ],
  servicesEyebrow: "Clinical Specialties",
  servicesHeading: "Comprehensive Dental & Maxillofacial Care Under One Roof.",
  services: [
    {
      code: "01",
      title: "Root Canal Treatment (RCT)",
      description:
        "Pain-managed endodontic treatment designed to relieve acute toothache and preserve natural tooth structure.",
    },
    {
      code: "02",
      title: "Dental Implants & Bridges",
      description:
        "Long-lasting titanium implants, fixed crowns, and ceramic bridges restoring chewing comfort and natural aesthetics.",
    },
    {
      code: "03",
      title: "Maxillofacial & Wisdom Tooth Surgery",
      description:
        "Specialist surgical removal of impacted third molars along with jaw fracture, cyst, and TMJ disorder management.",
    },
    {
      code: "04",
      title: "Orthodontics & Alignment",
      description:
        "Structured braces and bite-correction plans for adolescents and adults seeking balanced dental alignment.",
    },
    {
      code: "05",
      title: "Oral Prophylaxis & Tooth Fillings",
      description:
        "Ultrasonic scaling, gum health maintenance, and shade-matched composite restorations for cavities.",
    },
    {
      code: "06",
      title: "In-Clinic Digital Radiography",
      description:
        "Fast, low-radiation digital X-rays enabling accurate chairside diagnostics during your initial consultation.",
    },
  ],
  whyEyebrow: "Patient Standards",
  whyHeading: "Why Dehradun Families Rate Us 5.0 Out Of 5.",
  differentiators: [
    {
      icon: "shield",
      title: "Strict Clinical Sterilization",
      detail:
        "Every instrument pack and treatment bay follows rigorous autoclave hygiene and clean-room protocols.",
    },
    {
      icon: "stethoscope",
      title: "Clear Pre-Treatment Explanations",
      detail:
        "Dr. Samarth Johari explains clinical findings and step-by-step plans patiently before starting any procedure.",
    },
    {
      icon: "sparkles",
      title: "Gentle For Nervous Patients",
      detail:
        "Calm chairside pacing and supportive staff help anxious patients complete extractions and RCTs comfortably.",
    },
    {
      icon: "clock",
      title: "Morning & Evening Slots (Mon–Sat)",
      detail:
        "Open 10:00 AM – 2:00 PM and 4:00 PM – 9:00 PM Monday through Saturday for convenient post-work visits.",
    },
  ],
  reviewsEyebrow: "Patient Feedback",
  reviewsHeading: "Recognized For Gentle Care Across 200+ Reviews.",
  reviewsBadge: "5.0 Stars · Justdial & Practo",
  reviews: [
    {
      category: "Calm & Professional Care",
      quote:
        "First visit and I was nervous, but Dr. Samarth made me feel comfortable and handled everything professionally. Highly recommend!",
      source: "Leela Kothiyal · Verified Patient Review",
    },
    {
      category: "Hygiene & Equipment",
      quote:
        "Patients consistently note the spotless clinic environment, modern digital diagnostics, and attentive support staff.",
      source: "Panditwari Patient Summary",
    },
    {
      category: "5.0 Stars · 200+ Reviews",
      quote:
        "Maintains a 5.0 out of 5 rating on Justdial for painless extractions, clear treatment communication, and punctual appointments.",
      source: "Dehradun Healthcare Directory",
    },
  ],
  contactEyebrow: "Schedule A Visit",
  contactHeading: "Book Your Consultation In Panditwari, Dehradun.",
  contactDescription:
    "Call +91 80775 07427 or request a preferred morning or evening slot below for dental check-ups, implants, or surgical consultations.",
  addressLabel: "Clinic Address",
  formSubmitLabel: "Request Appointment Slot",
  formServiceOptions: [
    "Dental Check-Up & Digital X-Ray",
    "Root Canal Treatment (RCT)",
    "Wisdom Tooth & Maxillofacial Surgery",
    "Dental Implants, Crowns & Orthodontics",
  ],
  footerLine:
    "Johari's Dental Care & Maxillofacial Centre · 234, Near Lovely Market, Bhoor, Panditwari, Dehradun",
};

export default function JoharisDentalCarePage() {
  return <DemoLandingPage data={DATA} />;
}
