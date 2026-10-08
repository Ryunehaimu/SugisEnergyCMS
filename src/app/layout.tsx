import type { Metadata } from "next";
import Script from "next/script";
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
  // Favicon accepts an image URL (/uploads/x.png) OR plain text/letter —
  // a letter is rendered into an orange-circle SVG icon on the fly.
  let faviconIcon: string | undefined;
  const letterIcon = (ch: string) =>
    `data:image/svg+xml,${encodeURIComponent(
      `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64"><circle cx="32" cy="32" r="32" fill="#FF6B00"/><text x="32" y="44" font-family="Arial,sans-serif" font-size="34" font-weight="bold" fill="#ffffff" text-anchor="middle">${ch}</text></svg>`
    )}`;
  try {
    if (typeof favicon === 'string' && favicon) {
      faviconIcon =
        favicon.startsWith('/') || favicon.startsWith('http')
          ? favicon
          : letterIcon([...favicon][0]?.toUpperCase() ?? 'S');
    } else {
      // No favicon.ico file — default to the "S" letter icon.
      faviconIcon = letterIcon('S');
    }
  } catch {
    faviconIcon = undefined;
  }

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
  icons: faviconIcon ? { icon: faviconIcon } : undefined,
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
        {/* Google Tag Manager */}
        <Script id="gtm" strategy="afterInteractive">
          {`(function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':
new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],
j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';j.async=true;j.src=
'https://www.googletagmanager.com/gtm.js?id='+i+dl;f.parentNode.insertBefore(j,f);
})(window,document,'script','dataLayer','GTM-WNSG7VBD');`}
        </Script>
        {/* Google Tag Manager (noscript) */}
        <noscript>
          <iframe
            src="https://www.googletagmanager.com/ns.html?id=GTM-WNSG7VBD"
            height="0"
            width="0"
            style={{ display: 'none', visibility: 'hidden' }}
          />
        </noscript>
        {/* End Google Tag Manager */}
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
