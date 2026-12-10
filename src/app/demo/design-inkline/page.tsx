import type { Metadata } from "next";
import {
  DemoLandingPage,
  type DemoLandingData,
} from "@/components/demo/DemoLandingPage";

export const metadata: Metadata = {
  title:
    "Design Inkline | Architecture, Interior Design & Turnkey Execution in Zirakpur, Chandigarh Tri-City",
  description:
    "Design Inkline at SCO 6, 2nd Floor, VIP Road, Opposite Rail Vihar, Zirakpur delivers residential architecture, corporate and hospitality interiors, and turnkey site contracting across Chandigarh Tri-City.",
};

const DATA: DemoLandingData = {
  theme: "stone",
  businessName: "Design Inkline",
  taglineLocation: "VIP Road · Zirakpur · Tri-City",
  navServicesLabel: "Studio",
  navContactLabel: "Consult",
  phoneDisplay: "+91 80544 07060",
  phoneHref: "+918054407060",
  mapsUrl:
    "https://www.google.com/maps/search/?api=1&query=Design+Inkline+SCO+6+VIP+Road+Opposite+Rail+Vihar+Zirakpur+Punjab",
  address:
    "SCO 6, 2nd Floor, VIP Road, Opposite Rail Vihar, Zirakpur, Punjab 140603",
  hoursLabel: "Studio Hours",
  hoursLines: [
    "Monday – Saturday: 9:30 AM – 6:30 PM",
    "Sunday: Closed (Prior appointments recommended)",
  ],
  heroBadge: "4.9 / 5 Rating · Chandigarh Tri-City · Architecture & Interiors",
  heroTitleStart: "Measured Spaces,",
  heroTitleAccent: "Architectural Clarity",
  heroTitleEnd: "Built To Last.",
  heroDescription:
    "Operating from VIP Road in Zirakpur, Design Inkline pairs multi-disciplinary architectural planning with bespoke residential, commercial, and hospitality interiors backed by turnkey site execution across the Chandigarh Tri-City.",
  heroPrimaryCta: "Schedule Studio Consultation",
  metrics: [
    { value: "4.9 / 5", label: "Client Rating" },
    { value: "19+", label: "Verified Reviews" },
    { value: "Turnkey", label: "Design To Build" },
  ],
  snapshotEyebrow: "Practice Scope",
  snapshotTitle: "VIP Road Architecture & Interior Studio",
  snapshotIcon: "ruler",
  snapshotItems: [
    {
      title: "Residential & Villa Architecture",
      meta: "Functional floor plans, facade elevations, and structural coordination",
    },
    {
      title: "Commercial & Corporate Interiors",
      meta: "Productive offices, clinics, retail showrooms, and hospitality spaces",
    },
    {
      title: "2D / 3D Spatial Visualization",
      meta: "Detailed material palettes, lighting schemes, and layout previews",
    },
    {
      title: "Turnkey Contracting & Supervision",
      meta: "Single-point execution from civil site work to bespoke millwork",
    },
  ],
  aboutEyebrow: "About Design Inkline",
  aboutHeading: "Single-Point Architecture And Interior Execution Across Tri-City.",
  aboutParagraphs: [
    "Based at SCO 6 on VIP Road opposite Rail Vihar in Zirakpur, Design Inkline serves homeowners, commercial developers, and business owners across Zirakpur, Chandigarh, Mohali, and Panchkula.",
    "Clients note the studio's responsive communication, attentive listening to functional requirements, and disciplined site execution bridging architectural drawings with finished interiors.",
  ],
  servicesEyebrow: "Capabilities",
  servicesHeading: "From Concept Drawings To Completed Interiors.",
  services: [
    {
      code: "01",
      title: "Residential Architecture",
      description:
        "Custom home planning, independent kothi elevations, daylight optimization, and structural layout design.",
    },
    {
      code: "02",
      title: "Bespoke Home Interiors",
      description:
        "Living spaces, modular kitchens, wardrobes, false ceilings, and custom furniture crafted around daily life.",
    },
    {
      code: "03",
      title: "Corporate & Office Spaces",
      description:
        "Ergonomic workplace layouts, executive cabins, acoustic zones, and brand-aligned reception areas.",
    },
    {
      code: "04",
      title: "Retail & Hospitality Design",
      description:
        "Customer-flow planning and high-impact interior styling for showrooms, clinics, cafes, and boutique hotels.",
    },
    {
      code: "05",
      title: "2D Working & 3D Views",
      description:
        "Comprehensive electrical, plumbing, ceiling, and photorealistic 3D views before site work begins.",
    },
    {
      code: "06",
      title: "Turnkey Site Contracting",
      description:
        "End-to-end vendor coordination, quality checks, and timeline management through final handover.",
    },
  ],
  whyEyebrow: "Why Design Inkline",
  whyHeading: "Rated 4.9 Stars By Tri-City Homeowners And Businesses.",
  differentiators: [
    {
      icon: "compass",
      title: "Requirement-First Planning",
      detail:
        "Every project starts by mapping lifestyle needs, natural light, and budget priorities before styling.",
    },
    {
      icon: "ruler",
      title: "Unified Design & Contracting",
      detail:
        "Architecture, interiors, and site execution stay aligned under one studio, reducing costly handoff gaps.",
    },
    {
      icon: "users",
      title: "Responsive Team Coordination",
      detail:
        "Clients commend Sahil and the Design Inkline team for prompt updates and approachable site consultations.",
    },
    {
      icon: "award",
      title: "Multi-Sector Versatility",
      detail:
        "Proven capability across private residences, clinics, retail outlets, offices, and hospitality venues.",
    },
  ],
  reviewsEyebrow: "Client Reviews",
  reviewsHeading: "Recognized For Professionalism Across Zirakpur & Chandigarh.",
  reviewsBadge: "4.9 Stars · Justdial & 4.8 Stars Magicpin",
  reviews: [
    {
      category: "Client Understanding",
      quote:
        "Reviewers highlight the team's prompt responses and ability to translate exact family and commercial needs into practical designs.",
      source: "Justdial Zirakpur Summary",
    },
    {
      category: "Execution Discipline",
      quote:
        "Appreciated for organized architectural detailing, reliable site supervision, and smooth turnkey project delivery.",
      source: "Tri-City Client Feedback",
    },
    {
      category: "Studio Professionalism",
      quote:
        "Consistently rated 4.8 to 4.9 stars across directories for transparent communication and balanced material choices.",
      source: "Verified Directory Consensus",
    },
  ],
  contactEyebrow: "Discuss Your Project",
  contactHeading: "Meet Design Inkline On VIP Road, Zirakpur.",
  contactDescription:
    "Call +91 80544 07060 (alternate +91 84017 62674) or submit your project brief below to book an office consultation.",
  addressLabel: "Studio Address",
  formSubmitLabel: "Request Design Consultation",
  formServiceOptions: [
    "New Home Architecture & Planning",
    "Full Residential Interior Design",
    "Commercial / Office / Showroom Fit-Out",
    "Turnkey Contracting Inquiry",
  ],
  footerLine:
    "Design Inkline · SCO 6, 2nd Floor, VIP Road, Opposite Rail Vihar, Zirakpur, Punjab",
};

export default function DesignInklinePage() {
  return <DemoLandingPage data={DATA} />;
}
