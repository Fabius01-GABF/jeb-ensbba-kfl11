import type { Metadata } from "next";
import { Poppins, Inter } from "next/font/google";
import "./globals.css";
import { site } from "@/content/site";
import { AnnouncementBar } from "@/components/AnnouncementBar";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { FloatingActionBar } from "@/components/FloatingActionBar";

const poppins = Poppins({
  subsets: ["latin"],
  weight: ["600", "700"],
  variable: "--font-poppins",
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-inter",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://jeb2027.example.org"), // À CONFIRMER : domaine officiel
  title: {
    default: site.seo.title,
    template: "%s | JEB 2027 — ENSBBA",
  },
  description: site.seo.description,
  openGraph: {
    title: site.seo.title,
    description: site.seo.description,
    locale: "fr_FR",
    type: "website",
    siteName: "JEB 2027",
  },
  twitter: {
    card: "summary_large_image",
    title: site.seo.title,
    description: site.seo.description,
  },
  other: {
    "theme-color": "#1E3A6B",
  },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Event",
    name: "Journée des Étudiants Biotechnologues (JEB) 2027 — 1re édition",
    description: site.seo.description,
    startDate: "2027-02-05T09:00:00+01:00",
    endDate: "2027-02-06T18:00:00+01:00",
    eventStatus: "https://schema.org/EventScheduled",
    eventAttendanceMode: "https://schema.org/OfflineEventAttendanceMode",
    location: {
      "@type": "Place",
      name: "ENSBBA — École Nationale Supérieure des Biosciences et Biotechnologies Appliquées",
      address: {
        "@type": "PostalAddress",
        addressLocality: "Dassa-Zoumè",
        addressCountry: "BJ",
      },
    },
    organizer: {
      "@type": "Organization",
      name: "BSFE ENSBBA",
    },
    inLanguage: "fr",
  };

  return (
    <html lang="fr" className={`${poppins.variable} ${inter.variable}`}>
      <body>
        <a className="skip-link" href="#contenu">
          Aller au contenu
        </a>
        <AnnouncementBar />
        <Header />
        <main id="contenu" className="min-h-screen pb-24 md:pb-0">
          {children}
        </main>
        <Footer />
        <FloatingActionBar />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </body>
    </html>
  );
}
