import ContactBar from "@/components/layout/ContactBar";
import Header from "@/components/layout/Header";
import Hero from "@/components/sections/Hero";
import BookingMosaic from "@/components/sections/BookingMosaic";
import SupportingContent from "@/components/sections/SupportingContent";
import GallerySection from "@/components/sections/GallerySection";
import NewsletterSection from "@/components/sections/NewsletterSection";
import LocationSection from "@/components/sections/LocationSection";
import Footer from "@/components/layout/Footer";

export default function Home() {
  return (
    <>
      <ContactBar />
      <Header />
      <main id="main-content">
        <Hero />
        <BookingMosaic />
        <SupportingContent />
        <GallerySection />
        <NewsletterSection />
        <LocationSection />
      </main>
      <Footer />
    </>
  );
}
