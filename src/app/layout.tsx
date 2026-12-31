import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter" });

const SITE_URL = "https://vishal-psi-sand.vercel.app";
const TITLE = "Prabhu Pixels — Vishal Prabhu | Websites & Video Editing";
const DESCRIPTION =
  "Vishal Prabhu builds websites that bring customers and edits reels that stop the scroll. Web development + video editing for businesses, creators and brands — working with clients everywhere, fully online.";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: TITLE,
  description: DESCRIPTION,
  applicationName: "Prabhu Pixels",
  authors: [{ name: "Vishal Prabhu" }],
  creator: "Vishal Prabhu",
  verification: {
    google: "041Lt1MpyBSxKr8wgwtf30cIOFWNcdlcqXifBrukN5w",
  },
  alternates: {
    canonical: `${SITE_URL}/`,
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  openGraph: {
    title: TITLE,
    description:
      "Websites that bring customers. Reels that stop the scroll. One person, both skills — message on WhatsApp to start.",
    url: `${SITE_URL}/`,
    siteName: "Prabhu Pixels",
    type: "website",
    locale: "en_IN",
    images: [
      {
        url: "/og-image.jpg",
        width: 1200,
        height: 630,
        alt: "Vishal Prabhu — Prabhu Pixels, websites and video editing",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: TITLE,
    description: "Websites that bring customers. Reels that stop the scroll.",
    images: ["/og-image.jpg"],
  },
};

// Structured data: who this is and what he offers. No location, no pricing,
// no phone number — none of those are shown on the site.
const structuredData = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebSite",
      "@id": `${SITE_URL}/#website`,
      url: `${SITE_URL}/`,
      name: "Prabhu Pixels",
      description: DESCRIPTION,
      inLanguage: "en",
      publisher: { "@id": `${SITE_URL}/#business` },
    },
    {
      "@type": "ProfessionalService",
      "@id": `${SITE_URL}/#business`,
      name: "Prabhu Pixels",
      url: `${SITE_URL}/`,
      logo: `${SITE_URL}/logo.png`,
      image: `${SITE_URL}/og-image.jpg`,
      slogan: "Websites that bring customers. Reels that stop the scroll.",
      founder: { "@id": `${SITE_URL}/#vishal` },
      sameAs: [
        "https://www.instagram.com/__vishalprabhu546__/",
        "https://www.linkedin.com/in/gvishalvprabhu/",
      ],
      makesOffer: [
        {
          "@type": "Offer",
          itemOffered: { "@type": "Service", name: "Web Development" },
        },
        {
          "@type": "Offer",
          itemOffered: { "@type": "Service", name: "Video Editing" },
        },
      ],
    },
    {
      "@type": "Person",
      "@id": `${SITE_URL}/#vishal`,
      name: "Vishal Prabhu",
      url: `${SITE_URL}/`,
      jobTitle: "Web Developer & Video Editor",
      worksFor: { "@id": `${SITE_URL}/#business` },
      sameAs: [
        "https://www.instagram.com/__vishalprabhu546__/",
        "https://www.linkedin.com/in/gvishalvprabhu/",
      ],
    },
  ],
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body className={`${inter.variable} font-sans antialiased`}>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
        />
        {children}
      </body>
    </html>
  );
}
