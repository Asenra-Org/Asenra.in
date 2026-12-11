import type { Metadata } from "next";
import {
  DemoLandingPage,
  type DemoLandingData,
} from "@/components/demo/DemoLandingPage";

export const metadata: Metadata = {
  title:
    "Madhvani Coaching Classes | Commerce, Accountancy & Board Tuition in Raopura, Vadodara (Est. 1978)",
  description:
    "Madhvani Coaching Classes at Sanstha Vasahat, Shiyapura, Raopura, Vadodara (established 1978) offers specialized coaching for Class 10, Class 11–12 Commerce, F.Y.B.Com, S.Y.B.Com, Accountancy, Statistics, and Tally.",
};

const DATA: DemoLandingData = {
  theme: "ivory",
  businessName: "Madhvani Coaching Classes",
  taglineLocation: "Raopura · Vadodara · Est. 1978",
  navServicesLabel: "Courses",
  navContactLabel: "Admissions",
  phoneDisplay: "+91 85111 59101",
  phoneHref: "+918511159101",
  mapsUrl:
    "https://www.google.com/maps/search/?api=1&query=Madhvani+Coaching+Classes+Sanstha+Vasahat+Behind+Navrang+Complex+Raopura+Vadodara",
  address:
    "Sanstha Vasahat, Behind Navrang Complex, Opposite Sardar Patel Wadi, Shiyapura, Raopura, Vadodara, Gujarat 390001",
  hoursLabel: "Batch Timings",
  hoursLines: [
    "Monday – Saturday: 10:30 AM – 1:00 PM & 3:00 PM – 7:00 PM",
    "Sunday: 8:00 AM – 12:00 PM (Morning Revision Batches)",
  ],
  heroBadge: "4.9 / 5 Rating · 200+ Reviews · Teaching Since 1978",
  heroTitleStart: "Four Decades Of",
  heroTitleAccent: "Commerce Mastery",
  heroTitleEnd: "In Raopura.",
  heroDescription:
    "Established in 1978 at Sanstha Vasahat behind Navrang Complex in Raopura, Vadodara, Madhvani Coaching Classes guides Class 10, Class 11–12 Commerce, and B.Com students through Accountancy, Statistics, and practical Tally.",
  heroPrimaryCta: "Inquire About New Batches",
  metrics: [
    { value: "4.9 / 5", label: "Student Rating" },
    { value: "200+", label: "Justdial Reviews" },
    { value: "Est. 1978", label: "Vadodara Legacy" },
  ],
  snapshotEyebrow: "Academic Batches",
  snapshotTitle: "Raopura Commerce & Board Programs",
  snapshotIcon: "graduation",
  snapshotItems: [
    {
      title: "Class 11 & 12 Commerce (GSEB / CBSE / ISC)",
      meta: "Concept-first instruction in Accountancy, Commerce, and Board exam writing",
    },
    {
      title: "F.Y.B.Com & S.Y.B.Com University Tuition",
      meta: "Structured Financial Accounting, Statistics, and semester preparation",
    },
    {
      title: "Class 10 (SSC) Academic Foundation",
      meta: "Disciplined syllabus completion and guided practice tests before boards",
    },
    {
      title: "Practical Tally & Exam Revision",
      meta: "Hands-on accounting software training plus dedicated pre-exam revision sessions",
    },
  ],
  aboutEyebrow: "About The Institute",
  aboutHeading: "Trusted By Generations Of Vadodara Commerce Students Since 1978.",
  aboutParagraphs: [
    "Located in Sanstha Vasahat behind Navrang Complex opposite Sardar Patel Wadi in Shiyapura, Raopura, Madhvani Coaching Classes has built a multi-generational reputation across central Vadodara for steady, disciplined academic coaching.",
    "Students and parents highlight experienced faculty guidance, structured batch sizes that ensure individual attention, timely syllabus completion, and focused revision sessions ahead of board and university examinations.",
  ],
  servicesEyebrow: "Courses & Subjects",
  servicesHeading: "Focused Instruction From Class 10 To Undergraduate Commerce.",
  services: [
    {
      code: "01",
      title: "Class 11 & 12 Commerce",
      description:
        "Comprehensive board preparation for GSEB, CBSE, and ISC streams with deep problem-solving in core commerce subjects.",
    },
    {
      code: "02",
      title: "Accountancy & Financial Accounting",
      description:
        "Step-by-step mastery of journal entries, balance sheets, partnership accounts, and university-level financial accounting.",
    },
    {
      code: "03",
      title: "F.Y.B.Com & S.Y.B.Com Coaching",
      description:
        "Targeted undergraduate commerce batches aligned with university syllabi, numerical practice, and semester tests.",
    },
    {
      code: "04",
      title: "Statistics & Quantitative Methods",
      description:
        "Clear, formula-driven coaching in commercial statistics so students solve numerical sections accurately under exam time limits.",
    },
    {
      code: "05",
      title: "Class 10 (SSC) Foundation",
      description:
        "Structured school-level tuition emphasizing regular homework checks, conceptual clarity, and board readiness.",
    },
    {
      code: "06",
      title: "Tally & Pre-Exam Revision Batches",
      description:
        "Practical Tally skill-building alongside intensive extra revision sessions conducted prior to annual examinations.",
    },
  ],
  whyEyebrow: "Why Families Choose Us",
  whyHeading: "Rated 4.9 Stars Across 200+ Vadodara Student & Parent Reviews.",
  differentiators: [
    {
      icon: "award",
      title: "48+ Years Of Teaching Heritage",
      detail:
        "Operating continuously since 1978 in Raopura with proven methods refined across thousands of commerce graduates.",
    },
    {
      icon: "book",
      title: "Timely Syllabus & Extra Revision",
      detail:
        "Courses finish on schedule so students gain dedicated revision weeks and doubt-clearing sessions before finals.",
    },
    {
      icon: "users",
      title: "Structured Batch Sizes",
      detail:
        "Focused classroom batches ensure teachers track each student's pace, practice notebooks, and test performance.",
    },
    {
      icon: "clock",
      title: "Morning, Afternoon & Sunday Batches",
      detail:
        "Convenient slots across 10:30 AM – 1:00 PM, 3:00 PM – 7:00 PM, and Sunday mornings to fit school and college schedules.",
    },
  ],
  reviewsEyebrow: "Student & Parent Feedback",
  reviewsHeading: "Backed By Over 200 Reviews On Justdial & Local Directories.",
  reviewsBadge: "4.9 Stars · 200+ Verified Directory Reviews",
  reviews: [
    {
      category: "Experienced Faculty",
      quote:
        "Students and parents praise the seasoned teaching methodology and clear explanations in Accountancy and Statistics.",
      source: "Justdial Vadodara Consensus",
    },
    {
      category: "Exam Readiness",
      quote:
        "Frequently commended for completing the syllabus on time and organizing extra pre-exam revision classes.",
      source: "Vadodara Student Feedback",
    },
    {
      category: "Individual Attention",
      quote:
        "Appreciated for structured batch sizes where students receive personal guidance and consistent academic monitoring.",
      source: "Verified Directory Listings",
    },
  ],
  contactEyebrow: "Batch & Fee Inquiry",
  contactHeading: "Visit Madhvani Coaching Classes In Raopura, Vadodara.",
  contactDescription:
    "Call +91 85111 59101 or visit the center behind Navrang Complex for course-wise batch timings and fee details.",
  addressLabel: "Institute Address",
  formSubmitLabel: "Request Batch & Fee Details",
  formServiceOptions: [
    "Class 11 & 12 Commerce",
    "F.Y.B.Com / S.Y.B.Com Coaching",
    "Accountancy & Statistics",
    "Class 10 (SSC) Tuition",
    "Practical Tally Course",
  ],
  footerLine:
    "Madhvani Coaching Classes · Sanstha Vasahat, Behind Navrang Complex, Raopura, Vadodara, Gujarat 390001",
};

export default function MadhvaniCoachingClassesPage() {
  return <DemoLandingPage data={DATA} />;
}
