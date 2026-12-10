import type { Metadata } from "next";
import {
  DemoLandingPage,
  type DemoLandingData,
} from "@/components/demo/DemoLandingPage";

export const metadata: Metadata = {
  title:
    "The Corner Cafe | Pizzas, Cold Coffee, Books & Gaming Lounge on Waghodia Road, Vadodara",
  description:
    "The Corner Cafe at Shop No. 33, Phoenix Resicom, Near Vaikunth Char Rasta, Waghodia Road, Vadodara serves freshly baked pizzas, burgers, thickshakes, and coffee in a cozy book-and-game cafe.",
};

const DATA: DemoLandingData = {
  theme: "ivory",
  businessName: "The Corner Cafe",
  taglineLocation: "Waghodia Road · Vadodara",
  navServicesLabel: "Menu",
  navContactLabel: "Visit Us",
  phoneDisplay: "+91 73592 95384",
  phoneHref: "+917359295384",
  instagramHandle: "@thecornercafe_vadodara",
  instagramUrl: "https://www.instagram.com/thecornercafe_vadodara/",
  mapsUrl:
    "https://www.google.com/maps/search/?api=1&query=The+Corner+Cafe+Phoenix+Resicom+Vaikunth+Char+Rasta+Waghodia+Road+Vadodara",
  address:
    "Shop No. 33, Phoenix Resicom, Near Vaikunth Char Rasta, Waghodia Road, Vadodara, Gujarat 390019",
  hoursLabel: "Cafe Hours",
  hoursLines: [
    "Monday – Sunday: 9:30 AM – 11:00 PM",
    "Alternate Desk: +91 98752 49956",
  ],
  heroBadge: "4.3 / 5 Rating · 315+ Ratings · Waghodia Road, Vadodara",
  heroTitleStart: "Cozy Coffee,",
  heroTitleAccent: "Fresh Comfort Bites",
  heroTitleEnd: "And Unhurried Hangouts.",
  heroDescription:
    "Tucked inside Phoenix Resicom near Vaikunth Char Rasta, The Corner Cafe pairs pocket-friendly kulhad pizzas, burgers, thickshakes, and cold coffees with soothing music, books, and games for Vadodara groups and students.",
  heroPrimaryCta: "Reserve A Table",
  metrics: [
    { value: "4.3 / 5", label: "Diner Rating" },
    { value: "315+", label: "Justdial Reviews" },
    { value: "11:00 PM", label: "Late Evening Close" },
  ],
  snapshotEyebrow: "Cafe Experience",
  snapshotTitle: "Phoenix Resicom Hangout Spot",
  snapshotIcon: "utensils",
  snapshotItems: [
    {
      title: "Kulhad & Margherita Pizzas",
      meta: "Freshly baked crusts, garlic breads, and cheesy comfort snacks",
    },
    {
      title: "Cold Coffee & Thickshakes",
      meta: "Signature hazelnut coffee, Oreo shakes, and soothing lemongrass tea",
    },
    {
      title: "Books & Gaming Corners",
      meta: "Relaxed shelves, board games, and console play for group meetups",
    },
    {
      title: "Student-Friendly Value Menu",
      meta: "Generous portions and accessible pricing right off Waghodia Road",
    },
  ],
  aboutEyebrow: "About The Corner Cafe",
  aboutHeading: "Vadodara's Laid-Back Spot For Good Food, Music, And Conversations.",
  aboutParagraphs: [
    "Located at Shop No. 33 in Phoenix Resicom near Vaikunth Char Rasta on Waghodia Road, The Corner Cafe was built as a welcoming third place where friends, college students, and families can linger over hot brews and fresh snacks.",
    "Guests appreciate the greenery-accented interior, warm playlist, clean preparation counter, and engaging mix of books and games that turn an ordinary coffee stop into a memorable evening hangout.",
  ],
  servicesEyebrow: "Signature Offerings",
  servicesHeading: "Crowd-Favorite Bites, Brews, And Group Hangout Perks.",
  services: [
    {
      code: "01",
      title: "Artisan & Kulhad Pizzas",
      description:
        "Crisp Margherita, signature Kulhad Pizza, and Monaco Pizza served hot with generous cheese pulls.",
    },
    {
      code: "02",
      title: "Burgers, Sandwiches & Garlic Bread",
      description:
        "Grilled veggie burgers, toasted club sandwiches, and chilli corn cheese garlic bread made fresh to order.",
    },
    {
      code: "03",
      title: "Cold Coffees & Thickshakes",
      description:
        "Classic cold coffee, hazelnut brews, and thick Oreo shakes crafted for warm Vadodara afternoons.",
    },
    {
      code: "04",
      title: "Hot Coffee & Lemongrass Tea",
      description:
        "Comforting brewed coffees and aromatic teas ideal for quiet reading sessions or catch-ups.",
    },
    {
      code: "05",
      title: "Books & Board Game Lounge",
      description:
        "Curated reading corners alongside casual board and gaming setups for unhurried group sessions.",
    },
    {
      code: "06",
      title: "Small Group & Birthday Meetups",
      description:
        "Pocket-friendly combo spreads and cozy seating tailored for casual student and family celebrations.",
    },
  ],
  whyEyebrow: "Why Guests Return",
  whyHeading: "Rated 4.3 Stars Across 315+ Vadodara Guest Ratings.",
  differentiators: [
    {
      icon: "sparkles",
      title: "Warm, Aesthetic Seating",
      detail:
        "Indoor greenery, comfortable booth seating, and soothing music create a calm escape off Waghodia Road.",
    },
    {
      icon: "flame",
      title: "Pocket-Friendly Pricing",
      detail:
        "Regularly praised by college groups and families for generous food quality without inflated cafe markups.",
    },
    {
      icon: "award",
      title: "Clean & Hygienic Prep",
      detail:
        "Guests highlight attentive table hospitality and consistently neat kitchen and dining upkeep.",
    },
    {
      icon: "clock",
      title: "Open Until 11:00 PM",
      detail:
        "Serving morning cravings, afternoon study breaks, and late-evening dessert and coffee runs every day.",
    },
  ],
  reviewsEyebrow: "Guest Reviews",
  reviewsHeading: "Loved By Waghodia Road Regulars And Students.",
  reviewsBadge: "4.3 Stars · 315+ Justdial & Magicpin Ratings",
  reviews: [
    {
      category: "Cozy Vibe & Games",
      quote:
        "Guests call it a warm, aesthetic hangout with soothing music, books, and fun games ideal for friends and couples.",
      source: "Justdial Vadodara Summary",
    },
    {
      category: "Coffee & Comfort Menu",
      quote:
        "Frequent praise for cold coffee, Oreo shakes, chilli corn garlic bread, and freshly baked Margherita and Kulhad pizzas.",
      source: "Magicpin & Wheree Feedback",
    },
    {
      category: "Great Value",
      quote:
        "Appreciated as a pocket-friendly Waghodia Road cafe delivering welcoming hospitality and solid portions.",
      source: "Local Diner Consensus",
    },
  ],
  contactEyebrow: "Plan A Hangout",
  contactHeading: "Drop By The Corner Cafe On Waghodia Road.",
  contactDescription:
    "Call +91 73592 95384 (or +91 98752 49956) or send a quick message below to reserve seating for a group meetup or small celebration.",
  addressLabel: "Cafe Address",
  formSubmitLabel: "Send Table / Group Inquiry",
  formServiceOptions: [
    "Group Table Reservation",
    "Small Birthday / Meetup Booking",
    "Menu & Combo Inquiry",
    "Takeaway / Bulk Snack Order",
  ],
  footerLine:
    "The Corner Cafe · Shop No. 33, Phoenix Resicom, Near Vaikunth Char Rasta, Waghodia Road, Vadodara",
};

export default function TheCornerCafePage() {
  return <DemoLandingPage data={DATA} />;
}
