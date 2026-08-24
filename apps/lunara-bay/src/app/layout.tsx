import type { Metadata } from "next";
import { Manrope } from "next/font/google";
import "./globals.css";

const manrope = Manrope({
  subsets: ["latin"],
  variable: "--font-manrope",
  display: "swap",
  weight: ["400", "500", "600", "700", "800"],
});

export const metadata: Metadata = {
  title: "Lunara Bay Resort — A calmer side of Cebu",
  description:
    "A premium beachfront resort on Mactan Island, Lapu-Lapu City, Cebu. Two infinity pools, private beach, award-winning restaurant, and curated ocean experiences.",
  keywords: ["Cebu resort", "Mactan beach resort", "luxury resort Philippines", "Lunara Bay"],
  openGraph: {
    title: "Lunara Bay Resort",
    description: "A calmer side of Cebu — beachfront luxury on Mactan Island.",
    type: "website",
    locale: "en_PH",
  },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "LodgingBusiness",
  name: "Lunara Bay Resort",
  description: "A premium beachfront resort on Mactan Island, Lapu-Lapu City, Cebu.",
  url: "https://lunarabay.com",
  telephone: "+63 32 888 1234",
  email: "hello@lunarabay.com",
  address: {
    "@type": "PostalAddress",
    streetAddress: "Punta Engaño Road",
    addressLocality: "Lapu-Lapu City",
    addressRegion: "Cebu",
    postalCode: "6015",
    addressCountry: "PH",
  },
  geo: {
    "@type": "GeoCoordinates",
    latitude: 10.2834,
    longitude: 123.9814,
  },
  starRating: {
    "@type": "Rating",
    ratingValue: "5",
  },
  amenityFeature: [
    { "@type": "LocationFeatureSpecification", name: "Private Beach", value: true },
    { "@type": "LocationFeatureSpecification", name: "Swimming Pool", value: true },
    { "@type": "LocationFeatureSpecification", name: "Restaurant", value: true },
    { "@type": "LocationFeatureSpecification", name: "Spa", value: true },
  ],
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={manrope.variable}>
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body>
        <a href="#main-content" className="skip-link">
          Skip to main content
        </a>
        {children}
      </body>
    </html>
  );
}
