import Hero from "@/components/Hero";
import { GLSLHills } from "@/components/ui/glsl-hills";
import { CTASection } from "@/components/ui/hero-dithering-card";
import { HeroGridSection } from "@/components/ui/hero-grid-section";
import ScrollProgressDemo from "@/components/ui/scroll-progress-demo";
import { FlickeringFooter } from "@/components/ui/flickering-footer";
export default function Home() {
  return (
    <div className="min-h-screen bg-black">
      {/* Hero Section with GLSL Hills Background */}
      <div className="relative min-h-screen">
        <div className="absolute inset-0 z-0">
          <GLSLHills />
        </div>
        <div className="relative z-10">
          <Hero />
        </div>
      </div>

      {/* Hero Grid Section */}
      <HeroGridSection />

      {/* Scroll Progress Section */}
      <ScrollProgressDemo />

      {/* Footer CTA Section */}
      <CTASection />

      {/* Flickering Footer */}
      <FlickeringFooter />
    </div>
  );
}
