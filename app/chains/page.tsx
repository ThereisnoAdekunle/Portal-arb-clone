"use client";

import { useState } from "react";
import Navbar from "@/components/Navbar";
import Sidebar from "@/components/Sidebar";
import Footer from "@/components/Footer";
import { motion } from "framer-motion";
import { Search, ChevronRight, CheckCircle2, Link as LinkIcon, Globe } from "lucide-react";
import { chains as bridgeChains } from "@/lib/bridgeData";
import WalletModal from "@/components/WalletModal";

// Additional chains from your screenshot
const additionalChains = [
  { id: "arb-sepolia", name: "Arbitrum Sepolia", icon: "/logos/arbitrum-arb-logo.png", symbol: "ETH", chainId: 421614, type: "Testnet" },
  { id: "robinhood", name: "Robinhood Chain Testnet", icon: "/logos/placeholder.png", symbol: "ETH", chainId: 99999, type: "Testnet" },
  { id: "jasmy", name: "JASMY Chain Testnet", icon: "/logos/placeholder.png", symbol: "JASMY", chainId: 99998, type: "Testnet" },
  { id: "sepolia", name: "Ethereum Sepolia", icon: "/logos/ethereum-eth-logo.png", symbol: "ETH", chainId: 11155111, type: "Testnet" },
];

// Merge the lists and remove duplicates by chainId
const allChains = [...bridgeChains, ...additionalChains].filter(
  (chain, index, self) => index === self.findIndex((c) => c.chainId === chain.chainId)
);

export default function ChainsPage() {
  const [searchQuery, setSearchQuery] = useState("");
  const [isWalletModalOpen, setIsWalletModalOpen] = useState(false);

  const filteredChains = allChains.filter((chain) =>
    chain.name.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <main className="min-h-screen text-white flex flex-col">
      <Navbar />
      <Sidebar />

      <div className="flex-1 flex flex-col pl-20 pt-16">
        
        <div className="max-w-7xl mx-auto w-full px-6 py-8 flex-1">
          
          {/* Header */}
          <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-6 mb-8">
            <div>
              <h1 className="text-3xl font-bold mb-2">Chains</h1>
              <p className="text-gray-400 text-sm">Explore all the networks supported by the Ethereum Portal.</p>
            </div>

            <div className="relative w-full md:w-72">
              <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-500" />
              <input
                type="text"
                placeholder="Search chains..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full bg-[#111]/80 backdrop-blur-md border border-white/10 rounded-lg py-2 pl-9 pr-4 text-sm text-white placeholder-gray-500 focus:outline-none focus:border-[#627EEA] transition"
              />
            </div>
          </div>

          {/* Chains Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {filteredChains.map((chain, i) => (
              <motion.div
                key={chain.chainId}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.3, delay: i * 0.03 }}
                className="bg-[#111111]/80 backdrop-blur-md border border-white/5 rounded-2xl p-5 hover:border-[#627EEA]/40 transition-all group flex flex-col h-full"
              >
                <div className="flex items-start justify-between mb-4">
                  <div className="flex items-center gap-3">
                    <div className="w-12 h-12 rounded-full bg-white flex items-center justify-center p-2 shrink-0">
                      <img 
                        src={chain.icon} 
                        alt={chain.name} 
                        className="w-full h-full object-contain"
                        onError={(e) => {
                          e.currentTarget.style.display = 'none';
                          const parent = e.currentTarget.parentElement!;
                          parent.className = "w-12 h-12 rounded-full bg-gradient-to-br from-[#1E3A8A] to-[#312E81] flex items-center justify-center shrink-0 border border-white/10";
                          parent.innerHTML = `<span class="text-lg font-bold text-white">${chain.name[0]}</span>`;
                        }}
                      />
                    </div>
                    <div>
                      <h3 className="text-white font-bold text-lg group-hover:text-[#627EEA] transition-colors">{chain.name}</h3>
                      <p className="text-xs text-gray-500 font-mono">Chain ID: {chain.chainId}</p>
                    </div>
                  </div>
                </div>

                <div className="flex items-center gap-2 mb-6 mt-auto">
                  <span className="text-[10px] bg-white/10 text-gray-300 px-2 py-1 rounded-md border border-white/5 flex items-center gap-1">
                    <Globe size={12} /> {chain.symbol || "ETH"}
                  </span>
                  <span className={`text-[10px] px-2 py-1 rounded-md border flex items-center gap-1 ${
                    chain.type === "Testnet" 
                      ? "bg-yellow-500/10 text-yellow-400 border-yellow-500/20" 
                      : "bg-green-500/10 text-green-400 border-green-500/20"
                  }`}>
                    <CheckCircle2 size={12} /> {chain.type || "Mainnet"}
                  </span>
                </div>

                <button 
                  onClick={() => setIsWalletModalOpen(true)}
                  className="w-full bg-white/5 hover:bg-[#627EEA] border border-white/10 hover:border-transparent text-white py-2.5 rounded-xl font-medium transition-all duration-300 flex items-center justify-center gap-2 group/btn"
                >
                  Connect Wallet <ChevronRight size={16} className="group-hover/btn:translate-x-1 transition-transform" />
                </button>
              </motion.div>
            ))}
          </div>

          {filteredChains.length === 0 && (
            <div className="text-center py-20 text-gray-500 flex flex-col items-center">
              <LinkIcon size={48} className="mb-4 text-gray-600" />
              No chains found matching your search.
            </div>
          )}

        </div>
        <Footer />
      </div>

      <WalletModal 
        isOpen={isWalletModalOpen} 
        onClose={() => setIsWalletModalOpen(false)} 
      />
    </main>
  );
}