import type { Metadata, Viewport } from "next";
import { Inter, Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";
import { BUSINESS_INFO } from "@/data/business";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

const jakarta = Plus_Jakarta_Sans({
  variable: "--font-jakarta",
  subsets: ["latin"],
  weight: ["500", "600", "700", "800"],
  display: "swap",
});

export const viewport: Viewport = {
  themeColor: "#0a192f",
  width: "device-width",
  initialScale: 1,
};

export const metadata: Metadata = {
  title: "Blue Pro Cab | Reliable Taxi Service in Patna – Local & Outstation",
  description:
    "Blue Pro Cab provides reliable local and outstation taxi services in Patna, Bihar. Book Dzire, Ertiga, Innova & Wedding Cars for city tours, airport & railway pickup, corporate travel, Ranchi, Kolkata & all-India trips. Call 8409408169.",
  keywords: [
    "Blue Pro Cab",
    "Taxi service in Patna",
    "Patna cab booking",
    "Local taxi Patna",
    "Outstation taxi Patna",
    "Patna to Ranchi taxi",
    "Patna to Kolkata taxi",
    "Patna airport pickup",
    "Patna wedding car rental",
    "Anisabad Patna taxi",
  ],
  openGraph: {
    title: "Blue Pro Cab | Your Journey, Our Priority – Patna Taxi Service",
    description:
      "Reliable local and outstation taxi services from Patna, Bihar. Dzire Sedan, Ertiga SUV, Innova MPV & Luxury Wedding Cars. Call 8409408169.",
    type: "website",
    locale: "en_IN",
    siteName: BUSINESS_INFO.name,
  },
  twitter: {
    card: "summary_large_image",
    title: "Blue Pro Cab | Patna Local & Outstation Taxi Service",
    description:
      "Clean, punctual, and reliable cab service in Patna. Book via WhatsApp or call 8409408169.",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${inter.variable} ${jakarta.variable} antialiased`}
    >
      <body className="min-h-screen bg-white text-[#0a192f] selection:bg-[#eab308]/30 selection:text-[#0a192f]">
        {children}
      </body>
    </html>
  );
}
