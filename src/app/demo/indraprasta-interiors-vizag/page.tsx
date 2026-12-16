import type { Metadata } from "next";
import {
  DemoLandingPage,
  type DemoLandingData,
} from "@/components/demo/DemoLandingPage";

export const metadata: Metadata = {
  title:
    "Indraprasta Interiors & Furniture | Modular Kitchens & Custom Woodwork in Visakhapatnam",
  description:
    "Indraprasta Interiors & Furniture in IDA Auto Nagar, Gajuwaka, Visakhapatnam delivers modular kitchens, custom wardrobes, TV units, and factory-direct home and office furniture.",
};

const DATA: DemoLandingData = {
  theme: "stone",
  businessName: "Indraprasta Interiors",
  taglineLocation: "Auto Nagar · Gajuwaka · Visakhapatnam",
  navServicesLabel: "Services",
  navContactLabel: "Consult",
  phoneDisplay: "+91 70414 54172",
  phoneHref: "+917041454172",
  email: "kalyaniinteriorsvizag@gmail.com",
  mapsUrl:
    "https://www.google.com/maps/search/?api=1&query=Indraprasta+Interiors+and+Furniture+IDA+Auto+Nagar+Gajuwaka+Visakhapatnam",
  address:
    "MIG-C, B-Block, Old SRMT Line, IDA, Auto Nagar Road, Chinagantyada, Gajuwaka, Visakhapatnam, Andhra Pradesh 530026",
  hoursLabel: "Workshop & Studio Hours",
  hoursLines: [
    "Monday – Saturday: 09:00 AM – 08:00 PM",
    "Alternate Line: +91 96661 89966 (Sunday: Closed)",
  ],
  heroBadge: "4.9 Rated · Factory-Direct Custom Interiors · Visakhapatnam",
  heroTitleStart: "Bespoke",
  heroTitleAccent: "Interiors & Custom",
  heroTitleEnd: "Furniture in Vizag.",
  heroDescription:
    "Operating directly from IDA Auto Nagar in Gajuwaka, Indraprasta Interiors & Furniture designs and manufactures modular kitchens, bedroom wardrobes, TV units, and commercial office furniture crafted for homes and businesses across Visakhapatnam.",
  heroPrimaryCta: "Request Site Measurement",
  metrics: [
    { value: "4.9 / 5", label: "Client Rating" },
    { value: "Factory Direct", label: "In-House Woodwork" },
    { value: "Vizag Wide", label: "Home & Office Projects" },
  ],
  snapshotEyebrow: "Studio Capabilities",
  snapshotTitle: "Auto Nagar · Visakhapatnam",
  snapshotIcon: "ruler",
  snapshotItems: [
    {
      title: "Modular Kitchen Execution",
      meta: "Ergonomic layouts, durable cabinetry, hardware fittings, and kitchen renovations",
    },
    {
      title: "Custom Wardrobes & TV Units",
      meta: "Made-to-measure bedroom cupboards, loft storage, and living room wall units",
    },
    {
      title: "Factory-Direct Home Furniture",
      meta: "Custom sofa sets, beds, and wooden pieces built in our Auto Nagar workshop",
    },
    {
      title: "Commercial & Office Fit-Outs",
      meta: "Workstations, executive cabins, and retail interior execution across Vizag",
    },
  ],
  aboutEyebrow: "About Our Workshop",
  aboutHeading: "Direct Manufacturing Craftsmanship Paired With Practical Space Planning.",
  aboutParagraphs: [
    "Located along the Old SRMT Line in IDA Auto Nagar, Gajuwaka, Indraprasta Interiors & Furniture bridges interior layout planning with direct in-house furniture manufacturing for homeowners, apartments, and commercial offices across Visakhapatnam.",
    "By fabricating custom woodwork, modular cabinetry, and solid furniture directly at our Auto Nagar workshop, clients get tailored dimensions, transparent material quality, and dependable post-installation support without middleman markups.",
  ],
  servicesEyebrow: "Interior & Furniture Scope",
  servicesHeading: "End-To-End Residential Woodwork, Kitchens, And Commercial Fit-Outs.",
  services: [
    {
      code: "01",
      title: "Modular Kitchens",
      description:
        "Custom L-shaped, U-shaped, and parallel modular kitchens built with moisture-resistant boards and smooth hardware.",
    },
    {
      code: "02",
      title: "Cupboards & Wardrobes",
      description:
        "Sliding and hinged bedroom wardrobes, dressing storage, and floor-to-ceiling loft cabinetry.",
    },
    {
      code: "03",
      title: "Living Room & TV Units",
      description:
        "Clean-lined entertainment consoles, display shelving, and custom storage tailored to apartment living rooms.",
    },
    {
      code: "04",
      title: "Custom Home Furniture",
      description:
        "Workshop-crafted sofa sets, upholstered beds, dining tables, and bespoke wooden furniture pieces.",
    },
    {
      code: "05",
      title: "Office Workstations & Cabins",
      description:
        "Modular office desks, reception counters, storage credenzas, and commercial cabin interiors.",
    },
    {
      code: "06",
      title: "Complete Apartment Execution",
      description:
        "Turnkey interior coordination covering site measurement, woodwork fabrication, and on-site installation.",
    },
  ],
  whyEyebrow: "Why Clients Choose Us",
  whyHeading: "Rated 4.9 Stars For Woodwork Quality And Timely Delivery.",
  differentiators: [
    {
      icon: "grid",
      title: "Factory-Direct Auto Nagar Workshop",
      detail:
        "Clients can source custom furniture and modular cabinetry directly from our Gajuwaka manufacturing setup.",
    },
    {
      icon: "ruler",
      title: "Precision Site Measurements",
      detail:
        "Every cupboard, kitchen module, and TV unit is built to exact room dimensions for clean alignment.",
    },
    {
      icon: "shield",
      title: "Residential & Commercial Versatility",
      detail:
        "Proven execution across 2BHK/3BHK flats, independent houses, retail shops, and corporate offices.",
    },
    {
      icon: "clock",
      title: "Prompt Project Coordination",
      detail:
        "Clients consistently note responsive communication and disciplined turnaround from design to handover.",
    },
  ],
  reviewsEyebrow: "Client Feedback",
  reviewsHeading: "Trusted Across Visakhapatnam For Woodwork And Custom Interiors.",
  reviewsBadge: "4.9 / 5 Rating · 14+ Verified Reviews",
  reviews: [
    {
      category: "Custom Cupboards & Kitchens",
      quote:
        "Clients highlight neat finishing across bedroom wardrobes, TV units, and modular kitchen installations.",
      source: "Justdial Visakhapatnam Reviews",
    },
    {
      category: "Factory-Direct Value",
      quote:
        "Homeowners appreciate ordering custom-sized sofas and wooden furniture directly from the Auto Nagar unit.",
      source: "Local Vizag Client Feedback",
    },
    {
      category: "Prompt Service",
      quote:
        "Reviewers praise responsive coordination and reliable on-site execution across Gajuwaka and Vizag.",
      source: "Magicpin & Directory Consensus",
    },
  ],
  contactEyebrow: "Plan Your Space",
  contactHeading: "Consult Indraprasta Interiors & Furniture In Visakhapatnam.",
  contactDescription:
    "Call +91 70414 54172 or +91 96661 89966, email kalyaniinteriorsvizag@gmail.com, or request a site measurement below.",
  addressLabel: "Workshop & Office Address",
  formSubmitLabel: "Request Interior Consultation",
  formServiceOptions: [
    "Full Home / Apartment Interiors",
    "Modular Kitchen Design & Fabrication",
    "Custom Wardrobes & TV Unit Work",
    "Factory-Direct Home Furniture",
    "Office & Commercial Interior Fit-Out",
  ],
  footerLine:
    "Indraprasta Interiors & Furniture · MIG-C, B-Block, Old SRMT Line, IDA Auto Nagar, Gajuwaka, Visakhapatnam 530026",
};

export default function IndraprastaInteriorsVizagPage() {
  return <DemoLandingPage data={DATA} />;
}
