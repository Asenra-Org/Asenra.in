import type { Metadata } from "next";
import {
  DemoLandingPage,
  type DemoLandingData,
} from "@/components/demo/DemoLandingPage";

export const metadata: Metadata = {
  title:
    "Asha Coaching Institute | School Tuitions, Science & Exam Prep in Chinhat, Lucknow",
  description:
    "Asha Coaching Institute on Kotwali Road behind V-Mart in Chinhat, Lucknow offers CBSE/ICSE school tuitions, Mathematics, Physics, Chemistry, Biology, and competitive exam guidance.",
};

const DATA: DemoLandingData = {
  theme: "ivory",
  businessName: "Asha Coaching Institute",
  taglineLocation: "Chinhat · Faizabad Road · Lucknow",
  navServicesLabel: "Courses",
  navContactLabel: "Admissions",
  phoneDisplay: "+91 89046 17628",
  phoneHref: "+918904617628",
  mapsUrl:
    "https://www.google.com/maps/search/?api=1&query=Asha+Coaching+Institute+Kotwali+Road+Chinhat+Lucknow",
  address:
    "Lane No. 3, Kotwali Road, Behind V-Mart / V Bazaar Showroom, Krishna Vihar, Hasangarden Colony, Chinhat, Lucknow, Uttar Pradesh 226028",
  hoursLabel: "Batch Timings",
  hoursLines: [
    "Morning & Evening Batches: ~08:00 AM – 08:00 PM",
    "Admissions & batch schedule inquiries: +91 89046 17628 / +91 83540 33834",
  ],
  heroBadge: "4.8 Verified Rating · Chinhat · Faizabad Road, Lucknow",
  heroTitleStart: "Concept-First",
  heroTitleAccent: "Academic & Exam",
  heroTitleEnd: "Mentorship.",
  heroDescription:
    "Located behind V-Mart on Faizabad Road in Chinhat, Lucknow, Asha Coaching Institute supports school students and exam aspirants across CBSE, ICSE, PCM/PCB sciences, and foundational computer skills with attentive faculty.",
  heroPrimaryCta: "Enquire For Admissions",
  metrics: [
    { value: "4.8 / 5", label: "Justdial Rating" },
    { value: "77+", label: "Student Reviews" },
    { value: "CBSE / ICSE", label: "Core Boards" },
  ],
  snapshotEyebrow: "Academic Tracks",
  snapshotTitle: "Chinhat School & Exam Coaching",
  snapshotIcon: "graduation",
  snapshotItems: [
    {
      title: "CBSE & ICSE School Tuitions",
      meta: "Structured concept clarity across school grades and board exam syllabi",
    },
    {
      title: "Mathematics, Physics & Sciences",
      meta: "Dedicated problem-solving sessions in Maths, Physics, Chemistry, and Biology",
    },
    {
      title: "Competitive & Engineering Prep",
      meta: "Targeted guidance for entrance tests and undergraduate engineering subjects",
    },
    {
      title: "Computer & Programming Skills",
      meta: "Practical foundational computing and coding modules alongside academics",
    },
  ],
  aboutEyebrow: "About The Institute",
  aboutHeading: "Focused Classroom Mentoring For Students Across Chinhat & Matiyari.",
  aboutParagraphs: [
    "Situated at Lane No. 3, Kotwali Road behind the V-Mart showroom in Chinhat, Asha Coaching Institute serves families across Krishna Vihar, Hasangarden Colony, Matiyari, and the Faizabad Road corridor in East Lucknow.",
    "Students and parents value the institute's interactive classroom culture, patient doubt resolution, and experienced faculty who prioritize deep conceptual understanding over rote memorization.",
  ],
  servicesEyebrow: "Courses & Batches",
  servicesHeading: "Balanced Academic Support Across Boards, Sciences, And Skill Tracks.",
  services: [
    {
      code: "01",
      title: "CBSE & ICSE Board Tuitions",
      description:
        "Syllabus-aligned classroom instruction, regular homework review, and exam writing practice for school learners.",
    },
    {
      code: "02",
      title: "Mathematics & Analytical Prep",
      description:
        "Step-by-step theorem mastery, numerical drills, and speed-building exercises for board and entrance success.",
    },
    {
      code: "03",
      title: "Physics, Chemistry & Biology",
      description:
        "Concept-driven science coaching breaking down derivations, equations, and diagrams clearly for senior classes.",
    },
    {
      code: "04",
      title: "Competitive Exam Readiness",
      description:
        "Practice sets, mock test discussions, and strategy mentoring to build exam temperament and accuracy.",
    },
    {
      code: "05",
      title: "Engineering Subject Support",
      description:
        "Focused academic assistance for core technical and quantitative subjects required in early engineering semesters.",
    },
    {
      code: "06",
      title: "Computer & Programming Basics",
      description:
        "Applied computer literacy and introductory programming guidance tailored for school and college students.",
    },
  ],
  whyEyebrow: "Why Parents & Students Choose Us",
  whyHeading: "Rated 4.8 Stars For Supportive Faculty And Individual Attention.",
  differentiators: [
    {
      icon: "book",
      title: "Strong Conceptual Foundations",
      detail:
        "Teachers focus on clearing core fundamentals in Mathematics and Science before moving to advanced problems.",
    },
    {
      icon: "users",
      title: "Individual Student Attention",
      detail:
        "Interactive batch sizes allow faculty to track progress closely and address doubts without hesitation.",
    },
    {
      icon: "award",
      title: "Multi-Platform Student Trust",
      detail:
        "Consistently rated 4.6 to 4.8 stars across Justdial, UrbanPro, Magicpin, and Lyfskills by local families.",
    },
    {
      icon: "compass",
      title: "Accessible Faizabad Road Location",
      detail:
        "Easy commute right behind V-Mart / V Bazaar Showroom in Chinhat for students across East Lucknow.",
    },
  ],
  reviewsEyebrow: "Student & Parent Feedback",
  reviewsHeading: "Trusted Across Chinhat For Dedicated Teaching And Discipline.",
  reviewsBadge: "4.8 / 5 Rating · 77+ Justdial Reviews",
  reviews: [
    {
      category: "Supportive Faculty",
      quote:
        "Students frequently highlight experienced, approachable teachers who explain tough concepts patiently until clear.",
      source: "Justdial & Lyfskills Reviews",
    },
    {
      category: "Personal Attention",
      quote:
        "Parents appreciate the well-organized classes and individual focus given to every student's steady improvement.",
      source: "Chinhat Parent Feedback",
    },
    {
      category: "Interactive Learning",
      quote:
        "Reviewers note an encouraging, interactive classroom atmosphere suited to both board exams and skill growth.",
      source: "UrbanPro & Local Directory Reviews",
    },
  ],
  contactEyebrow: "Admissions & Demo Info",
  contactHeading: "Enquire With Asha Coaching Institute In Chinhat, Lucknow.",
  contactDescription:
    "Call +91 89046 17628 or +91 83540 33834 to check current batch availability, subject combinations, and fee details.",
  addressLabel: "Institute Address",
  formSubmitLabel: "Request Batch & Fee Details",
  formServiceOptions: [
    "CBSE / ICSE School Tuition",
    "Class XI–XII Maths & Science (PCM / PCB)",
    "Competitive Exam Preparation",
    "Computer & Programming Course",
  ],
  footerLine:
    "Asha Coaching Institute · Lane No. 3, Kotwali Road, Behind V-Mart, Chinhat, Lucknow 226028",
};

export default function AshaCoachingLucknowPage() {
  return <DemoLandingPage data={DATA} />;
}
