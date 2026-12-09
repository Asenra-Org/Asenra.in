import type { Metadata } from "next";
import {
  DemoLandingPage,
  type DemoLandingData,
} from "@/components/demo/DemoLandingPage";

export const metadata: Metadata = {
  title:
    "Yours Gym | Strength Training, Personal Coaching, Yoga & Zumba in Jagatpura, Jaipur",
  description:
    "Yours Gym at C/15, Ganga Marg, Sector-1, Indira Gandhi Nagar, Jagatpura, Jaipur offers strength training, personal coaching, yoga, and Zumba classes with flexible membership plans since 2015.",
};

const DATA: DemoLandingData = {
  theme: "carbon",
  businessName: "Yours Gym",
  taglineLocation: "Indira Gandhi Nagar · Jagatpura · Jaipur",
  navServicesLabel: "Programs",
  navContactLabel: "Join Now",
  phoneDisplay: "+91 98283 24111",
  phoneHref: "+919828324111",
  mapsUrl:
    "https://www.google.com/maps/search/?api=1&query=Yours+Gym+C+15+Ganga+Marg+Sector+1+Indira+Gandhi+Nagar+Jagatpura+Jaipur",
  address:
    "Second Floor, C/15, Ganga Marg, Sector 1 Service Road, Near Mahal Dhaba, Indira Gandhi Nagar, Jagatpura, Jaipur, Rajasthan 302017",
  hoursLabel: "Gym Timings",
  hoursLines: [
    "Monday – Saturday: 5:30 AM – 12:00 PM & 5:00 PM – 10:00 PM",
    "Sunday: Closed",
  ],
  heroBadge: "4.8 / 5 Rating · 180+ Reviews · Est. 2015 · Jagatpura, Jaipur",
  heroTitleStart: "Consistent Strength,",
  heroTitleAccent: "Guided Coaching",
  heroTitleEnd: "Since 2015.",
  heroDescription:
    "Serving Indira Gandhi Nagar and Jagatpura for over a decade, Yours Gym combines well-maintained strength and cardio equipment with supportive trainers, energetic Zumba and yoga sessions, and transparent monthly to annual plans.",
  heroPrimaryCta: "Book A Trial Session",
  metrics: [
    { value: "4.8 / 5", label: "Member Rating" },
    { value: "180+", label: "Online Reviews" },
    { value: "2015", label: "Established" },
  ],
  snapshotEyebrow: "Training Floor",
  snapshotTitle: "Indira Gandhi Nagar Fitness Hub",
  snapshotIcon: "dumbbell",
  snapshotItems: [
    {
      title: "Strength & Free-Weight Floor",
      meta: "Clean, well-maintained resistance machines, racks, and free weights",
    },
    {
      title: "Personal Training Support",
      meta: "Knowledgeable coaches helping members refine form and progression",
    },
    {
      title: "Zumba & Yoga Group Sessions",
      meta: "High-energy cardio conditioning alongside mobility and breathwork",
    },
    {
      title: "Accessible Plans From Rs. 1,200/mo",
      meta: "Flexible 1-month, 3-month, 6-month, and annual memberships",
    },
  ],
  aboutEyebrow: "About Yours Gym",
  aboutHeading: "Over A Decade Of Welcoming, Results-Driven Training In Jaipur.",
  aboutParagraphs: [
    "Established in 2015 along Sector 1 Service Road near Mahal Dhaba in Indira Gandhi Nagar, Yours Gym has grown into a trusted neighborhood training space for students, working professionals, and families across Jagatpura.",
    "Members value our clean floor upkeep, structured split-shift hours starting at 5:30 AM, approachable trainers who take time to guide beginners, and transparent packages spanning monthly, quarterly, half-yearly, and annual memberships.",
  ],
  servicesEyebrow: "Programs & Memberships",
  servicesHeading: "Structured Training Options Built Around Every Fitness Goal.",
  services: [
    {
      code: "01",
      title: "Strength & Hypertrophy Training",
      description:
        "Full suite of selectorized machines, benches, and free weights for progressive muscle building and general fitness.",
    },
    {
      code: "02",
      title: "One-on-One Personal Coaching",
      description:
        "Dedicated trainer guidance covering workout programming, exercise technique, and sustainable habit tracking.",
    },
    {
      code: "03",
      title: "Cardio & Fat-Loss Conditioning",
      description:
        "Heart-rate conditioning equipment and guided calorie-burn circuits tailored to stamina and weight management.",
    },
    {
      code: "04",
      title: "Zumba Fitness Classes",
      description:
        "Rhythm-driven group workouts boosting cardiovascular endurance, coordination, and community motivation.",
    },
    {
      code: "05",
      title: "Yoga & Mobility Sessions",
      description:
        "Guided posture, core stability, and flexibility work balancing heavy lifting days with active recovery.",
    },
    {
      code: "06",
      title: "Flexible Membership Tiers",
      description:
        "Transparent 1-month (from Rs. 1,200), 3-month (from Rs. 3,000), 6-month (from Rs. 6,000), and annual (from Rs. 10,000) plans.",
    },
  ],
  whyEyebrow: "Why Train Here",
  whyHeading: "Rated 4.8 Stars Across 180+ Jaipur Member Reviews.",
  differentiators: [
    {
      icon: "award",
      title: "10+ Years In Jagatpura",
      detail:
        "Operating continuously since 2015 with a loyal community of repeat neighborhood members in Indira Gandhi Nagar.",
    },
    {
      icon: "users",
      title: "Supportive Floor Trainers",
      detail:
        "Reviewers highlight friendly, knowledgeable coaches who guide beginners patiently without intimidating gym culture.",
    },
    {
      icon: "sparkles",
      title: "Clean & Spacious Layout",
      detail:
        "Well-maintained equipment and organized training zones keep morning and evening sessions smooth.",
    },
    {
      icon: "clock",
      title: "Early 5:30 AM Opening",
      detail:
        "Morning sessions from 5:30 AM – 12:00 PM and evening floor hours from 5:00 PM – 10:00 PM Monday to Saturday.",
    },
  ],
  reviewsEyebrow: "Member Reviews",
  reviewsHeading: "Backed By Strong Local Word-Of-Mouth In Jaipur.",
  reviewsBadge: "4.8 Stars · 180+ Justdial & Magicpin Reviews",
  reviews: [
    {
      category: "Inclusive Community",
      quote:
        "Members praise the welcoming, inclusive atmosphere, dependable equipment, and experienced trainers catering to all fitness levels.",
      source: "Justdial Jaipur Summary",
    },
    {
      category: "Floor Hygiene & Upkeep",
      quote:
        "Reviewers frequently note the clean, well-maintained training environment and spacious workout floor near Sector 1.",
      source: "Jagatpura Member Feedback",
    },
    {
      category: "Transparent Membership Value",
      quote:
        "Appreciated for reasonable monthly, quarterly, half-yearly, and annual membership tiers with supportive daily coaching.",
      source: "Verified Directory Consensus",
    },
  ],
  contactEyebrow: "Start Training",
  contactHeading: "Visit Yours Gym In Indira Gandhi Nagar, Jaipur.",
  contactDescription:
    "Call +91 98283 24111 or submit an inquiry below to check current batch timings, trial passes, or personal training availability.",
  addressLabel: "Gym Address",
  formSubmitLabel: "Request Trial & Plan Details",
  formServiceOptions: [
    "Monthly / Quarterly Gym Membership",
    "One-on-One Personal Training",
    "Zumba & Yoga Classes",
    "Annual Membership Inquiry",
  ],
  footerLine:
    "Yours Gym · Second Floor, C/15, Ganga Marg, Indira Gandhi Nagar, Jagatpura, Jaipur",
};

export default function YoursGymPage() {
  return <DemoLandingPage data={DATA} />;
}
