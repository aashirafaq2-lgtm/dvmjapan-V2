import type { Metadata } from "next";
import { Inter, Poppins, Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";
import ModernHeader from "@/components/layout/ModernHeader";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});
const poppins = Poppins({
  weight: ["600", "700", "800"],
  subsets: ["latin"],
  variable: "--font-poppins",
  display: "swap",
});
const plusJakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-jakarta",
  display: "swap",
  weight: ["400", "500", "600", "700"],
});
import Footer from "@/components/layout/Footer";
import FloatingWidgets from "@/components/layout/FloatingWidgets";
import PageTransition from "@/components/animations/PageTransition";
import GSAPButtonHoverInit from "@/components/animations/GSAPButtonHoverInit";
import BreadcrumbSchema from "@/components/common/BreadcrumbSchema";
import { ThemeProvider } from "@/components/ui/ThemeProvider";
import { AuthProvider } from "@/context/AuthContext";
import { SocketProvider } from "@/context/SocketProvider";
import { SiteConfigProvider } from "@/context/SiteConfigContext";
import { CurrencyProvider } from "@/context/CurrencyContext";
import { CompareProvider } from "@/context/CompareContext";
import { siteConfig } from "@/lib/site-config";

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://dvmjapan.com";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "DVM JAPAN | Best Site for Japanese Car Export to Jamaica",
    template: "%s | DVM JAPAN"
  },
  verification: {
    google: "UuWodOD7AgKYettXIGFNUsu9Ete0Dq-y4yYsGvY5Y-E",
  },
  description: "DVM JAPAN: The #1 trusted site for direct car export from Japan auctions to Jamaica, Kenya, and global markets. Buy Toyota & Honda direct.",
  keywords: [
    "Best site for Japanese cars to Jamaica", "Japan car auction export", "DVM JAPAN",
    "Japanese used vehicles Jamaica", "buy cars from Japan auctions", "verified car exporter Japan",
    "Toyota Aqua export Japan", "Honda Fit Japan import", "cheap cars from Japan to Kenya"
  ],
  applicationName: "DVM JAPAN",
  alternates: {
    canonical: "https://www.dvmjapan.com/",
  },
  openGraph: {
    type: "website",
    url: siteUrl,
    siteName: "DVM JAPAN",
    title: "DVM JAPAN | Quality Japanese Used Cars & Direct Auction",
    description: "DVM JAPAN is your trusted gateway for Japanese used cars. Direct auction access, verified JEVIC inspections, and global shipping.",
    images: [
      {
        url: `${siteUrl}/logo.png`,
        width: 1200,
        height: 630,
        alt: "DVM JAPAN Official Logo",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "DVM | Global Japanese Car Exporter",
    description: "Access 50,000+ high-quality Japanese used cars via DVM JAPAN.",
    images: ["/logo.png"],
  },
  robots: {
    index: true,
    follow: true,
    nocache: false,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  icons: {
    icon: [
      { url: "/dvm-favicon.png", type: "image/png" },
    ],
    apple: "/dvm-favicon.png",
    shortcut: "/dvm-favicon.png",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const jsonLdOrg = {
    "@context": "https://schema.org",
    "@type": "Organization",
    "@id": `${siteUrl}/#organization`,
    name: "DVM JAPAN",
    alternateName: ["DVM", "DVM JAPAN Group"],
    url: siteUrl,
    logo: {
      "@type": "ImageObject",
      "url": `${siteUrl}/logo.png`,
      "width": "512",
      "height": "512"
    },
    image: `${siteUrl}/logo.png`,
    description: "DVM (DVM JAPAN) is Japan's leading used car exporter. Direct access to 150+ auction houses and 50,000+ quality vehicles shipped to 50+ countries worldwide.",
    telephone: siteConfig.contact.phone,
    email: siteConfig.contact.email,
    address: {
      "@type": "PostalAddress",
      streetAddress: "Minato-ku",
      addressLocality: "Tokyo",
      addressRegion: "Tokyo",
      postalCode: "105-0001",
      addressCountry: "JP",
    },
    brand: {
      "@type": "Brand",
      "name": "DVM"
    },
    sameAs: Object.values(siteConfig.social).filter(Boolean),
  };

  const jsonLdWebsite = {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: "DVM JAPAN",
    url: siteUrl,
    potentialAction: {
      "@type": "SearchAction",
      target: {
        "@type": "EntryPoint",
        urlTemplate: `${siteUrl}/inventory?q={search_term_string}`,
      },
      "query-input": "required name=search_term_string",
    },
  };

  const jsonLdAutoDealer = {
    "@context": "https://schema.org",
    "@type": "AutoDealer",
    "@id": `${siteUrl}/#autodealer`,
    name: "DVM JAPAN",
    url: siteUrl,
    description: "DVM JAPAN is Japan's leading used car exporter. Direct access to 150+ auction houses. Ships to 50+ countries.",
    telephone: siteConfig.contact.phone,
    email: siteConfig.contact.email,
    priceRange: "$1,000 - $100,000",
    address: {
      "@type": "PostalAddress",
      addressLocality: "Tokyo",
      addressCountry: "JP",
    },
    openingHoursSpecification: {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"],
      opens: "09:00",
      closes: "18:00",
    },
    areaServed: ["United Kingdom", "Jamaica", "Kenya", "Zambia", "Tanzania", "Zimbabwe", "Ireland", "Pakistan", "Uganda"],
  };

  const jsonLd = [
    jsonLdOrg,
    jsonLdWebsite,
    jsonLdAutoDealer
  ];

  return (
    <html lang="en" suppressHydrationWarning className={`${inter.variable} ${poppins.variable} ${plusJakarta.variable}`}>
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body className="bg-[var(--bg-cinematic)] text-[var(--text-primary)] antialiased font-body min-h-dvh min-w-[320px]">
        <BreadcrumbSchema />
        <ThemeProvider>
          <AuthProvider>
            <SocketProvider>
              <SiteConfigProvider>
                <CurrencyProvider>
                  <CompareProvider>
                    <GSAPButtonHoverInit />
                    <ModernHeader />
                    <main className="min-h-screen w-full min-w-0 overflow-x-hidden pt-16 md:pt-24 section">
                      <PageTransition>
                        {children}
                      </PageTransition>
                    </main>
                    <Footer />
                    <FloatingWidgets />
                  </CompareProvider>
                </CurrencyProvider>
              </SiteConfigProvider>
            </SocketProvider>
          </AuthProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}

