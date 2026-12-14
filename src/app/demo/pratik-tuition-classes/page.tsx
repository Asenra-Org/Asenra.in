import type { Metadata } from "next";
import {
  DemoLandingPage,
  type DemoLandingData,
} from "@/components/demo/DemoLandingPage";

export const metadata: Metadata = {
  title:
    "Pratik Tuition Classes | School (VIII–XII), Science, Commerce & B.Com Coaching in Jaripatka, Nagpur",
  description:
    "Pratik Tuition Classes at Old Ambedkar Colony, Jaripatka, Nagpur offers focused small-batch coaching for Class VIII to XII, Science, Commerce, and B.Com students with regular doubt clearing and test series.",
};

const DATA: DemoLandingData = {
  theme: "ivory",
  businessName: "Pratik Tuition Classes",
  taglineLocation: "Old Ambedkar Colony · Jaripatka · Nagpur",
  navServicesLabel: "Courses",
  navContactLabel: "Admissions",
  phoneDisplay: "+91 73850 26718",
  phoneHref: "+917385026718",
  mapsUrl:
    "https://www.google.com/maps/search/?api=1&query=Pratik+Tuition+Classes+Plot+47+Old+WCL+Road+Jaripatka+Nagpur",
  address:
    "Plot No. 47, Old WCL Road, Near Shiv Shakti Bakery, Old Ambedkar Colony, Jaripatka, Nagpur, Maharashtra 440014",
  hoursLabel: "Batch Timings",
  hoursLines: [
    "Morning Batches: 6:00 AM – 9:30 AM",
    "Evening Batches: 6:00 PM – 10:00 PM (Call to confirm subject schedules)",
  ],
  heroBadge: "4.9 / 5 Rating · 125+ Student & Parent Reviews · Jaripatka, Nagpur",
  heroTitleStart: "Small-Batch Focus,",
  heroTitleAccent: "Strong Academic",
  heroTitleEnd: "Foundations.",
  heroDescription:
    "Located on Old WCL Road near Shiv Shakti Bakery in Jaripatka, Pratik Tuition Classes delivers structured classroom coaching for Classes VIII–XII across Science and Commerce streams as well as B.Com university coursework.",
  heroPrimaryCta: "Enquire For Batch Admissions",
  metrics: [
    { value: "4.9 / 5", label: "Student Rating" },
    { value: "125+", label: "Justdial Ratings" },
    { value: "VIII – B.Com", label: "Academic Scope" },
  ],
  snapshotEyebrow: "Academic Tracks",
  snapshotTitle: "Jaripatka Classroom & Doubt Support",
  snapshotIcon: "graduation",
  snapshotItems: [
    {
      title: "High School Foundation (Class VIII – X)",
      meta: "Concept clarity and board-exam readiness across core school subjects",
    },
    {
      title: "Class XI & XII (Science & Commerce)",
      meta: "Focused board preparation with regular chapter tests and revision",
    },
    {
      title: "B.Com University Coaching",
      meta: "Structured guidance for undergraduate commerce and accounting papers",
    },
    {
      title: "Small Batches & Library Access",
      meta: "Individual attention, dedicated doubt-clearing sessions, and study support",
    },
  ],
  aboutEyebrow: "About The Institute",
  aboutHeading: "Personal Attention Built Into Every Academic Batch.",
  aboutParagraphs: [
    "Positioned at Plot No. 47, Old WCL Road in Old Ambedkar Colony, Jaripatka, Pratik Tuition Classes has earned a 4.9-star reputation among North Nagpur families by keeping classroom batches manageable so every student receives direct faculty guidance.",
    "With flexible morning and evening batch slots starting from 6:00 AM alongside structured test preparation, regular doubt-clearing sessions, and on-site library support, students build consistent exam confidence throughout the academic year.",
  ],
  servicesEyebrow: "Coaching Programs",
  servicesHeading: "Structured Tuition Across School Boards And Commerce Degrees.",
  services: [
    {
      code: "01",
      title: "Class VIII, IX & X Tuition",
      description:
        "Strong conceptual grounding in Mathematics, Science, and core board subjects to prepare students for Class X board exams.",
    },
    {
      code: "02",
      title: "Class XI & XII Science",
      description:
        "Methodical syllabus coverage, numerical practice, and board-pattern testing tailored for higher secondary science students.",
    },
    {
      code: "03",
      title: "Class XI & XII Commerce",
      description:
        "Clear instruction in Accountancy, Economics, and Commerce fundamentals with step-by-step problem solving.",
    },
    {
      code: "04",
      title: "B.Com Degree Coaching",
      description:
        "University-aligned coaching supporting undergraduate commerce students through semester examinations and core accounting subjects.",
    },
    {
      code: "05",
      title: "Structured Test Series",
      description:
        "Periodic topic-wise and full-syllabus assessments to measure progress, improve writing speed, and eliminate exam anxiety.",
    },
    {
      code: "06",
      title: "Doubt Solving & Library Support",
      description:
        "Dedicated one-on-one doubt resolution sessions and quiet study resources helping learners consolidate daily lessons.",
    },
  ],
  whyEyebrow: "Why Families Trust Us",
  whyHeading: "Rated 4.9 Stars Across 125+ Jaripatka Reviews.",
  differentiators: [
    {
      icon: "users",
      title: "Controlled Batch Sizes",
      detail:
        "Small classroom cohorts ensure faculty monitor every learner's classwork, understanding, and attendance closely.",
    },
    {
      icon: "book",
      title: "Experienced Subject Faculty",
      detail:
        "Consistently praised by students for clear explanations across both Science and Commerce curricula.",
    },
    {
      icon: "clipboard",
      title: "Regular Testing & Doubt Sessions",
      detail:
        "Frequent revision tests and focused doubt-clearing blocks keep students on pace ahead of school and board exams.",
    },
    {
      icon: "clock",
      title: "Morning & Evening Flexibility",
      detail:
        "Split morning (6:00 AM – 9:30 AM) and evening (6:00 PM – 10:00 PM) schedules accommodate school and college hours.",
    },
  ],
  reviewsEyebrow: "Student & Parent Feedback",
  reviewsHeading: "Recognized In Jaripatka For Faculty Dedication And Results.",
  reviewsBadge: "4.9 Stars · 125+ Verified Justdial Ratings",
  reviews: [
    {
      category: "Faculty & Teaching Clarity",
      quote:
        "Students consistently commend the experienced teachers for making tough concepts approachable across Science and Commerce.",
      source: "Justdial Nagpur Consensus",
    },
    {
      category: "Individual Attention",
      quote:
        "Parents appreciate the smaller batch environment and supportive atmosphere where doubts are addressed promptly.",
      source: "Jaripatka Parent Feedback",
    },
    {
      category: "Test Prep & Facilities",
      quote:
        "Reviewers highlight structured course pacing, regular exam practice, and helpful library and study facilities.",
      source: "Verified Local Directory Reviews",
    },
  ],
  contactEyebrow: "Admissions & Demo Classes",
  contactHeading: "Connect With Pratik Tuition Classes In Jaripatka.",
  contactDescription:
    "Call +91 73850 26718 or submit your class and stream below to check current morning and evening batch availability.",
  addressLabel: "Institute Address",
  formSubmitLabel: "Request Batch & Fee Details",
  formServiceOptions: [
    "Class VIII – X Foundation Tuition",
    "Class XI – XII Science Coaching",
    "Class XI – XII Commerce Coaching",
    "B.Com Degree Coaching",
    "Test Series & Doubt Support",
  ],
  footerLine:
    "Pratik Tuition Classes · Plot No. 47, Old WCL Road, Near Shiv Shakti Bakery, Jaripatka, Nagpur 440014",
};

export default function PratikTuitionClassesPage() {
  return <DemoLandingPage data={DATA} />;
}
