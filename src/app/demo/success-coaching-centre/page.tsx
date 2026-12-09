import type { Metadata } from "next";
import {
  DemoLandingPage,
  type DemoLandingData,
} from "@/components/demo/DemoLandingPage";

export const metadata: Metadata = {
  title:
    "Success Coaching Centre | School Academic Tutorials in Keshari Nagar, Patna",
  description:
    "Success Coaching Centre near Baba Chowk, Opposite Shakuntala Market, Keshari Nagar, Patna offers focused small-batch school academic coaching, core Mathematics and Science guidance, and regular testing.",
};

const DATA: DemoLandingData = {
  theme: "ivory",
  businessName: "Success Coaching Centre",
  taglineLocation: "Keshari Nagar · Baba Chowk · Patna",
  navServicesLabel: "Programs",
  navContactLabel: "Admissions",
  phoneDisplay: "+91 79038 31928",
  phoneHref: "+917903831928",
  mapsUrl:
    "https://www.google.com/maps/search/?api=1&query=Success+Coaching+Centre+Keshari+Nagar+Opposite+Shakuntala+Market+Baba+Chowk+Patna",
  address:
    "Rajiv Nagar, Road No. 1, Bank Colony, Keshari Nagar, Opposite Shakuntala Market, Near Baba Chowk, Patna, Bihar 800024",
  hoursLabel: "Institute Timings",
  hoursLines: [
    "Monday – Sunday: 8:00 AM – 8:00 PM",
    "Morning & Afternoon Batches Available",
  ],
  heroBadge: "4.7 / 5 Rating · 70+ Reviews · Keshari Nagar, Patna",
  heroTitleStart: "Focused Batches,",
  heroTitleAccent: "Strong Foundations",
  heroTitleEnd: "In Keshari Nagar.",
  heroDescription:
    "Located opposite Shakuntala Market near Baba Chowk in Keshari Nagar, Patna, Success Coaching Centre provides structured school-level academic coaching in controlled batch sizes with personal faculty attention and periodic assessments.",
  heroPrimaryCta: "Inquire For Admissions",
  metrics: [
    { value: "4.7 / 5", label: "Parent Rating" },
    { value: "70+", label: "Local Reviews" },
    { value: "7 Days", label: "8 AM – 8 PM Open" },
  ],
  snapshotEyebrow: "Academic Setup",
  snapshotTitle: "Baba Chowk Tutorial Hub",
  snapshotIcon: "graduation",
  snapshotItems: [
    {
      title: "Controlled Batch Sizes",
      meta: "Avoids overcrowded halls so teachers know every student's progress",
    },
    {
      title: "Core School Subjects",
      meta: "Concept-first coaching across Mathematics, Science, and board foundations",
    },
    {
      title: "Regular Performance Evaluations",
      meta: "Weekly practice tests, answer-writing feedback, and parent updates",
    },
    {
      title: "Accessible 7-Day Schedule",
      meta: "Open daily 8:00 AM – 8:00 PM near Baba Chowk & Rajiv Nagar Road No. 1",
    },
  ],
  aboutEyebrow: "About The Centre",
  aboutHeading: "Personal Academic Attention Without Overcrowded Classrooms.",
  aboutParagraphs: [
    "Positioned opposite Shakuntala Market near Baba Chowk in Keshari Nagar, Success Coaching Centre serves families across Bank Colony, Rajiv Nagar, and Ashiana-Digha Road seeking dependable, disciplined academic mentoring.",
    "Rather than packing students into large lecture halls, our classrooms maintain manageable batch sizes so instructors can track homework consistency, clear conceptual doubts immediately, and keep parents informed on every test cycle.",
  ],
  servicesEyebrow: "Academic Programs",
  servicesHeading: "Structured Support Across School Subjects And Exam Readiness.",
  services: [
    {
      code: "01",
      title: "Secondary & High School Tuition",
      description:
        "Year-round syllabus coverage aligned with school curricula so students stay ahead of classroom pace.",
    },
    {
      code: "02",
      title: "Mathematics & Problem Solving",
      description:
        "Step-by-step practice sessions building numerical accuracy, speed, and confidence across core math topics.",
    },
    {
      code: "03",
      title: "Science Concept Mastery",
      description:
        "Clear explanations of physics, chemistry, and biology fundamentals reinforced through diagrams and numericals.",
    },
    {
      code: "04",
      title: "Dedicated Doubt-Clearing Hours",
      description:
        "Interactive faculty time dedicated to resolving individual chapter gaps before advancing to the next unit.",
    },
    {
      code: "05",
      title: "Periodic Tests & Progress Tracking",
      description:
        "Scheduled chapter quizzes and term assessments that highlight strengths early and guide targeted revision.",
    },
    {
      code: "06",
      title: "Flexible Morning & Evening Batches",
      description:
        "Convenient batch timings open Monday through Sunday from 8:00 AM to 8:00 PM to fit school schedules.",
    },
  ],
  whyEyebrow: "Why Parents Trust Us",
  whyHeading: "Rated 4.7 Stars For Discipline And Individual Attention.",
  differentiators: [
    {
      icon: "users",
      title: "Interactive Small Batches",
      detail:
        "Controlled class sizes encourage students to ask questions openly without getting lost in a crowd.",
    },
    {
      icon: "book",
      title: "Consistent Syllabus Pacing",
      detail:
        "Structured weekly lesson plans ensure full syllabus completion with time left for pre-exam revision.",
    },
    {
      icon: "clipboard",
      title: "Measurable Evaluation Cycles",
      detail:
        "Regular class tests keep both students and parents clear on readiness before school exams arrive.",
    },
    {
      icon: "clock",
      title: "Central Keshari Nagar Access",
      detail:
        "Easy commute right near Baba Chowk and opposite Shakuntala Market along Rajiv Nagar Road No. 1.",
    },
  ],
  reviewsEyebrow: "Parent & Student Reviews",
  reviewsHeading: "Recognized Across Keshari Nagar & Rajiv Nagar.",
  reviewsBadge: "4.7 Stars · 70+ Justdial Reviews",
  reviews: [
    {
      category: "Manageable Batch Sizes",
      quote:
        "Directory profiles and local feedback emphasize controlled batch sizes that avoid overcrowded classrooms and encourage active student interaction.",
      source: "Justdial Patna Summary",
    },
    {
      category: "Disciplined Guidance",
      quote:
        "Parents appreciate the structured classroom environment, attentive subject faculty, and consistent tracking of daily school preparation.",
      source: "Keshari Nagar Parent Community",
    },
    {
      category: "4.7 Stars · 70+ Reviews",
      quote:
        "Maintains a 4.7 out of 5 rating across 70+ customer reviews for dependable academic tutorials near Baba Chowk.",
      source: "Verified Directory Benchmark",
    },
  ],
  contactEyebrow: "Admissions & Batch Timings",
  contactHeading: "Connect With Success Coaching Centre, Patna.",
  contactDescription:
    "Call +91 79038 31928 or submit an admission inquiry below to check upcoming batch schedules, subject availability, and fee details.",
  addressLabel: "Centre Address",
  formSubmitLabel: "Request Batch Details",
  formServiceOptions: [
    "School Foundation Batches",
    "Mathematics & Science Tuition",
    "Board Exam Preparation & Tests",
    "Batch Timing & Fee Inquiry",
  ],
  footerLine:
    "Success Coaching Centre · Opposite Shakuntala Market, Near Baba Chowk, Keshari Nagar, Patna",
};

export default function SuccessCoachingCentrePage() {
  return <DemoLandingPage data={DATA} />;
}
