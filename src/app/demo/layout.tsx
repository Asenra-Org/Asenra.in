import type { Metadata } from "next";
import {
  Playfair_Display,
  Plus_Jakarta_Sans,
  Space_Grotesk,
  DM_Sans,
  JetBrains_Mono,
} from "next/font/google";
import "./demo.css";

const playfair = Playfair_Display({
  subsets: ["latin"],
  variable: "--font-demo-serif",
  display: "swap",
});

const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-demo-jakarta",
  display: "swap",
});

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  variable: "--font-demo-display",
  display: "swap",
});

const dmSans = DM_Sans({
  subsets: ["latin"],
  variable: "--font-demo-sans",
  display: "swap",
});

const jetbrains = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-demo-mono",
  display: "swap",
});

export const metadata: Metadata = {
  robots: {
    index: false,
    follow: false,
  },
};

export default function DemoSectionLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <div
      data-demo-shell
      className={`${playfair.variable} ${jakarta.variable} ${spaceGrotesk.variable} ${dmSans.variable} ${jetbrains.variable}`}
    >
      {children}
    </div>
  );
}
