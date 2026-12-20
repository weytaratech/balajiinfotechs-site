import type { Metadata, Viewport } from "next";
import { Archivo_Black, Inter } from "next/font/google";
import type { ReactNode } from "react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import FloatingActions from "@/components/FloatingActions";
import MotionProvider from "@/components/MotionProvider";
import { BUSINESS, PRODUCTS, SECONDARY_SERVICES } from "@/lib/data";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  weight: ["400", "500", "600", "700"],
});

const displayFont = Archivo_Black({
  subsets: ["latin"],
  variable: "--font-display",
  weight: ["400"],
});

export const metadata: Metadata = {
  metadataBase: new URL(BUSINESS.siteUrl),
  title: "Balaji Infotech – All IT Solutions | Complete IT, Security & Communication | Pune",
  description:
    "Balaji Infotech – All IT Solutions, Pune. Complete IT, Security & Communication Solutions for Offices, Industries, Schools, Hospitals, Commercial Buildings & Residential Projects. IP CCTV, IP EPABX/Intercom, Face Recognition Attendance, Door Access Control, AHUJA PA, Ravel/Agni Fire Alarm, UPS/Inverter, Server Racks, LAN/CCTV/Telephone/Electrical Cabling. Sales • Installation • Configuration • Service • AMC. Call 9623007657 / 9011904921.",
  keywords: [
    "Balaji Infotech",
    "IT solutions Pune",
    "CCTV Pune",
    "IP CCTV",
    "EPABX",
    "intercom",
    "face recognition attendance",
    "door access control",
    "AHUJA PA",
    "Ravel",
    "Agni fire alarm",
    "UPS inverter",
    "LAN cabling",
    "networking",
    "server rack",
    "patch panel",
    "AMC Pune",
  ],
  authors: [{ name: "Balaji Infotech" }],
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    title: "Balaji Infotech – All IT Solutions",
    description:
      "Complete IT, Security & Communication Solutions for Offices, Industries, Schools, Hospitals, Commercial Buildings & Residential Projects. Sales • Installation • Configuration • Service • AMC.",
    url: BUSINESS.siteUrl,
    siteName: "Balaji Infotech",
    images: [{ url: "/assets/logo.png", width: 600, height: 282, alt: "Balaji Infotech logo" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Balaji Infotech – All IT Solutions",
    images: ["/assets/logo.png"],
  },
  icons: { icon: "/assets/logo.png" },
};

export const viewport: Viewport = {
  themeColor: "#0a1f3a",
  width: "device-width",
  initialScale: 1,
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "LocalBusiness",
  name: "Balaji Infotech",
  alternateName: "BALAJI INFOTECH – ALL IT SOLUTIONS",
  description: BUSINESS.tagline,
  url: BUSINESS.siteUrl,
  telephone: ["+91-9623007657", "+91-9011904921", "+91-20-24429191"],
  email: BUSINESS.email,
  contactPoint: {
    "@type": "ContactPoint",
    telephone: "+91-9623007657",
    email: BUSINESS.email,
    contactType: "customer service",
  },
  address: {
    "@type": "PostalAddress",
    streetAddress:
      "Plot No.505 & 506, Shop No. H, Ground Floor, Sai Darshan Apartment, Rameshwar Mitra Mandal, Behind Bank Of Maharashtra, Parvati",
    addressLocality: "Pune",
    postalCode: "411009",
    addressRegion: "Maharashtra",
    addressCountry: "IN",
  },
  areaServed: ["Pune"],
  knowsAbout: [
    ...PRODUCTS.map((p) => p.subtitle),
    ...SECONDARY_SERVICES.map((s) => s.title),
    "System Installation, Configuration & Maintenance",
    "AMC – Annual Maintenance Contracts",
  ],
  sameAs: [BUSINESS.social.instagram, BUSINESS.social.facebook, BUSINESS.social.linkedin, BUSINESS.siteUrl],
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en" className={`${inter.variable} ${displayFont.variable}`}>
      <body className="font-sans">
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-[100] focus:rounded-md focus:bg-navy focus:px-4 focus:py-2 focus:text-white"
        >
          Skip to content
        </a>
        <MotionProvider>
          <Header />
          <main id="main">{children}</main>
          <Footer />
          <FloatingActions />
        </MotionProvider>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </body>
    </html>
  );
}
