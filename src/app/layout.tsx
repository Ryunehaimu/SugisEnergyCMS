import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import { Providers } from "./providers";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import cmsData from "@/data/cms.json";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Sugih Energy - Energy for Indonesia",
  description: "Pioneering responsible oil and natural gas resource exploration across prime Sumatra basins.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${inter.variable} h-full antialiased dark`}
    >
      <body className="min-h-full flex flex-col bg-[#0B1117] text-foreground">
        <Providers>
          <Navbar />
          {children}
          <Footer cms={cmsData} />
        </Providers>
      </body>
    </html>
  );
}
