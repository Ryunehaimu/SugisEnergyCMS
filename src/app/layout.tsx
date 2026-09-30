import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import { Providers } from "./providers";
import SiteChrome from "@/components/SiteChrome";
import Tracker from "@/components/Tracker";
import { getCmsData } from "@/lib/cms";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

export async function generateMetadata(): Promise<Metadata> {
  const cms = await getCmsData();
  const favicon = cms?.site?.favicon;

  return {
  title: "Sugih Energy - Energy for Indonesia",
  description: "Pioneering responsible oil and natural gas resource exploration across prime Sumatra basins.",
  keywords: [
    "Sugih Energy",
    "Oil and Gas Indonesia",
    "Upstream Exploration",
    "Sumatra Basins",
    "Energy Company",
    "Hydrocarbon Exploration",
    "SKK Migas"
  ],
  authors: [{ name: "Sugih Energy" }],
  creator: "Sugih Energy",
  publisher: "Sugih Energy",
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
  openGraph: {
    type: "website",
    locale: "en_ID",
    url: "https://sugihenergy.com",
    title: "Sugih Energy - Energy for Indonesia",
    description: "Pioneering responsible oil and natural gas resource exploration across prime Sumatra basins.",
    siteName: "Sugih Energy",
    images: [
      {
        url: "/og-image.jpg",
        width: 1200,
        height: 630,
        alt: "Sugih Energy",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Sugih Energy - Energy for Indonesia",
    description: "Pioneering responsible oil and natural gas resource exploration across prime Sumatra basins.",
    images: ["/og-image.jpg"],
  },
  icons: favicon ? { icon: favicon } : undefined,
  };
}

// CMS content lives in the database — always render at request time so
// admin changes are visible immediately.
export const dynamic = "force-dynamic";

export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const cms = await getCmsData();

  return (
    <html
      lang="en"
      className={`${inter.variable} h-full antialiased dark`}
    >
      <body className="min-h-full flex flex-col bg-[#0B1117] text-foreground">
        <Providers>
          <Tracker />
          <SiteChrome cms={cms}>
            {children}
          </SiteChrome>
        </Providers>
      </body>
    </html>
  );
}
