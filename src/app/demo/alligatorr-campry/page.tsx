import type { Metadata } from "next";
import {
  DemoLandingPage,
  type DemoLandingData,
} from "@/components/demo/DemoLandingPage";

export const metadata: Metadata = {
  title:
    "Alligatorr Campry Camp & Resort | Riverside Stays & Adventure in Rishikesh",
  description:
    "Alligatorr Campry Camp & Resort on Neelkanth Temple Road near Ghattu Ghat, Rishikesh offers riverside luxury tents and cottages by the Heul River, an outdoor swimming pool, buffet dining, and rafting access.",
};

const DATA: DemoLandingData = {
  theme: "botanical",
  businessName: "Alligatorr Campry Camp & Resort",
  taglineLocation: "Ghattu Ghat · Neelkanth Road · Rishikesh",
  navServicesLabel: "Stays & Experiences",
  navContactLabel: "Book Stay",
  phoneDisplay: "+91 98917 04180",
  phoneHref: "+919891704180",
  mapsUrl:
    "https://www.google.com/maps/search/?api=1&query=Alligatorr+Campry+Camp+and+Resort+Ghattu+Ghat+Neelkanth+Temple+Road+Rishikesh",
  address:
    "Ghattu Ghat, Neelkanth Temple Road, Yamkeshwar, Taliyal Gaon, Ganga Nagar, Rishikesh, Uttarakhand 249201",
  hoursLabel: "Check-In & Desk",
  hoursLines: [
    "24-Hour Front Desk & Direct Reservations",
    "Alternate Desk: +91 84604 37773",
  ],
  heroBadge: "4.6 / 5 Google Rating · 2,100+ Guest Reviews · Rishikesh",
  heroTitleStart: "Riverside Calm,",
  heroTitleAccent: "Heul Riverfront",
  heroTitleEnd: "Camp & Resort.",
  heroDescription:
    "Nestled along the banks of the Heul River near Ghattu Ghat and 300 meters from Kalikund Waterfall, Alligatorr Campry pairs landscaped gardens, an outdoor swimming pool, and buffet dining with effortless access to Rishikesh rafting and adventure.",
  heroPrimaryCta: "Request Direct Tariff",
  metrics: [
    { value: "4.6 / 5", label: "Google Rating" },
    { value: "2,100+", label: "Guest Reviews" },
    { value: "300 m", label: "To Kalikund Falls" },
  ],
  snapshotEyebrow: "Property Highlights",
  snapshotTitle: "Neelkanth Road Riverside Retreat",
  snapshotIcon: "leaf",
  snapshotItems: [
    {
      title: "Heul Riverbank Setting",
      meta: "Lush landscaped lawns, fish ponds, and forested valley backdrops",
    },
    {
      title: "Outdoor Swimming Pool & Lawns",
      meta: "Refreshing poolside deck and open lawns for groups and families",
    },
    {
      title: "All-Inclusive Buffet Dining",
      meta: "Freshly prepared multi-cuisine meals and evening bonfire gatherings",
    },
    {
      title: "Rafting & Waterfall Proximity",
      meta: "Minutes from Kalikund Waterfall, Ghattu Ghat, and Rishikesh rafting points",
    },
  ],
  aboutEyebrow: "About The Resort",
  aboutHeading: "A Lush Riverfront Escape Away From Crowded Highway Stays.",
  aboutParagraphs: [
    "Set in the forested pocket of Ghattu Ghat along Neelkanth Temple Road, Alligatorr Campry Camp & Resort gives weekend travelers, college groups, and families a genuine riverfront sanctuary beside the Heul River, a clear tributary of the Ganga.",
    "Guests enjoy clean, spacious accommodation paired with landscaped gardens, decorative fish ponds, an outdoor swimming pool, freshly cooked buffet spreads, and direct coordination for white-water rafting and local Rishikesh excursions.",
  ],
  servicesEyebrow: "Stays & Amenities",
  servicesHeading: "Everything Included For A Complete Rishikesh Weekend.",
  services: [
    {
      code: "01",
      title: "Riverside Camps & Cottages",
      description:
        "Clean, spacious tents and resort rooms surrounded by greenery with attached modern washrooms and private seating sit-outs.",
    },
    {
      code: "02",
      title: "Outdoor Swimming Pool",
      description:
        "Well-maintained outdoor pool deck framed by valley hills, ideal for afternoon relaxation after river rafting or trekking.",
    },
    {
      code: "03",
      title: "In-House Buffet & Cafe Dining",
      description:
        "Freshly prepared breakfast, lunch, evening snacks, and dinner buffets praised by guests for taste and kitchen hygiene.",
    },
    {
      code: "04",
      title: "Evening Bonfire & Music",
      description:
        "Vibrant evening courtyard gatherings with bonfire warmth and group entertainment under clear mountain skies.",
    },
    {
      code: "05",
      title: "Rafting & Adventure Coordination",
      description:
        "Direct assistance with Ganga river rafting stretches, cliff jumping, and nearby bungee and waterfall trail visits.",
    },
    {
      code: "06",
      title: "Group Retreats & Family Stays",
      description:
        "Expansive lawns, indoor-outdoor recreation, and attentive staff suited for corporate offsites, reunions, and family getaways.",
    },
  ],
  whyEyebrow: "Why Book Direct",
  whyHeading: "Trusted By Over 2,100 Travelers Visiting Rishikesh.",
  differentiators: [
    {
      icon: "leaf",
      title: "Scenic Landscaped Grounds",
      detail:
        "Guests consistently praise the lush greenery, tranquil fish ponds, and direct Heul River access steps from the camp.",
    },
    {
      icon: "utensils",
      title: "Freshly Prepared Meal Spreads",
      detail:
        "Buffet meals and evening snacks receive high marks for flavor, variety, and attentive dining service.",
    },
    {
      icon: "compass",
      title: "300m From Kalikund Waterfall",
      detail:
        "Easy walking access to Kalikund Waterfall along Neelkanth Temple Road while remaining connected to Rishikesh adventure hubs.",
    },
    {
      icon: "award",
      title: "Direct Group & Weekend Pricing",
      detail:
        "Speak directly with our reservation desk for custom family packages, corporate group tariffs, and meal-inclusive rates.",
    },
  ],
  reviewsEyebrow: "Guest Reviews",
  reviewsHeading: "Consistently Praised Across 2,100+ Verified Guest Ratings.",
  reviewsBadge: "4.6 Stars · 2,100+ Google & Justdial Reviews",
  reviews: [
    {
      category: "Ambiance & Grounds",
      quote:
        "Travelers frequently highlight the peaceful riverside location, landscaped gardens, fish ponds, and clean, spacious rooms.",
      source: "Google & Justdial Guest Summary",
    },
    {
      category: "Pool & Adventure",
      quote:
        "Guests love pairing morning river rafting and waterfall walks with relaxed afternoons around the outdoor swimming pool and evening bonfires.",
      source: "Rishikesh Stay Reviews",
    },
    {
      category: "Hospitality & Dining",
      quote:
        "Reviewers commend the friendly, cooperative staff and tasty in-house buffet meals across both weekend family trips and group tours.",
      source: "Verified Guest Consensus",
    },
  ],
  contactEyebrow: "Direct Reservations",
  contactHeading: "Plan Your Stay At Alligatorr Campry, Rishikesh.",
  contactDescription:
    "Call our booking desk directly or send your travel dates and group size to receive transparent package tariffs without aggregator markups.",
  addressLabel: "Resort Address",
  formSubmitLabel: "Request Direct Booking Quote",
  formServiceOptions: [
    "Weekend Camp & Meal Package",
    "Family Cottage Reservation",
    "Corporate or Group Retreat",
    "Stay + River Rafting Combo",
  ],
  footerLine:
    "Alligatorr Campry Camp & Resort · Ghattu Ghat, Neelkanth Temple Road, Rishikesh, Uttarakhand",
};

export default function AlligatorrCampryPage() {
  return <DemoLandingPage data={DATA} />;
}
