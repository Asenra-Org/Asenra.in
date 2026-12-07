import type { Metadata } from "next";
import {
  DemoLandingPage,
  type DemoLandingData,
} from "@/components/demo/DemoLandingPage";

export const metadata: Metadata = {
  title:
    "Learn Easy Coaching Cum Tuition Centre | SSC & Academic Coaching in Lower Chutia, Ranchi",
  description:
    "Learn Easy Coaching Cum Tuition Centre at Dwarkapuri Road, Lower Chutia, Ranchi offers SSC competitive exam preparation and academic tuitions in quiet AC, CCTV-monitored classrooms.",
};

const DATA: DemoLandingData = {
  theme: "ivory",
  businessName: "Learn Easy Coaching Centre",
  taglineLocation: "Dwarkapuri Road · Lower Chutia · Ranchi",
  navServicesLabel: "Programs",
  navContactLabel: "Enroll",
  phoneDisplay: "+91 87896 61752",
  phoneHref: "+918789661752",
  mapsUrl:
    "https://www.google.com/maps/search/?api=1&query=Learn+Easy+Coaching+Dwarkapuri+Road+Lower+Chutia+Ranchi",
  address:
    "House No. 03, Dwarkapuri Road, Near SK Academy, Lower Chutia, Dwarakapuri, Ranchi, Jharkhand 834001",
  hoursLabel: "Institute Hours",
  hoursLines: [
    "Monday – Saturday: 8:00 AM – 7:00 PM (Extended Study Support)",
    "Sunday: 12:00 PM – 7:00 PM",
  ],
  heroBadge: "5.0 / 5 Rating · 90+ Reviews · Lower Chutia, Ranchi",
  heroTitleStart: "Focused SSC &",
  heroTitleAccent: "Academic Coaching",
  heroTitleEnd: "In Lower Chutia.",
  heroDescription:
    "Near SK Academy on Dwarkapuri Road, Learn Easy Coaching Cum Tuition Centre provides disciplined SSC competitive exam preparation and foundational academic tuitions inside quiet, air-conditioned, CCTV-monitored study spaces.",
  heroPrimaryCta: "Inquire For Batches",
  metrics: [
    { value: "5.0 / 5", label: "Student Rating" },
    { value: "90+", label: "Verified Ratings" },
    { value: "AC & Wi-Fi", label: "Study Campus" },
  ],
  snapshotEyebrow: "Campus Overview",
  snapshotTitle: "Disciplined Learning Environment",
  snapshotIcon: "graduation",
  snapshotItems: [
    {
      title: "Staff Selection (SSC) Exam Tracks",
      meta: "Structured lectures, mock drills & quantitative/reasoning practice",
    },
    {
      title: "Academic & Foundation Tuitions",
      meta: "Concept clarity and personalized mentorship for school & college learners",
    },
    {
      title: "Safe, Separate Arrangements For Girls",
      meta: "CCTV-monitored premises with dedicated seating and calm supervision",
    },
    {
      title: "Air-Conditioned Quiet Classrooms",
      meta: "Noise-free academic setting with Wi-Fi and extended study hours",
    },
  ],
  aboutEyebrow: "About Learn Easy",
  aboutHeading: "Built For Distraction-Free Preparation And Personal Mentorship.",
  aboutParagraphs: [
    "Located at Dwarkapuri Road in Lower Chutia near the Kantatoli education corridor, Learn Easy Coaching Cum Tuition Centre gives Ranchi aspirants and students a calm, structured alternative to overcrowded coaching halls.",
    "Students benefit from regular faculty lectures, guided test practice for Staff Selection Commission (SSC) exams, air-conditioned study comfort, CCTV safety, and separate arrangements designed for female learners.",
  ],
  servicesEyebrow: "Courses & Facilities",
  servicesHeading: "Targeted Exam Preparation Supported By Focused Infrastructure.",
  services: [
    {
      code: "01",
      title: "SSC Competitive Exam Coaching",
      description:
        "Comprehensive preparation for Staff Selection Commission recruitment exams covering Quantitative Aptitude, Reasoning, English, and General Awareness.",
    },
    {
      code: "02",
      title: "Academic & School Tuitions",
      description:
        "Small-group conceptual tuition helping students strengthen core subject fundamentals and perform consistently in term exams.",
    },
    {
      code: "03",
      title: "Regular Mock Tests & Evaluation",
      description:
        "Scheduled practice tests and time-management drills to track speed, accuracy, and exam readiness.",
    },
    {
      code: "04",
      title: "Quiet Air-Conditioned Study Space",
      description:
        "Noise-free, climate-controlled classrooms and reading areas enabling long, uninterrupted study sessions.",
    },
    {
      code: "05",
      title: "Dedicated Female Student Arrangements",
      description:
        "Separate seating and supportive supervision ensuring comfort and peace of mind for female students and parents.",
    },
    {
      code: "06",
      title: "CCTV Security & Wi-Fi Access",
      description:
        "Continuously monitored premises with complimentary Wi-Fi access for digital test portals and reference material.",
    },
  ],
  whyEyebrow: "Why Students Choose Learn Easy",
  whyHeading: "5.0-Star Reputation For Discipline, Comfort & Faculty Access.",
  differentiators: [
    {
      icon: "book",
      title: "Quiet, Noise-Free Focus",
      detail:
        "Students consistently highlight the peaceful study atmosphere away from street distractions.",
    },
    {
      icon: "shield",
      title: "Safe & Monitored Premises",
      detail:
        "Full CCTV monitoring and separate arrangements for female learners build strong parent confidence.",
    },
    {
      icon: "graduation",
      title: "Personalized Faculty Guidance",
      detail:
        "Direct doubt resolution and approachable mentorship tailored to each student's pace.",
    },
    {
      icon: "clock",
      title: "Accessible 7 Days Including Sundays",
      detail:
        "Open Monday–Saturday from 8:00 AM and Sunday 12:00 PM – 7:00 PM near SK Academy, Lower Chutia.",
    },
  ],
  reviewsEyebrow: "Student Reviews",
  reviewsHeading: "90+ Top Ratings From Ranchi Aspirants & Parents.",
  reviewsBadge: "5.0 Stars · Magicpin & IDBF",
  reviews: [
    {
      category: "Quiet & Conducive Study Campus",
      quote:
        "Learners highlight the peaceful, air-conditioned environment, complimentary Wi-Fi, and comfortable seating for sustained exam prep.",
      source: "Magicpin & IDBF Review Summary",
    },
    {
      category: "Supportive Faculty & Safety",
      quote:
        "Students appreciate the approachable teaching style, CCTV security, separate arrangements for girls, and accessible Lower Chutia location.",
      source: "Ranchi Student Community",
    },
    {
      category: "5.0 Stars · 90+ Online Ratings",
      quote:
        "Holds a 5.0 out of 5 rating across 90+ student and parent ratings as a trusted neighborhood coaching centre in Lower Chutia.",
      source: "Verified Directory Benchmark",
    },
  ],
  contactEyebrow: "Admissions & Batches",
  contactHeading: "Connect With Learn Easy Coaching Centre, Ranchi.",
  contactDescription:
    "Call +91 87896 61752 or submit an admission inquiry to check upcoming SSC batches, tuition timings, and seat availability near SK Academy.",
  addressLabel: "Institute Address",
  formSubmitLabel: "Request Batch Details",
  formServiceOptions: [
    "SSC Competitive Exam Batch",
    "Academic & Tuition Classes",
    "Extended Study Hub Access",
    "Demo Class & Fee Structure",
  ],
  footerLine:
    "Learn Easy Coaching Cum Tuition Centre · Dwarkapuri Road, Lower Chutia, Ranchi",
};

export default function LearnEasyCoachingPage() {
  return <DemoLandingPage data={DATA} />;
}
