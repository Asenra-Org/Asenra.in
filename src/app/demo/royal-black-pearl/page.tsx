import type { Metadata } from "next";
import {
  DemoLandingPage,
  type DemoLandingData,
} from "@/components/demo/DemoLandingPage";

export const metadata: Metadata = {
  title:
    "Royal Black Pearl | Boutique Riverside Stay & Garden Retreat on Sahastradhara Road, Dehradun",
  description:
    "Royal Black Pearl near Majhara Gaon and Narsingh Mandir on Sahastradhara Road, Dehradun offers tranquil riverside rooms, lush lawns, home-style dining, and pet-friendly hospitality.",
};

const DATA: DemoLandingData = {
  theme: "botanical",
  businessName: "Royal Black Pearl",
  taglineLocation: "Sahastradhara Road · Dehradun",
  navServicesLabel: "Stay",
  navContactLabel: "Reserve",
  phoneDisplay: "+91 90087 51989",
  phoneHref: "+919008751989",
  mapsUrl:
    "https://www.google.com/maps/search/?api=1&query=Royal+Black+Pearl+Majhara+Gaon+Sahastradhara+Road+Dehradun",
  address:
    "Majhara Gaon, Near New Bridge & Narsingh Mandir, Sahastradhara Road, Dehradun, Uttarakhand 248013",
  hoursLabel: "Guest Desk",
  hoursLines: [
    "Direct Room & Group Reservations: Open Daily",
    "Call ahead to confirm check-in & meal preferences",
  ],
  heroBadge: "4.7 / 5 Rating · 90+ Guest Reviews · Sahastradhara, Dehradun",
  heroTitleStart: "Quiet Hills,",
  heroTitleAccent: "Riverside Stillness",
  heroTitleEnd: "Near Sahastradhara.",
  heroDescription:
    "Set beside lush greenery and mountain streams in Majhara Gaon off Sahastradhara Road, Royal Black Pearl offers serene boutique rooms, home-style fresh meals, and warm personal hospitality away from Dehradun's city rush.",
  heroPrimaryCta: "Check Room Availability",
  metrics: [
    { value: "4.7 / 5", label: "Guest Rating" },
    { value: "90+", label: "Verified Reviews" },
    { value: "Riverside", label: "Garden Setting" },
  ],
  snapshotEyebrow: "Retreat Highlights",
  snapshotTitle: "Sahastradhara Riverside Sanctuary",
  snapshotIcon: "leaf",
  snapshotItems: [
    {
      title: "Boutique Valley-View Rooms",
      meta: "Air-conditioned and heated rooms with modern bath amenities",
    },
    {
      title: "Fresh Home-Style Dining",
      meta: "Warm, freshly prepared North Indian and comfort meals on-site",
    },
    {
      title: "Lush Lawns & Riverside Access",
      meta: "Peaceful garden seating close to Sahastradhara's natural springs",
    },
    {
      title: "Family & Pet-Friendly Stay",
      meta: "Welcoming atmosphere suited for couples, families, and small groups",
    },
  ],
  aboutEyebrow: "About The Retreat",
  aboutHeading: "An Offbeat Dehradun Escape Rooted In Calm And Hospitality.",
  aboutParagraphs: [
    "Located near Majhara Gaon and Narsingh Mandir along Sahastradhara Road, Royal Black Pearl provides travelers with a peaceful riverside and garden-fringed stay just minutes from Sahastradhara's natural sulphur springs.",
    "Guests return for the unhurried natural quiet, attentive host care, spotless rooms with Wi-Fi and climate control, and freshly cooked food that feels genuinely welcoming after a day in the foothills.",
  ],
  servicesEyebrow: "Stays & Amenities",
  servicesHeading: "Thoughtful Comfort Surrounded By Dehradun Foothill Greenery.",
  services: [
    {
      code: "01",
      title: "Boutique Guest Rooms",
      description:
        "Clean, well-curated bedrooms featuring comfortable bedding, flat-screen TVs, and quality toiletries.",
    },
    {
      code: "02",
      title: "Riverside & Garden Lawns",
      description:
        "Open green spaces and tranquil riverside views designed for morning tea and quiet evening walks.",
    },
    {
      code: "03",
      title: "In-House Fresh Kitchen",
      description:
        "Wholesome, freshly cooked meals prepared on-site for families, weekenders, and small retreat groups.",
    },
    {
      code: "04",
      title: "All-Season Climate Comfort",
      description:
        "Air conditioning for summer afternoons, heating support for cool winter nights, and reliable Wi-Fi.",
    },
    {
      code: "05",
      title: "Pet-Friendly Getaways",
      description:
        "Outdoor garden access and a relaxed, family-oriented policy welcoming guests traveling with pets.",
    },
    {
      code: "06",
      title: "Direct Group Bookings",
      description:
        "Seamless direct coordination with hosts for multi-room family weekends and Dehradun-Mussoorie stopovers.",
    },
  ],
  whyEyebrow: "Why Stay Here",
  whyHeading: "Rated 4.7 Stars Across Google And Justdial Guest Reviews.",
  differentiators: [
    {
      icon: "leaf",
      title: "Offbeat Nature Setting",
      detail:
        "Tucked away from main-road traffic near Sahastradhara streams while staying well connected to Dehradun.",
    },
    {
      icon: "utensils",
      title: "Praised Home-Style Food",
      detail:
        "Guests frequently compliment the taste, freshness, and warmth of meals served right on the property.",
    },
    {
      icon: "users",
      title: "Attentive Personal Hosts",
      detail:
        "Warm management and helpful staff ensure smooth check-ins, local guidance, and personalized care.",
    },
    {
      icon: "shield",
      title: "Spotless Room Upkeep",
      detail:
        "Consistent praise across travel platforms for clean rooms, fresh linens, and peaceful garden maintenance.",
    },
  ],
  reviewsEyebrow: "Guest Voices",
  reviewsHeading: "Trusted By Families, Couples, And Weekend Travelers.",
  reviewsBadge: "4.7 Stars · 90+ Justdial & Google Reviews",
  reviews: [
    {
      category: "Tranquil Surroundings",
      quote:
        "Travelers love the offbeat, green riverside atmosphere near Sahastradhara springs—ideal for unwinding away from city noise.",
      source: "Google Dehradun Summary",
    },
    {
      category: "Hospitality & Dining",
      quote:
        "Reviewers consistently praise the welcoming staff, responsive management, and delicious, freshly prepared on-site food.",
      source: "Justdial Guest Consensus",
    },
    {
      category: "Clean Boutique Rooms",
      quote:
        "Appreciated by families and pet-owners for neat room standards, peaceful lawns, and attentive personal service.",
      source: "Travel Directory Feedback",
    },
  ],
  contactEyebrow: "Direct Reservations",
  contactHeading: "Book Directly With Royal Black Pearl In Dehradun.",
  contactDescription:
    "Call +91 90087 51989 or submit your travel dates below to check direct room tariffs, family stays, and meal packages without OTA fees.",
  addressLabel: "Property Address",
  formSubmitLabel: "Request Direct Room Availability",
  formServiceOptions: [
    "Weekend Couple / Deluxe Room Stay",
    "Family Multi-Room Booking",
    "Pet-Friendly Stay Inquiry",
    "Small Group Retreat & Meals",
  ],
  footerLine:
    "Royal Black Pearl · Majhara Gaon, Near Narsingh Mandir, Sahastradhara Road, Dehradun",
};

export default function RoyalBlackPearlPage() {
  return <DemoLandingPage data={DATA} />;
}
