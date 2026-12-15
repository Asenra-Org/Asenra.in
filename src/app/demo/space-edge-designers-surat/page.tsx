import type { Metadata } from "next";
import {
  DemoLandingPage,
  type DemoLandingData,
} from "@/components/demo/DemoLandingPage";

export const metadata: Metadata = {
  title:
    "Space Edge Designers | Residential, Commercial Interior Design & Modular Kitchens in Surat",
  description:
    "Space Edge Designers on Bhatar Road, Surat crafts residential interiors, commercial workspaces, 3D modular kitchens, and architectural space plans with a 4.5-star client rating.",
};

const DATA: DemoLandingData = {
  theme: "stone",
  businessName: "Space Edge Designers",
  taglineLocation: "Bhatar Road · Surat · Gujarat",
  navServicesLabel: "Services",
  navContactLabel: "Consult",
  phoneDisplay: "+91 96387 51064",
  phoneHref: "+919638751064",
  mapsUrl:
    "https://www.google.com/maps/search/?api=1&query=Space+Edge+Designers+Glamour+Shopping+Complex+Bhatar+Road+Surat",
  address:
    "LG-8, Glamour Shopping Complex, Near Rupali Naher, Bhatar Road (Opposite HDFC Bank), Surat, Gujarat 395005",
  hoursLabel: "Studio Hours",
  hoursLines: [
    "Monday – Saturday: 10:00 AM – 08:00 PM",
    "Sunday: Closed · Site & studio visits by appointment on +91 96387 51064",
  ],
  heroBadge: "4.5 Verified Rating · 111+ Client Ratings · Bhatar Road, Surat",
  heroTitleStart: "Architectural",
  heroTitleAccent: "Space Planning &",
  heroTitleEnd: "Bespoke Interiors.",
  heroDescription:
    "Based at Glamour Shopping Complex on Bhatar Road, Space Edge Designers delivers thoughtful residential interiors, 3D modular kitchens, and commercial workspace design tailored to how Surat families and businesses live and work.",
  heroPrimaryCta: "Schedule Design Consultation",
  metrics: [
    { value: "4.5 / 5", label: "Client Rating" },
    { value: "111+", label: "Justdial Ratings" },
    { value: "Mon–Sat", label: "Studio Open" },
  ],
  snapshotEyebrow: "Studio Profile",
  snapshotTitle: "Surat Residential & Commercial Interiors",
  snapshotIcon: "ruler",
  snapshotItems: [
    {
      title: "Full Home & Apartment Interiors",
      meta: "Cohesive living rooms, master suites, dining layouts, and custom wardrobes",
    },
    {
      title: "3D Modular Kitchen Design",
      meta: "Ergonomic cabinetry, hardware planning, and 3D visualization before execution",
    },
    {
      title: "Commercial & Retail Spaces",
      meta: "Functional offices, showrooms, restaurants, and institutional interiors",
    },
    {
      title: "Architectural Space Planning",
      meta: "Proportion-led circulation, lighting concepts, and turnkey site coordination",
    },
  ],
  aboutEyebrow: "About The Practice",
  aboutHeading: "Sleek Spatial Design Backed By Practical Execution In Surat.",
  aboutParagraphs: [
    "Operating from Bhatar Road near Rupali Naher opposite HDFC Bank, Space Edge Designers bridges aesthetic interior styling with everyday architectural practicality for apartments, bungalows, offices, and showrooms across Surat.",
    "With more than 111 client ratings across local design directories, the studio is recognized for clean contemporary lines, smart floor-plan utilization, and cooperative collaboration from initial 3D concept through site handover.",
  ],
  servicesEyebrow: "Design Capabilities",
  servicesHeading: "End-To-End Design Planning For Homes, Kitchens, And Commercial Units.",
  services: [
    {
      code: "01",
      title: "Residential Living & Bedrooms",
      description:
        "Tailored spatial layouts, custom panelling, wardrobes, and material palettes built around family routines and natural light.",
    },
    {
      code: "02",
      title: "3D Modular Kitchens",
      description:
        "Space-optimized modular kitchen concepts with 3D previews, smart storage zones, and durable finish specifications.",
    },
    {
      code: "03",
      title: "Corporate Office Interiors",
      description:
        "Productive workstation planning, executive cabins, reception styling, and acoustic considerations for growing teams.",
    },
    {
      code: "04",
      title: "Showroom & Hospitality Spaces",
      description:
        "Visual merchandising flow, ambient lighting, and welcoming customer zones for retail showrooms and restaurants.",
    },
    {
      code: "05",
      title: "Architectural Layout Planning",
      description:
        "Measured floor-plan optimization, false ceiling coordination, and circulation improvements prior to civil execution.",
    },
    {
      code: "06",
      title: "Material & Finish Advisory",
      description:
        "Guided selection of laminates, veneers, stone surfaces, and hardware fittings aligned with project budgets.",
    },
  ],
  whyEyebrow: "Why Clients Work With Us",
  whyHeading: "Creative Layouts And Cooperative Guidance Rated 4.5 Stars In Surat.",
  differentiators: [
    {
      icon: "grid",
      title: "Function-First Space Planning",
      detail:
        "Every square foot is planned for smooth movement, storage efficiency, and balanced visual proportion.",
    },
    {
      icon: "sparkles",
      title: "3D Concept Clarity",
      detail:
        "Visualize modular kitchens, living rooms, and finish combinations clearly before site carpentry begins.",
    },
    {
      icon: "users",
      title: "Cooperative Client Approach",
      detail:
        "Clients note attentive listening, practical material suggestions, and responsive studio discussions.",
    },
    {
      icon: "compass",
      title: "Central Bhatar Road Studio",
      detail:
        "Conveniently located at LG-8, Glamour Shopping Complex, Bhatar Road for in-person material and drawing reviews.",
    },
  ],
  reviewsEyebrow: "Client Feedback",
  reviewsHeading: "Recognized Across Surat Directories For Sleek, Thoughtful Design.",
  reviewsBadge: "4.5 / 5 Rating · 111+ Justdial Ratings",
  reviews: [
    {
      category: "Creative Layouts",
      quote:
        "Homeowners highlight the studio's sleek modern concepts and practical use of compact living and dining areas.",
      source: "Justdial Surat Client Reviews",
    },
    {
      category: "Cooperative Studio Team",
      quote:
        "Clients appreciate the polite, cooperative guidance while finalizing kitchen finishes and bedroom elevations.",
      source: "Gharpedia & Local Directory Feedback",
    },
    {
      category: "Residential & Commercial Range",
      quote:
        "Trusted across Bhatar and South Surat for both bespoke apartment interiors and commercial showroom spaces.",
      source: "Surat Design Directory Consensus",
    },
  ],
  contactEyebrow: "Start Your Project",
  contactHeading: "Connect With Space Edge Designers On Bhatar Road, Surat.",
  contactDescription:
    "Call +91 96387 51064 Monday to Saturday between 10:00 AM and 8:00 PM to book a studio discussion or site walkthrough.",
  addressLabel: "Design Studio Address",
  formSubmitLabel: "Request Design Consultation",
  formServiceOptions: [
    "Full Home Interior Design",
    "3D Modular Kitchen Consultation",
    "Commercial Office / Showroom Design",
    "Architectural Layout & Renovation Plan",
  ],
  footerLine:
    "Space Edge Designers · LG-8, Glamour Shopping Complex, Bhatar Road, Surat, Gujarat 395005",
};

export default function SpaceEdgeDesignersSuratPage() {
  return <DemoLandingPage data={DATA} />;
}
