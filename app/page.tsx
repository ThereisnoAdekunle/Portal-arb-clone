import Hero from "@/components/Hero";
import Trending from "@/components/Trending";
import AdBanner from "@/components/AdBanner";
import EcosystemEssentials from "@/components/EcosystemEssentials";
import ResourcesAndNewProjects from "@/components/ResourcesAndNewProjects";
import FAQ from "@/components/FAQ";
import Footer from "@/components/Footer";
import Sidebar from "@/components/Sidebar";

export default function Home() {
  return (
    <main className="min-h-screen text-white flex flex-col">
      <Sidebar />
      
      {/* Added pb-24 to make room for mobile bottom nav */}
      <div className="flex-1 flex flex-col md:pl-20 pt-16 pb-24 md:pb-0">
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