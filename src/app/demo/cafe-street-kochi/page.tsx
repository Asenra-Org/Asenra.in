import type { Metadata } from "next";
import {
  DemoLandingPage,
  type DemoLandingData,
} from "@/components/demo/DemoLandingPage";

export const metadata: Metadata = {
  title:
    "Cafe Street | Arabian Grills, Biryani, Indo-Chinese & Casual Dining in Thrippunithura, Kochi",
  description:
    "Cafe Street at Edayalil Shopping Complex on Hill Palace Road near East Fort Gate, Thrippunithura, Kochi serves charcoal Alfaham, Shawaya, dum biryani, Indo-Chinese bowls, and shakes daily from 12:00 PM to 11:00 PM.",
};

const DATA: DemoLandingData = {
  theme: "botanical",
  businessName: "Cafe Street",
  taglineLocation: "Hill Palace Road · Thrippunithura · Kochi",
  navServicesLabel: "Menu",
  navContactLabel: "Visit",
  phoneDisplay: "+91 98478 55877",
  phoneHref: "+919847855877",
  mapsUrl:
    "https://www.google.com/maps/search/?api=1&query=Cafe+Street+Edayalil+Shopping+Complex+Hill+Palace+Road+Thrippunithura+Kochi",
  address:
    "Edayalil Shopping Complex (Below KSFE), 20/688-J, Hill Palace Road, Near East Fort Gate, Kannankulangara, Thrippunithura, Kochi, Kerala 682301",
  hoursLabel: "Dining Hours",
  hoursLines: [
    "Monday – Sunday: 12:00 PM – 11:00 PM",
    "Dine-in, takeaway, and group table inquiries on +91 98478 55877",
  ],
  heroBadge: "1,100+ Verified Ratings · East Fort Gate · Thrippunithura, Kochi",
  heroTitleStart: "Charcoal Grills,",
  heroTitleAccent: "Fragrant Mandi &",
  heroTitleEnd: "Late-Night Bites.",
  heroDescription:
    "Set on Hill Palace Road near East Fort Gate in Thrippunithura, Cafe Street brings together smoky Arabian Alfaham and Shawaya grills, layered biryanis, Indo-Chinese stir-fries, and casual hangout dining till 11:00 PM daily.",
  heroPrimaryCta: "Book A Table Or Order",
  metrics: [
    { value: "4.0 / 5", label: "Platform Aggregate" },
    { value: "1,100+", label: "Diner Ratings" },
    { value: "12–11 PM", label: "Open Daily" },
  ],
  snapshotEyebrow: "Kitchen Highlights",
  snapshotTitle: "Thrippunithura Casual Dining & Grill",
  snapshotIcon: "utensils",
  snapshotItems: [
    {
      title: "Arabian Alfaham & Shawaya",
      meta: "Charcoal-grilled spiced chicken, shawarma rolls, and smoky platters",
    },
    {
      title: "Mandi & Signature Biryanis",
      meta: "Generous aromatic rice platters crafted for solo diners and groups",
    },
    {
      title: "Indo-Chinese & North Indian",
      meta: "Wok-tossed noodles, fried rice, tandoori specialties, and rich gravies",
    },
    {
      title: "Pocket-Friendly Hangout Spot",
      meta: "Relaxed seating below KSFE near East Fort Gate open until 11:00 PM",
    },
  ],
  aboutEyebrow: "About Cafe Street",
  aboutHeading: "A Go-To Grill And Multi-Cuisine Hub Near East Fort Gate.",
  aboutParagraphs: [
    "Situated at Edayalil Shopping Complex below KSFE on Hill Palace Road in Kannankulangara, Cafe Street has become a familiar dining stop for students, families, and evening diners across Thrippunithura and East Kochi.",
    "Known for generous portions, value-driven pricing, and a menu bridging Arabian barbecue, Mandi, North Indian tandoori curries, and Indo-Chinese classics, the kitchen welcomes walk-in guests and takeaway orders every day from noon till 11:00 PM.",
  ],
  servicesEyebrow: "Signature Specialties",
  servicesHeading: "Freshly Grilled Platters, Biryanis, And Comfort Favorites.",
  services: [
    {
      code: "01",
      title: "Alfaham & Charcoal Grills",
      description:
        "Marinated chicken slow-grilled over charcoal in classic, pepper, and peri-peri styles served with kuboos and garlic dip.",
    },
    {
      code: "02",
      title: "Arabian Mandi & Biryani",
      description:
        "Fragrant long-grain rice dishes layered with tender spiced meats and traditional accompaniments for hearty group dining.",
    },
    {
      code: "03",
      title: "Shawaya & Shawarma Wraps",
      description:
        "Rotisserie-roasted chicken and freshly carved wraps built for quick evening meals and late-night cravings.",
    },
    {
      code: "04",
      title: "North Indian & Tandoori",
      description:
        "Tandoori chicken, butter-rich curries, and crisp Indian breads prepared fresh to order for family dinners.",
    },
    {
      code: "05",
      title: "Indo-Chinese Wok Classics",
      description:
        "Savory fried rice, hakka noodles, and crispy starters popular with college groups and casual evening diners.",
    },
    {
      code: "06",
      title: "Fast Bites & Beverages",
      description:
        "Refreshing cold beverages, shakes, and quick snack plates rounding out every lunch and dinner visit.",
    },
  ],
  whyEyebrow: "Why Guests Visit",
  whyHeading: "Backed By Over 1,100 Diner Ratings Across Kochi Platforms.",
  differentiators: [
    {
      icon: "flame",
      title: "Crowd-Favorite Grill & Mandi Menu",
      detail:
        "Popular across Thrippunithura food circles for smoky Alfaham, Shawaya, and hearty biryani portions.",
    },
    {
      icon: "utensils",
      title: "Generous, Value-Driven Portions",
      detail:
        "Praised by regular patrons for satisfying serving sizes suited to group outings and family takeaways.",
    },
    {
      icon: "compass",
      title: "Central Hill Palace Road Spot",
      detail:
        "Easy access near East Fort Gate and Kizhakkekotta in Thrippunithura with landmark visibility below KSFE.",
    },
    {
      icon: "clock",
      title: "Continuous 12:00 PM – 11:00 PM Service",
      detail:
        "Open seven days a week across lunch, evening cafe hours, and late-evening dinner service.",
    },
  ],
  reviewsEyebrow: "Diner Feedback",
  reviewsHeading: "A Popular Thrippunithura Favorite On Swiggy And Justdial.",
  reviewsBadge: "4.0 Aggregate · 1,100+ Verified Diner Ratings",
  reviews: [
    {
      category: "Grills & Biryani Taste",
      quote:
        "Local diners frequently highlight the flavorful Alfaham, Shawaya, and biryani varieties for everyday cravings.",
      source: "Kochi Food Platform Consensus",
    },
    {
      category: "Portions & Value",
      quote:
        "Regularly appreciated for generous serving sizes and budget-friendly pricing ideal for friends and families.",
      source: "Justdial & Swiggy Feedback",
    },
    {
      category: "Prompt Takeaway & Service",
      quote:
        "Patrons note quick order turnaround and convenient access right along Hill Palace Road near East Fort Gate.",
      source: "Thrippunithura Diner Reviews",
    },
  ],
  contactEyebrow: "Reserve Or Order Direct",
  contactHeading: "Dine At Cafe Street On Hill Palace Road, Kochi.",
  contactDescription:
    "Call +91 98478 55877 for direct takeaway, group table inquiries, or catering requests without third-party wait.",
  addressLabel: "Restaurant Address",
  formSubmitLabel: "Send Table / Takeaway Request",
  formServiceOptions: [
    "Table Reservation (Dine-In)",
    "Direct Takeaway / Pickup Order",
    "Group / College Gathering Booking",
    "Bulk Mandi & Biryani Party Order",
  ],
  footerLine:
    "Cafe Street · Edayalil Shopping Complex, Hill Palace Road, East Fort Gate, Thrippunithura, Kochi 682301",
};

export default function CafeStreetKochiPage() {
  return <DemoLandingPage data={DATA} />;
}
