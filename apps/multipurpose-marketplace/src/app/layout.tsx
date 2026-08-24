import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import { CommerceProvider } from "@/context/commerce-context";
import SiteHeader from "@/components/layout/SiteHeader";
import Footer from "@/components/layout/Footer";

const inter = Inter({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-inter",
});

export const metadata: Metadata = {
  title: {
    default: "MARTIVA — Everyday finds, one place.",
    template: "%s",
  },
  description:
    "MARTIVA is your all-in-one Philippine marketplace for electronics, home goods, fashion, health & beauty, sports gear, and more.",
  metadataBase: new URL("https://martiva.ph"),
  openGraph: {
    siteName: "MARTIVA",
    type: "website",
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${inter.variable} h-full`}>
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "Organization",
              name: "MARTIVA",
              url: "https://martiva.ph",
              description:
                "Philippine all-in-one marketplace for electronics, home goods, fashion, and more.",
              address: {
                "@type": "PostalAddress",
                streetAddress: "Unit 4F, One Bonifacio High Street",
                addressLocality: "Taguig City",
                addressRegion: "Metro Manila",
                postalCode: "1634",
                addressCountry: "PH",
              },
            }),
          }}
        />
      </head>
      <body className="min-h-full flex flex-col bg-[#F5F5F3] text-[#1A1A1A]">
        <a href="#main-content" className="skip-link">
          Skip to main content
        </a>
        <CommerceProvider>
          <SiteHeader />
          <main id="main-content" className="flex-1 pb-8">
            {children}
          </main>
          <Footer />
        </CommerceProvider>
      </body>
    </html>
  );
}
