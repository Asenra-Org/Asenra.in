import type { Metadata } from "next";
import {
  DemoLandingPage,
  type DemoLandingData,
} from "@/components/demo/DemoLandingPage";

export const metadata: Metadata = {
  title:
    "Saga Fitness 2.0 | Strength, Cardio, InBody & Personal Training in Navrangpura, Ahmedabad",
  description:
    "Saga Fitness 2.0 at Swapnil Building near Commerce Six Road, Navrangpura, Ahmedabad offers multi-floor strength equipment, Olympic squat racks, cardio mezzanine, InBody body composition tracking, and certified personal training.",
};

const DATA: DemoLandingData = {
  theme: "carbon",
  businessName: "Saga Fitness 2.0",
  taglineLocation: "Commerce Six Road · Navrangpura · Ahmedabad",
  navServicesLabel: "Facilities",
  navContactLabel: "Join Now",
  phoneDisplay: "+91 76000 82244",
  phoneHref: "+917600082244",
  instagramHandle: "@thesagafitness2.0",
  instagramUrl: "https://www.instagram.com/thesagafitness2.0/",
  mapsUrl:
    "https://www.google.com/maps/search/?api=1&query=Saga+Fitness+2.0+Swapnil+Building+Commerce+Six+Road+Navrangpura+Ahmedabad",
  address:
    "1st & 2nd Floor, Swapnil Building, Near Commerce Six Road, Opposite Hanuman Temple, Sarvottam Nagar Society, Navrangpura, Ahmedabad, Gujarat 380009",
  hoursLabel: "Gym Hours",
  hoursLines: [
    "Monday – Saturday: 6:00 AM – 11:00 PM",
    "Sunday: 7:00 AM – 12:00 PM",
  ],
  heroBadge: "4.6 / 5 Rating · 428+ Verified Ratings · Navrangpura, Ahmedabad",
  heroTitleStart: "Two Floors Of",
  heroTitleAccent: "Heavy Strength &",
  heroTitleEnd: "Precision Tracking.",
  heroDescription:
    "Spanning the 1st and 2nd floors of Swapnil Building near Commerce Six Road, Saga Fitness 2.0 pairs heavy-duty Olympic strength gear and a dedicated cardio mezzanine with medical-grade InBody composition tracking and certified trainers.",
  heroPrimaryCta: "Book A Gym Walkthrough",
  metrics: [
    { value: "4.6 / 5", label: "Member Rating" },
    { value: "428+", label: "Justdial Ratings" },
    { value: "InBody", label: "Body Analytics" },
  ],
  snapshotEyebrow: "Training Zones",
  snapshotTitle: "Navrangpura Two-Floor Facility",
  snapshotIcon: "dumbbell",
  snapshotItems: [
    {
      title: "Heavy Free-Weight & Squat Racks",
      meta: "Dumbbells up to 50 kg, Olympic squat racks, and pin-loaded strength stations",
    },
    {
      title: "Dedicated Cardio Mezzanine",
      meta: "Spacious endurance zone built for conditioning, fat loss, and stamina blocks",
    },
    {
      title: "Medical-Grade InBody Tracking",
      meta: "Objective muscle-mass, body-fat, and progress diagnostics on the floor",
    },
    {
      title: "Certified Trainers & Steam Amenities",
      meta: "Structured coaching support alongside clean showers and steam recovery",
    },
  ],
  aboutEyebrow: "About The Club",
  aboutHeading: "Engineered For Serious Training Near Commerce Six Road.",
  aboutParagraphs: [
    "Located at Swapnil Building opposite Hanuman Temple near SBI Bank in Sarvottam Nagar Society, Navrangpura, Saga Fitness 2.0 delivers a modern, multi-level training environment designed for students, professionals, and dedicated lifters across West Ahmedabad.",
    "Members consistently highlight the gym's clean aesthetics, sanitized restrooms, steam and shower facilities, and approachable certified coaches who help translate InBody composition metrics into sustainable strength and physique results.",
  ],
  servicesEyebrow: "Programs & Amenities",
  servicesHeading: "Everything Required For Strength, Conditioning, And Recovery.",
  services: [
    {
      code: "01",
      title: "Strength & Hypertrophy Floor",
      description:
        "Commercial pin-loaded machines, Olympic barbells, squat racks, and dumbbells ranging up to 50 kg for progressive overload.",
    },
    {
      code: "02",
      title: "Cardio Mezzanine Zone",
      description:
        "Dedicated upper-level cardio deck calibrated for heart-rate conditioning, athletic endurance, and steady-state fat loss.",
    },
    {
      code: "03",
      title: "Functional Training Area",
      description:
        "Open-turf and accessory setups engineered for mobility drills, core conditioning, and dynamic full-body circuits.",
    },
    {
      code: "04",
      title: "InBody Composition Analysis",
      description:
        "Registered InBody assessment technology measuring skeletal muscle, visceral fat, and segmental balance to guide your plan.",
    },
    {
      code: "05",
      title: "Certified Personal Training",
      description:
        "One-on-one coaching focused on lifting technique, structured split progression, and consistent accountability.",
    },
    {
      code: "06",
      title: "Steam & Locker Amenities",
      description:
        "Clean changing areas, sanitized restrooms, and post-workout steam and shower facilities for busy Navrangpura schedules.",
    },
  ],
  whyEyebrow: "Why Members Choose Us",
  whyHeading: "Built Around Equipment Quality, Hygiene, And Real Metrics.",
  differentiators: [
    {
      icon: "dumbbell",
      title: "Heavy-Duty Commercial Gear",
      detail:
        "Equipped with heavy dumbbells up to 50 kg, Olympic racks, and well-maintained strength machines across two floors.",
    },
    {
      icon: "award",
      title: "Data-Driven InBody Diagnostics",
      detail:
        "Track real muscle and body-fat shifts with InBody scanning rather than relying on guesswork or scale weight alone.",
    },
    {
      icon: "shield",
      title: "Clean & Sanitized Premises",
      detail:
        "Frequently praised across Ahmedabad fitness directories for tidy equipment floors, hygienic restrooms, and modern upkeep.",
    },
    {
      icon: "clock",
      title: "Extended 6:00 AM – 11:00 PM Window",
      detail:
        "Seventeen-hour weekday and Saturday access near Commerce Six Road, plus Sunday morning sessions from 7:00 AM to 12:00 PM.",
    },
  ],
  reviewsEyebrow: "Member Feedback",
  reviewsHeading: "Trusted By 428+ Reviewers Across Navrangpura & Ahmedabad.",
  reviewsBadge: "4.6 Stars · 428+ Justdial & Local Ratings",
  reviews: [
    {
      category: "Equipment & Layout",
      quote:
        "Members highlight the multi-floor setup, heavy dumbbell range, Olympic squat racks, and dedicated cardio mezzanine.",
      source: "Gymqor & Justdial Ahmedabad",
    },
    {
      category: "Hygiene & Aesthetics",
      quote:
        "Frequently commended for its modern training environment, spotless workout floor, and sanitized shower and locker rooms.",
      source: "Justdial Member Consensus",
    },
    {
      category: "Trainers & Guidance",
      quote:
        "Reviewers appreciate knowledgeable, approachable floor coaches who assist with proper form and structured routines.",
      source: "Local Fitness Directory Reviews",
    },
  ],
  contactEyebrow: "Start Training",
  contactHeading: "Visit Saga Fitness 2.0 Near Commerce Six Road.",
  contactDescription:
    "Call +91 76000 82244 or send an inquiry below to schedule a floor tour, InBody consultation, or trial session.",
  addressLabel: "Club Address",
  formSubmitLabel: "Request Membership & Trial Details",
  formServiceOptions: [
    "General Gym Membership",
    "1-on-1 Personal Training",
    "InBody Composition Assessment",
    "Strength & Fat-Loss Program",
    "Student / Morning Batch Inquiry",
  ],
  footerLine:
    "Saga Fitness 2.0 · 1st & 2nd Floor, Swapnil Building, Commerce Six Road, Navrangpura, Ahmedabad 380009",
};

export default function SagaFitnessAhmedabadPage() {
  return <DemoLandingPage data={DATA} />;
}
