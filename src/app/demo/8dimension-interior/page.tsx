import type { Metadata } from "next";
import {
  DemoLandingPage,
  type DemoLandingData,
} from "@/components/demo/DemoLandingPage";

export const metadata: Metadata = {
  title:
    "8Dimension Interior Design | Residential, Commercial & 3D Interior Studio in Indore",
  description:
    "8Dimension Interior Design on MR 10 Road, Sheetal Nagar, Indore has delivered residential interiors, office spaces, retail showrooms, modular kitchens, and 3D visualization since 2013.",
};

const DATA: DemoLandingData = {
  theme: "stone",
  businessName: "8Dimension Interior Design",
  taglineLocation: "MR 10 Road · Sheetal Nagar · Indore · Est. 2013",
  navServicesLabel: "Services",
  navContactLabel: "Consult",
  phoneDisplay: "+91 94258 68531",
  phoneHref: "+919425868531",
  mapsUrl:
    "https://www.google.com/maps/search/?api=1&query=8Dimension+Interior+Design+MR+10+Road+Sheetal+Nagar+Indore",
  address:
    "87/88, Service Road, MR 10 Road (Near Apollo Premier & Ramdev Marvel), Sector B, Sheetal Nagar, Indore, Madhya Pradesh 452010",
  hoursLabel: "Studio Hours",
  hoursLines: [
    "Monday – Saturday: 9:00 AM – 8:00 PM",
    "Sunday: Closed (Prior site visits by appointment)",
  ],
  heroBadge: "4.8 / 5 Rating · 338+ Ratings · Established 2013 in Indore",
  heroTitleStart: "Architectural Interiors",
  heroTitleAccent: "Tailored In 3D",
  heroTitleEnd: "& Built To Endure.",
  heroDescription:
    "Serving Indore since 2013 from MR 10 Road near Apollo Premier, 8Dimension Interior Design crafts bespoke residential homes, corporate offices, jewelry showrooms, modular kitchens, and precision woodwork.",
  heroPrimaryCta: "Schedule Site Consultation",
  metrics: [
    { value: "4.8 / 5", label: "Client Rating" },
    { value: "338+", label: "Verified Ratings" },
    { value: "Est. 2013", label: "Indore Studio" },
  ],
  snapshotEyebrow: "Studio Snapshot",
  snapshotTitle: "Residential & Commercial Design",
  snapshotIcon: "compass",
  snapshotItems: [
    {
      title: "Over A Decade Of Execution (Est. 2013)",
      meta: "Proven residential, retail, and corporate turnkey experience in Indore",
    },
    {
      title: "3D Interior Visualization First",
      meta: "Detailed 3D concepts, material palettes & spatial layouts before site work",
    },
    {
      title: "Homes, Offices & Jewelry Showrooms",
      meta: "Living rooms, bedrooms, modular kitchens, offices & retail stores",
    },
    {
      title: "MR 10 Road Studio Location",
      meta: "Near Apollo Premier & Ramdev Marvel, Sector B, Sheetal Nagar",
    },
  ],
  aboutEyebrow: "About The Studio",
  aboutHeading: "Space-Smart Design & Craftsmanship Across Indore Since 2013.",
  aboutParagraphs: [
    "Operating from MR 10 Road in Sheetal Nagar near Apollo Premier, 8Dimension Interior Design brings more than a decade of practical spatial planning and turnkey execution to apartments, bungalows, corporate cabins, and high-visibility retail showrooms.",
    "Every commission begins with thoughtful layout optimization and 3D design clarity—aligning modular kitchens, false ceilings, lighting, custom woodwork, and wall paneling seamlessly with each client's aesthetic and budget.",
  ],
  servicesEyebrow: "Design & Execution Capabilities",
  servicesHeading: "Complete Interior Architecture From Concept To Handover.",
  services: [
    {
      code: "01",
      title: "Turnkey Home & Bungalow Interiors",
      description:
        "Cohesive interior design for living rooms, master bedrooms, dining areas, and dedicated puja rooms customized to family routines.",
    },
    {
      code: "02",
      title: "Corporate Offices & Workspaces",
      description:
        "Executive cabins, acoustic workstations, reception lounges, and efficient commercial floor plans built for daily productivity.",
    },
    {
      code: "03",
      title: "Retail & Jewelry Showroom Design",
      description:
        "High-impact commercial display lighting, glass showcases, and brand-aligned customer walkthroughs for specialty retail stores.",
    },
    {
      code: "04",
      title: "Photorealistic 3D Visualization",
      description:
        "Comprehensive 3D renders and elevation drawings allowing you to refine finishes, textures, and furniture proportions upfront.",
    },
    {
      code: "05",
      title: "Modular Kitchens & Wardrobes",
      description:
        "Ergonomic modular kitchen cabinetry, tall pantry units, and sliding wardrobe systems engineered for smooth everyday storage.",
    },
    {
      code: "06",
      title: "False Ceiling, Paneling & Woodwork",
      description:
        "Precision POP ceilings, cove lighting integration, decorative wall art, and custom site carpentry supervised end to end.",
    },
  ],
  whyEyebrow: "Why Choose 8Dimension",
  whyHeading: "Trusted Across Indore For Spatial Clarity & Finish Quality.",
  differentiators: [
    {
      icon: "ruler",
      title: "Creative Spatial Utilization",
      detail:
        "Clients consistently highlight intelligent layout planning that maximizes storage, daylight, and comfortable movement.",
    },
    {
      icon: "grid",
      title: "Residential + Commercial Versatility",
      detail:
        "Equally experienced in warm family apartments, executive offices, and detailed jewelry showroom interiors.",
    },
    {
      icon: "compass",
      title: "End-To-End Design Supervision",
      detail:
        "Seamless transition from 3D architectural visualization to false ceilings, electrical layouts, and custom carpentry.",
    },
    {
      icon: "award",
      title: "4.8-Star Rating Across 338+ Ratings",
      detail:
        "Recognized with a 4.8 out of 5 rating across Justdial and Magicpin for reliability, craftsmanship, and professional conduct.",
    },
  ],
  reviewsEyebrow: "Client Testimonials",
  reviewsHeading: "4.8 Stars Across 338+ Indore Client Ratings.",
  reviewsBadge: "Verified Justdial & Magicpin Rating",
  reviews: [
    {
      category: "Creative Spatial Design",
      quote:
        "Homeowners praise 8Dimension Interior Design for thoughtful room layouts, clean lighting balance, and practical modular storage.",
      source: "Justdial & Magicpin Summary",
    },
    {
      category: "Detailed Execution & Woodwork",
      quote:
        "Clients across Vijay Nagar and MR 10 highlight crisp finishing, dependable supervision, and faithful translation from 3D visuals.",
      source: "Indore Client Feedback",
    },
    {
      category: "4.8 Stars · 338+ Local Ratings",
      quote:
        "Maintains a 4.8 out of 5 rating across 338+ ratings backed by over a decade of residential and showroom projects in Indore.",
      source: "Verified Directory Benchmark",
    },
  ],
  contactEyebrow: "Start Your Project",
  contactHeading: "Consult 8Dimension Interior Design On MR 10 Road, Indore.",
  contactDescription:
    "Call our studio directly or request a callback to discuss residential interiors, modular kitchens, office fit-outs, or commercial showroom design.",
  addressLabel: "Design Studio",
  formSubmitLabel: "Request Design Consultation",
  formServiceOptions: [
    "Full Home / Apartment Interior",
    "Modular Kitchen & Wardrobes",
    "Office & Commercial Fit-Out",
    "Retail / Jewelry Showroom Design",
    "3D Design & False Ceiling Work",
  ],
  footerLine:
    "8Dimension Interior Design · MR 10 Road, Sheetal Nagar, Indore · Est. 2013",
};

export default function EightDimensionInteriorPage() {
  return <DemoLandingPage data={DATA} />;
}
