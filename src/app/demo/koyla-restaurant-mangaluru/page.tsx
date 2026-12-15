import type { Metadata } from "next";
import {
  DemoLandingPage,
  type DemoLandingData,
} from "@/components/demo/DemoLandingPage";

export const metadata: Metadata = {
  title:
    "Koyla Restaurant & Cafe | Mangalorean Seafood, Arabian Mandi & Biryani in Kaikamba, Mangaluru",
  description:
    "Koyla Restaurant & Cafe on the Mangaluru–Moodbidri Highway in Kaikamba, Mangaluru serves coastal seafood, Arabian Mandi, shawarma, North Indian curries, and biryani daily until midnight.",
};

const DATA: DemoLandingData = {
  theme: "botanical",
  businessName: "Koyla Restaurant & Cafe",
  taglineLocation: "Kaikamba · Moodbidri Highway · Mangaluru",
  navServicesLabel: "Menu",
  navContactLabel: "Reserve",
  phoneDisplay: "+91 85114 93593",
  phoneHref: "+918511493593",
  mapsUrl:
    "https://www.google.com/maps/search/?api=1&query=Koyla+Restaurant+and+Cafe+Mangalore+Moodbidri+Highway+Kaikamba+Mangaluru",
  address:
    "Mangaluru – Moodbidri Highway, Near Addoor, Kaikamba, Mangaluru, Karnataka 574151",
  hoursLabel: "Dining Hours",
  hoursLines: [
    "Monday – Sunday: 10:00 AM – 12:00 AM (Midnight)",
    "Family dining, highway stopovers & takeaway orders: +91 85114 93593",
  ],
  heroBadge: "4.1 Verified Rating · 1,200+ Diner Ratings · Kaikamba, Mangaluru",
  heroTitleStart: "Coastal Seafood,",
  heroTitleAccent: "Arabian Mandi &",
  heroTitleEnd: "Late-Night Grills.",
  heroDescription:
    "Along the Mangaluru–Moodbidri Highway at Kaikamba, Koyla Restaurant & Cafe brings together authentic Mangalorean seafood, smoky Arabian Mandi and shawarma, North Indian tandoori curries, and wok-tossed favourites until midnight daily.",
  heroPrimaryCta: "Book A Table Or Takeaway",
  metrics: [
    { value: "4.1 / 5", label: "Justdial Rating" },
    { value: "1,200+", label: "Diner Ratings" },
    { value: "10 AM–12 AM", label: "Open Daily" },
  ],
  snapshotEyebrow: "Kitchen Highlights",
  snapshotTitle: "Kaikamba Highway Multi-Cuisine Dining",
  snapshotIcon: "utensils",
  snapshotItems: [
    {
      title: "Mangalorean Coastal Seafood",
      meta: "Fresh coastal fish preparations, ghee-roasted spices, and regional classics",
    },
    {
      title: "Arabian Mandi & Shawarma",
      meta: "Fragrant slow-cooked Mandi platters, charcoal grills, and freshly carved wraps",
    },
    {
      title: "Biryani & North Indian Curries",
      meta: "Flavorful dum biryanis, tandoori breads, and rich gravies built for family dinners",
    },
    {
      title: "Open Until Midnight Daily",
      meta: "14-hour daily service from 10:00 AM to 12:00 AM along Moodbidri Highway",
    },
  ],
  aboutEyebrow: "About Koyla Kaikamba",
  aboutHeading: "A Popular Highway Dining Destination Connecting Coastal & Arabian Flavours.",
  aboutParagraphs: [
    "Positioned along the busy Mangaluru–Moodbidri Highway near Addoor in Kaikamba, Koyla Restaurant & Cafe has earned over 1,200 ratings as a dependable stop for families, college groups, and evening travellers.",
    "Bridging traditional Mangalorean coastal recipes with Arabian Mandi, shawarma, North Indian tandoori platters, and Indo-Chinese dishes, the kitchen stays open daily from 10:00 AM straight through midnight.",
  ],
  servicesEyebrow: "Signature Cuisine",
  servicesHeading: "Coastal Plates, Charcoal Grills, Biryanis, And Cafe Refreshments.",
  services: [
    {
      code: "01",
      title: "Mangalorean Seafood Plates",
      description:
        "Locally inspired coastal fish fries, spicy masalas, and regional seafood preparations cooked fresh to order.",
    },
    {
      code: "02",
      title: "Arabian Mandi & Platters",
      description:
        "Aromatic spiced rice platters paired with tender grilled meats and house chutneys suited for group dining.",
    },
    {
      code: "03",
      title: "Charcoal Grills & Shawarma",
      description:
        "Smoky grilled chicken specialties and freshly wrapped shawarmas popular for evening cafe stops and late cravings.",
    },
    {
      code: "04",
      title: "Signature Biryanis",
      description:
        "Generously portioned biryani varieties layered with fragrant spices for lunch rush, family dinners, and takeaway.",
    },
    {
      code: "05",
      title: "North Indian & Tandoori",
      description:
        "Classic creamy curries, tandoor-baked naan and rotis, and crowd-pleasing starters for multi-generational tables.",
    },
    {
      code: "06",
      title: "Indo-Chinese & Beverages",
      description:
        "Hot wok-tossed noodles, fried rice, crispy starters, and chilled cafe drinks served through 12:00 AM.",
    },
  ],
  whyEyebrow: "Why Guests Visit",
  whyHeading: "Backed By Over 1,200 Local Ratings In Kaikamba, Mangaluru.",
  differentiators: [
    {
      icon: "flame",
      title: "Multi-Cuisine Under One Roof",
      detail:
        "Satisfies mixed family and group cravings—from Mangalorean seafood to Arabian Mandi and North Indian curries.",
    },
    {
      icon: "clock",
      title: "Late-Night Midnight Service",
      detail:
        "Continuous kitchen hours from 10:00 AM to 12:00 AM every day of the week for highway travellers and locals.",
    },
    {
      icon: "compass",
      title: "Moodbidri Highway Access",
      detail:
        "Prominent highway-side accessibility near Addoor in Kaikamba, making dine-in and quick pickup effortless.",
    },
    {
      icon: "utensils",
      title: "Family & Group Friendly",
      detail:
        "Welcoming seating and generous platter portions tailored for celebrations, weekend dinners, and casual meetups.",
    },
  ],
  reviewsEyebrow: "Diner Consensus",
  reviewsHeading: "Trusted Across Justdial, Swiggy, And EazyDiner In Mangaluru.",
  reviewsBadge: "4.1 / 5 Rating · 1,200+ Justdial Ratings",
  reviews: [
    {
      category: "Biryani & Mandi Variety",
      quote:
        "Diners frequently appreciate the flavorful biryanis, Mandi platters, and diverse multi-cuisine menu selection.",
      source: "Justdial & Swiggy Feedback",
    },
    {
      category: "Family Dining Experience",
      quote:
        "Regular patrons note the welcoming family atmosphere and reliable stopover comfort along Moodbidri Highway.",
      source: "Mangaluru Diner Consensus",
    },
    {
      category: "Late-Night Convenience",
      quote:
        "Open until midnight daily, guests value being able to rely on hot coastal and grill dishes even late in the evening.",
      source: "Kaikamba Local Reviews",
    },
  ],
  contactEyebrow: "Reserve Or Order Direct",
  contactHeading: "Dine At Koyla Restaurant & Cafe, Kaikamba.",
  contactDescription:
    "Call +91 85114 93593 for direct table bookings, group Mandi platters, or highway takeaway orders without aggregator commissions.",
  addressLabel: "Restaurant Address",
  formSubmitLabel: "Send Table / Takeaway Request",
  formServiceOptions: [
    "Family Table Reservation",
    "Direct Takeaway / Highway Pickup",
    "Group Mandi & Biryani Platter Order",
    "Late-Night Dinner Inquiry",
  ],
  footerLine:
    "Koyla Restaurant & Cafe · Mangaluru – Moodbidri Highway, Kaikamba, Mangaluru, Karnataka 574151",
};

export default function KoylaRestaurantMangaluruPage() {
  return <DemoLandingPage data={DATA} />;
}
