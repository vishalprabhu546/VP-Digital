import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
});

export const metadata: Metadata = {
  title: "Vishal Prabhu — Software Developer & Digital Creator",
  description: "The professional portfolio of Vishal Prabhu, a Software Developer and Digital Creator specializing in building modern web experiences, creative digital solutions, and compelling visual stories.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${inter.variable} font-sans antialiased bg-[#121212] text-[#f5f5f7]`}>
        {children}
      </body>
    </html>
  );
}
