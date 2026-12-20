import type { Metadata, Viewport } from "next";
import { Bricolage_Grotesque, Plus_Jakarta_Sans, Space_Mono } from "next/font/google";
import AnalyticsTracker from "@/components/AnalyticsTracker";
import "./globals.css";

const display = Bricolage_Grotesque({
  variable: "--font-display",
  subsets: ["latin"],
  weight: ["500", "600", "700", "800"],
});

const sans = Plus_Jakarta_Sans({
  variable: "--font-sans",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

const mono = Space_Mono({
  variable: "--font-mono",
  subsets: ["latin"],
  weight: ["400", "700"],
});

const SITE_URL =
  process.env.NEXT_PUBLIC_SITE_URL ||
  (process.env.VERCEL_PROJECT_PRODUCTION_URL
    ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
    : "http://localhost:3000");

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: "Formation PNC à Alger — 60 h de vol réel | E.S.AERO",
  description:
    "Hôtesse de l'air & Steward : 3 semaines de théorie, 7 jours de pratique sur simulateur et 60 h de vol réel en compagnie aérienne partenaire. E.S.AERO, depuis 2015 à Alger.",
  robots: { index: false, follow: false },
  icons: { icon: "/images/logo.png" },
  openGraph: {
    title: "La formation PNC qui se termine à bord — E.S.AERO",
    description:
      "Théorie, pratique sur simulateur, puis 60 h de vol réel. Depuis 2015 à Alger.",
    images: ["/images/hero-aircraft.jpg"],
    locale: "fr_DZ",
    type: "website",
  },
};

export const viewport: Viewport = {
  themeColor: "#f4f7fb",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="fr"
      className={`${display.variable} ${sans.variable} ${mono.variable}`}
    >
      <body>
        {children}
        <AnalyticsTracker />
      </body>
    </html>
  );
}
