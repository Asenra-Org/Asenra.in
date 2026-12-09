import type { Metadata } from "next";
import {
  DemoLandingPage,
  type DemoLandingData,
} from "@/components/demo/DemoLandingPage";

export const metadata: Metadata = {
  title:
    "Associate Designers | Architecture, Interior Design & Contracting in Kakkanad, Kochi",
  description:
    "Associate Designers, led by Sreeju Sreedharan at Flair Business Floors on Seaport-Airport Road, Kakkanad, Kochi, delivers architecture, residential and commercial interiors, space planning, and turnkey contracting.",
};

const DATA: DemoLandingData = {
  theme: "stone",
  businessName: "Associate Designers",
  taglineLocation: "Seaport-Airport Road · Kakkanad · Kochi",
  navServicesLabel: "Practice",
  navContactLabel: "Consult",
  phoneDisplay: "+91 62629 39393",
  phoneHref: "+916262939393",
  mapsUrl:
    "https://www.google.com/maps/search/?api=1&query=Associate+Designers+Flair+Business+Floors+Seaport+Airport+Road+Kakkanad+Kochi",
  address:
    "2nd Floor, Flair Business Floors, Seaport-Airport Road, Near Sunrise Hospital, Kakkanad, Kochi, Kerala 682030",
  hoursLabel: "Studio Consultations",
  hoursLines: [
    "By Appointment · Kakkanad Studio",
    "Alternate Studio Line: +91 98474 47474",
  ],
  heroBadge: "4.9 / 5 Rating · 27+ Client Reviews · Kakkanad, Kochi",
  heroTitleStart: "Thoughtful Architecture &",
  heroTitleAccent: "Turnkey Interiors",
  heroTitleEnd: "Across Kochi.",
  heroDescription:
    "Led by Sreeju Sreedharan from Flair Business Floors in Kakkanad, Associate Designers integrates architectural planning, customized interior design, and disciplined site contracting for residential, commercial, and retail spaces across Ernakulam.",
  heroPrimaryCta: "Book A Design Consultation",
  metrics: [
    { value: "4.9 / 5", label: "Justdial Rating" },
    { value: "27+", label: "Verified Reviews" },
    { value: "Turnkey", label: "Design To Build" },
  ],
  snapshotEyebrow: "Studio Capabilities",
  snapshotTitle: "Kakkanad Architecture Practice",
  snapshotIcon: "compass",
  snapshotItems: [
    {
      title: "Architectural Design & Planning",
      meta: "Functional layouts tailored to Kerala climate, light, and site orientation",
    },
    {
      title: "Residential & Commercial Interiors",
      meta: "Bespoke living spaces, corporate offices, retail outlets & cultural venues",
    },
    {
      title: "Space Planning & Consultation",
      meta: "Practical flow optimization, material curation & budget clarity",
    },
    {
      title: "General Contracting & Execution",
      meta: "Single-point coordination from concept drawings to completed handover",
    },
  ],
  aboutEyebrow: "About The Studio",
  aboutHeading: "Bridging Design Vision And Ground-Level Construction Discipline In Kochi.",
  aboutParagraphs: [
    "Operating from the second floor of Flair Business Floors along Seaport-Airport Road near Sunrise Hospital, Associate Designers is headed by Sreeju Sreedharan and recognized within Kochi's professional business network for dependable architectural and interior delivery.",
    "By unifying spatial planning, customized interior detailing, and general contracting under one studio roof, clients avoid fragmented vendor handoffs and move smoothly from early concept sketches to finished residential or commercial spaces.",
  ],
  servicesEyebrow: "Core Disciplines",
  servicesHeading: "End-To-End Spatial Services From Concept Drawings To Site Handover.",
  services: [
    {
      code: "01",
      title: "Architectural Design",
      description:
        "Complete building design, structural coordination, and climate-responsive spatial planning for villas, residences, and commercial plots.",
    },
    {
      code: "02",
      title: "Residential Interior Design",
      description:
        "Tailored kitchens, living areas, wardrobes, lighting layouts, and material palettes designed around everyday family living.",
    },
    {
      code: "03",
      title: "Commercial & Retail Spaces",
      description:
        "Brand-aligned office floors, clinics, showrooms, and public or cultural interiors built for workflow efficiency and visitor impression.",
    },
    {
      code: "04",
      title: "Space Planning & Consultation",
      description:
        "Pre-construction feasibility, circulation optimization, and structured design consultations before committing execution budgets.",
    },
    {
      code: "05",
      title: "Turnkey General Contracting",
      description:
        "Civil works, carpentry, electrical, plumbing, and finishing supervision managed through unified site accountability.",
    },
    {
      code: "06",
      title: "Sustainable Material Selection",
      description:
        "Durable finishes, natural ventilation strategies, and low-maintenance surfaces suited to humid coastal conditions.",
    },
  ],
  whyEyebrow: "Why Associate Designers",
  whyHeading: "Accountable Execution From Kakkanad's Seaport-Airport Corridor.",
  differentiators: [
    {
      icon: "ruler",
      title: "Single-Point Design & Build",
      detail:
        "Architecture, interiors, and contracting sit with one team, keeping site decisions aligned with the original design intent.",
    },
    {
      icon: "award",
      title: "4.9-Star Client Satisfaction",
      detail:
        "Rated 4.9 / 5 across local Ernakulam directories for responsive communication, detailing, and project follow-through.",
    },
    {
      icon: "compass",
      title: "Climate & Context Sensitivity",
      detail:
        "Layouts prioritize daylight, cross-ventilation, and practical durability suited to Kochi's tropical weather.",
    },
    {
      icon: "shield",
      title: "Established BNI Cochin Member",
      detail:
        "Trusted regional track record across residential builds, office fit-outs, and commercial developments.",
    },
  ],
  reviewsEyebrow: "Client Recognition",
  reviewsHeading: "Consistently Rated 4.9 / 5 For Design Clarity And Site Execution.",
  reviewsBadge: "4.9 / 5 Rating · 27+ Reviews",
  reviews: [
    {
      category: "Architecture & Planning",
      quote:
        "Clear spatial planning and practical architectural solutions that balance aesthetics with everyday usability and site constraints.",
      source: "Client Feedback · Justdial & WallsToWonder",
    },
    {
      category: "Interior Execution",
      quote:
        "Strong coordination from concept discussion through finishing—making residential and office fit-outs smooth and predictable.",
      source: "Client Feedback · Justdial",
    },
    {
      category: "Professionalism",
      quote:
        "Dependable Kakkanad studio led by Sreeju Sreedharan with responsive communication and solid contractor oversight.",
      source: "Client Feedback · Magicpin & Local Directories",
    },
  ],
  contactEyebrow: "Project Inquiries",
  contactHeading: "Discuss Your Residential Or Commercial Project In Kochi.",
  contactDescription:
    "Call our Kakkanad studio or share your plot, apartment, or commercial space requirements below to schedule an initial design consultation.",
  addressLabel: "Studio Address",
  formSubmitLabel: "Schedule Design Consultation",
  formServiceOptions: [
    "Residential Architecture & Villa Planning",
    "Home / Apartment Interior Design",
    "Commercial / Office Fit-Out",
    "Turnkey Construction & Contracting",
    "Space Planning Consultation",
  ],
  footerLine:
    "Associate Designers · Flair Business Floors, Seaport-Airport Road, Kakkanad, Kochi · +91 62629 39393",
};

export default function AssociateDesignersDemoPage() {
  return <DemoLandingPage data={DATA} />;
}
