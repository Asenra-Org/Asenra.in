import type { Metadata } from "next";
import {
  DemoLandingPage,
  type DemoLandingData,
} from "@/components/demo/DemoLandingPage";

export const metadata: Metadata = {
  title:
    "Cafe UUTOPIA ft. Toddy | Waterfront Art Cafe & Kerala Backwater Dining in Panangad, Kochi",
  description:
    "Cafe UUTOPIA ft. Toddy on Valiyaparambil Road, Panangad, Kochi is an open-air backwater art cafe serving fresh Mandakini coconut toddy, Kudam Kamazhthi Paal Kappa, seafood platters, and fusion plates.",
};

const DATA: DemoLandingData = {
  theme: "botanical",
  businessName: "Cafe UUTOPIA ft. Toddy",
  taglineLocation: "Panangad Backwaters · Ernakulam · Kochi",
  navServicesLabel: "Menu",
  navContactLabel: "Reserve",
  phoneDisplay: "+91 90748 66799",
  phoneHref: "+919074866799",
  instagramHandle: "@uutopianjournal",
  instagramUrl: "https://www.instagram.com/uutopianjournal/",
  mapsUrl:
    "https://www.google.com/maps/search/?api=1&query=Cafe+UUTOPIA+Valiyaparambil+Road+Panangad+Kochi",
  address:
    "Valiyaparambil Road, Near Madavana Junction, Panangad, Ernakulam, Kochi, Kerala 682506",
  hoursLabel: "Dining Hours",
  hoursLines: [
    "Open Daily · Evening Sunset Sessions Recommended",
    "Call ahead for weekend tables & backwater booth reservations",
  ],
  heroBadge: "4.5 / 5 Rating · 2,900+ Reviews · Panangad Waterfront, Kochi",
  heroTitleStart: "Backwater Sunsets,",
  heroTitleAccent: "Art & Rustic Kerala",
  heroTitleEnd: "Dining In Panangad.",
  heroDescription:
    "Set inside a reimagined tile-roofed Kerala house overlooking Vembanad Lake and Chinese fishing nets, Cafe UUTOPIA ft. Toddy pairs vibrant street-art booths with fresh Mandakini toddy, Paal Kappa, and coastal seafood.",
  heroPrimaryCta: "Reserve A Table",
  metrics: [
    { value: "4.5 / 5", label: "Guest Rating" },
    { value: "2,911+", label: "Online Ratings" },
    { value: "Al Fresco", label: "Waterfront Seating" },
  ],
  snapshotEyebrow: "Cafe Highlights",
  snapshotTitle: "Art Cafe & Coastal Kitchen",
  snapshotIcon: "utensils",
  snapshotItems: [
    {
      title: "Fresh Mandakini Selections",
      meta: "Natural coconut toddy served classic alongside Kanthari & Grape infusions",
    },
    {
      title: "Kudam Kamazhthi & Coastal Plates",
      meta: "Signature Paal Kappa, Panchendhriya Kalanchi seafood platters & Chakna",
    },
    {
      title: "Open-Air Murals & Backwater Views",
      meta: "Wall-less dining booths facing palm-lined waters & fishing nets",
    },
    {
      title: "Pet-Friendly Sunset Hangout",
      meta: "Relaxed Panangad waterfront atmosphere near Madavana Junction",
    },
  ],
  aboutEyebrow: "The UUTOPIA Experience",
  aboutHeading: "Where Kerala Toddy-Shop Heritage Meets Open-Air Art.",
  aboutParagraphs: [
    "Tucked along Valiyaparambil Road in Panangad near Vyttila and Madavana Junction, Cafe UUTOPIA transforms a traditional Kerala tile-roofed residence into an expressive open-air dining destination framed by hand-painted murals and lakeside breezes.",
    "Created for unhurried sunsets, conversations, and coastal flavor, the kitchen celebrates classic Kerala backwater staples alongside playful fusion plates—welcoming groups, couples, and pets to unwind beside Vembanad Lake.",
  ],
  servicesEyebrow: "Signature Menu & Dining",
  servicesHeading: "Crafted Around Backwater Flavors & Evening Gatherings.",
  services: [
    {
      code: "01",
      title: "Mandakini & Flavored Infusions",
      description:
        "Fresh natural coconut toddy served chilled in traditional style alongside house-crafted Kanthari chilli and Grape variants.",
    },
    {
      code: "02",
      title: "Kudam Kamazhthi (Paal Kappa)",
      description:
        "Slow-simmered creamy Paal Kappa paired with rich spicy coastal fish and meat curries presented in signature earthen style.",
    },
    {
      code: "03",
      title: "Panchendhriya Kalanchi Seafood",
      description:
        "Generous coastal seafood platters seasoned with Kerala black pepper, shallots, curry leaves, and roasted spices.",
    },
    {
      code: "04",
      title: "Noolkett Chicken & Ribs Dhakashi",
      description:
        "Crowd-favorite fusion starters including Noolkett Chicken, spicy beef Chakna mix, and slow-glazed Ribs Dhakashi.",
    },
    {
      code: "05",
      title: "Waterfront Sunset Booths",
      description:
        "Intimate wall-less dining nooks opening directly onto palm-fringed Panangad backwaters and Chinese fishing nets.",
    },
    {
      code: "06",
      title: "Pet-Friendly Group Dining",
      description:
        "Spacious open-air courtyard layout ideal for evening dates, creative meetups, birthday dinners, and pet-friendly outings.",
    },
  ],
  whyEyebrow: "Why Guests Love Cafe UUTOPIA",
  whyHeading: "One Of Kochi's Most Talked-About Backwater Spots.",
  differentiators: [
    {
      icon: "leaf",
      title: "Scenic Vembanad Backwater Backdrop",
      detail:
        "Unobstructed sunset views over calm Panangad waters make late afternoons and evenings unforgettable.",
    },
    {
      icon: "sparkles",
      title: "Expressive Street-Art Architecture",
      detail:
        "Converted traditional tiled structure adorned with murals, rustic seating, and open-air dining booths.",
    },
    {
      icon: "utensils",
      title: "Authentic Kerala + Fusion Kitchen",
      detail:
        "Celebrated across Kochi for Paal Kappa, seafood platters, Mandakini varieties, and bold local spices.",
    },
    {
      icon: "users",
      title: "4.5-Star Rating Across 2,900+ Reviews",
      detail:
        "Backed by 2,911+ online ratings across Magicpin, Google, and Justdial from Kochi locals and travelers.",
    },
  ],
  reviewsEyebrow: "Guest Reviews",
  reviewsHeading: "2,900+ Ratings Across Kochi Dining Platforms.",
  reviewsBadge: "4.5 Stars · Magicpin & Google",
  reviews: [
    {
      category: "Backwater Ambiance & Sunset Views",
      quote:
        "Guests consistently rave about the serene Panangad waterfront setting, street-art murals, and breezy pet-friendly atmosphere.",
      source: "Google & Justdial Summary",
    },
    {
      category: "Paal Kappa & Seafood Favorites",
      quote:
        "Diners frequently recommend arriving just before sunset for Kudam Kamazhthi Paal Kappa, seafood platters, and Mandakini.",
      source: "Kochi Food Community Feedback",
    },
    {
      category: "4.5 Stars · 2,911+ Online Ratings",
      quote:
        "Rated 4.5 out of 5 across 2,911+ ratings as one of Ernakulam's standout experiential waterfront art cafes.",
      source: "Verified Directory Benchmark",
    },
  ],
  contactEyebrow: "Plan Your Visit",
  contactHeading: "Book A Sunset Table At Cafe UUTOPIA, Panangad.",
  contactDescription:
    "Because evening and weekend booths fill up quickly before sunset, call ahead or send a table inquiry to coordinate group seating and directions.",
  addressLabel: "Cafe Location",
  formSubmitLabel: "Request Table Booking",
  formServiceOptions: [
    "Sunset Waterfront Table",
    "Group & Birthday Gathering",
    "Seafood & Paal Kappa Dining",
    "Pet-Friendly Courtyard Seating",
  ],
  footerLine:
    "Cafe UUTOPIA ft. Toddy · Valiyaparambil Road, Panangad, Kochi",
};

export default function CafeUutopiaPage() {
  return <DemoLandingPage data={DATA} />;
}
