import type { Metadata } from "next";
import {
  DemoLandingPage,
  type DemoLandingData,
} from "@/components/demo/DemoLandingPage";

export const metadata: Metadata = {
  title:
    "Fitness Force Health Club | Strength, CrossFit, Cardio & Personal Training on Kanadia Road, Indore",
  description:
    "Fitness Force Health Club at 423, Alok Nagar, Kanadia Main Road near Bengali Square, Indore offers multi-floor weight training, CrossFit, Zumba, yoga, personal training, and custom diet plans.",
};

const DATA: DemoLandingData = {
  theme: "carbon",
  businessName: "Fitness Force Health Club",
  taglineLocation: "Alok Nagar · Kanadia Road · Indore",
  navServicesLabel: "Programs",
  navContactLabel: "Join Now",
  phoneDisplay: "+91 96692 04040",
  phoneHref: "+919669204040",
  instagramHandle: "@fitnessforceindore",
  instagramUrl: "https://www.instagram.com/fitnessforceindore",
  mapsUrl:
    "https://www.google.com/maps/search/?api=1&query=Fitness+Force+Health+Club+423+Alok+Nagar+Kanadia+Main+Road+Indore",
  address:
    "423, Alok Nagar, Near JMB Sweets, Bengali Square to Bypass Road, Kanadia Main Road, Indore, Madhya Pradesh 452016",
  hoursLabel: "Gym Hours",
  hoursLines: [
    "Monday – Saturday: 6:00 AM – 10:00 PM",
    "Sunday: 8:00 AM – 12:00 PM",
  ],
  heroBadge: "4.3 / 5 Rating · 200+ Member Reviews · Established 2015",
  heroTitleStart: "Multi-Floor Strength,",
  heroTitleAccent: "Disciplined Coaching",
  heroTitleEnd: "On Kanadia Road.",
  heroDescription:
    "Operating in Alok Nagar near Bengali Square since 2015, Fitness Force Health Club combines spacious multi-floor strength and cardio zones with CrossFit, Zumba, yoga, personal training, and tailored diet guidance.",
  heroPrimaryCta: "Book A Gym Trial",
  metrics: [
    { value: "4.3 / 5", label: "Member Rating" },
    { value: "200+", label: "Verified Reviews" },
    { value: "Since 2015", label: "Indore Legacy" },
  ],
  snapshotEyebrow: "Training Zones",
  snapshotTitle: "Alok Nagar Multi-Floor Facility",
  snapshotIcon: "dumbbell",
  snapshotItems: [
    {
      title: "Strength & Weight Training Floor",
      meta: "Comprehensive commercial machines, racks, and free-weight stations",
    },
    {
      title: "CrossFit & Cardio Conditioning",
      meta: "Structured functional circuits, endurance equipment, and fat-loss blocks",
    },
    {
      title: "Zumba, Yoga & Group Energy",
      meta: "Dynamic movement and mobility sessions led in a supportive atmosphere",
    },
    {
      title: "Personal Training & Diet Plans",
      meta: "One-on-one coaching paired with customized nutrition programming",
    },
  ],
  aboutEyebrow: "About The Club",
  aboutHeading: "A Spacious, Supportive Training Hub For East Indore.",
  aboutParagraphs: [
    "Situated at 423, Alok Nagar near JMB Sweets between Bengali Square and the Bypass Road on Kanadia Main Road, Fitness Force Health Club has served Indore residents since 2015 across a well-organized multi-floor layout.",
    "Members value the wide selection of modern equipment, clean locker and changing room facilities, hardworking trainers, and a welcoming, women-friendly floor culture built for both beginners and serious lifters.",
  ],
  servicesEyebrow: "Training Programs",
  servicesHeading: "Complete Strength, Conditioning, And Lifestyle Coaching.",
  services: [
    {
      code: "01",
      title: "Strength & Weight Training",
      description:
        "Full free-weight bays, plate-loaded machines, and cable stations designed for progressive hypertrophy and powerbuilding.",
    },
    {
      code: "02",
      title: "CrossFit & Functional Conditioning",
      description:
        "High-energy functional circuits focused on stamina, agility, core stability, and athletic conditioning.",
    },
    {
      code: "03",
      title: "Dedicated Cardio Zone",
      description:
        "Treadmills, cycles, and endurance stations calibrated for heart-health conditioning and sustainable weight management.",
    },
    {
      code: "04",
      title: "1-on-1 Personal Training",
      description:
        "Hands-on trainer supervision covering lifting mechanics, progressive overload tracking, and accountability.",
    },
    {
      code: "05",
      title: "Zumba & Yoga Sessions",
      description:
        "Guided rhythm workouts and restorative yoga flows that build flexibility, posture, and daily energy.",
    },
    {
      code: "06",
      title: "Customized Diet Plans",
      description:
        "Practical, goal-oriented nutrition guidance aligned with fat loss, lean muscle gain, and Indian home meals.",
    },
  ],
  whyEyebrow: "Why Members Train Here",
  whyHeading: "Built Around Equipment Variety, Trainers, And Consistency.",
  differentiators: [
    {
      icon: "dumbbell",
      title: "Multi-Floor Equipment Layout",
      detail:
        "Spacious workout floors stocked with the full range of modern strength and cardio machines so sessions keep moving.",
    },
    {
      icon: "users",
      title: "Women-Friendly & Supportive Culture",
      detail:
        "Recognized across local fitness directories for an encouraging, respectful environment welcoming all fitness levels.",
    },
    {
      icon: "award",
      title: "Experienced Floor Trainers",
      detail:
        "Hardworking coaches assist members with proper form, workout splits, and personal transformation milestones.",
    },
    {
      icon: "clock",
      title: "6:00 AM To 10:00 PM Daily Window",
      detail:
        "Open early morning through late evening Monday to Saturday, plus 8:00 AM – 12:00 PM Sunday sessions.",
    },
  ],
  reviewsEyebrow: "Member Feedback",
  reviewsHeading: "Trusted By 200+ Reviewers Across Kanadia Road & Bengali Square.",
  reviewsBadge: "4.3 Stars · 200+ Justdial & Local Reviews",
  reviews: [
    {
      category: "Equipment & Space",
      quote:
        "Members praise the spacious multi-floor setup and reliable availability of strength and cardio machinery.",
      source: "Justdial Indore Consensus",
    },
    {
      category: "Coaching & Environment",
      quote:
        "Frequently commended for hardworking, approachable trainers and a bright, motivating, women-friendly workout floor.",
      source: "LyfSkills & Local Reviews",
    },
    {
      category: "Facilities & Cleanliness",
      quote:
        "Appreciated for clean locker and changing room amenities alongside flexible morning and evening batch timings.",
      source: "Indore Member Feedback",
    },
  ],
  contactEyebrow: "Start Training",
  contactHeading: "Visit Fitness Force Health Club On Kanadia Main Road.",
  contactDescription:
    "Call our desk on +91 96692 04040 or submit your details below to book a floor tour and discuss membership packages.",
  addressLabel: "Club Address",
  formSubmitLabel: "Request Trial & Membership Info",
  formServiceOptions: [
    "General Gym Membership",
    "1-on-1 Personal Training",
    "CrossFit & Weight Management",
    "Zumba & Yoga Sessions",
    "Customized Diet Consultation",
  ],
  footerLine:
    "Fitness Force Health Club · 423, Alok Nagar, Kanadia Main Road, Indore, Madhya Pradesh 452016",
};

export default function FitnessForceHealthClubPage() {
  return <DemoLandingPage data={DATA} />;
}
