import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import Trending from "@/components/Trending";
import AdBanner from "@/components/AdBanner";
import EcosystemEssentials from "@/components/EcosystemEssentials";
import ResourcesAndNewProjects from "@/components/ResourcesAndNewProjects";
import FAQ from "@/components/FAQ";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <main className="min-h-screen relative pb-20">
      <Navbar />
      
      <div className="flex flex-col gap-4">
        <Hero />
        <Trending />
        <AdBanner />
        <EcosystemEssentials />
        <ResourcesAndNewProjects />
        <FAQ />
        <Footer />
      </div>
    </main>
  );
}