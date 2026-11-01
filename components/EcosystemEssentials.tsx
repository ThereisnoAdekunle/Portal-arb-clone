"use client";

import { useState } from "react";
import Link from "next/link";
import { exploreProjects } from "@/lib/dappsData";
import { ArrowUpRight } from "lucide-react";

const tabs = ["All", "DeFi", "AI", "Bridging", "Consumer", "Infrastructure", "Gaming", "NFTs", "Tools"];

export default function EcosystemEssentials() {
  const [activeTab, setActiveTab] = useState("All");

  // Filter projects based on active tab
  let filteredProjects = exploreProjects.filter(
    (p) => activeTab === "All" || p.category === activeTab || p.tags.includes(activeTab)
  );

  // If no projects match, default to the original 2 static ones for the layout
  const displayProjects = filteredProjects.slice(0, 2);
  const hasResults = displayProjects.length > 0;

  return (
    <div className="w-full max-w-5xl mx-auto px-4 py-6">
      <h2 className="text-lg font-bold text-white mb-4">Ecosystem Essentials</h2>
      
      {/* Tabs */}
      <div className="flex flex-wrap items-center gap-2 mb-6">
        {tabs.map((tab) => (
          <button
            key={tab}
            onClick={() => setActiveTab(tab)}
            className={`px-4 py-1.5 rounded-full text-xs font-medium transition-colors ${
              activeTab === tab
                ? "bg-white text-black"
                : "bg-[#111] text-gray-400 hover:text-white border border-white/5"
            }`}
          >
            {tab}
          </button>
        ))}
      </div>

      {/* Dynamic Cards */}
      {hasResults ? (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {displayProjects.map((project) => (
            <a 
              key={project.name}
              href={project.url || `https://${project.name.toLowerCase().replace(/\s+/g, '')}.com`} 
              target="_blank" 
              rel="noopener noreferrer"
              className="relative bg-[#111]/80 backdrop-blur-md border border-white/10 rounded-xl p-6 h-64 flex flex-col justify-between group cursor-pointer overflow-hidden hover:border-[#627EEA]/50 transition-all"
            >
              <div className="absolute right-0 top-0 w-1/2 h-full opacity-10 group-hover:opacity-30 transition-opacity bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-[#627EEA] via-transparent to-transparent pointer-events-none" />
              
              <div className="relative z-10 flex items-center justify-between">
                <div className="flex items-center gap-2 text-xs text-white/70 bg-white/5 px-3 py-1 rounded-full border border-white/10">
                  <span className="w-2 h-2 rounded-full bg-[#627EEA]" /> {project.category}
                </div>
                <ArrowUpRight size={18} className="text-gray-500 group-hover:text-white transition" />
              </div>
              
              <div className="relative z-10">
                <div className="w-12 h-12 rounded-full bg-white flex items-center justify-center p-1.5 mb-4">
                   <img 
                     src={project.icon} 
                     alt={project.name} 
                     className="w-full h-full object-contain" 
                     onError={(e) => { e.currentTarget.style.display = 'none'; e.currentTarget.parentElement!.innerHTML = `<span class="text-black font-bold text-lg">${project.name[0]}</span>`; }} 
                   />
                </div>
                <h3 className="text-2xl font-bold text-white mb-2">{project.name}</h3>
                <p className="text-sm text-gray-400 max-w-xs line-clamp-2">{project.desc}</p>
              </div>
            </a>
          ))}
        </div>
      ) : (
        // Fallback layout if a category is empty
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="relative bg-gradient-to-br from-[#0A3A2A] to-black border border-white/10 rounded-xl p-6 h-64 flex flex-col justify-between group cursor-pointer overflow-hidden">
            <div className="absolute right-0 top-0 w-1/2 h-full opacity-20 group-hover:opacity-40 transition-opacity">
              <div className="w-full h-full bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-green-400 via-transparent to-transparent" />
            </div>
            <div className="relative z-10 flex items-center gap-2 text-xs text-white/70">
              <span className="w-2 h-2 rounded-full bg-green-500" /> DeFi
            </div>
            <div className="relative z-10">
              <h3 className="text-2xl font-bold text-white mb-2">EDGE</h3>
              <p className="text-sm text-gray-400 max-w-xs">The Native DEX built on Ethereum.</p>
            </div>
          </div>

          <div className="relative bg-[#111111] border border-white/10 rounded-xl p-6 h-64 flex flex-col justify-between group cursor-pointer overflow-hidden">
            <div className="absolute right-4 top-4 w-12 h-12 bg-yellow-500 rounded-lg flex items-center justify-center">
              <span className="text-black font-bold">⚡</span>
            </div>
            <div className="relative z-10 flex items-center gap-2 text-xs text-white/70">
              <span className="w-2 h-2 rounded-full bg-yellow-500" /> Testnet
            </div>
            <div className="relative z-10">
              <h3 className="text-2xl font-bold text-white mb-2">Testnet Chains</h3>
              <p className="text-sm text-gray-400 max-w-xs">Experiment and innovate on the latest Ethereum testnets.</p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}