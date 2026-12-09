import type { Metadata } from "next";
import {
  DemoLandingPage,
  type DemoLandingData,
} from "@/components/demo/DemoLandingPage";

export const metadata: Metadata = {
  title:
    "Dhun Restro & Cafe | Greek-Inspired Rooftop Multi-Cuisine Dining in Udaipur",
  description:
    "Dhun Restro & Cafe on 100 Feet Link Road, Mali Colony, Udaipur serves North Indian, Chinese, Continental, pasta, shakes, and keto-friendly specials in a white-and-blue rooftop setting.",
};

const DATA: DemoLandingData = {
  theme: "botanical",
  businessName: "Dhun Restro & Cafe",
  taglineLocation: "100 Ft Link Road · Mali Colony · Udaipur",
  navServicesLabel: "Menu",
  navContactLabel: "Reserve",
  phoneDisplay: "+91 99291 42100",
  phoneHref: "+919929142100",
  mapsUrl:
    "https://www.google.com/maps/search/?api=1&query=Dhun+Restro+and+Cafe+Mali+Colony+100+Feet+Link+Road+Udaipur",
  address:
    "Bhagwan Parshuram Road, Near Bethak Cafe, Mali Colony, Gayariawas, 100 Feet Link Road, Central Area, Udaipur, Rajasthan 313002",
  hoursLabel: "Dining Hours",
  hoursLines: [
    "Monday – Sunday: 11:00 AM – 11:00 PM",
    "Dine-In, Rooftop Seating & Group Celebrations",
  ],
  heroBadge: "4.7 / 5 Google Rating · 437+ Reviews · Udaipur",
  heroTitleStart: "Santorini-Inspired",
  heroTitleAccent: "Rooftop Dining",
  heroTitleEnd: "In Central Udaipur.",
  heroDescription:
    "Set along 100 Feet Link Road in Mali Colony, Dhun Restro & Cafe pairs bright white-and-blue Greek-inspired interiors and airy balcony seating with freshly prepared North Indian tikkas, Indo-Chinese starters, Italian pastas, and handcrafted shakes.",
  heroPrimaryCta: "Reserve A Table",
  metrics: [
    { value: "4.7 / 5", label: "Guest Rating" },
    { value: "437+", label: "Verified Reviews" },
    { value: "11 PM", label: "Daily Closing" },
  ],
  snapshotEyebrow: "Dining Experience",
  snapshotTitle: "Mali Colony Rooftop & Cafe",
  snapshotIcon: "utensils",
  snapshotItems: [
    {
      title: "Greek White-And-Blue Interiors",
      meta: "Bright natural light, curated wall art & open-air balcony seating",
    },
    {
      title: "Signature North Indian & Tandoor",
      meta: "Zafrani Paneer Tikka, Lal Mirch Paneer Tikka & Hara Bhara Kabab",
    },
    {
      title: "Indo-Chinese, Pasta & Keto Options",
      meta: "Dry Manchurian, wood-style pizzas, creamy pastas & keto soups",
    },
    {
      title: "Celebrations & Hangout Friendly",
      meta: "Peaceful atmosphere tailored for family dinners and birthday tables",
    },
  ],
  aboutEyebrow: "About Dhun Restro & Cafe",
  aboutHeading: "Where Photogenic Rooftop Calm Meets Comfort-First Multi-Cuisine Hospitality.",
  aboutParagraphs: [
    "Located at Bhagwan Parshuram Road near Mali Colony and Gayariawas, Dhun Restro & Cafe brings a refreshing white-and-blue aesthetic and spacious balcony seating to Udaipur's central dining corridor.",
    "Whether guests drop in for afternoon cold coffees and Oreo shakes or gather for evening platters of Zafrani Paneer Tikka, Dry Manchurian, and North Indian mains, every table is backed by attentive service and a relaxed vibe suited for both casual catch-ups and celebratory dinners.",
  ],
  servicesEyebrow: "Curated Menu",
  servicesHeading: "Freshly Plated Multi-Cuisine Favorites From Starters To Shakes.",
  services: [
    {
      code: "01",
      title: "Tandoor & Kabab Platters",
      description:
        "Char-grilled Zafrani Paneer Tikka, Lal Mirch Paneer Tikka, and crisp Hara Bhara Kabab served hot with house chutneys.",
    },
    {
      code: "02",
      title: "Indo-Chinese Wok Favorites",
      description:
        "Crowd-favorite Dry Manchurian, crispy appetizers, and wok-tossed noodles crafted for sharing across the table.",
    },
    {
      code: "03",
      title: "North Indian Main Course",
      description:
        "Rich vegetarian gravies, freshly baked rotis and naans, and comforting dinner combos ideal for family outings.",
    },
    {
      code: "04",
      title: "Pastas, Pizzas & Cafe Bites",
      description:
        "Baked pizzas, rich white and red sauce pastas, and cafe snacks crafted for laid-back evening conversations.",
    },
    {
      code: "05",
      title: "Keto-Friendly Soups & Light Bowls",
      description:
        "Thoughtful low-carb soup options and lighter preparations so health-conscious diners dine comfortably with groups.",
    },
    {
      code: "06",
      title: "Shakes, Mocktails & Coffee",
      description:
        "Signature Oreo milkshakes, chilled cafe blends, and refreshing house beverages served from 11:00 AM till 11:00 PM.",
    },
  ],
  whyEyebrow: "Why Dine With Us",
  whyHeading: "Loved By Udaipur Diners For Aesthetic Space, Polite Staff & Consistent Taste.",
  differentiators: [
    {
      icon: "sparkles",
      title: "Photogenic White-And-Blue Decor",
      detail:
        "Greek-inspired architecture, natural daylight, and wall murals make every corner welcoming for friends and families.",
    },
    {
      icon: "flame",
      title: "Pure-Veg Multi-Cuisine Kitchen",
      detail:
        "Balanced menu spanning authentic North Indian curries, wok starters, cafe pastas, and keto-friendly selections.",
    },
    {
      icon: "users",
      title: "Ideal For Birthdays & Group Dinners",
      detail:
        "Spacious rooftop and balcony tables accommodate casual hangouts, date nights, and birthday celebrations comfortably.",
    },
    {
      icon: "award",
      title: "4.7-Star Hospitality Standard",
      detail:
        "Guests consistently commend the polite staff, prompt table service, and peaceful central Udaipur setting.",
    },
  ],
  reviewsEyebrow: "Guest Reviews",
  reviewsHeading: "Trusted By 437+ Diners Across Google, Justdial, And EazyDiner.",
  reviewsBadge: "4.7 / 5 Rating · 437+ Reviews",
  reviews: [
    {
      category: "Ambiance & Rooftop",
      quote:
        "Bright white-and-blue Greek theme with lovely balcony seating and wall art—peaceful vibe and great natural lighting for evening hangouts.",
      source: "Diner Review · EazyDiner & Wanderboat",
    },
    {
      category: "Signature Dishes",
      quote:
        "The Dry Manchurian, Zafrani Paneer Tikka, Hara Bhara Kabab, and Oreo milkshakes are standouts every single visit.",
      source: "Diner Review · Justdial & Google",
    },
    {
      category: "Service & Gatherings",
      quote:
        "Polite staff, prompt service, and an easygoing central location on 100 Feet Road that works wonderfully for birthday parties.",
      source: "Diner Review · Magicpin & Swiggy Dineout",
    },
  ],
  contactEyebrow: "Table Reservations",
  contactHeading: "Book Your Rooftop Table Or Group Celebration In Udaipur.",
  contactDescription:
    "Reach out directly by phone or send a reservation request below for family dinners, birthday tables, or casual coffee meetups.",
  addressLabel: "Restaurant Address",
  formSubmitLabel: "Request Table Booking",
  formServiceOptions: [
    "Rooftop Dinner Reservation",
    "Birthday / Group Celebration",
    "Family Multi-Cuisine Dining",
    "Cafe Coffee & Snacks Meetup",
    "Takeaway / Bulk Order Inquiry",
  ],
  footerLine:
    "Dhun Restro & Cafe · Mali Colony, 100 Feet Link Road, Udaipur, Rajasthan · +91 99291 42100",
};

export default function DhunRestroCafeDemoPage() {
  return <DemoLandingPage data={DATA} />;
}
