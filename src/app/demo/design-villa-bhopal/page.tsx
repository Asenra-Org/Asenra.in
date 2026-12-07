import type { Metadata } from "next";
import {
  DemoLandingPage,
  type DemoLandingData,
} from "@/components/demo/DemoLandingPage";

export const metadata: Metadata = {
  title:
    "Design Villa | Interior Design, Exterior Elevation & Custom Carpentry in Malviya Nagar, Bhopal",
  description:
    "Design Villa at Kashif Complex, Raj Bhavan Road, Malviya Nagar, Bhopal delivers residential and commercial interior design, 3D front elevations, floor planning, and bespoke carpentry.",
};

const DATA: DemoLandingData = {
  theme: "stone",
  businessName: "Design Villa",
  taglineLocation: "Raj Bhavan Road · Malviya Nagar · Bhopal",
  navServicesLabel: "Services",
  navContactLabel: "Consult",
  phoneDisplay: "+91 84013 91039",
  phoneHref: "+918401391039",
  email: "designvilla501@gmail.com",
  mapsUrl:
    "https://www.google.com/maps/search/?api=1&query=Design+Villa+Kashif+Complex+Raj+Bhavan+Road+Malviya+Nagar+Bhopal",
  address:
    "Kashif Complex, Raj Bhavan Road, Malviya Nagar, Bhopal, Madhya Pradesh 462003",
  hoursLabel: "Studio Hours",
  hoursLines: [
    "Monday – Sunday: 10:00 AM – 8:00 PM",
    "Alternate Phone: +91 97132 25446",
  ],
  heroBadge: "4.7 / 5 Rating · 60+ Reviews · Malviya Nagar, Bhopal",
  heroTitleStart: "Architectural",
  heroTitleAccent: "Interiors & Front",
  heroTitleEnd: "Elevations In Bhopal.",
  heroDescription:
    "Based at Kashif Complex on Raj Bhavan Road, Design Villa integrates floor planning, 3D exterior elevations, full home interiors, and custom carpentry craftsmanship under one studio roof.",
  heroPrimaryCta: "Book Site Consultation",
  metrics: [
    { value: "4.7 / 5", label: "Client Rating" },
    { value: "60+", label: "Client Reviews" },
    { value: "7 Days", label: "Open Weekly" },
  ],
  snapshotEyebrow: "Studio Capabilities",
  snapshotTitle: "Interior, Exterior & Carpentry",
  snapshotIcon: "ruler",
  snapshotItems: [
    {
      title: "3D Front Elevations & Exterior Design",
      meta: "Modern residential facades, cladding & street-facing detailing",
    },
    {
      title: "Floor Planning & Architectural Drawings",
      meta: "Space-optimized layouts tailored to Bhopal plot dimensions",
    },
    {
      title: "Bespoke Furniture & Carpentry Works",
      meta: "Custom wardrobes, modular kitchens, TV consoles & woodwork",
    },
    {
      title: "Direct Central Bhopal Studio",
      meta: "Open daily 10:00 AM – 8:00 PM near Raj Bhavan in Malviya Nagar",
    },
  ],
  aboutEyebrow: "About Design Villa",
  aboutHeading: "Seamless Coordination From Architectural Drawing To Final Woodwork.",
  aboutParagraphs: [
    "Operating from Kashif Complex near Raj Bhavan in Malviya Nagar, Design Villa bridges the gap between architectural planning and hands-on interior execution for homeowners and commercial property owners across Bhopal.",
    "Rather than handing off disconnected drawings, the studio pairs 3D visualization and structural floor planning with skilled carpentry and custom furniture fabrication so what is designed on screen gets built accurately on site.",
  ],
  servicesEyebrow: "Design & Build Scope",
  servicesHeading: "End-To-End Planning, Interiors, Exteriors & Custom Furniture.",
  services: [
    {
      code: "01",
      title: "Residential Interior Design",
      description:
        "Complete interior styling for living rooms, bedrooms, dining spaces, and foyers balanced for natural light, storage, and durability.",
    },
    {
      code: "02",
      title: "3D Front Elevations & Exteriors",
      description:
        "Distinctive architectural facades, exterior material palettes, balcony treatments, and lighting concepts for new builds and renovations.",
    },
    {
      code: "03",
      title: "Home Planning & Floor Layouts",
      description:
        "Practical 2D architectural drawings and circulation plans engineered around family routines, ventilation, and site constraints.",
    },
    {
      code: "04",
      title: "Custom Carpentry & Woodwork",
      description:
        "Precision on-site carpentry for wardrobes, storage walls, paneling, doors, and bespoke hardwood or veneer furniture pieces.",
    },
    {
      code: "05",
      title: "Modular Kitchens & Wardrobes",
      description:
        "Ergonomic kitchen layouts, hardware fittings, and moisture-resistant cabinetry built for daily Indian cooking.",
    },
    {
      code: "06",
      title: "Commercial & Office Decor",
      description:
        "Functional reception areas, workspaces, and retail interiors designed to reflect brand professionalism.",
    },
  ],
  whyEyebrow: "Why Clients Choose Design Villa",
  whyHeading: "Integrated Design Thinking With Reliable On-Site Execution.",
  differentiators: [
    {
      icon: "compass",
      title: "Both Interior & Exterior Expertise",
      detail:
        "One cohesive visual language across your building facade, floor plan, and interior rooms.",
    },
    {
      icon: "ruler",
      title: "In-House Carpentry Craftsmanship",
      detail:
        "Direct control over furniture joinery, finishes, and timelines without fragmented contractor handoffs.",
    },
    {
      icon: "award",
      title: "4.7-Star Reputation In Bhopal",
      detail:
        "Backed by 60+ client reviews across Justdial and listed on Make My House for planning and 3D elevation services.",
    },
    {
      icon: "clock",
      title: "Accessible 7 Days A Week",
      detail:
        "Studio consultations available daily from 10:00 AM to 8:00 PM at Malviya Nagar, plus direct email support.",
    },
  ],
  reviewsEyebrow: "Client Reviews",
  reviewsHeading: "Trusted Across Malviya Nagar, Arera Colony & Bhopal.",
  reviewsBadge: "4.7 Stars · 60+ Reviews",
  reviews: [
    {
      category: "Exterior & Interior Execution",
      quote:
        "Clients commend Design Villa for combining architectural elevation planning with dependable interior finishing and carpentry.",
      source: "Justdial & Make My House Summary",
    },
    {
      category: "Custom Furniture & Detailing",
      quote:
        "Homeowners value the practical floor plans, neat woodwork finishes, and clear project communication from concept to handover.",
      source: "Bhopal Client Feedback",
    },
    {
      category: "4.7 Stars · 60+ Verified Reviews",
      quote:
        "Rated 4.7 out of 5 on Justdial for residential interiors, exterior elevations, and custom carpentry services.",
      source: "Verified Directory Benchmark",
    },
  ],
  contactEyebrow: "Start Your Project",
  contactHeading: "Discuss Your Home Or Commercial Space With Design Villa.",
  contactDescription:
    "Call, email designvilla501@gmail.com, or request a studio appointment at Kashif Complex, Malviya Nagar to review floor plans and 3D concepts.",
  addressLabel: "Studio Address",
  formSubmitLabel: "Request Design Consultation",
  formServiceOptions: [
    "Full Home Interior Design",
    "3D Front Elevation & Exterior",
    "Floor Plan & Architectural Drawing",
    "Custom Carpentry & Modular Kitchen",
  ],
  footerLine:
    "Design Villa · Kashif Complex, Raj Bhavan Road, Malviya Nagar, Bhopal",
};

export default function DesignVillaBhopalPage() {
  return <DemoLandingPage data={DATA} />;
}
