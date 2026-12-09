import type { Metadata } from "next";
import {
  DemoLandingPage,
  type DemoLandingData,
} from "@/components/demo/DemoLandingPage";

export const metadata: Metadata = {
  title:
    "Athletes Aura | Strength Training, Conditioning & Personal Coaching in Pipliyahana, Indore",
  description:
    "Athletes Aura near Pipliyahana Square, Indore offers modern free weights, resistance machines, cardio zones, gymnastics-inspired athletic conditioning, and personal training.",
};

const DATA: DemoLandingData = {
  theme: "carbon",
  businessName: "Athletes Aura",
  taglineLocation: "Pipliyahana Square · Ring Road · Indore",
  navServicesLabel: "Programs",
  navContactLabel: "Join Now",
  phoneDisplay: "+91 88067 69497",
  phoneHref: "+918806769497",
  mapsUrl:
    "https://www.google.com/maps/search/?api=1&query=Athletes+Aura+Pipliyahana+Square+Near+Essentia+Hotel+Indore",
  address:
    "Turf No. 2, Near Pipliyahana Square (Beneath Flyover / Near Essentia Hotel), Service Road towards Bengali Square, Pipliyahana, Indore, Madhya Pradesh 452001",
  hoursLabel: "Floor Timings",
  hoursLines: [
    "Opens Daily: 6:30 AM Onwards",
    "Morning & Evening Training Batches Available",
  ],
  heroBadge: "4.9 / 5 Rating · 53+ Reviews · Pipliyahana, Indore",
  heroTitleStart: "Built For",
  heroTitleAccent: "Athletic Performance",
  heroTitleEnd: "In Central Indore.",
  heroDescription:
    "Positioned right off Ring Road near Pipliyahana Square, Athletes Aura combines a spacious, climate-controlled training floor, quality free weights and resistance machines, and approachable personal trainers for serious strength and everyday fitness.",
  heroPrimaryCta: "Book A Trial Session",
  metrics: [
    { value: "4.9 / 5", label: "Justdial Rating" },
    { value: "53+", label: "Member Reviews" },
    { value: "6:30 AM", label: "Morning Opening" },
  ],
  snapshotEyebrow: "Training Facility",
  snapshotTitle: "Pipliyahana Performance Floor",
  snapshotIcon: "dumbbell",
  snapshotItems: [
    {
      title: "Spacious Air-Conditioned Floor",
      meta: "Clean, well-ventilated workout zones built for comfortable training",
    },
    {
      title: "Free Weights & Modern Machines",
      meta: "Dumbbells, barbells, resistance stations & dedicated cardio zone",
    },
    {
      title: "Athletic & Gymnastic Conditioning",
      meta: "Functional movement programming alongside classic strength routines",
    },
    {
      title: "Certified Personal Trainers",
      meta: "Supportive one-on-one coaching and structured beginner onboarding",
    },
  ],
  aboutEyebrow: "About Athletes Aura",
  aboutHeading: "High-Energy Conditioning, Quality Iron, And Coaching That Keeps You Consistent.",
  aboutParagraphs: [
    "Established in 2022 along the Pipliyahana Square service road near Essentia Hotel, Athletes Aura was built to give Indore's athletes, professionals, and beginners an accessible, high-standard training floor right on Ring Road.",
    "Members value the uncluttered floor layout, well-maintained equipment, flexible membership plans, and friendly trainers who guide form and progression without intimidation.",
  ],
  servicesEyebrow: "Training & Coaching",
  servicesHeading: "Structured Programs For Hypertrophy, Fat Loss & Functional Athleticism.",
  services: [
    {
      code: "01",
      title: "Strength & Hypertrophy Floor",
      description:
        "Full range of dumbbells, Olympic barbells, benches, and plate-loaded and selectorized machines for progressive overload.",
    },
    {
      code: "02",
      title: "Personal Training (1-on-1)",
      description:
        "Customized workout splits, form correction, and accountability tracking tailored to individual body composition goals.",
    },
    {
      code: "03",
      title: "Cardio & Fat-Loss Conditioning",
      description:
        "Dedicated cardiovascular stations and metabolic circuits engineered to build stamina and sustainable calorie burn.",
    },
    {
      code: "04",
      title: "Athletic & Gymnastic Movement",
      description:
        "Core stability, mobility drills, and bodyweight control routines inspired by athletic and gymnastic training principles.",
    },
    {
      code: "05",
      title: "Beginner Foundation Onboarding",
      description:
        "Guided equipment orientation and foundational movement coaching so newcomers build confidence from day one.",
    },
    {
      code: "06",
      title: "Flexible Membership Packages",
      description:
        "Practical monthly, quarterly, and annual plans offering strong facility value for students and working professionals.",
    },
  ],
  whyEyebrow: "Why Athletes Aura",
  whyHeading: "Rated 4.9 Stars For Floor Cleanliness, Trainer Support & Ring Road Access.",
  differentiators: [
    {
      icon: "sparkles",
      title: "Clean, Uncluttered Floor",
      detail:
        "Air-conditioned, spacious layout with organized racks and well-maintained machines throughout peak hours.",
    },
    {
      icon: "users",
      title: "Approachable, Knowledgeable Trainers",
      detail:
        "Floor coaches actively assist with form, spotting, and realistic training splits for every experience level.",
    },
    {
      icon: "compass",
      title: "Prime Pipliyahana Ring Road Spot",
      detail:
        "Easy access near Essentia Hotel and Bengali Square saves daily commute time for East Indore members.",
    },
    {
      icon: "award",
      title: "Strong Value Membership Options",
      detail:
        "Reasonable package tiers paired with quality equipment make long-term fitness habits sustainable.",
    },
  ],
  reviewsEyebrow: "Member Reviews",
  reviewsHeading: "Trusted By Indore Lifters And Everyday Fitness Members.",
  reviewsBadge: "4.9 / 5 Rating · 53+ Reviews",
  reviews: [
    {
      category: "Equipment & Space",
      quote:
        "Spacious, very clean AC gym near Pipliyahana Square with well-maintained machines and plenty of free weights for serious workouts.",
      source: "Member Review · Justdial",
    },
    {
      category: "Coaching & Vibe",
      quote:
        "Knowledgeable, friendly trainers who guide beginners patiently while keeping the training floor energetic and motivating.",
      source: "Member Review · Justdial & GymOne",
    },
    {
      category: "Value & Location",
      quote:
        "Easy Ring Road connectivity and flexible membership packages that deliver great quality without inflated pricing.",
      source: "Member Review · Justdial",
    },
  ],
  contactEyebrow: "Start Training",
  contactHeading: "Book A Floor Tour Or Trial Workout At Athletes Aura.",
  contactDescription:
    "Call directly or submit an inquiry below to check current membership plans, personal training slots, and morning or evening batch timings.",
  addressLabel: "Gym Address",
  formSubmitLabel: "Request Trial Pass & Plans",
  formServiceOptions: [
    "General Gym Membership",
    "1-on-1 Personal Training",
    "Fat Loss & Conditioning Plan",
    "Athletic / Gymnastic Conditioning",
    "Trial Workout Session",
  ],
  footerLine:
    "Athletes Aura · Near Pipliyahana Square, Service Road, Indore, Madhya Pradesh · +91 88067 69497",
};

export default function AthletesAuraDemoPage() {
  return <DemoLandingPage data={DATA} />;
}
