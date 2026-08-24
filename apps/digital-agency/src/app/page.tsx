import Navigation from "@/components/layout/Navigation";
import Footer from "@/components/layout/Footer";
import Hero from "@/components/sections/Hero";
import CreativeTeam from "@/components/sections/CreativeTeam";
import TeamSection from "@/components/sections/TeamSection";
import CreativeWork from "@/components/sections/CreativeWork";
import WhyChooseUs from "@/components/sections/WhyChooseUs";
import Services from "@/components/sections/Services";
import Testimonials from "@/components/sections/Testimonials";
import GetInTouch from "@/components/sections/GetInTouch";

export default function HomePage() {
  return (
    <>
      <Navigation />
      <main id="main-content">
        <Hero />
        <CreativeTeam />
        <TeamSection />
        <CreativeWork />
        <WhyChooseUs />
        <Services />
        <Testimonials />
        <GetInTouch />
      </main>
      <Footer />
    </>
  );
}
