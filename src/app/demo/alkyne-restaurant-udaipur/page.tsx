import type { Metadata } from "next";
import {
  DemoLandingPage,
  type DemoLandingData,
} from "@/components/demo/DemoLandingPage";

export const metadata: Metadata = {
  title:
    "Alkyne Multicuisine Restaurant & Cafe | Chandpole Puliya, Udaipur",
  description:
    "Alkyne Multicuisine Restaurant & Cafe near Chandpole Puliya and Ambamata in Udaipur serves wood-fired style pizzas, mocktails, North Indian, and continental dishes until midnight.",
};

const DATA: DemoLandingData = {
  theme: "botanical",
  businessName: "Alkyne Restaurant & Cafe",
  taglineLocation: "Chandpole Puliya · Ambamata · Udaipur",
  navServicesLabel: "Menu",
  navContactLabel: "Reserve",
  phoneDisplay: "+91 73759 91422",
  phoneHref: "+917375991422",
  mapsUrl:
    "https://www.google.com/maps/search/?api=1&query=Alkyne+Restaurant+and+Cafe+Chandpole+Puliya+Ambamata+Udaipur",
  address:
    "Chandpole Puliya, Near Shree Limbja Mata Temple, Ambamata, Udaipur, Rajasthan 313004",
  hoursLabel: "Dining Hours",
  hoursLines: [
    "Open All Days: 09:00 AM – 12:00 AM (Midnight)",
    "Morning cafe brews, lunch, dinner & late-evening hangouts",
  ],
  heroBadge: "4.9 Rated · 194+ Reviews · Chandpole Puliya, Udaipur",
  heroTitleStart: "Lakeside Vibes &",
  heroTitleAccent: "Multicuisine",
  heroTitleEnd: "Dining Till Midnight.",
  heroDescription:
    "Set near Chandpole Puliya in Udaipur's Ambamata neighborhood, Alkyne Multicuisine Restaurant & Cafe pairs cozy private seating chambers and mellow music with freshly baked pizzas, craft mocktails, North Indian classics, and continental plates.",
  heroPrimaryCta: "Reserve A Table",
  metrics: [
    { value: "4.9 / 5", label: "Justdial Rating" },
    { value: "194+", label: "Guest Reviews" },
    { value: "9 AM – 12 AM", label: "Open Every Day" },
  ],
  snapshotEyebrow: "House Highlights",
  snapshotTitle: "Alkyne · Chandpole, Udaipur",
  snapshotIcon: "utensils",
  snapshotItems: [
    {
      title: "Artisan Pizzas & Cafe Classics",
      meta: "Guest-favorite Italian-style pizzas, toasted sandwiches, and fresh mocktails",
    },
    {
      title: "Private Seating Chambers",
      meta: "Intimate, cozy seating nooks ideal for friends, couples, and small celebrations",
    },
    {
      title: "North Indian & Multicuisine Kitchen",
      meta: "Curated vegetarian and non-vegetarian mains, starters, and late-night bites",
    },
    {
      title: "Open 9:00 AM To Midnight",
      meta: "Serving breakfast coffee through midnight dinners near Shree Limbja Mata Temple",
    },
  ],
  aboutEyebrow: "Our Atmosphere",
  aboutHeading: "Cozy Chambers, Warm Hospitality, And Late-Night Flavors Near Chandpole.",
  aboutParagraphs: [
    "Just steps from Chandpole Puliya in Ambamata, Alkyne Restaurant & Cafe has become one of Udaipur's highest-rated neighborhood dining spots for guests seeking relaxed music, scenic proximity to the old city lakes, and unhurried conversation.",
    "Whether stopping by for morning coffee and shakes, an afternoon continental lunch, or a midnight dinner with friends, guests enjoy attentive table service and comfortable private seating chambers away from crowded tourist strips.",
  ],
  servicesEyebrow: "Kitchen & Bar",
  servicesHeading: "Freshly Prepared Cafe Favorites And Multicuisine Plates.",
  services: [
    {
      code: "01",
      title: "Signature Pizzas",
      description:
        "Crisp hand-tossed bases topped with rich sauces, melted cheese, and fresh vegetables or savory proteins.",
    },
    {
      code: "02",
      title: "Coolers & Mint Mojitos",
      description:
        "Chilled house mocktails, signature mint mojitos, thick shakes, and brewed cafe beverages.",
    },
    {
      code: "03",
      title: "Continental & Fast Food",
      description:
        "Grilled sandwiches, pastas, fries, and shareable platters crafted for evening table gatherings.",
    },
    {
      code: "04",
      title: "North Indian Curries & Breads",
      description:
        "Rich vegetarian and non-vegetarian curries paired with freshly baked tandoori rotis and rice dishes.",
    },
    {
      code: "05",
      title: "Private Chamber Seating",
      description:
        "Thoughtfully partitioned cozy chambers offering privacy for birthdays, dates, and small group catch-ups.",
    },
    {
      code: "06",
      title: "Takeaway & Table Bookings",
      description:
        "Direct phone reservations and quick takeaway coordination open daily until 12:00 AM.",
    },
  ],
  whyEyebrow: "Why Guests Return",
  whyHeading: "Rated 4.9 Stars For Ambiance, Fast Service, And Cozy Seating.",
  differentiators: [
    {
      icon: "sparkles",
      title: "Intimate Private Chambers",
      detail:
        "Distinctive cozy seating chambers and soothing background music create a relaxed Udaipur evening vibe.",
    },
    {
      icon: "flame",
      title: "Crowd-Favorite Pizzas & Mocktails",
      detail:
        "Diners consistently highlight Alkyne's freshly baked pizzas and refreshing mint mojitos.",
    },
    {
      icon: "clock",
      title: "Extended 15-Hour Daily Service",
      detail:
        "Open continuously from 9:00 AM to 12:00 AM every day of the week for early or late dining.",
    },
    {
      icon: "users",
      title: "Polite & Prompt Service",
      detail:
        "Guests praise the courteous staff, quick kitchen turnaround, and welcoming neighborhood hospitality.",
    },
  ],
  reviewsEyebrow: "Guest Reviews",
  reviewsHeading: "Loved By Udaipur Locals And Travelers Across Directories.",
  reviewsBadge: "4.9 / 5 Rating · 194+ Reviews",
  reviews: [
    {
      category: "Cozy Private Chambers",
      quote:
        "Guests love the warm interior, peaceful background music, and private chamber seating perfect for relaxed evenings.",
      source: "Udaipur Dining Directory Consensus",
    },
    {
      category: "Pizzas & Mojitos",
      quote:
        "Reviewers consistently recommend the Italian pizzas and mint mojitos served hot with fast, polite table service.",
      source: "MyKhana & Justdial Guest Feedback",
    },
    {
      category: "Late-Night Location",
      quote:
        "Located peacefully near Chandpole Puliya and open till midnight, making it a go-to spot around Ambamata.",
      source: "Local Udaipur Patron Reviews",
    },
  ],
  contactEyebrow: "Book Your Table",
  contactHeading: "Dine At Alkyne Restaurant & Cafe In Udaipur.",
  contactDescription:
    "Call +91 73759 91422 or request a reservation below for private chamber seating, group dinners, or takeaway orders near Chandpole Puliya.",
  addressLabel: "Cafe & Restaurant Address",
  formSubmitLabel: "Request Table Reservation",
  formServiceOptions: [
    "Private Chamber Table Booking",
    "Group Dinner / Birthday Gathering",
    "Evening Cafe & Mocktail Table",
    "Direct Takeaway Order Inquiry",
    "Late-Night Dinner Reservation",
  ],
  footerLine:
    "Alkyne Multicuisine Restaurant & Cafe · Chandpole Puliya, Near Shree Limbja Mata Temple, Ambamata, Udaipur 313004",
};

export default function AlkyneRestaurantUdaipurPage() {
  return <DemoLandingPage data={DATA} />;
}
