import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import RateCard from "@/components/RateCard";
import ComboPackages from "@/components/ComboPackages";
import VideoShowcase from "@/components/VideoShowcase";
import CTA from "@/components/CTA";

const Index = () => {
  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <Hero />
      <RateCard />
      <ComboPackages />
      <VideoShowcase />
      <CTA />
    </div>
  );
};

export default Index;
