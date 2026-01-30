import Hero from "@/components/Hero";
import { Component as EtheralShadow } from "@/components/ui/etheral-shadow";
import { CTASection } from "@/components/ui/hero-dithering-card";
import { HeroGridSection } from "@/components/ui/hero-grid-section";
import GridFeaturecardsDemo from "@/components/ui/grid-feature-cards-demo";
import ContentSection from "@/components/ui/content-section";
import MapDemo from "@/components/ui/map-demo";
import { FlickeringFooter } from "@/components/ui/flickering-footer";
import Navbar from "@/components/Navbar";

export default function Home() {
  return (
    <div className="min-h-screen bg-black">
      <Navbar />
      {/* Hero Section with Ethereal Shadow Background */}
      <div className="relative min-h-screen">
        <div className="absolute inset-0 z-0">
          <EtheralShadow
            color="rgba(128, 128, 128, 1)"
            animation={{ scale: 100, speed: 90 }}
            noise={{ opacity: 1, scale: 1.2 }}
            sizing="fill"
          />
        </div>
        <div className="relative z-10">
          <Hero />
        </div>
      </div>

      {/* Hero Grid Section */}
      <HeroGridSection />

      {/* Content Section */}
      <ContentSection />

      {/* Grid Feature Cards Section */}
      <GridFeaturecardsDemo />

      {/* World Map Section */}
      <MapDemo />

      {/* Footer CTA Section */}
      <CTASection />

      {/* Flickering Footer */}
      <FlickeringFooter />
    </div>
  );
}
