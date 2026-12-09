import type { Metadata } from "next";
import {
  DemoLandingPage,
  type DemoLandingData,
} from "@/components/demo/DemoLandingPage";

export const metadata: Metadata = {
  title:
    "Rajathagiri Homestay | Peaceful Kodagu Family Homestay in Subramanya Nagara, Madikeri",
  description:
    "Rajathagiri Homestay at Kumara Krupa, Karthik Road, Subramanya Nagara, Madikeri, Coorg offers clean balcony rooms, homemade Kodagu breakfast, Wi-Fi, workspace, and free parking near Raja's Seat.",
};

const DATA: DemoLandingData = {
  theme: "ivory",
  businessName: "Rajathagiri Homestay",
  taglineLocation: "Subramanya Nagara · Madikeri · Coorg",
  navServicesLabel: "Stay & Amenities",
  navContactLabel: "Book Stay",
  phoneDisplay: "+91 93434 28289",
  phoneHref: "+919343428289",
  mapsUrl:
    "https://www.google.com/maps/search/?api=1&query=Rajathagiri+Homestay+Kumara+Krupa+Karthik+Road+Subramanya+Nagara+Madikeri+Coorg",
  address:
    "Block No. 14, Kumara Krupa, Karthik Road, Subramanya Nagara, Near Field Marshal K.M. Cariappa College, Madikeri, Kodagu, Karnataka 571201",
  hoursLabel: "Check-In & Host Desk",
  hoursLines: [
    "Host Contacts: M. Prema Nanaiah & Suday Nanaiah",
    "Alternate Booking Line: +91 96632 32091",
  ],
  heroBadge: "4.6 / 5 Rating · 59+ Guest Reviews · Madikeri, Coorg",
  heroTitleStart: "Warm Kodagu",
  heroTitleAccent: "Homestay Comfort",
  heroTitleEnd: "In Quiet Madikeri.",
  heroDescription:
    "Tucked into peaceful Subramanya Nagara near Field Marshal K.M. Cariappa College and Raja's Seat, Rajathagiri Homestay welcomes families, road-trippers, and remote travelers with spacious balcony rooms, homemade breakfast, Wi-Fi, and free on-site parking.",
  heroPrimaryCta: "Inquire For Dates",
  metrics: [
    { value: "4.6 / 5", label: "Justdial Rating" },
    { value: "59+", label: "Guest Reviews" },
    { value: "Free", label: "On-Site Parking" },
  ],
  snapshotEyebrow: "Property Highlights",
  snapshotTitle: "Kumara Krupa · Subramanya Nagara",
  snapshotIcon: "leaf",
  snapshotItems: [
    {
      title: "Warm Kodava Family Hosting",
      meta: "Personally hosted by M. Prema Nanaiah & Suday Nanaiah",
    },
    {
      title: "Balcony & Terrace Views",
      meta: "Quiet residential hill-town setting with private entrance access",
    },
    {
      title: "Homemade Coorg Breakfast",
      meta: "Fresh, comforting morning meals served with warm local hospitality",
    },
    {
      title: "Wi-Fi, Kitchenette & Parking",
      meta: "Dedicated desk workspace, kitchen utensils & safe on-site car parking",
    },
  ],
  aboutEyebrow: "About Rajathagiri Homestay",
  aboutHeading: "A Calm, Homely Base Minutes From Madikeri Fort And Raja's Seat.",
  aboutParagraphs: [
    "Located at Block No. 14, Kumara Krupa on Karthik Road in Subramanya Nagara, Rajathagiri Homestay gives Coorg visitors the quiet charm of a residential Kodava home without being far from Madikeri town center.",
    "Hosted directly by M. Prema Nanaiah and Suday Nanaiah, guests enjoy spacious, clean rooms, balcony air, reliable Wi-Fi with a work desk, kitchen conveniences, and secure parking—making it ideal for weekend family getaways as well as unhurried Kodagu stays.",
  ],
  servicesEyebrow: "Stay Amenities",
  servicesHeading: "Everything Needed For A Relaxed Coorg Getaway Or Workation.",
  services: [
    {
      code: "01",
      title: "Spacious Balcony Rooms",
      description:
        "Clean, traditional Kodagu-accented rooms opening onto peaceful neighborhood views and fresh Madikeri breeze.",
    },
    {
      code: "02",
      title: "Homemade Breakfast",
      description:
        "Freshly cooked breakfast praised by guests for authentic home flavor before heading out to explore Kodagu.",
    },
    {
      code: "03",
      title: "Free On-Site Car Parking",
      description:
        "Dedicated parking space inside the property—essential for families and self-drive travelers visiting Coorg.",
    },
    {
      code: "04",
      title: "Wi-Fi & Work Desk",
      description:
        "Complimentary Wi-Fi and a quiet workspace setup suited for guests mixing hill-station rest with remote work.",
    },
    {
      code: "05",
      title: "Kitchenette & Dining Essentials",
      description:
        "Access to kitchenware, dishes, dining utensils, iron, and essential linens for comfortable multi-day family stays.",
    },
    {
      code: "06",
      title: "Central Madikeri Access",
      description:
        "Conveniently near Field Marshal K.M. Cariappa College, Raja's Seat Garden, and Madikeri town landmarks.",
    },
  ],
  whyEyebrow: "Why Guests Stay Here",
  whyHeading: "Genuine Kodava Hospitality Without Commercial Resort Crowds.",
  differentiators: [
    {
      icon: "users",
      title: "Attentive Family Hosts",
      detail:
        "Guests repeatedly appreciate the welcoming guidance and personal care from hosts M. Prema Nanaiah and Suday Nanaiah.",
    },
    {
      icon: "leaf",
      title: "Serene Residential Neighborhood",
      detail:
        "Set away from busy highway traffic in Subramanya Nagara for restful sleep and morning balcony tea.",
    },
    {
      icon: "compass",
      title: "Close To Madikeri Sights",
      detail:
        "Quick reach to Raja's Seat, Madikeri Fort, and local Kodagu cafes while keeping quiet privacy.",
    },
    {
      icon: "calendar",
      title: "Direct Host Booking Clarity",
      detail:
        "Call ahead to confirm room configuration, meal preferences, and weekend or holiday availability directly.",
    },
  ],
  reviewsEyebrow: "Guest Stories",
  reviewsHeading: "Highly Rated Across Justdial, Agoda & Kodagu Travel Guides.",
  reviewsBadge: "4.6 / 5 Rating · 59+ Reviews",
  reviews: [
    {
      category: "Hospitality & Stay",
      quote:
        "Warm, welcoming hosts who make the property feel like a true home away from home in a quiet, clean neighborhood of Madikeri.",
      source: "Guest Review · Justdial & Holidify",
    },
    {
      category: "Breakfast & Views",
      quote:
        "Spacious rooms with lovely balcony views, delicious homemade breakfast, and peaceful mornings close to Raja's Seat.",
      source: "Guest Review · Justdial",
    },
    {
      category: "Convenience & Parking",
      quote:
        "Very convenient residential location near Cariappa College with hassle-free on-site parking and helpful local tips from the hosts.",
      source: "Guest Review · Agoda & ExploreKodagu",
    },
  ],
  contactEyebrow: "Direct Reservations",
  contactHeading: "Check Room Availability & Weekend Dates In Madikeri.",
  contactDescription:
    "Call the host desk directly or send your travel dates and group size below to confirm room configuration and meal preferences.",
  addressLabel: "Homestay Address",
  formSubmitLabel: "Request Stay Availability",
  formServiceOptions: [
    "Weekend Family Stay",
    "Couple / Balcony Room Stay",
    "Multi-Day Coorg Workation",
    "Group / Multi-Room Inquiry",
    "Early Check-In / Meal Inquiry",
  ],
  footerLine:
    "Rajathagiri Homestay · Kumara Krupa, Karthik Road, Subramanya Nagara, Madikeri, Coorg · +91 93434 28289",
};

export default function RajathagiriHomestayDemoPage() {
  return <DemoLandingPage data={DATA} />;
}
