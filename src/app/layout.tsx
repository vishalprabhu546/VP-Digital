import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter" });

export const metadata: Metadata = {
  metadataBase: new URL("https://vishal-psi-sand.vercel.app"),
  title: "Prabhu Pixels — Vishal Prabhu | Websites & Video Editing",
  description:
    "Vishal Prabhu builds websites that bring customers and edits reels that stop the scroll. Web development + video editing for businesses, creators and brands — working with clients everywhere, fully online.",
  openGraph: {
    title: "Prabhu Pixels — Vishal Prabhu | Websites & Video Editing",
    description:
      "Websites that bring customers. Reels that stop the scroll. One person, both skills — message on WhatsApp to start.",
    type: "website",
    locale: "en_IN",
    images: [{ url: "/logo.png", width: 600, height: 600, alt: "Prabhu Pixels logo" }],
  },
  twitter: {
    card: "summary",
    title: "Prabhu Pixels — Vishal Prabhu | Websites & Video Editing",
    description: "Websites that bring customers. Reels that stop the scroll.",
    images: ["/logo.png"],
  },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body className={`${inter.variable} font-sans antialiased`}>{children}</body>
    </html>
  );
}
