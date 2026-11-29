"use client";

import Navbar from "@/components/Navbar";
import Sidebar from "@/components/Sidebar";
import Footer from "@/components/Footer";
import Link from "next/link";
import { Bookmark, ChevronRight } from "lucide-react";

export default function MyAppsPage() {
  return (
    <main className="min-h-screen text-white flex flex-col">
      <Navbar />
      <Sidebar />

      <div className="flex-1 flex flex-col md:pl-20 pt-16 pb-24 md:pb-0">
        
        <div className="max-w-7xl mx-auto w-full px-4 md:px-6 py-6 md:py-8 flex-1">
          
          <h1 className="text-2xl md:text-3xl font-bold mb-4 md:mb-6">My Apps</h1>

          {/* Gradient Banner */}
          <div className="relative w-full rounded-2xl overflow-hidden bg-gradient-to-r from-[#00A3FF] via-[#FF8A00] to-[#FF007A] p-6 md:p-12 mb-6 md:mb-8 flex items-center justify-between shadow-[0_0_30px_rgba(255,138,0,0.2)]">
            <h2 className="text-2xl md:text-3xl font-bold text-white z-10">Bookmarks</h2>
            
            <div className="flex items-center gap-2 z-10 opacity-70">
              <Bookmark size={24} className="text-white" />
              <Bookmark size={24} className="text-white" />
              <Bookmark size={24} className="text-white" />
              <Bookmark size={24} className="text-white" fill="white" />
            </div>
          </div>

          {/* Tabs */}
          <div className="flex items-center border-b border-white/10 mb-6 md:mb-8">
            <button className="px-4 py-3 text-sm font-bold text-white border-b-2 border-white flex items-center gap-2">
              Bookmarks <span className="bg-white/10 text-xs px-2 py-0.5 rounded-full">0</span>
            </button>
            <button className="px-4 py-3 text-sm font-medium text-gray-500 hover:text-gray-300 transition flex items-center gap-2">
              DYOR <span className="bg-white/5 text-xs px-2 py-0.5 rounded-full">0</span>
            </button>
          </div>

          {/* Empty State */}
          <div className="py-6 md:py-8">
            <p className="text-white font-medium mb-2 text-sm md:text-base">Looks like you have not bookmarked any apps yet.</p>
            <p className="text-xs md:text-sm text-gray-400 flex items-center gap-2 mb-6 md:mb-8">
              To bookmark, click the <Bookmark size={14} /> button present on any app.
            </p>
            
            <Link 
              href="/explore" 
              className="text-sm font-medium text-white border-b border-white hover:border-[#627EEA] hover:text-[#627EEA] transition-colors pb-1 inline-flex items-center gap-1 group"
            >
              Explore Apps on Ethereum <ChevronRight size={16} className="group-hover:translate-x-1 transition-transform" />
            </Link>
          </div>

        </div>
        <Footer />
      </div>
    </main>
  );
}