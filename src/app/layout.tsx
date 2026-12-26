import type { Metadata, Viewport } from "next";
import { Bodoni_Moda, Instrument_Serif, Inter, JetBrains_Mono } from "next/font/google";
import "./globals.css";
import { site } from "@/components/site/site";

const instrumentSerif = Instrument_Serif({
  subsets: ["latin"],
  weight: "400",
  style: ["normal", "italic"],
  variable: "--font-instrument",
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter-face",
  display: "swap",
});

const bodoniModa = Bodoni_Moda({
  subsets: ["latin"],
  weight: "500",
  variable: "--font-skynt",
  display: "swap",
});

/* Monospace is only used by the internal tooling screens. */
const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  weight: ["400", "500"],
  variable: "--font-mono-face",
  display: "swap",
});

const title = "Asenra — High-Speed Websites & Web Apps Engineered to Rank";
const description =
  "Asenra designs and builds fast, SEO/GEO/AEO-ready static websites, dynamic sites with admin dashboards, and custom web apps on Astro, Next.js, Cloudflare and Firebase. Honest pricing from ₹3,999 to ₹14,999.";

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: title,
    template: "%s — Asenra",
  },
  description,
  applicationName: "Asenra",
  keywords: [
    "website development India",
    "web app development India",
    "Astro website agency",
    "Next.js Firebase web app",
    "Cloudflare edge website",
    "technical SEO GEO AEO",
    "fast business website India",
    "affordable website maintenance",
  ],
  authors: [{ name: "Asenra", url: site.url }],
  creator: "Asenra",
  icons: {
    icon: "/favicon.png",
    shortcut: "/favicon.ico",
    apple: "/apple-touch-icon.png",
  },
  alternates: {
    canonical: "/",
  },
  openGraph: {
    type: "website",
    url: site.url,
    siteName: "Asenra",
    locale: "en_IN",
    title,
    description,
    images: [{ url: "/og-image.png", width: 1200, height: 630, alt: title }],
  },
  twitter: {
    card: "summary_large_image",
    title,
    description,
    images: ["/og-image.png"],
  },
  robots: {
    index: true,
    follow: true,
  },
  formatDetection: {
    telephone: false,
  },
};

export const viewport: Viewport = {
  themeColor: "#0A0A0A",
  colorScheme: "dark",
};

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebSite",
      "@id": `${site.url}/#website`,
      name: "Asenra",
      alternateName: ["Asenra.in", "Asenra Studio"],
      url: site.url,
      publisher: { "@id": `${site.url}/#organization` },
    },
    {
      "@type": "Organization",
      "@id": `${site.url}/#organization`,
      name: "Asenra",
      url: site.url,
      logo: `${site.url}/logo.png`,
      email: site.email,
      telephone: site.phone,
      sameAs: site.socials.map((social) => social.href),
    },
    {
      "@type": "ProfessionalService",
      "@id": `${site.url}/#service`,
      name: "Asenra",
      url: site.url,
      image: `${site.url}/og-image.png`,
      description,
      email: site.email,
      telephone: site.phone,
      priceRange: "₹",
      address: {
        "@type": "PostalAddress",
        addressRegion: "Maharashtra",
        addressCountry: "IN",
      },
      areaServed: { "@type": "Country", name: "India" },
      serviceType: [
        "Single-page static websites",
        "Multi-page business websites",
        "Dynamic websites with admin dashboard",
        "Custom web applications",
        "SEO, GEO and AEO optimization",
        "Website and web app maintenance",
      ],
      parentOrganization: { "@id": `${site.url}/#organization` },
    },
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en-IN"
      className={`${instrumentSerif.variable} ${inter.variable} ${jetbrainsMono.variable} ${bodoniModa.variable}`}
    >
      <head>
        <link rel="preconnect" href="https://api.fontshare.com" crossOrigin="" />
        <link rel="preconnect" href="https://cdn.fontshare.com" crossOrigin="" />
        <link
          rel="stylesheet"
          href="https://api.fontshare.com/v2/css?f[]=satoshi@400,401,500,501,700,701&display=swap"
        />
      </head>
      <body className="min-h-screen bg-canvas font-sans text-ink antialiased overflow-x-hidden">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c"),
          }}
        />
        {children}
      </body>
    </html>
  );
}
