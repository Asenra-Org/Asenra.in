import type { Metadata } from "next";
import {
  DemoLandingPage,
  type DemoLandingData,
} from "@/components/demo/DemoLandingPage";

export const metadata: Metadata = {
  title:
    "Nascent Turnkey Interiors | Interior Design, Architecture & Turnkey Execution in Vesu, Surat",
  description:
    "Nascent Turnkey Interiors at International Finance Center Building, VIP Road, Vesu, Surat brings 11+ years of residential and commercial interior architecture, space planning, civil contracting, and turnkey execution.",
};

const DATA: DemoLandingData = {
  theme: "stone",
  businessName: "Nascent Turnkey Interiors",
  taglineLocation: "VIP Road · Vesu · Surat",
  navServicesLabel: "Services",
  navContactLabel: "Consult",
  phoneDisplay: "+91 85116 50889",
  phoneHref: "+918511650889",
  mapsUrl:
    "https://www.google.com/maps/search/?api=1&query=Nascent+Turnkey+Interiors+International+Finance+Center+VIP+Road+Vesu+Surat",
  address:
    "International Finance Center Building, VIP Road, Beside Fire Station, Vesu, Surat, Gujarat 395007",
  hoursLabel: "Studio Hours",
  hoursLines: [
    "Monday – Saturday: Daytime Studio Consultations",
    "Call ahead to book an appointment; bring floor plans for layout reviews",
  ],
  heroBadge: "4.3 / 5 Rating · 11+ Years In Business · Vesu, Surat",
  heroTitleStart: "Architectural Clarity,",
  heroTitleAccent: "Turnkey Execution",
  heroTitleEnd: "In Vesu.",
  heroDescription:
    "Operating from the International Finance Center Building on VIP Road, Vesu for over a decade, Nascent Turnkey Interiors delivers end-to-end architectural planning, residential and corporate interiors, and site contracting across Surat.",
  heroPrimaryCta: "Book A Design Consultation",
  metrics: [
    { value: "4.3 / 5", label: "Client Rating" },
    { value: "11+ Yrs", label: "Surat Practice" },
    { value: "Turnkey", label: "Design To Build" },
  ],
  snapshotEyebrow: "Studio Capabilities",
  snapshotTitle: "VIP Road Design & Build Practice",
  snapshotIcon: "compass",
  snapshotItems: [
    {
      title: "Residential Interior Architecture",
      meta: "Functional, refined living spaces tailored for apartments and bungalows",
    },
    {
      title: "Commercial & Corporate Offices",
      meta: "Workspace planning, reception zones, and client-facing commercial fit-outs",
    },
    {
      title: "End-To-End Turnkey Execution",
      meta: "Single-point responsibility from initial concept layouts to final handover",
    },
    {
      title: "Civil Contracting & Site Management",
      meta: "Disciplined material sourcing, lighting, false ceilings, and site supervision",
    },
  ],
  aboutEyebrow: "About The Practice",
  aboutHeading: "A Decade Of Transparent Design-To-Build Delivery In Surat.",
  aboutParagraphs: [
    "Based in the International Finance Center Building beside the Fire Station on VIP Road in Vesu, Nascent Turnkey Interiors has spent over 11 years guiding Surat homeowners and business founders from raw floor plans to finished interiors.",
    "Clients value the team's practical yet elegant design sensibility, transparent execution processes, prompt responsiveness, and ability to unify architectural planning, civil contracting, and bespoke finishes under one roof.",
  ],
  servicesEyebrow: "Core Services",
  servicesHeading: "Integrated Planning, Interior Craft, And Site Contracting.",
  services: [
    {
      code: "01",
      title: "Residential Turnkey Interiors",
      description:
        "Complete design and execution for residences across Vesu and Surat, balancing spatial flow, storage, and material warmth.",
    },
    {
      code: "02",
      title: "Commercial & Office Fit-Outs",
      description:
        "Purpose-built offices, showrooms, and professional suites engineered for daily workflow efficiency and brand presence.",
    },
    {
      code: "03",
      title: "Architectural Space Planning",
      description:
        "Detailed floor-plan zoning, circulation optimization, and structural coordination prior to site execution.",
    },
    {
      code: "04",
      title: "Project Management Consultancy",
      description:
        "Scheduled milestone tracking, vendor coordination, and transparent budget oversight from start to handover.",
    },
    {
      code: "05",
      title: "Civil & Interior Contracting",
      description:
        "Coordinated civil work, false ceilings, electrical and lighting layouts, carpentry, and surface finishing.",
    },
    {
      code: "06",
      title: "Floor-Plan Layout Reviews",
      description:
        "Dedicated studio consultations at VIP Road where clients bring property floor plans to evaluate scope and timelines.",
    },
  ],
  whyEyebrow: "Why Clients Partner With Us",
  whyHeading: "Practical Design Concepts Backed By Reliable Site Execution.",
  differentiators: [
    {
      icon: "compass",
      title: "11+ Years Of Regional Experience",
      detail:
        "Over a decade executing residential and commercial projects across Vesu and greater Surat.",
    },
    {
      icon: "ruler",
      title: "Practical & Elegant Concepts",
      detail:
        "Designs prioritize everyday usability, clean proportions, and durable finishes rather than short-lived trends.",
    },
    {
      icon: "shield",
      title: "Transparent Turnkey Delivery",
      detail:
        "Reviews highlight clear communication, honest project handling, and adherence to agreed handover schedules.",
    },
    {
      icon: "calendar",
      title: "Focused Appointment Consultations",
      detail:
        "Flexible scheduling at the IFC Building studio on VIP Road so every client brief receives dedicated attention.",
    },
  ],
  reviewsEyebrow: "Client Feedback",
  reviewsHeading: "Recognized On Justdial For Execution Quality & Transparency.",
  reviewsBadge: "4.3 Stars · 11+ Years Local Track Record",
  reviews: [
    {
      category: "Design & Execution",
      quote:
        "Clients note that design concepts balance practical functionality with elegance and consistent on-site execution quality.",
      source: "Justdial Surat Consensus",
    },
    {
      category: "Transparency & Timelines",
      quote:
        "Feedback highlights transparent project handling, reliable delivery timelines, and clear coordination throughout work.",
      source: "Vesu Client Reviews",
    },
    {
      category: "Responsiveness",
      quote:
        "Appreciated for prompt communication, professional office consultations, and flexible appointment scheduling.",
      source: "Verified Local Directory",
    },
  ],
  contactEyebrow: "Schedule A Studio Visit",
  contactHeading: "Meet Nascent Turnkey Interiors On VIP Road, Vesu.",
  contactDescription:
    "Call +91 85116 50889 to schedule a consultation at our International Finance Center office and bring your layout floor plans for review.",
  addressLabel: "Studio Address",
  formSubmitLabel: "Request Design Consultation",
  formServiceOptions: [
    "Residential Turnkey Interiors",
    "Commercial / Office Interiors",
    "Architectural Space Planning",
    "Project Management Consultancy",
    "Floor-Plan Review Consultation",
  ],
  footerLine:
    "Nascent Turnkey Interiors · International Finance Center Building, VIP Road, Vesu, Surat, Gujarat 395007",
};

export default function NascentTurnkeyInteriorsPage() {
  return <DemoLandingPage data={DATA} />;
}
