import Navbar from "@/components/Navbar";
import HeroSection from "@/components/HeroSection";
import FeatureGrid from "@/components/FeatureGrid";

export default function Home() {
  return (
    <div className="min-h-screen bg-black relative">
      <Navbar />
      <HeroSection />
      <FeatureGrid />
    </div>
  );
}
