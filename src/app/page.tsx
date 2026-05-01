import Navbar from "@/components/sections/Navbar";
import HeroSection from "@/components/sections/HeroSection";
import FeaturesSection from "@/components/sections/FeaturesSection";
import RolesSection from "@/components/sections/RolesSection";
import TechSpecsSection from "@/components/sections/TechSpecsSection";
import SocialProofSection from "@/components/sections/SocialProofSection";
import CTAFooter from "@/components/sections/CTAFooter";
import MarqueeStrip from "@/components/marquee-strip";

export default function Home() {
  return (
    <main className="min-h-screen flex flex-col bg-slate-50 text-slate-900 selection:bg-campus-blue selection:text-white font-sans">
      <Navbar />
      <HeroSection />
      <FeaturesSection />
      <RolesSection />
      <TechSpecsSection />
      <SocialProofSection />
      <MarqueeStrip />
      <CTAFooter />
    </main>
  );
}
