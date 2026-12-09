import type { Metadata } from "next";
import {
  DemoLandingPage,
  type DemoLandingData,
} from "@/components/demo/DemoLandingPage";

export const metadata: Metadata = {
  title:
    "Trikha Interiors | Residential & Commercial Interior Design in Ahmedabad",
  description:
    "Trikha Interiors near Sangath Mall, Acher, Ahmedabad delivers end-to-end residential and commercial interior design, custom woodwork, false ceilings, space planning, and turnkey execution.",
};

const DATA: DemoLandingData = {
  theme: "stone",
  businessName: "Trikha Interiors",
  taglineLocation: "Acher · Sangath Mall · Ahmedabad",
  navServicesLabel: "Services",
  navContactLabel: "Consult",
  phoneDisplay: "+91 94299 04169",
  phoneHref: "+919429904169",
  mapsUrl:
    "https://www.google.com/maps/search/?api=1&query=Trikha+Interiors+Sangath+IPL+Diamond+Tower+Acher+Ahmedabad",
  address:
    "703, Sangath IPL Diamond Tower, Parvati Nagar, Acher, Near Sangath Mall, Ahmedabad, Gujarat 380005",
  hoursLabel: "Studio Consultations",
  hoursLines: [
    "Monday – Saturday: 10:00 AM – 7:30 PM",
    "Site Visits by Prior Appointment",
  ],
  heroBadge: "5.0 / 5 Rating · 135+ Combined Reviews · Ahmedabad",
  heroTitleStart: "Tailored Spaces,",
  heroTitleAccent: "Turnkey Craft",
  heroTitleEnd: "Across Ahmedabad.",
  heroDescription:
    "Operating from Sangath IPL Diamond Tower near Sangath Mall, Trikha Interiors pairs thoughtful residential and commercial space planning with precision woodwork, custom wardrobes, ceiling detailing, and deadline-driven site execution.",
  heroPrimaryCta: "Book Design Consultation",
  metrics: [
    { value: "5.0 / 5", label: "Justdial Rating" },
    { value: "135+", label: "Total Reviews" },
    { value: "Turnkey", label: "Design To Handover" },
  ],
  snapshotEyebrow: "Studio Scope",
  snapshotTitle: "Acher & Shahibaug Design Practice",
  snapshotIcon: "ruler",
  snapshotItems: [
    {
      title: "Residential Bungalows & Apartments",
      meta: "Living rooms, master bedrooms, kids' suites, and modular kitchens",
    },
    {
      title: "Commercial, Office & Hospitality Spaces",
      meta: "Functional layouts for corporate offices, retail stores, and restaurants",
    },
    {
      title: "Custom Woodwork & False Ceilings",
      meta: "Neat joinery, wardrobes, wall paneling, and layered lighting plans",
    },
    {
      title: "Budget-Aligned Turnkey Execution",
      meta: "Client-first aesthetic listening with transparent material curation",
    },
  ],
  aboutEyebrow: "About The Studio",
  aboutHeading: "Listening First, Then Executing Every Millimeter With Care.",
  aboutParagraphs: [
    "From apartments and bungalows in Shahibaug and Chandkheda to commercial venues across Ahmedabad, Trikha Interiors approaches each project around how clients genuinely live and work inside their space.",
    "Homeowners repeatedly highlight our willingness to understand personal tastes without imposing cookie-cutter templates, backed by neat carpentry finishing, disciplined project budgets, and punctual handover timelines.",
  ],
  servicesEyebrow: "Design Capabilities",
  servicesHeading: "Complete Interior Architecture From Concept Drawings To Finish.",
  services: [
    {
      code: "01",
      title: "Full-Home Residential Interiors",
      description:
        "End-to-end design and execution for 2BHK/3BHK/4BHK apartments, duplexes, and independent bungalows.",
    },
    {
      code: "02",
      title: "Custom Bedroom & Wardrobe Joinery",
      description:
        "Precision carpentry for walk-in closets, storage beds, study units, and themed kids' rooms built for daily durability.",
    },
    {
      code: "03",
      title: "Space Planning & 2D/3D Layouts",
      description:
        "Circulation optimization, furniture placement, and visual elevation planning before site work begins.",
    },
    {
      code: "04",
      title: "False Ceilings & Lighting Design",
      description:
        "Clean POP/gypsum ceiling profiles integrated with cove lighting, task illumination, and acoustic balance.",
    },
    {
      code: "05",
      title: "Commercial, Retail & Cafe Interiors",
      description:
        "Brand-aligned office workspaces, showrooms, and restaurant dining rooms engineered for footfall and comfort.",
    },
    {
      code: "06",
      title: "Material Sourcing & Turnkey Supervision",
      description:
        "Curated laminates, veneers, stone, hardware, and full contractor coordination through final handover.",
    },
  ],
  whyEyebrow: "Why Clients Choose Us",
  whyHeading: "5.0-Star Reputation Built On Listening And Neat Execution.",
  differentiators: [
    {
      icon: "compass",
      title: "Client-Led Aesthetics",
      detail:
        "Clients commend our ability to grasp their exact vision and lifestyle rather than forcing repetitive templates.",
    },
    {
      icon: "ruler",
      title: "Clean Woodwork & Detailing",
      detail:
        "Strict attention to edge finishes, hardware alignment, and ceiling proportions across every room.",
    },
    {
      icon: "clipboard",
      title: "Budget-Conscious Planning",
      detail:
        "Structured material options help families achieve a refined look without unexpected cost overruns.",
    },
    {
      icon: "clock",
      title: "Timeline Commitment",
      detail:
        "Coordinated site scheduling keeps civil, electrical, false ceiling, and carpentry teams moving on track.",
    },
  ],
  reviewsEyebrow: "Client Testimonials",
  reviewsHeading: "5.0 Out Of 5 Across 113+ Justdial & 22+ Magicpin Ratings.",
  reviewsBadge: "5.0 Stars · Justdial & Magicpin",
  reviews: [
    {
      category: "Personalized Design Approach",
      quote:
        "Clients praise their professionalism, attention to detail, and ability to understand exact aesthetic preferences without pushing unwanted styles.",
      source: "Justdial Ahmedabad Summary",
    },
    {
      category: "Woodwork & Execution",
      quote:
        "Reviews highlight neat custom furniture execution, clean bedroom and ceiling layouts, and reliable on-site coordination.",
      source: "Ahmedabad Homeowner Feedback",
    },
    {
      category: "Timelines & Budget Discipline",
      quote:
        "Consistently rated 5.0 stars across 135+ combined listings for transparent budget management and timely project handover.",
      source: "Verified Directory Consensus",
    },
  ],
  contactEyebrow: "Start Your Project",
  contactHeading: "Discuss Your Home Or Commercial Space In Ahmedabad.",
  contactDescription:
    "Call +91 94299 04169 or share your property size and timeline below to schedule an initial design walkthrough.",
  addressLabel: "Studio Address",
  formSubmitLabel: "Request Design Consultation",
  formServiceOptions: [
    "Full Apartment / Bungalow Interiors",
    "Bedroom, Kitchen & Custom Woodwork",
    "Office, Retail or Restaurant Design",
    "Renovation & Turnkey Execution",
  ],
  footerLine:
    "Trikha Interiors · 703, Sangath IPL Diamond Tower, Acher, Near Sangath Mall, Ahmedabad",
};

export default function TrikhaInteriorsPage() {
  return <DemoLandingPage data={DATA} />;
}
