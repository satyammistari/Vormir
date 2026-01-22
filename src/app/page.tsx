import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import HeroSection from "@/components/HeroSection";

export default function Home() {
  return (
    <div className="min-h-screen bg-black relative">
      <Navbar />
      <Hero />
      <HeroSection />
    </div>
  );
}
