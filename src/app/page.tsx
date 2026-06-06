import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";

import Hero from "@/components/home/Hero";
import PropertySearch from "@/components/home/PropertySearch";
import FeaturedProjects from "@/components/home/FeaturedProjects";
import StatsSection from "@/components/home/StatsSection";
import InvestmentCalculator from "@/components/home/InvestmentCalculator";
import VirtualTour from "@/components/home/VirtualTour";
import WhyChooseUs from "@/components/home/WhyChooseUs";
import Testimonials from "@/components/home/Testimonials";
import ContactSection from "@/components/home/ContactSection";

import FloatingGlow from "@/components/shared/FloatingGlow";
import SectionDivider from "@/components/shared/SectionDivider";

import WhatsAppButton from "@/components/shared/WhatsAppButton";
import ScrollToTop from "@/components/shared/ScrollToTop";
import LoadingScreen from "@/components/shared/LoadingScreen";
import CursorGlow from "@/components/shared/CursorGlow";
import LuxuryMarquee from "@/components/home/LuxuryMarquee";

export default function Home() {
  return (
    <main>

      <LoadingScreen />

      <CursorGlow />

      <FloatingGlow />

      <Navbar />

      <Hero />

      <LuxuryMarquee />

      <PropertySearch />

      <FeaturedProjects />

      <SectionDivider />

      <StatsSection />

      <SectionDivider />

      <InvestmentCalculator />

      <SectionDivider />

      <VirtualTour />

      <SectionDivider />

      <WhyChooseUs />

      <SectionDivider />

      <Testimonials />

      <SectionDivider />

      <ContactSection />

      <Footer />

      <WhatsAppButton />

      <ScrollToTop />
      
    </main>
  );
}