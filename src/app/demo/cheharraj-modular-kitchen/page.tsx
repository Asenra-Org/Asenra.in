import type { Metadata } from "next";
import {
  DemoLandingPage,
  type DemoLandingData,
} from "@/components/demo/DemoLandingPage";

export const metadata: Metadata = {
  title:
    "Cheharraj Modular Kitchen & Furniture | Custom Kitchens, Wardrobes & Interiors on Waghodia Road, Vadodara",
  description:
    "Cheharraj Modular Kitchen & Furniture at Shreeji Villa Complex behind D-Mart, Waghodia Road, Vadodara specializes in bespoke modular kitchens, wardrobes, wood and aluminium cabinetry, office furniture, and residential interior execution.",
};

const DATA: DemoLandingData = {
  theme: "stone",
  businessName: "Cheharraj Modular Kitchen",
  taglineLocation: "Waghodia Road · Behind D-Mart · Vadodara",
  navServicesLabel: "Solutions",
  navContactLabel: "Consult",
  phoneDisplay: "+91 97278 72162",
  phoneHref: "+919727872162",
  mapsUrl:
    "https://www.google.com/maps/search/?api=1&query=Cheharraj+Modular+Kitchen+and+Furniture+Shreeji+Villa+Complex+Waghodia+Road+Vadodara",
  address:
    "GF-18, Shreeji Villa Complex, Behind D-Mart, Waghodia Road, Vadodara, Gujarat 390025",
  hoursLabel: "Showroom Hours",
  hoursLines: [
    "Monday – Sunday: 9:00 AM – 9:00 PM",
    "Call +91 97278 72162 to book a measurement or showroom visit",
  ],
  heroBadge: "4.8 / 5 Rating · 100+ Customer Reviews · Waghodia Road, Vadodara",
  heroTitleStart: "Bespoke Kitchens,",
  heroTitleAccent: "Tailored Woodwork",
  heroTitleEnd: "Built To Last.",
  heroDescription:
    "Located at Shreeji Villa Complex behind D-Mart on Waghodia Road, Cheharraj Modular Kitchen & Furniture crafts custom modular kitchens, wardrobes, and residential or office furniture engineered in durable wood and aluminium finishes.",
  heroPrimaryCta: "Book A Kitchen Consultation",
  metrics: [
    { value: "4.8 / 5", label: "Client Rating" },
    { value: "100+", label: "Justdial Reviews" },
    { value: "7 Days", label: "Showroom Open" },
  ],
  snapshotEyebrow: "Craftsmanship Scope",
  snapshotTitle: "Waghodia Road Modular Studio",
  snapshotIcon: "ruler",
  snapshotItems: [
    {
      title: "Customized Modular Kitchens",
      meta: "L-shaped, U-shaped, parallel, and island layouts tailored to exact site dimensions",
    },
    {
      title: "Wood & Aluminium Finishes",
      meta: "Moisture-resistant substrates, sleek profiles, and long-wearing hardware",
    },
    {
      title: "Wardrobes & Home Furniture",
      meta: "Floor-to-ceiling sliding wardrobes, TV units, and custom storage cabinetry",
    },
    {
      title: "Office & Interior Execution",
      meta: "Workstations, cabinets, and coordinated residential interior decoration",
    },
  ],
  aboutEyebrow: "About The Studio",
  aboutHeading: "Precision Modular Cabinetry For Vadodara Homes And Workspaces.",
  aboutParagraphs: [
    "Operating from GF-18, Shreeji Villa Complex behind D-Mart on Waghodia Road, Cheharraj Modular Kitchen & Furniture serves homeowners, builders, and offices across East and Central Vadodara with end-to-end cabinetry and interior execution.",
    "Clients value the team's practical space planning, wide selection of durable wood and aluminium finishes, clean site installation, and attentive coordination from initial site measurement through final fitting.",
  ],
  servicesEyebrow: "Our Offerings",
  servicesHeading: "Custom Modular Systems And Interior Furniture Solutions.",
  services: [
    {
      code: "01",
      title: "Bespoke Modular Kitchens",
      description:
        "Ergonomic kitchen layouts engineered around Indian cooking workflows with optimized corner storage, tall units, and chimney integration.",
    },
    {
      code: "02",
      title: "Wood & Aluminium Cabinetry",
      description:
        "Diverse shutter and carcass options spanning marine-grade wood finishes and rust-proof aluminium modular systems.",
    },
    {
      code: "03",
      title: "Custom Wardrobes & Closets",
      description:
        "Hinged and sliding bedroom wardrobes designed with internal organizers, loft storage, and clean laminate or acrylic finishes.",
    },
    {
      code: "04",
      title: "Living Room & TV Units",
      description:
        "Made-to-measure entertainment consoles, crockery units, and wall paneling aligned with your apartment's proportions.",
    },
    {
      code: "05",
      title: "Office & Commercial Furniture",
      description:
        "Functional reception desks, storage credenzas, and workstation cabinetry built for everyday commercial durability.",
    },
    {
      code: "06",
      title: "Interior Design & Decoration",
      description:
        "Coordinated room styling, ceiling and lighting integration, and complete furniture execution for new homes and renovations.",
    },
  ],
  whyEyebrow: "Why Homeowners Choose Us",
  whyHeading: "Rated 4.8 Stars Across 100+ Vadodara Cabinetry Reviews.",
  differentiators: [
    {
      icon: "ruler",
      title: "Site-Measured Precision",
      detail:
        "Every kitchen and wardrobe is planned around your exact floor plan, plumbing points, and daily storage needs.",
    },
    {
      icon: "compass",
      title: "Wood & Aluminium Material Range",
      detail:
        "Choose across durable timber, moisture-resistant boards, and sleek aluminium profiles suited to Indian kitchens.",
    },
    {
      icon: "award",
      title: "Strong Finishing & Build Quality",
      detail:
        "Recognized across Vadodara directories for neat edge-banding, smooth hardware alignment, and sturdy carpentry.",
    },
    {
      icon: "clock",
      title: "Open All 7 Days (9 AM – 9 PM)",
      detail:
        "Visit the Waghodia Road studio any day of the week to inspect material samples and discuss project timelines.",
    },
  ],
  reviewsEyebrow: "Client Feedback",
  reviewsHeading: "Trusted Across Vadodara For Reliable Modular Execution.",
  reviewsBadge: "4.8 Stars · 100+ Verified Justdial & Magicpin Reviews",
  reviews: [
    {
      category: "Modular Kitchen Craft",
      quote:
        "Homeowners commend the practical kitchen layouts, clean finishing, and durable build quality across wood and aluminium builds.",
      source: "Justdial Vadodara Consensus",
    },
    {
      category: "Material & Finish Variety",
      quote:
        "Clients appreciate being able to compare laminates, profiles, and hardware options clearly before fabrication begins.",
      source: "Magicpin & Trade Feedback",
    },
    {
      category: "Professional Execution",
      quote:
        "Reviewers highlight dependable communication, attentive measurement, and neat on-site installation by the fitting team.",
      source: "Verified Vadodara Listings",
    },
  ],
  contactEyebrow: "Start Your Project",
  contactHeading: "Visit Cheharraj Modular Kitchen On Waghodia Road.",
  contactDescription:
    "Call +91 97278 72162 or share your property location and requirements below to schedule a kitchen or wardrobe measurement.",
  addressLabel: "Showroom Address",
  formSubmitLabel: "Request Site Measurement & Quote",
  formServiceOptions: [
    "New Modular Kitchen",
    "Aluminium Modular Kitchen",
    "Custom Wardrobes & Bedroom Units",
    "Complete Home Furniture & Interiors",
    "Office Cabinetry & Workstations",
  ],
  footerLine:
    "Cheharraj Modular Kitchen & Furniture · GF-18, Shreeji Villa Complex, Behind D-Mart, Waghodia Road, Vadodara 390025",
};

export default function CheharrajModularKitchenPage() {
  return <DemoLandingPage data={DATA} />;
}
