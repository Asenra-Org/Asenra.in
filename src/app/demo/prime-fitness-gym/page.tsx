import type { Metadata } from "next";
import {
  DemoLandingPage,
  type DemoLandingData,
} from "@/components/demo/DemoLandingPage";

export const metadata: Metadata = {
  title:
    "Prime Fitness Gym | Strength Training, Cardio & Conditioning on Katol Road, Nagpur",
  description:
    "Prime Fitness Gym at Sai Plaza, H.No. 551/3, Katol Road, Friends Colony, Nagpur offers full-floor strength equipment, dedicated cardio zones, and nutrition guidance daily from 6:00 AM.",
};

const DATA: DemoLandingData = {
  theme: "carbon",
  businessName: "Prime Fitness Gym",
  taglineLocation: "Friends Colony · Katol Road · Nagpur",
  navServicesLabel: "Training",
  navContactLabel: "Join Now",
  phoneDisplay: "+91 98903 44442",
  phoneHref: "+919890344442",
  mapsUrl:
    "https://www.google.com/maps/search/?api=1&query=Prime+Fitness+Gym+Sai+Plaza+Katol+Road+Friends+Colony+Nagpur",
  address:
    "Sai Plaza, House No. 551/3, Katol Road, Near Apna Bhandar & Beside Old Maharashtra Emporium, Friends Colony, KT Nagar, Nagpur, Maharashtra 440013",
  hoursLabel: "Gym Timings",
  hoursLines: [
    "Monday – Sunday: 6:00 AM – 10:30 PM",
    "Open daily across morning and evening training blocks",
  ],
  heroBadge: "4.3 / 5 Rating · 302+ Local Reviews · Katol Road, Nagpur",
  heroTitleStart: "Focused Strength,",
  heroTitleAccent: "Everyday Conditioning",
  heroTitleEnd: "On Katol Road.",
  heroDescription:
    "Positioned at Sai Plaza in Friends Colony, Prime Fitness Gym brings dedicated weight-training rigs, cardio machines, clean floor upkeep, and supportive coaching to Katol Road, KT Nagar, and Zingabai Takli.",
  heroPrimaryCta: "Claim A Trial Visit",
  metrics: [
    { value: "4.3 / 5", label: "Member Rating" },
    { value: "302+", label: "Justdial Reviews" },
    { value: "6 AM–10:30", label: "Daily Open Hours" },
  ],
  snapshotEyebrow: "Training Floor",
  snapshotTitle: "Friends Colony Strength & Cardio Hub",
  snapshotIcon: "dumbbell",
  snapshotItems: [
    {
      title: "Full-Spectrum Strength Machines",
      meta: "Commercial-grade plate-loaded stations, racks, and free weights",
    },
    {
      title: "Dedicated Cardio Conditioning Zone",
      meta: "Treadmills, bikes, and stamina circuits separated from heavy lifting",
    },
    {
      title: "Nutrition & Workout Guidance",
      meta: "Practical guidance on meal structure and progressive overload",
    },
    {
      title: "Clean, Motivating Floor Culture",
      meta: "Hygienic training zones built for consistent daily discipline",
    },
  ],
  aboutEyebrow: "About Prime Fitness",
  aboutHeading: "A Reliable Neighborhood Training Ground For West Nagpur.",
  aboutParagraphs: [
    "Located inside Sai Plaza on Katol Road near Apna Bhandar in Friends Colony, Prime Fitness Gym serves students, working professionals, and longtime fitness enthusiasts across KT Nagar, Gittikhadan, and Zingabai Takli.",
    "With continuous 6:00 AM to 10:30 PM access, separate strength and cardio setups, and nutrition support, members can train early before work or late into the evening without rigid scheduling barriers.",
  ],
  servicesEyebrow: "Facilities & Programs",
  servicesHeading: "Everything Required For Strength, Fat Loss, And Stamina.",
  services: [
    {
      code: "01",
      title: "Hypertrophy & Free-Weight Floor",
      description:
        "Complete racks, benches, dumbbells, and cable stacks supporting compound lifts and targeted muscle building.",
    },
    {
      code: "02",
      title: "Cardio & Endurance Zone",
      description:
        "Dedicated cardiovascular stations designed for fat loss, heart health, and athletic stamina building.",
    },
    {
      code: "03",
      title: "Floor Trainer Guidance",
      description:
        "Supportive staff assisting newcomers with machine setup, form cues, and weekly split planning.",
    },
    {
      code: "04",
      title: "Personal Training Coaching",
      description:
        "Structured accountability sessions tailored to transformation goals, mobility, and strength benchmarks.",
    },
    {
      code: "05",
      title: "Nutrition & Diet Support",
      description:
        "Practical, everyday Indian meal planning aligned with calorie-deficit or lean muscle-gain targets.",
    },
    {
      code: "06",
      title: "Flexible Membership Tiers",
      description:
        "Accessible monthly, quarterly, and annual plans built for regular Katol Road and KT Nagar commuters.",
    },
  ],
  whyEyebrow: "Why Train Here",
  whyHeading: "Trusted By 300+ Reviewers Across Friends Colony & KT Nagar.",
  differentiators: [
    {
      icon: "dumbbell",
      title: "Modern Commercial Equipment",
      detail:
        "Well-maintained strength machines and free-weight stations keep every major muscle group covered.",
    },
    {
      icon: "sparkles",
      title: "Hygienic & Motivating Space",
      detail:
        "Members highlight clean workout zones, fresh ventilation, and an energetic, disciplined training vibe.",
    },
    {
      icon: "clock",
      title: "6:00 AM To 10:30 PM Access",
      detail:
        "Sixteen-and-a-half hours of daily availability lets morning risers and late-shift professionals train consistently.",
    },
    {
      icon: "users",
      title: "Accessible Central Location",
      detail:
        "Easy Sai Plaza access right on Katol Road near Apna Bhandar serving Friends Colony and Gittikhadan.",
    },
  ],
  reviewsEyebrow: "Member Reviews",
  reviewsHeading: "Steady Community Feedback Across Nagpur Directories.",
  reviewsBadge: "4.3 Stars · 302+ Justdial & Magicpin Reviews",
  reviews: [
    {
      category: "Equipment & Atmosphere",
      quote:
        "Reviewers appreciate the wide range of cardio and weightlifting equipment alongside a motivating, no-nonsense gym atmosphere.",
      source: "Justdial Nagpur Consensus",
    },
    {
      category: "Cleanliness & Hygiene",
      quote:
        "Members note a clean, well-maintained training floor and supportive staff helping regulars stay on track.",
      source: "LyfSkills & Magicpin Feedback",
    },
    {
      category: "Convenient Hours",
      quote:
        "Valued around Friends Colony and KT Nagar for early 6:00 AM opening and late 10:30 PM closing hours.",
      source: "Katol Road Member Reviews",
    },
  ],
  contactEyebrow: "Start Your Routine",
  contactHeading: "Visit Prime Fitness Gym On Katol Road, Nagpur.",
  contactDescription:
    "Call +91 98903 44442 or drop an inquiry below to check membership packages, non-peak training hours, and trial pass availability.",
  addressLabel: "Gym Address",
  formSubmitLabel: "Request Membership & Trial Info",
  formServiceOptions: [
    "Monthly / Quarterly Membership",
    "Personal Training & Transformation",
    "Weight Loss & Cardio Conditioning",
    "Annual Gym Plan Inquiry",
  ],
  footerLine:
    "Prime Fitness Gym · Sai Plaza, H.No. 551/3, Katol Road, Friends Colony, Nagpur",
};

export default function PrimeFitnessGymPage() {
  return <DemoLandingPage data={DATA} />;
}
