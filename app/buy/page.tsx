"use client";

import Navbar from "@/components/Navbar";
import Sidebar from "@/components/Sidebar";
import { motion } from "framer-motion";
import { ArrowUpRight, ChevronRight } from "lucide-react";
import Link from "next/link";
import { onRamps } from "@/lib/dappsData";

export default function BuyPage() {
  return (
    <main className="min-h-screen text-white flex flex-col">
      <Navbar />
      <Sidebar />

      <div className="flex-1 flex flex-col items-center justify-center pl-20 pt-16 pb-12">
        
        <div className="w-full max-w-4xl bg-[#111111]/80 backdrop-blur-xl border border-white/10 rounded-3xl p-8 shadow-2xl">
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">
            {onRamps.map((ramp, i) => (
              <motion.a
                key={ramp.name}
                href={ramp.url}
                target="_blank"
                rel="noopener noreferrer"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4, delay: i * 0.05 }}
                className="relative bg-[#1A1A1A] border border-white/5 rounded-2xl p-6 flex flex-col items-center justify-center h-32 hover:bg-[#222] hover:border-white/20 transition-all group cursor-pointer"
              >
                <div className="absolute top-3 right-3 text-gray-500 group-hover:text-white transition-colors">
                  <ArrowUpRight size={16} />
                </div>

                <div className="w-10 h-10 mb-3 flex items-center justify-center">
                  <img 
                    src={ramp.icon} 
                    alt={ramp.name} 
                    className="w-full h-full object-contain" 
                    onError={(e) => {
                      e.currentTarget.style.display = 'none';
                      e.currentTarget.parentElement!.innerHTML = `<div class="w-8 h-8 rounded-full bg-white/20 flex items-center justify-center text-xs font-bold text-white">${ramp.name[0]}</div>`;
                    }}
                  />
                </div>
                
                <span className="text-sm font-semibold text-white text-center">{ramp.name}</span>
              </motion.a>
            ))}
          </div>

          <div className="flex justify-center mb-12">
            <Link 
              href="/explore?category=Fiat%20On-Ramp" 
              className="flex items-center gap-1 text-sm font-medium text-white hover:text-[#627EEA] transition-colors group"
            >
              See all on-ramps 
              <ChevronRight size={16} className="group-hover:translate-x-1 transition-transform" />
            </Link>
          </div>

          <div className="text-center text-xs text-gray-400 mt-auto pt-8 border-t border-white/10">
            On-Ramps are not endorsed by Arbitrum. Please use at your own risk.
          </div>
          
        </div>
      </div>
    </main>
  );
}