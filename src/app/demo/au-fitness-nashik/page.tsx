import type { Metadata } from "next";
import {
  DemoLandingPage,
  type DemoLandingData,
} from "@/components/demo/DemoLandingPage";

export const metadata: Metadata = {
  title:
    "AU Fitness Premium Gym & Personal Training | College Road, Nashik",
  description:
    "AU Fitness Premium Gym And Personal Training at Anant Heights, NP Circle, College Road, Nashik offers air-conditioned strength floors, modern cardio zones, and certified personal coaching.",
};

const DATA: DemoLandingData = {
  theme: "carbon",
  businessName: "AU Fitness",
  taglineLocation: "NP Circle · College Road · Nashik",
  navServicesLabel: "Programs",
  navContactLabel: "Join Now",
  phoneDisplay: "+91 77760 88807",
  phoneHref: "+917776088807",
  mapsUrl:
    "https://www.google.com/maps/search/?api=1&query=AU+Fitness+Anant+Heights+NP+Circle+College+Road+Nashik",
  address:
    "3rd & 4th Floor, Anant Heights, NP Circle, College Road, Near Croma, Kulkarni Baug, Nashik, Maharashtra 422005",
  hoursLabel: "Training Hours",
  hoursLines: [
    "Monday – Saturday: 06:00 AM – 10:00 PM",
    "Sunday: Closed for weekly facility maintenance",
  ],
  heroBadge: "4.8 Rated · 42+ Ratings · College Road, Nashik",
  heroTitleStart: "Elevated",
  heroTitleAccent: "Strength & Personal",
  heroTitleEnd: "Training in Nashik.",
  heroDescription:
    "Spanning two dedicated floors at Anant Heights on College Road, AU Fitness Premium Gym And Personal Training delivers air-conditioned strength training, modern cardio equipment, fitness assessments, and 1-on-1 coaching from 6:00 AM to 10:00 PM.",
  heroPrimaryCta: "Book A Gym Tour",
  metrics: [
    { value: "4.8 / 5", label: "Member Rating" },
    { value: "2 Floors", label: "Anant Heights Studio" },
    { value: "6 AM – 10 PM", label: "Mon – Sat Access" },
  ],
  snapshotEyebrow: "Facility Snapshot",
  snapshotTitle: "College Road · Nashik",
  snapshotIcon: "dumbbell",
  snapshotItems: [
    {
      title: "Two-Floor Air-Conditioned Setup",
      meta: "3rd & 4th Floor training zones at Anant Heights near Croma, NP Circle",
    },
    {
      title: "1-on-1 Personal Training",
      meta: "Certified trainers guiding form, progression, fat loss, and muscle gain",
    },
    {
      title: "Strength & Conditioning Floor",
      meta: "Modern free weights, selectorized machines, and dedicated cardio stations",
    },
    {
      title: "Convenient Parking & Access",
      meta: "Prime College Road location with dedicated member parking facilities",
    },
  ],
  aboutEyebrow: "About AU Fitness",
  aboutHeading: "A Focused Unisex Training Space Built For Results On College Road.",
  aboutParagraphs: [
    "Positioned right at NP Circle near Croma on Nashik's College Road, AU Fitness Premium Gym And Personal Training pairs modern commercial fitness equipment with structured, attentive coaching.",
    "Across its air-conditioned 3rd and 4th floor training decks in Anant Heights, members benefit from organized equipment zones, baseline fitness assessments, and flexible morning-to-night sessions tailored for students and working professionals.",
  ],
  servicesEyebrow: "Training Programs",
  servicesHeading: "Structured Conditioning, Strength, And Guided Coaching.",
  services: [
    {
      code: "01",
      title: "Strength & Hypertrophy Training",
      description:
        "Modern resistance machines, benches, and free-weight stations engineered for balanced muscle development.",
    },
    {
      code: "02",
      title: "1-on-1 Personal Coaching",
      description:
        "Dedicated personal trainers building customized workout splits, technique corrections, and weekly accountability.",
    },
    {
      code: "03",
      title: "Fat Loss & Body Conditioning",
      description:
        "Progressive metabolic and cardio programming designed for sustainable weight management and stamina.",
    },
    {
      code: "04",
      title: "Cardiovascular Zone",
      description:
        "Air-conditioned cardio stations supporting heart-rate conditioning, warmups, and endurance blocks.",
    },
    {
      code: "05",
      title: "Baseline Fitness Assessments",
      description:
        "Initial movement and conditioning evaluations to align every new member with realistic training targets.",
    },
    {
      code: "06",
      title: "Flexible Unisex Memberships",
      description:
        "Monthly, quarterly, and annual plans open Monday through Saturday from 6:00 AM to 10:00 PM.",
    },
  ],
  whyEyebrow: "Why Members Train Here",
  whyHeading: "Rated 4.8 Stars For Cleanliness, Coaching, And Equipment.",
  differentiators: [
    {
      icon: "award",
      title: "Certified Personal Trainers",
      detail:
        "Knowledgeable floor coaches assist with posture, progression, and structured 1-on-1 transformation plans.",
    },
    {
      icon: "shield",
      title: "Clean, Air-Conditioned Floors",
      detail:
        "Two well-maintained floors at Anant Heights keep workouts comfortable throughout Nashik summers.",
    },
    {
      icon: "compass",
      title: "Prime College Road Landmark",
      detail:
        "Located at NP Circle near Croma in Kulkarni Baug with convenient parking for daily commuters.",
    },
    {
      icon: "clock",
      title: "16-Hour Weekday & Saturday Window",
      detail:
        "Open 6:00 AM to 10:00 PM Monday to Saturday to fit early risers, college students, and late-evening lifters.",
    },
  ],
  reviewsEyebrow: "Member Reviews",
  reviewsHeading: "Recommended Across Magicpin, Justdial, And GymOne In Nashik.",
  reviewsBadge: "4.8 / 5 Rating · 42+ Ratings",
  reviews: [
    {
      category: "Premium Environment",
      quote:
        "Members praise the upscale, well-kept two-floor workout ambience and reliable air-conditioning on College Road.",
      source: "Nashik Fitness Directory Consensus",
    },
    {
      category: "Supportive Coaching",
      quote:
        "Reviewers highlight attentive personal trainers who guide beginners and experienced lifters alike.",
      source: "Magicpin & LyfSkills Member Feedback",
    },
    {
      category: "Modern Equipment",
      quote:
        "Visitors appreciate the clean machinery layout and hassle-free access near NP Circle and Kulkarni Baug.",
      source: "Justdial Local Member Reviews",
    },
  ],
  contactEyebrow: "Start Your Trial",
  contactHeading: "Visit AU Fitness At Anant Heights, College Road.",
  contactDescription:
    "Call +91 77760 88807 or submit an inquiry below to schedule a floor walkthrough, fitness assessment, or personal training consultation.",
  addressLabel: "Gym Address",
  formSubmitLabel: "Book Gym Walkthrough",
  formServiceOptions: [
    "Facility Walkthrough & Trial Pass",
    "General Gym Membership Inquiry",
    "1-on-1 Personal Training Consultation",
    "Weight Loss & Conditioning Program",
    "Student / Morning Batch Inquiry",
  ],
  footerLine:
    "AU Fitness Premium Gym And Personal Training · 3rd & 4th Floor, Anant Heights, NP Circle, College Road, Nashik 422005",
};

export default function AuFitnessNashikPage() {
  return <DemoLandingPage data={DATA} />;
}
