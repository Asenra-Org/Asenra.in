import type { Metadata } from "next";
import {
  DemoLandingPage,
  type DemoLandingData,
} from "@/components/demo/DemoLandingPage";

export const metadata: Metadata = {
  title:
    "The Walk Gym | Strength Training, Cardio & Personal Coaching in Sector 7-C, Chandigarh",
  description:
    "The Walk Gym at SCO 20, Sector 7-C, Madhya Marg, Chandigarh offers spacious strength and cardio zones, duplicate training stations, functional conditioning, cycling, and certified personal trainers.",
};

const DATA: DemoLandingData = {
  theme: "carbon",
  businessName: "The Walk Gym",
  taglineLocation: "Sector 7-C · Madhya Marg · Chandigarh",
  navServicesLabel: "Programs",
  navContactLabel: "Join Now",
  phoneDisplay: "+91 79861 47403",
  phoneHref: "+917986147403",
  instagramHandle: "@thewalkgym",
  instagramUrl: "https://www.instagram.com/thewalkgym/",
  mapsUrl:
    "https://www.google.com/maps/search/?api=1&query=The+Walk+Gym+SCO+20+Sector+7-C+Madhya+Marg+Chandigarh",
  address:
    "Second Floor, SCO 20, Sector 7-C, Madhya Marg, Sector 7, Chandigarh 160019",
  hoursLabel: "Gym Timings",
  hoursLines: [
    "Monday – Saturday: 5:30 AM – 10:00 PM",
    "Sunday: Closed",
  ],
  heroBadge: "5.0 / 5 Justdial Rating · 90+ Reviews · Sector 7-C, Chandigarh",
  heroTitleStart: "Spacious Strength,",
  heroTitleAccent: "Zero Wait Times",
  heroTitleEnd: "On Madhya Marg.",
  heroDescription:
    "Located on the second floor of SCO 20 in Sector 7-C, The Walk Gym pairs modern cardio and duplicate strength machines with certified male and female coaches, a dedicated cycling room, and spotless locker facilities.",
  heroPrimaryCta: "Book A Trial Pass",
  metrics: [
    { value: "5.0 / 5", label: "Justdial Rating" },
    { value: "90+", label: "Member Reviews" },
    { value: "5:30 AM", label: "Daily Opening" },
  ],
  snapshotEyebrow: "Training Floor",
  snapshotTitle: "Sector 7-C Performance Hub",
  snapshotIcon: "dumbbell",
  snapshotItems: [
    {
      title: "Duplicate Strength Stations",
      meta: "Multiple units of popular machines minimize peak-hour waiting",
    },
    {
      title: "Dedicated Cycling & Functional Zone",
      meta: "Indoor cycling room, battle ropes, tyres, aerobics & movement therapy",
    },
    {
      title: "Certified Male & Female Trainers",
      meta: "Structured onboarding for beginners alongside advanced hypertrophy plans",
    },
    {
      title: "Modern Locker, Shower & Wi-Fi Amenities",
      meta: "Well-ventilated, hygienic training floor open 5:30 AM – 10:00 PM",
    },
  ],
  aboutEyebrow: "About The Walk Gym",
  aboutHeading: "Built Around Hygiene, Equipment Depth, And Supportive Coaching.",
  aboutParagraphs: [
    "Positioned along Madhya Marg in Sector 7-C, The Walk Gym is engineered for Chandigarh members who value an airy, impeccably clean training environment over cramped floor layouts.",
    "With multiple units of high-demand strength machines, a dedicated cycling room, body fat analysis, and knowledgeable trainers including female coaches, both first-time gym-goers and experienced lifters train efficiently from 5:30 AM to 10:00 PM.",
  ],
  servicesEyebrow: "Training & Facilities",
  servicesHeading: "Everything Needed For Strength, Conditioning & Body Recomposition.",
  services: [
    {
      code: "01",
      title: "Strength & Hypertrophy Floor",
      description:
        "Modern selectorized machines, free weights, and duplicate stations for key lifts so sets stay on schedule even during evening rush hours.",
    },
    {
      code: "02",
      title: "Cardio & Indoor Cycling Room",
      description:
        "Dedicated cycling studio and commercial cardio zone supporting endurance conditioning and structured fat-loss programming.",
    },
    {
      code: "03",
      title: "Functional & Movement Training",
      description:
        "Battle ropes, conditioning tyres, aerobics sessions, movement therapy, and physiotherapy-informed mobility work.",
    },
    {
      code: "04",
      title: "Personal Training & Female Coaches",
      description:
        "One-on-one coaching from attentive, certified trainers with dedicated female coaching support for comfortable form progression.",
    },
    {
      code: "05",
      title: "Body Fat Analysis & Nutrition",
      description:
        "Periodic body composition assessments paired with practical weight-management and nutritional guidance.",
    },
    {
      code: "06",
      title: "Showers, Lockers & Member Lounge",
      description:
        "Clean shower rooms, secure personal lockers, Wi-Fi access, and mobile charging points for pre-work and evening sessions.",
    },
  ],
  whyEyebrow: "Why Train With Us",
  whyHeading: "Consistently Rated Among Sector 7's Cleanest Training Spaces.",
  differentiators: [
    {
      icon: "sparkles",
      title: "Exceptional Floor Cleanliness",
      detail:
        "Members repeatedly single out the spotless, well-ventilated training area, showers, and locker facilities.",
    },
    {
      icon: "dumbbell",
      title: "Minimal Machine Wait Times",
      detail:
        "Multiple sets of popular strength equipment keep workouts moving smoothly during morning and evening peaks.",
    },
    {
      icon: "users",
      title: "Approachable Coaching Team",
      detail:
        "Professional male and female trainers support beginners learning form as well as experienced athletes.",
    },
    {
      icon: "clock",
      title: "16.5 Hours Daily (Mon–Sat)",
      detail:
        "Open from 5:30 AM until 10:00 PM Monday through Saturday right on Madhya Marg in Sector 7-C.",
    },
  ],
  reviewsEyebrow: "Member Reviews",
  reviewsHeading: "Backed By 5.0-Star Member Feedback In Chandigarh.",
  reviewsBadge: "5.0 Stars · Justdial & Lyfskills",
  reviews: [
    {
      category: "Cleanliness & Ventilation",
      quote:
        "Members frequently praise The Walk Gym for being exceptionally clean, spacious, bright, and well-ventilated compared to typical sector gyms.",
      source: "Justdial & Wanderlog Summary",
    },
    {
      category: "Duplicate Equipment & Coaching",
      quote:
        "Reviewers highlight having multiple units of popular machines plus supportive male and female trainers who guide beginners patiently.",
      source: "Chandigarh Member Community",
    },
    {
      category: "5.0 Stars · 90+ Online Reviews",
      quote:
        "Holds a 5.0/5 rating on Justdial and 4.9/5 across Magicpin and Lyfskills for facilities, hygiene, and training results.",
      source: "Verified Directory Benchmark",
    },
  ],
  contactEyebrow: "Start Training",
  contactHeading: "Visit The Walk Gym In Sector 7-C, Chandigarh.",
  contactDescription:
    "Call or submit an inquiry to schedule a floor walkthrough, check membership plans, or book a personal training assessment.",
  addressLabel: "Gym Address",
  formSubmitLabel: "Request Trial Pass",
  formServiceOptions: [
    "Gym Membership & Trial Pass",
    "One-on-One Personal Training",
    "Weight Management & Nutrition",
    "Functional & Aerobics Sessions",
  ],
  footerLine:
    "The Walk Gym · Second Floor, SCO 20, Sector 7-C, Madhya Marg, Chandigarh",
};

export default function TheWalkGymPage() {
  return <DemoLandingPage data={DATA} />;
}
