import type { Metadata } from "next";
import {
  DemoLandingPage,
  type DemoLandingData,
} from "@/components/demo/DemoLandingPage";

export const metadata: Metadata = {
  title:
    "The Power Fitness | Strength, Personal Training & Women-Only Gym in Ganapathy, Coimbatore",
  description:
    "The Power Fitness in Ganapathy, Coimbatore offers dedicated women-only and unisex gym training, strength conditioning, weight management, personal coaching, and nutrition plans.",
};

const DATA: DemoLandingData = {
  theme: "carbon",
  businessName: "The Power Fitness",
  taglineLocation: "Ganapathy · Sanganoor Road · Coimbatore",
  navServicesLabel: "Programs",
  navContactLabel: "Join Now",
  phoneDisplay: "+91 74185 75221",
  phoneHref: "+917418575221",
  mapsUrl:
    "https://www.google.com/maps/search/?api=1&query=The+Power+Fitness+Periyasamy+Layout+Sanganoor+Road+Ganapathy+Coimbatore",
  address:
    "No. 12, Periyasamy Layout, Sanganoor Road, Ganapathy, Coimbatore 641027 (Unisex Branch: 312, Kandasamy Kounder Street, Sanganoor Main Road)",
  hoursLabel: "Training Hours",
  hoursLines: [
    "Morning Batch: 5:30 AM – 11:00 AM",
    "Evening Batch: 5:00 PM – 9:30 PM",
  ],
  heroBadge: "4.9 / 5 Rating · Women-Only & Unisex Formats · Ganapathy, Coimbatore",
  heroTitleStart: "Disciplined Strength,",
  heroTitleAccent: "Safe & Supportive",
  heroTitleEnd: "Coaching In Coimbatore.",
  heroDescription:
    "Serving Ganapathy with dedicated Women-Only and Unisex workout formats along Sanganoor Road, The Power Fitness pairs clean modern equipment with attentive trainers, transformation coaching, and practical diet plans.",
  heroPrimaryCta: "Book A Trial Session",
  metrics: [
    { value: "4.9 / 5", label: "Member Rating" },
    { value: "2 Formats", label: "Women-Only & Unisex" },
    { value: "5:30 AM", label: "Daily Opening" },
  ],
  snapshotEyebrow: "Club Snapshot",
  snapshotTitle: "Strength & Transformation",
  snapshotIcon: "dumbbell",
  snapshotItems: [
    {
      title: "Dedicated Women-Only & Unisex Spaces",
      meta: "Comfortable, secure training environments tailored to member preference",
    },
    {
      title: "Structured Personal Training",
      meta: "Friendly coaches guiding form, stamina, and steady weight transformation",
    },
    {
      title: "Clean, Well-Maintained Equipment",
      meta: "Sanitized strength racks, free weights, and cardio conditioning stations",
    },
    {
      title: "Customized Diet & Nutrition Guidance",
      meta: "Realistic meal plans matched to fat loss, toning, or muscle building",
    },
  ],
  aboutEyebrow: "About The Power Fitness",
  aboutHeading: "Results-Driven Coaching In A Welcoming Ganapathy Community.",
  aboutParagraphs: [
    "Conveniently positioned in Ganapathy off Sanganoor Road, The Power Fitness serves Coimbatore residents with both an exclusive Women-Only training space at Periyasamy Layout and a full Unisex facility on Kandasamy Kounder Street.",
    "Whether stepping into a gym for the first time or pushing toward strength and body-composition goals, members train under approachable coaches who focus on proper biomechanics, consistent progress tracking, and reasonable membership packages.",
  ],
  servicesEyebrow: "Training Programs",
  servicesHeading: "Focused Conditioning For Strength, Stamina & Weight Goals.",
  services: [
    {
      code: "01",
      title: "Women-Only Fitness Studio",
      description:
        "A dedicated, privacy-first workout zone with supportive coaching designed so women train confidently at their own pace.",
    },
    {
      code: "02",
      title: "Unisex Strength & Free Weights",
      description:
        "Comprehensive free-weight stations, resistance machines, and progressive overload programming for muscle and core strength.",
    },
    {
      code: "03",
      title: "Weight Management & Fat Loss",
      description:
        "Targeted cardio conditioning and metabolic circuits combined with regular body progress check-ins.",
    },
    {
      code: "04",
      title: "One-on-One Personal Coaching",
      description:
        "Dedicated trainer supervision covering posture correction, rep tempo, mobility warmups, and injury-safe progression.",
    },
    {
      code: "05",
      title: "Diet & Nutrition Structuring",
      description:
        "Practical, South Indian-friendly nutrition planning built to sustain energy while supporting lean transformation.",
    },
    {
      code: "06",
      title: "Flexible Morning & Evening Batches",
      description:
        "Open from 5:30 AM to 11:00 AM and 5:00 PM to 9:30 PM to fit college schedules, homemakers, and working professionals.",
    },
  ],
  whyEyebrow: "Why Members Choose Us",
  whyHeading: "4.9-Star Rating Earned Through Attentive Coaching.",
  differentiators: [
    {
      icon: "users",
      title: "Friendly, Knowledgeable Trainers",
      detail:
        "Members consistently praise coaches who stay engaged on the floor, motivate beginners, and correct technique patiently.",
    },
    {
      icon: "shield",
      title: "Safe & Comfortable Atmosphere",
      detail:
        "Especially valued across Ganapathy for offering a respectful, well-supervised space for women fitness seekers.",
    },
    {
      icon: "flame",
      title: "Visible Transformation Outcomes",
      detail:
        "Reviews highlight measurable stamina gains and healthy weight loss supported by consistent coaching and diet advice.",
    },
    {
      icon: "award",
      title: "4.9-Star Local Reputation",
      detail:
        "Rated 4.9 out of 5 across Justdial, Magicpin, and BookMyPlayer for equipment upkeep and fair membership value.",
    },
  ],
  reviewsEyebrow: "Member Reviews",
  reviewsHeading: "4.9 Stars Across Coimbatore Fitness Directories.",
  reviewsBadge: "Verified Justdial & Magicpin Rating",
  reviews: [
    {
      category: "Supportive Floor Coaching",
      quote:
        "Members praise the friendly, knowledgeable trainers who give personal attention and help beginners feel completely at ease.",
      source: "Justdial & BookMyPlayer Summary",
    },
    {
      category: "Clean Space & Women-Friendly Setup",
      quote:
        "Reviewers in Ganapathy highlight the spotless equipment, positive environment, and dedicated women-only workout option.",
      source: "Coimbatore Member Feedback",
    },
    {
      category: "4.9 Stars · High Value Training",
      quote:
        "Holds a 4.9 out of 5 rating for delivering noticeable fitness results alongside reasonable membership pricing.",
      source: "Verified Directory Benchmark",
    },
  ],
  contactEyebrow: "Start Training",
  contactHeading: "Visit The Power Fitness In Ganapathy, Coimbatore.",
  contactDescription:
    "Call or send an inquiry to book a trial workout, compare Women-Only and Unisex batch timings, or discuss personal training plans.",
  addressLabel: "Gym Locations",
  formSubmitLabel: "Request Trial Workout",
  formServiceOptions: [
    "Women-Only Gym Membership",
    "Unisex Strength & Cardio Membership",
    "One-on-One Personal Training",
    "Weight Loss & Diet Guidance",
  ],
  footerLine:
    "The Power Fitness · Sanganoor Road, Ganapathy, Coimbatore",
};

export default function ThePowerFitnessPage() {
  return <DemoLandingPage data={DATA} />;
}
