import type { Metadata } from "next";
import {
  DemoLandingPage,
  type DemoLandingData,
} from "@/components/demo/DemoLandingPage";

export const metadata: Metadata = {
  title:
    "Sai Coaching Centre | CBSE/ICSE, Science & NDA/CDS Coaching in Garhi Cantt, Dehradun",
  description:
    "Sai Coaching Centre at Radha Krishan Complex, Garhi Cantt, Dehradun offers small-batch CBSE and ICSE board tutorials alongside NDA, CDS, and Science foundation coaching.",
};

const DATA: DemoLandingData = {
  theme: "ivory",
  businessName: "Sai Coaching Centre",
  taglineLocation: "Garhi Cantt · Dehradun · Uttarakhand",
  navServicesLabel: "Courses",
  navContactLabel: "Admissions",
  phoneDisplay: "+91 97582 51874",
  phoneHref: "+919758251874",
  mapsUrl:
    "https://www.google.com/maps/search/?api=1&query=Sai+Coaching+Centre+Radha+Krishan+Complex+Garhi+Cantt+Dehradun",
  address:
    "Radha Krishan Complex, Near Durga Mandir, Garhi Cantt Road, Dakra Bazar, Garhi Cantonment, Dehradun, Uttarakhand 248003",
  hoursLabel: "Centre Timings",
  hoursLines: [
    "Monday – Saturday: Morning & Afternoon / Evening School Batches",
    "Call directly for current batch schedules & seat availability",
  ],
  heroBadge: "4.9 / 5 Rating · 164+ Online Ratings · Garhi Cantt, Dehradun",
  heroTitleStart: "Concept Clarity &",
  heroTitleAccent: "Small-Batch Mentorship",
  heroTitleEnd: "In Garhi Cantt.",
  heroDescription:
    "Located near Durga Mandir at Radha Krishan Complex in Garhi Cantonment, Sai Coaching Centre guides Dehradun students through CBSE & ICSE board academics, Science streams, and NDA / CDS entrance preparation.",
  heroPrimaryCta: "Inquire For Admission",
  metrics: [
    { value: "4.9 / 5", label: "Student Rating" },
    { value: "164+", label: "Online Ratings" },
    { value: "Small", label: "Focused Batches" },
  ],
  snapshotEyebrow: "Institute Snapshot",
  snapshotTitle: "Boards & Defence Prep",
  snapshotIcon: "graduation",
  snapshotItems: [
    {
      title: "CBSE & ICSE Board Tutorials",
      meta: "Structured school curriculum mastery including Class 10 & Class 12",
    },
    {
      title: "NDA & CDS Entrance Coaching",
      meta: "Focused aptitude, mathematics, and competitive exam guidance",
    },
    {
      title: "Science & JEE/NEET Foundation",
      meta: "Concept-first instruction across Physics, Chemistry & Mathematics",
    },
    {
      title: "Controlled Small Batch Sizes",
      meta: "Individual faculty attention rather than overcrowded classrooms",
    },
  ],
  aboutEyebrow: "About The Institute",
  aboutHeading: "Personal Attention Built Into Every Dehradun Classroom.",
  aboutParagraphs: [
    "Positioned in the heart of Garhi Cantt near Dakra Bazar and Durga Mandir, Sai Coaching Centre—known locally as A Name of Excellence—serves families across Cantonment and Dehradun with disciplined, student-friendly instruction.",
    "By keeping batch sizes focused, experienced faculty ensure every learner builds genuine conceptual understanding, clears doubts openly in class, and gains exam confidence across school boards and defence or science entrance tests.",
  ],
  servicesEyebrow: "Academic & Entrance Tracks",
  servicesHeading: "Structured Coaching Across School Boards & Competitive Exams.",
  services: [
    {
      code: "01",
      title: "Class 11 & 12 Science Tutorials",
      description:
        "Comprehensive CBSE and ICSE coverage in Mathematics, Physics, and Chemistry designed for top board performance.",
    },
    {
      code: "02",
      title: "Class 9 & 10 Foundation Batches",
      description:
        "Strong conceptual grounding in Science and Mathematics with regular chapter tests and answer-writing practice.",
    },
    {
      code: "03",
      title: "NDA & CDS Defence Exam Prep",
      description:
        "Targeted coaching for UPSC NDA and CDS written examinations covering core Mathematics and General Ability fundamentals.",
    },
    {
      code: "04",
      title: "JEE & NEET Foundation Track",
      description:
        "Analytical problem-solving workshops bridging school textbooks with competitive entrance exam question patterns.",
    },
    {
      code: "05",
      title: "Small-Batch Individual Focus",
      description:
        "Capped classroom strength so faculty monitor every student's notebooks, speed, and topic comprehension closely.",
    },
    {
      code: "06",
      title: "Doubt Resolution & Assessments",
      description:
        "Patient concept revision sessions and periodic evaluations that identify weak areas well before final examinations.",
    },
  ],
  whyEyebrow: "Why Choose Sai Coaching Centre",
  whyHeading: "Trusted By Garhi Cantt Families For Consistent Guidance.",
  differentiators: [
    {
      icon: "book",
      title: "Patient, Knowledgeable Faculty",
      detail:
        "Students consistently highlight approachable teachers who explain difficult concepts clearly until every doubt is resolved.",
    },
    {
      icon: "users",
      title: "Small Batches, Zero Crowding",
      detail:
        "Designed around personalized attention so quieter students are never lost in large lecture halls.",
    },
    {
      icon: "clipboard",
      title: "School + Competitive Alignment",
      detail:
        "Supports both CBSE/ICSE school board scores and career-defining NDA, CDS, and Science foundation goals.",
    },
    {
      icon: "award",
      title: "4.9-Star Rating Across 164+ Ratings",
      detail:
        "Maintains a 4.9 out of 5 rating across Magicpin and Justdial from Dehradun students and parents.",
    },
  ],
  reviewsEyebrow: "Student & Parent Feedback",
  reviewsHeading: "4.9 Stars Across 164+ Dehradun Ratings.",
  reviewsBadge: "Verified Magicpin & Justdial Rating",
  reviews: [
    {
      category: "Clear Concept Explanations",
      quote:
        "Students praise the friendly, knowledgeable faculty for breaking down tough school and competitive topics step by step.",
      source: "Justdial & Magicpin Summary",
    },
    {
      category: "Supportive Small-Batch Study",
      quote:
        "Parents in Garhi Cantt value the disciplined classroom atmosphere and individual attention given to each learner.",
      source: "Dehradun Parent Feedback",
    },
    {
      category: "4.9 Stars · 164+ Local Ratings",
      quote:
        "Rated 4.9 out of 5 across 164+ online ratings as one of Garhi Cantonment's most dependable tutorial centers.",
      source: "Verified Directory Benchmark",
    },
  ],
  contactEyebrow: "Admissions & Batch Inquiry",
  contactHeading: "Connect With Sai Coaching Centre In Garhi Cantt, Dehradun.",
  contactDescription:
    "Call the center or submit an admission inquiry to check upcoming Class 9–12, Science foundation, or NDA/CDS batch timings.",
  addressLabel: "Institute Address",
  formSubmitLabel: "Request Batch Details",
  formServiceOptions: [
    "Class 11 & 12 CBSE / ICSE Coaching",
    "Class 9 & 10 Foundation Batch",
    "NDA & CDS Entrance Preparation",
    "JEE / NEET Foundation Support",
  ],
  footerLine:
    "Sai Coaching Centre · Radha Krishan Complex, Garhi Cantt, Dehradun",
};

export default function SaiCoachingCentrePage() {
  return <DemoLandingPage data={DATA} />;
}
