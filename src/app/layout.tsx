import { HOLIDAY_HOURS } from "@/lib/holidays";
import type { Metadata } from "next";

import { BUSINESS, SITE_URL } from "@/lib/business";
import "./globals.css";
import { CartProvider } from "@/lib/cart";
import { LanguageProvider } from "@/lib/i18n/LanguageContext";
import LayoutShell from "@/components/LayoutShell";

const poppins = {
  variable: "--font-poppins",
};

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: "Mama DD's African Kitchen | Enschede",
  description:
    "Home-cooked Nigerian food in Enschede. Order jollof rice, egusi, fufu and more on WhatsApp for pickup or delivery.",
  authors: [{ name: BUSINESS.name }],
  robots: {
    index: true,
    follow: true,
  },
  verification: {
    google: "lXterEFBi6yAp0XXr9epiRbjMkNVq5mFLcDo5ImNPVg",
    other: {
      "msvalidate.01": "8967B07B23704F7994FA081CCEC551B5",
    },
  },
};

// Restaurant structured data
const restaurantSchema = {
  "@context": "https://schema.org",
  "@type": "Restaurant",
  name: "Mama DD's African Kitchen",
  "@id": `${SITE_URL}/#restaurant`,
  image: `${SITE_URL}/og.jpg`,
  logo: `${SITE_URL}/new-logo.png`,
  email: BUSINESS.email,
  areaServed: { "@type": "City", name: "Enschede" },
  servesCuisine: ["Nigerian", "West African", "African"],
  address: {
    "@type": "PostalAddress",
    streetAddress: "Waalstraat",
    addressLocality: "Enschede",
    postalCode: "7523 RM",
    addressCountry: "NL",
  },
  geo: { "@type": "GeoCoordinates", latitude: 52.24137, longitude: 6.89747 },
  hasMap: "https://www.google.com/maps/search/?api=1&query=Waalstraat%2C%207523%20RM%20Enschede",
  telephone: "+31612988455",
  url: "https://mamadd.com",
  priceRange: "€€",
  openingHoursSpecification: [
    {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: ["Tuesday", "Wednesday", "Thursday", "Saturday"],
      opens: "18:00",
      closes: "20:00",
    },
  ],
  specialOpeningHoursSpecification: [
    {
      "@type": "OpeningHoursSpecification",
      opens: "18:00",
      closes: "20:00",
      validFrom: HOLIDAY_HOURS.from,
      validThrough: HOLIDAY_HOURS.until,
    },
  ],
  menu: "https://mamadd.com/menu",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        {/* Dutch pages share this layout: set their language before the page is read out or translated. */}
        <script
          dangerouslySetInnerHTML={{
            __html: 'if(location.pathname==="/nl"||location.pathname.startsWith("/nl/"))document.documentElement.lang="nl"',
          }}
        />
        <link rel="icon" href="/favicon.png" type="image/png" />
        <link rel="apple-touch-icon" href="/logo.png" />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(restaurantSchema) }}
        />
      </head>
      <body className={`${poppins.variable} antialiased`}>
        <LanguageProvider>
          <CartProvider>
            <LayoutShell>{children}</LayoutShell>
          </CartProvider>
        </LanguageProvider>
      </body>
    </html>
  );
}

