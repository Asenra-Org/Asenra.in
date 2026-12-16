import type { Metadata } from "next";
import {
  DemoLandingPage,
  type DemoLandingData,
} from "@/components/demo/DemoLandingPage";

export const metadata: Metadata = {
  title:
    "Unique Classes | School Foundation, NEET & IIT-JEE Coaching in Jaganpura, Patna",
  description:
    "Unique Classes at Sita Ram Bhawan, Jaganpura, Patna provides structured classroom coaching for Classes VI to XII alongside dedicated NEET and IIT-JEE foundation batches.",
};

const DATA: DemoLandingData = {
  theme: "ivory",
  businessName: "Unique Classes",
  taglineLocation: "Jaganpura · Ramkrishan Nagar · Patna",
  navServicesLabel: "Programs",
  navContactLabel: "Admissions",
  phoneDisplay: "+91 62003 40827",
  phoneHref: "+916200340827",
  mapsUrl:
    "https://www.google.com/maps/search/?api=1&query=Unique+Classes+Sita+Ram+Bhawan+Jaganpura+Ramkrishan+Nagar+Patna",
  address:
    "Sita Ram Bhawan, Near Shree Ram Utsav Hall, Jaganpura, Ramkrishan Nagar, Purvi Laxmi Nagar, Patna, Bihar 800030",
  hoursLabel: "Admission & Batch Desk",
  hoursLines: [
    "Morning & Evening Classroom Batches",
    "Call +91 62003 40827 for current class timings & seat availability",
  ],
  heroBadge: "4.6 Rated · 139+ Online Ratings · Jaganpura, Patna",
  heroTitleStart: "Focused",
  heroTitleAccent: "Foundation & Entrance",
  heroTitleEnd: "Coaching in Patna.",
  heroDescription:
    "Serving students across Jaganpura, Ramkrishan Nagar, and Purvi Laxmi Nagar in Patna, Unique Classes offers structured academic tuition from primary and middle school through Class XII alongside dedicated NEET and IIT-JEE preparation.",
  heroPrimaryCta: "Inquire For Admission",
  metrics: [
    { value: "4.6 / 5", label: "Student Rating" },
    { value: "139+", label: "Online Ratings" },
    { value: "VI – XII", label: "School + NEET / JEE" },
  ],
  snapshotEyebrow: "Academic Snapshot",
  snapshotTitle: "Jaganpura · Patna 800030",
  snapshotIcon: "graduation",
  snapshotItems: [
    {
      title: "School Foundation (Classes VI – X)",
      meta: "Concept clarity across Mathematics, Science, and core board subjects",
    },
    {
      title: "Senior Secondary (Classes XI – XII)",
      meta: "Board-focused Science instruction aligned with competitive entrance syllabi",
    },
    {
      title: "NEET & IIT-JEE Preparation",
      meta: "Structured Main + Advanced and medical entrance problem-solving tracks",
    },
    {
      title: "Accessible Jaganpura Campus",
      meta: "Located at Sita Ram Bhawan near Shree Ram Utsav Hall in Ramkrishan Nagar",
    },
  ],
  aboutEyebrow: "About The Institute",
  aboutHeading: "Building Strong Subject Fundamentals For Board And Entrance Success.",
  aboutParagraphs: [
    "Situated at Sita Ram Bhawan near Shree Ram Utsav Hall in Jaganpura, Unique Classes gives Patna students a disciplined neighborhood classroom environment where board preparation and competitive exam readiness progress together.",
    "With separate academic tracks spanning foundation schooling (Classes I–V and VI–X), Class XI–XII board coaching, and targeted NEET and IIT-JEE batches, students receive steady mentoring without commuting across the city.",
  ],
  servicesEyebrow: "Academic Programs",
  servicesHeading: "Structured Batches From School Foundations To Competitive Entrances.",
  services: [
    {
      code: "01",
      title: "NEET Medical Coaching",
      description:
        "NCERT-grounded Physics, Chemistry, and Biology instruction with systematic MCQ practice for medical aspirants.",
    },
    {
      code: "02",
      title: "IIT-JEE (Main & Advanced)",
      description:
        "Analytical problem-solving across Physics, Chemistry, and Mathematics tailored for engineering entrance exams.",
    },
    {
      code: "03",
      title: "Class XI & XII Board Batches",
      description:
        "In-depth senior secondary subject coverage synchronized with school exams and entrance fundamentals.",
    },
    {
      code: "04",
      title: "Classes VI – X Foundation",
      description:
        "Strong conceptual grounding in Mathematics and Science to build confidence early for board and competitive tracks.",
    },
    {
      code: "05",
      title: "Primary & Junior Tuitions",
      description:
        "Guided homework support and core academic skill development for younger learners in Jaganpura.",
    },
    {
      code: "06",
      title: "Regular Practice & Progress Tracking",
      description:
        "Consistent classroom attendance monitoring, periodic assessments, and direct doubt resolution.",
    },
  ],
  whyEyebrow: "Why Families Choose Us",
  whyHeading: "Trusted Across 139+ Ratings For Structured Patna Classroom Guidance.",
  differentiators: [
    {
      icon: "book",
      title: "Integrated Board + Entrance Alignment",
      detail:
        "Students prepare for school and board milestones alongside NEET and JEE concepts under one roof.",
    },
    {
      icon: "users",
      title: "Focused Neighborhood Batches",
      detail:
        "Convenient classroom access in Jaganpura and Ramkrishan Nagar saves students hours of daily Patna commute.",
    },
    {
      icon: "clipboard",
      title: "Structured Attendance & Testing",
      detail:
        "Disciplined attendance tracking and regular practice assessments keep parents and students informed.",
    },
    {
      icon: "graduation",
      title: "Multi-Level Academic Continuity",
      detail:
        "Seamless progression from junior classes through Class XII and competitive entrance preparation.",
    },
  ],
  reviewsEyebrow: "Student & Parent Feedback",
  reviewsHeading: "Recognized Across Magicpin, Justdial, And UrbanPro In Patna.",
  reviewsBadge: "4.6 / 5 Rating · 139+ Ratings",
  reviews: [
    {
      category: "Strong Foundation Teaching",
      quote:
        "Parents appreciate the clear classroom instruction for middle and senior school Mathematics and Science.",
      source: "Patna Education Directory Consensus",
    },
    {
      category: "Local NEET & JEE Guidance",
      quote:
        "Students in Jaganpura and Ramkrishan Nagar value having structured entrance preparation close to home.",
      source: "Magicpin & Justdial Student Ratings",
    },
    {
      category: "Disciplined Batch Routine",
      quote:
        "Families highlight consistent class schedules, approachable mentoring, and supportive exam readiness.",
      source: "South Patna Parent Feedback",
    },
  ],
  contactEyebrow: "Admissions Open",
  contactHeading: "Connect With Unique Classes In Jaganpura, Patna.",
  contactDescription:
    "Call +91 62003 40827 or submit the inquiry form below to check batch timings, fee structure, and seat availability at Sita Ram Bhawan.",
  addressLabel: "Coaching Centre Address",
  formSubmitLabel: "Request Admission Callback",
  formServiceOptions: [
    "NEET Medical Coaching Batch",
    "IIT-JEE (Main & Advanced) Batch",
    "Class XI – XII Board Coaching",
    "Class VI – X Foundation Tuition",
    "Junior / Primary Classes (I – V)",
  ],
  footerLine:
    "Unique Classes · Sita Ram Bhawan, Near Shree Ram Utsav Hall, Jaganpura, Ramkrishan Nagar, Patna, Bihar 800030",
};

export default function UniqueClassesPatnaPage() {
  return <DemoLandingPage data={DATA} />;
}
