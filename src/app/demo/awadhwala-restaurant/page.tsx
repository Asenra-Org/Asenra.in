import type { Metadata } from "next";
import {
  DemoLandingPage,
  type DemoLandingData,
} from "@/components/demo/DemoLandingPage";

export const metadata: Metadata = {
  title:
    "Awadhwala Restaurant | Pure Veg Awadhi, North Indian & Family Dining in Aliganj, Lucknow",
  description:
    "Awadhwala Restaurant at Ridhya Plaza, B-1/16, Sector A, Aliganj near Kapoorthala, Lucknow serves pure vegetarian Awadhi delicacies, North Indian gravies, aromatic biryanis, Chinese starters, and family dining.",
};

const DATA: DemoLandingData = {
  theme: "botanical",
  businessName: "Awadhwala Restaurant",
  taglineLocation: "Aliganj · Kapoorthala · Lucknow",
  navServicesLabel: "Menu",
  navContactLabel: "Reserve",
  phoneDisplay: "+91 63079 60988",
  phoneHref: "+916307960988",
  mapsUrl:
    "https://www.google.com/maps/search/?api=1&query=Awadhwala+Restaurant+Ridhya+Plaza+B-1%2F16+Sector+A+Aliganj+Kapoorthala+Lucknow",
  address:
    "Ridhya Plaza, B-1/16, Sector A, Aliganj, Near Kapoorthala & Chandralok, Lucknow, Uttar Pradesh 226024",
  hoursLabel: "Dining Hours",
  hoursLines: [
    "Monday – Sunday: 12:00 PM – 10:30 PM",
    "Pure Vegetarian Kitchen · Approx. Rs. 700–1,000 for two",
  ],
  heroBadge: "4.6 / 5 Rating · 880+ Guest Ratings · Aliganj, Lucknow",
  heroTitleStart: "Pure Vegetarian",
  heroTitleAccent: "Awadhi Hospitality",
  heroTitleEnd: "Near Kapoorthala.",
  heroDescription:
    "Located at Ridhya Plaza in Sector A, Aliganj, Awadhwala Restaurant brings together slow-cooked vegetarian Awadhi and North Indian mains, aromatic biryanis, tandoori breads, and warm family dining.",
  heroPrimaryCta: "Inquire About Table Booking",
  metrics: [
    { value: "4.6 / 5", label: "Dineout Rating" },
    { value: "880+", label: "Guest Ratings" },
    { value: "100% Veg", label: "Awadhi Kitchen" },
  ],
  snapshotEyebrow: "Kitchen Highlights",
  snapshotTitle: "Sector A, Aliganj Signature Offerings",
  snapshotIcon: "utensils",
  snapshotItems: [
    {
      title: "Awadhi & North Indian Mains",
      meta: "Signature Paneer Achaari, rich slow-simmered gravies, Dal Tadka, and seasonal veg",
    },
    {
      title: "Aromatic Veg Biryanis & Naans",
      meta: "Fragrant rice preparations paired with crisp, fresh-off-the-tandoor rotis and naans",
    },
    {
      title: "Starters, Chinese & Snacks",
      meta: "Tandoori platters, soups, chilli paneer, chowmein, and crisp South Indian dosas",
    },
    {
      title: "Clean Family Dining Ambience",
      meta: "Welcoming floor service and comfortable seating near Kapoorthala and Chandralok",
    },
  ],
  aboutEyebrow: "About The Restaurant",
  aboutHeading: "Authentic Vegetarian Flavors Crafted For Lucknow Families.",
  aboutParagraphs: [
    "Nestled in Ridhya Plaza at B-1/16, Sector A, Aliganj close to Kapoorthala and Chandralok, Awadhwala Restaurant has earned loyal neighborhood patronage for bringing refined Awadhi taste to an exclusively pure vegetarian kitchen.",
    "With over 150 vegetarian dishes spanning traditional North Indian curries, tandoori starters, biryanis, Chinese combos, and light snacks, guests appreciate both the generous portion sizes and courteous table hospitality.",
  ],
  servicesEyebrow: "Signature Menu",
  servicesHeading: "A Diverse Pure Vegetarian Table From Starters To Biryani.",
  services: [
    {
      code: "01",
      title: "Awadhi & Paneer Specialties",
      description:
        "Rich, balanced gravies led by house favorites such as Paneer Achaari, Dal Tadka, and classic mixed vegetable curries.",
    },
    {
      code: "02",
      title: "Aromatic Vegetarian Biryanis",
      description:
        "Layered, spice-infused basmati biryanis crafted with traditional Awadhi aromatics and served steaming hot.",
    },
    {
      code: "03",
      title: "Tandoori Breads & Starters",
      description:
        "Char-kissed paneer starters, soups, and a variety of crisp tandoori rotis, butter naans, and stuffed kulchas.",
    },
    {
      code: "04",
      title: "Indo-Chinese & Combos",
      description:
        "Wok-tossed noodles, chilli paneer, and curated combo meals popular with college groups and casual diners.",
    },
    {
      code: "05",
      title: "South Indian & Light Bites",
      description:
        "Fresh dosas and daytime snack selections suited for afternoon catch-ups around Kapoorthala.",
    },
    {
      code: "06",
      title: "Family Dinners & Group Tables",
      description:
        "Comfortable, moderately priced sit-down dining for family celebrations, weekend lunches, and takeaway pickups.",
    },
  ],
  whyEyebrow: "Why Guests Dine With Us",
  whyHeading: "Rated 4.5–4.6 Stars Across 880+ Lucknow Dining Reviews.",
  differentiators: [
    {
      icon: "utensils",
      title: "100% Pure Vegetarian Kitchen",
      detail:
        "Dedicated vegetarian preparation across more than 150 menu dishes so families dine with complete peace of mind.",
    },
    {
      icon: "flame",
      title: "Authentic Awadhi Taste",
      detail:
        "Guests repeatedly highlight the balanced spices, rich gravies, and authentic flavor of the North Indian and Awadhi dishes.",
    },
    {
      icon: "sparkles",
      title: "Clean Presentation & Portions",
      detail:
        "Praised for thoughtful plating, generous serving sizes, and accessible pricing around Rs. 700–1,000 for two.",
    },
    {
      icon: "users",
      title: "Polite Floor Hospitality",
      detail:
        "Warm, attentive staff service makes Awadhwala a dependable choice for family dinners near Kapoorthala.",
    },
  ],
  reviewsEyebrow: "Guest Reviews",
  reviewsHeading: "Praised Across Swiggy Dineout And Justdial Lucknow.",
  reviewsBadge: "4.6 Stars · 850+ Dineout & 884 Justdial Ratings",
  reviews: [
    {
      category: "Taste & Authenticity",
      quote:
        "Diners consistently praise the authentic Awadhi flavors, Paneer Achaari, biryanis, and well-spiced North Indian gravies.",
      source: "Justdial & Swiggy Dineout",
    },
    {
      category: "Family Ambience",
      quote:
        "Highlighted as a clean, welcoming pure vegetarian spot with pleasant presentation and comfortable family seating.",
      source: "Lucknow Dining Reviews",
    },
    {
      category: "Hospitality & Value",
      quote:
        "Guests commend the polite floor staff, generous portions, and moderate pricing right near Kapoorthala.",
      source: "Verified Local Feedback",
    },
  ],
  contactEyebrow: "Dine Or Order Direct",
  contactHeading: "Visit Awadhwala Restaurant In Aliganj, Lucknow.",
  contactDescription:
    "Call +91 63079 60988 to reserve a family table or inquire about group dining and direct takeaway orders.",
  addressLabel: "Restaurant Address",
  formSubmitLabel: "Send Table Inquiry",
  formServiceOptions: [
    "Family Table Reservation",
    "Group / Celebration Dining",
    "Direct Takeaway Order",
    "Bulk / Party Meal Inquiry",
  ],
  footerLine:
    "Awadhwala Restaurant · Ridhya Plaza, B-1/16, Sector A, Aliganj, Lucknow, Uttar Pradesh 226024",
};

export default function AwadhwalaRestaurantPage() {
  return <DemoLandingPage data={DATA} />;
}
