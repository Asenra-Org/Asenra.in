import type { Metadata } from "next";
import {
  DemoLandingPage,
  type DemoLandingData,
} from "@/components/demo/DemoLandingPage";

export const metadata: Metadata = {
  title:
    "Time Out Cafe | Family Dining, Biryani & Celebration Lounge at Vinayak Plaza, Varanasi",
  description:
    "Time Out Cafe (Timeout Family Restaurant) on the 1st Floor of Vinayak Plaza Mall, Maldahiya Crossing, Varanasi serves North Indian, Chinese, Biryani, mocktails, and cozy celebration dining.",
};

const DATA: DemoLandingData = {
  theme: "botanical",
  businessName: "Time Out Cafe",
  taglineLocation: "Maldahiya Crossing · Englishia Line · Varanasi",
  navServicesLabel: "Menu",
  navContactLabel: "Reserve",
  phoneDisplay: "+91 85768 85685",
  phoneHref: "+918576885685",
  mapsUrl:
    "https://www.google.com/maps/search/?api=1&query=Time+Out+Cafe+Vinayak+Plaza+Mall+Maldahiya+Crossing+Varanasi",
  address:
    "Shop No. 11, 1st Floor, Vinayak Plaza Mall, Maldahiya Crossing, Englishia Line, Chetganj, Varanasi, Uttar Pradesh 221002",
  hoursLabel: "Dining Hours",
  hoursLines: [
    "Monday – Sunday: 11:00 AM – 11:00 PM",
    "Dine-In · Group Celebrations · Takeaway",
  ],
  heroBadge: "4.4 / 5 Rating · 1,000+ Reviews · Vinayak Plaza, Varanasi",
  heroTitleStart: "Cozy Family",
  heroTitleAccent: "Dining & Biryani",
  heroTitleEnd: "At Maldahiya Crossing.",
  heroDescription:
    "Inside Vinayak Plaza Mall in Chetganj, Time Out Cafe brings together warm-lit family seating, North Indian curries, Handi Chicken, Dum Biryani, Indo-Chinese platters, and sizzling desserts in a relaxed, pocket-friendly setting.",
  heroPrimaryCta: "Reserve A Table",
  metrics: [
    { value: "4.4 / 5", label: "Guest Rating" },
    { value: "1,000+", label: "Online Reviews" },
    { value: "₹600", label: "Avg. For Two" },
  ],
  snapshotEyebrow: "Kitchen Highlights",
  snapshotTitle: "Timeout Family Restaurant & Cafe",
  snapshotIcon: "utensils",
  snapshotItems: [
    {
      title: "Chicken Dum Biryani & Handi Specialties",
      meta: "Slow-cooked aromatic biryanis and North Indian gravies",
    },
    {
      title: "Indo-Chinese & Starter Platters",
      meta: "Chilli Paneer semi-gravy, crispy starters & sharing combos",
    },
    {
      title: "Mocktails & Sizzling Chocolate Brownie",
      meta: "Refreshing house beverages and warm signature desserts",
    },
    {
      title: "Birthday & Family Gathering Seating",
      meta: "Warm decor and welcoming service at Vinayak Plaza Mall",
    },
  ],
  aboutEyebrow: "About Time Out Cafe",
  aboutHeading: "Where Varanasi Families & Friends Gather Over Comfort Flavors.",
  aboutParagraphs: [
    "Located on the first floor of Vinayak Plaza Mall right at Maldahiya Crossing, Time Out Cafe—also loved locally as Timeout Family Restaurant—is a go-to neighborhood dining room for casual lunches, evening meetups, and family dinners.",
    "With attentive hospitality, warm lighting, and an approachable menu spanning North Indian classics, biryani, Chinese favorites, South Indian plates, and desserts around ₹600 for two, guests return for reliable flavor and celebratory comfort.",
  ],
  servicesEyebrow: "Signature Menu & Dining",
  servicesHeading: "Multi-Cuisine Favorites Prepared Fresh To Order.",
  services: [
    {
      code: "01",
      title: "Dum Biryani & Bamboo Biryani",
      description:
        "Fragrant long-grain biryanis including guest-favorite Chicken Dum Biryani and specialty preparations cooked with whole spices.",
    },
    {
      code: "02",
      title: "North Indian Mains & Handi Specials",
      description:
        "Rich homestyle gravies, Handi Chicken, paneer dishes, and freshly baked Indian breads suited for family dinners.",
    },
    {
      code: "03",
      title: "Chinese Platters & Starters",
      description:
        "Popular Indo-Chinese selections including Chilli Paneer semi-gravy, crispy appetizers, noodles, and sharing platters.",
    },
    {
      code: "04",
      title: "Mocktails & Cafe Beverages",
      description:
        "Chilled mocktails, shakes, and cafe pours crafted to pair with starters and evening conversations.",
    },
    {
      code: "05",
      title: "Sizzling Brownie & Desserts",
      description:
        "Signature Sizzling Chocolate Brownie and sweet finishes ideal for birthday tables and weekend treats.",
    },
    {
      code: "06",
      title: "Birthday & Small-Group Hosting",
      description:
        "Cozy decorated seating inside Vinayak Plaza Mall tailored for birthday dinners, college meetups, and family outings.",
    },
  ],
  whyEyebrow: "Why Guests Return",
  whyHeading: "Over 1,000 Diner Ratings Across Central Varanasi.",
  differentiators: [
    {
      icon: "utensils",
      title: "Fresh Taste & Generous Portions",
      detail:
        "Consistently praised for well-plated starters, biryanis, and multi-cuisine variety that satisfies mixed-age family groups.",
    },
    {
      icon: "sparkles",
      title: "Cozy, Warm-Lit Ambiance",
      detail:
        "Tasteful indoor decor and background music create an inviting vibe right at Maldahiya Crossing.",
    },
    {
      icon: "award",
      title: "Value Around ₹600 For Two",
      detail:
        "Pocket-friendly dining without compromising food presentation, comfort, or central mall accessibility.",
    },
    {
      icon: "users",
      title: "Polite & Welcoming Staff",
      detail:
        "Guests highlight friendly service and smooth coordination for small birthday celebrations and group tables.",
    },
  ],
  reviewsEyebrow: "Guest Reviews",
  reviewsHeading: "1,000+ Ratings Across Google, Justdial & Dining Portals.",
  reviewsBadge: "4.4 Stars · Justdial & Google",
  reviews: [
    {
      category: "Ambiance & Celebrations",
      quote:
        "Diners frequently praise the cozy seating, tasteful lighting, and friendly atmosphere for birthday gatherings and family dinners.",
      source: "Justdial & Trip.com Summary",
    },
    {
      category: "Biryani, Platters & Desserts",
      quote:
        "Guests recommend Chicken Dum Biryani, Chilli Paneer, Handi Chicken, mocktails, and the Sizzling Chocolate Brownie.",
      source: "Varanasi Diner Feedback",
    },
    {
      category: "4.4 Stars · 1,000+ Online Reviews",
      quote:
        "Maintains strong 4.2 to 4.4 ratings across over 1,000 reviews as a dependable central Varanasi family restaurant.",
      source: "Verified Directory Benchmark",
    },
  ],
  contactEyebrow: "Plan Your Table",
  contactHeading: "Reserve A Table At Time Out Cafe, Vinayak Plaza.",
  contactDescription:
    "Weekend evenings fill quickly at Maldahiya Crossing. Call ahead or submit your preferred time to coordinate family dining or birthday table seating.",
  addressLabel: "Restaurant Address",
  formSubmitLabel: "Request Table Booking",
  formServiceOptions: [
    "Family Dine-In Table",
    "Birthday & Group Celebration",
    "Multi-Cuisine Dinner Reservation",
    "Takeaway & Bulk Order Inquiry",
  ],
  footerLine:
    "Time Out Cafe · Shop 11, 1st Floor, Vinayak Plaza Mall, Maldahiya Crossing, Varanasi",
};

export default function TimeOutCafePage() {
  return <DemoLandingPage data={DATA} />;
}
