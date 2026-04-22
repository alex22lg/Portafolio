import HeroSection from "@/components/sections/HeroSection";
import AboutSection from "@/components/sections/AboutSection";
import FeaturedSection from "@/components/sections/FeaturedSection";
import ContactSection from "@/components/sections/ContactSection";
import WorldBanner from "@/components/sections/WorldBanner";

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <FeaturedSection />
      <WorldBanner />
      <AboutSection />
      <ContactSection />
    </>
  );
}
