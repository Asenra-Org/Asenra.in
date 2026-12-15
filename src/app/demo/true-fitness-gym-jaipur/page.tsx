import type { Metadata } from "next";
import {
  DemoLandingPage,
  type DemoLandingData,
} from "@/components/demo/DemoLandingPage";

export const metadata: Metadata = {
  title:
    "The True Fitness Gym | Strength, Cardio & Personal Training in Vaishali Nagar, Jaipur",
  description:
    "Established in 2011 in Chitrakoot Yojna, Vaishali Nagar, Jaipur, The True Fitness Gym offers strength training, cardio conditioning, weight loss programs, and personal coaching.",
};

const DATA: DemoLandingData = {
  theme: "carbon",
  businessName: "The True Fitness Gym",
  taglineLocation: "Chitrakoot Yojna · Vaishali Nagar · Jaipur",
  navServicesLabel: "Training",
  navContactLabel: "Join Now",
  phoneDisplay: "+91 84408 34825",
  phoneHref: "+918440834825",
  instagramHandle: "@truefitnessjaipurr",
  instagramUrl: "https://www.instagram.com/truefitnessjaipurr/",
  mapsUrl:
    "https://www.google.com/maps/search/?api=1&query=The+True+Fitness+Gym+B+2+521+Chitrakoot+Yojna+Vaishali+Nagar+Jaipur",
  address:
    "B-2/521, Chitrakoot Yojna, Next to Shrishti International School, Near Chitrakoot Stadium, Vaishali Nagar, Jaipur, Rajasthan 302021",
  hoursLabel: "Training Hours",
  hoursLines: [
    "Opens from 6:00 AM daily for morning & evening training batches",
    "Direct desk & membership queries: +91 84408 34825 / +91 93515 17111",
  ],
  heroBadge: "4.6 Verified Rating · Est. 2011 · Vaishali Nagar, Jaipur",
  heroTitleStart: "Structured",
  heroTitleAccent: "Strength & Fat-Loss",
  heroTitleEnd: "Since 2011.",
  heroDescription:
    "Serving Chitrakoot and Vaishali Nagar for over a decade, The True Fitness Gym pairs spacious strength and cardio zones with attentive floor coaches, battle ropes, and practical nutrition counseling.",
  heroPrimaryCta: "Book A Gym Walkthrough",
  metrics: [
    { value: "4.6 / 5", label: "Member Rating" },
    { value: "100+", label: "Verified Reviews" },
    { value: "Est. 2011", label: "Vaishali Nagar" },
  ],
  snapshotEyebrow: "Facility Overview",
  snapshotTitle: "Chitrakoot Strength & Conditioning Floor",
  snapshotIcon: "dumbbell",
  snapshotItems: [
    {
      title: "Free Weights & Resistance Machines",
      meta: "Full dumbbell racks, bench press stations, preacher benches, and cable stacks",
    },
    {
      title: "Functional & Cardio Conditioning",
      meta: "Dedicated cardio equipment, battle ropes, and group aerobics floor",
    },
    {
      title: "Weight Loss & Diet Counseling",
      meta: "Goal-driven fat-loss programming paired with sustainable daily meal guidance",
    },
    {
      title: "Climate-Controlled Unisex Facility",
      meta: "Air-conditioned workout floor with clean locker rooms and changing areas",
    },
  ],
  aboutEyebrow: "About The Gym",
  aboutHeading: "A Long-Standing Vaishali Nagar Training Hub Built On Consistency.",
  aboutParagraphs: [
    "Established in 2011 in Chitrakoot Yojna right next to Shrishti International School and near Chitrakoot Stadium, The True Fitness Gym has built a loyal community of morning lifters, working professionals, and fitness beginners across West Jaipur.",
    "Members consistently note the spacious, well-maintained floor, disciplined hygiene standards, and approachable trainers who guide form, progressive overload, and steady weight transformation without high-pressure gimmicks.",
  ],
  servicesEyebrow: "Programs & Facilities",
  servicesHeading: "Everything Required For Muscle Building, Conditioning, And Fat Loss.",
  services: [
    {
      code: "01",
      title: "Strength & Hypertrophy Floor",
      description:
        "Well-maintained dumbbells, flat and incline bench presses, preacher curls, and selectorized machines for balanced training.",
    },
    {
      code: "02",
      title: "Personal Training Coaching",
      description:
        "One-on-one form correction, progressive workout splits, and weekly accountability tailored to beginner and intermediate lifters.",
    },
    {
      code: "03",
      title: "Weight Loss & Diet Counseling",
      description:
        "Structured calorie-conscious meal guidance and high-output training blocks focused on sustainable body recomposition.",
    },
    {
      code: "04",
      title: "Cardio & Aerobics Conditioning",
      description:
        "Cardiovascular stations, battle ropes, and aerobic conditioning routines built to improve stamina and heart health.",
    },
    {
      code: "05",
      title: "Unisex Flexible Memberships",
      description:
        "Monthly, quarterly, and annual plans welcoming both men and women with attentive floor supervision throughout batches.",
    },
    {
      code: "06",
      title: "Air-Conditioned Lockers & Comfort",
      description:
        "Temperature-controlled training zones supported by clean changing rooms and secure member storage lockers.",
    },
  ],
  whyEyebrow: "Why Members Train Here",
  whyHeading: "Over A Decade Of 4.6-Star Trust In Chitrakoot, Vaishali Nagar.",
  differentiators: [
    {
      icon: "award",
      title: "Proven Since 2011",
      detail:
        "More than 14 years of continuous local operation near Chitrakoot Stadium with a steady returning member base.",
    },
    {
      icon: "users",
      title: "Supportive Floor Coaches",
      detail:
        "Members frequently highlight friendly, attentive trainers who help newcomers settle into safe lifting routines.",
    },
    {
      icon: "flame",
      title: "Spacious, Hygienic Setup",
      detail:
        "Clean floors, organized free weights, and air-conditioned comfort keep peak morning and evening sessions smooth.",
    },
    {
      icon: "compass",
      title: "Prime Chitrakoot Accessibility",
      detail:
        "Easy neighborhood landmark location at B-2/521 Chitrakoot Yojna next to Shrishti International School.",
    },
  ],
  reviewsEyebrow: "Member Reviews",
  reviewsHeading: "Rated 4.6 Stars Across Jaipur Fitness Directories.",
  reviewsBadge: "4.6 / 5 Rating · 100+ Member Reviews",
  reviews: [
    {
      category: "Trainer Support",
      quote:
        "Members regularly praise the friendly, knowledgeable trainers who check form and keep beginners motivated.",
      source: "Justdial & Lyfskills Member Reviews",
    },
    {
      category: "Cleanliness & Space",
      quote:
        "Patrons note the clean, well-maintained equipment layout and comfortable air-conditioned workout floor.",
      source: "Vaishali Nagar Fitness Feedback",
    },
    {
      category: "Practical Results",
      quote:
        "Regulars appreciate the structured weight-loss programs and straightforward diet counseling for steady progress.",
      source: "Jaipur Local Directory Reviews",
    },
  ],
  contactEyebrow: "Start Your Trial",
  contactHeading: "Visit The True Fitness Gym In Vaishali Nagar, Jaipur.",
  contactDescription:
    "Call +91 84408 34825 or +91 93515 17111 to ask about current membership plans, personal training slots, or schedule a floor tour.",
  addressLabel: "Gym Address",
  formSubmitLabel: "Request Membership Callback",
  formServiceOptions: [
    "Monthly / Quarterly Gym Membership",
    "1-on-1 Personal Training Inquiry",
    "Weight Loss & Diet Counseling Plan",
    "Trial Workout & Facility Tour",
  ],
  footerLine:
    "The True Fitness Gym · B-2/521, Chitrakoot Yojna, Vaishali Nagar, Jaipur 302021 · @truefitnessjaipurr",
};

export default function TrueFitnessGymJaipurPage() {
  return <DemoLandingPage data={DATA} />;
}
