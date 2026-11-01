"use client";

import { useParams, useRouter } from "next/navigation";
import { ArrowLeft } from "lucide-react";
import Navbar from "@/components/Navbar";
import Sidebar from "@/components/Sidebar";

export default function PlaceholderPage() {
  const params = useParams();
  const router = useRouter();
  
  const slug = params.slug as string[];
  const pageName = slug ? slug.join(" / ").replace(/-/g, " ") : "Page";
  const formattedName = pageName.charAt(0).toUpperCase() + pageName.slice(1);

  return (
    <main className="min-h-screen bg-black text-white flex flex-col relative overflow-hidden">
      <Navbar />
      <Sidebar />
      
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-[#627EEA]/10 blur-[150px] rounded-full pointer-events-none -z-10" />

      <div className="flex-1 flex flex-col items-center justify-center pl-20 pt-16 z-10 px-4 text-center">
        <h1 className="text-5xl md:text-7xl font-bold mb-6 tracking-tight capitalize">
          {formattedName}
        </h1>
        <p className="text-gray-400 text-lg mb-12 max-w-md mx-auto">
          This is a placeholder for the <span className="text-white font-semibold">{formattedName}</span> page. Content coming soon.
        </p>
        
        <button 
          onClick={() => router.push("/")} 
          className="inline-flex items-center gap-2 bg-white/10 hover:bg-white/20 border border-white/10 px-6 py-3 rounded-full transition"
        >
          <ArrowLeft size={16} /> Go to Home
        </button>
      </div>
    </main>
  );
}