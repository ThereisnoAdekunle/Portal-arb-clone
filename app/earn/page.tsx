"use client";

import { useState } from "react";
import Navbar from "@/components/Navbar";
import Sidebar from "@/components/Sidebar";
import Footer from "@/components/Footer";
import { motion, AnimatePresence } from "framer-motion";
import { 
  TrendingUp, ShieldCheck, AlertTriangle, ChevronRight, 
  Layers, Droplets, Coins, Landmark, Search, Plus, Sparkles, X
} from "lucide-react";
import { earnOpportunities } from "@/lib/earnData";
import { tokens } from "@/lib/bridgeData"; 
import WalletModal from "@/components/WalletModal";

const categories = ["All", "Staking", "Lending", "Liquidity Pool", "Vault"];

// --- SEARCHABLE TOKEN DROPDOWN ---
function TokenSelector({ 
  label, 
  selectedToken, 
  onSelect 
}: { 
  label: string; 
  selectedToken: any; 
  onSelect: (token: any) => void 
}) {
  const [isOpen, setIsOpen] = useState(false);
  const [search, setSearch] = useState("");

  const filteredTokens = tokens.filter(
    (t) =>
      t.symbol.toLowerCase().includes(search.toLowerCase()) ||
      t.name.toLowerCase().includes(search.toLowerCase())
  );

  const handleCreateCustomToken = () => {
    onSelect({ symbol: search.toUpperCase().slice(0, 8), name: search, icon: "/logos/ethereum-eth-logo.png", isCustom: true });
    setIsOpen(false); setSearch("");
  };

  return (
    <div className="relative flex-1 w-full">
      <button
        onClick={() => setIsOpen(!isOpen)}
        className={`w-full flex items-center justify-between bg-[#1A1A1A]/80 backdrop-blur-md border border-white/10 hover:border-white/30 px-3 md:px-4 py-2.5 md:py-3 rounded-xl transition ${
          selectedToken ? "text-white" : "text-gray-400"
        }`}
      >
        <div className="flex items-center gap-2">
          {selectedToken ? (
            <>
              <img src={selectedToken.icon} alt={selectedToken.symbol} className="w-5 h-5 md:w-6 md:h-6 rounded-full bg-white p-0.5 object-contain" onError={(e) => e.currentTarget.style.display = 'none'} />
              <span className="font-semibold text-xs md:text-sm">{selectedToken.symbol}</span>
              {selectedToken.isCustom && <span className="bg-[#627EEA]/20 text-[#627EEA] text-[9px] md:text-[10px] px-1.5 py-0.5 rounded ml-1">NEW</span>}
            </>
          ) : <span className="text-xs md:text-sm">{label}</span>}
        </div>
        <ChevronRight size={14} className={`transition-transform ${isOpen ? 'rotate-90' : ''}`} />
      </button>

      <AnimatePresence>
        {isOpen && (
          <>
            <div className="fixed inset-0 z-[90]" onClick={() => setIsOpen(false)} />
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 10 }}
              className="absolute top-full left-0 right-0 mt-2 bg-[#111] border border-white/20 rounded-xl shadow-2xl z-[100] overflow-hidden"
            >
              <div className="p-2 border-b border-white/10">
                <div className="relative">
                  <Search size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-500" />
                  <input
                    type="text"
                    placeholder="Search token..."
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                    className="w-full bg-black/50 border border-white/10 rounded-lg py-1.5 pl-9 pr-4 text-xs text-white focus:outline-none focus:border-[#627EEA]"
                    autoFocus
                  />
                </div>
              </div>
              <div className="max-h-60 overflow-y-auto custom-scrollbar p-1">
                {filteredTokens.map((token) => (
                  <button
                    key={token.symbol}
                    onClick={() => { onSelect(token); setIsOpen(false); setSearch(""); }}
                    className="w-full flex items-center gap-2 p-2 hover:bg-white/10 rounded-lg transition text-left"
                  >
                    <img src={token.icon} alt={token.symbol} className="w-6 h-6 rounded-full bg-white p-0.5 object-contain" onError={(e) => e.currentTarget.style.display = 'none'} />
                    <div>
                      <div className="text-xs font-semibold text-white">{token.symbol}</div>
                      <div className="text-[10px] text-gray-400">{token.name}</div>
                    </div>
                  </button>
                ))}
                {filteredTokens.length === 0 && search.length > 0 && (
                  <div className="p-3 flex flex-col items-center justify-center text-center">
                    <p className="text-xs text-gray-400 mb-2">Token "{search}" not found.</p>
                    <button onClick={handleCreateCustomToken} className="w-full flex items-center justify-center gap-2 bg-[#627EEA] hover:bg-blue-500 text-white py-2 rounded-lg text-xs font-medium transition"><Plus size={14} /> Create with {search}</button>
                  </div>
                )}
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </div>
  );
}

// --- MAIN EARN PAGE ---
export default function EarnPage() {
  const [activeCategory, setActiveCategory] = useState("All");
  const [isWalletModalOpen, setIsWalletModalOpen] = useState(false);

  const [tokenA, setTokenA] = useState<any>(null);
  const [tokenB, setTokenB] = useState<any>(null);
  const [customApy, setCustomApy] = useState<string | null>(null);

  const handleGeneratePool = () => {
    if (tokenA && tokenB) {
      setCustomApy(`${(Math.random() * 40 + 5).toFixed(2)}%`);
    }
  };

  const filteredOpps = earnOpportunities.filter(
    (opp) => activeCategory === "All" || opp.type === activeCategory
  );

  return (
    <main className="min-h-screen text-white flex flex-col">
      <Navbar />
      <Sidebar />

      {/* FIX: Added pb-24 for mobile bottom nav spacing */}
      <div className="flex-1 flex flex-col md:pl-20 pt-16 pb-24 md:pb-0">
        <div className="max-w-7xl mx-auto w-full px-4 md:px-6 py-6 md:py-12 flex-1">
          
          {/* Header */}
          <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4 md:gap-6 mb-8 md:mb-12">
            <div>
              <h1 className="text-3xl md:text-5xl font-bold mb-2 md:mb-4 tracking-tight">Earn</h1>
              <p className="text-gray-400 max-w-xl text-xs md:text-base">Put your crypto to work across the entire Ethereum ecosystem.</p>
            </div>
            
            <div className="flex gap-2 md:gap-4 w-full md:w-auto">
              <div className="bg-[#111]/80 backdrop-blur-md border border-white/10 p-3 md:p-4 rounded-2xl flex items-center gap-3 md:gap-4 flex-1 md:flex-none">
                <div className="w-8 h-8 md:w-10 md:h-10 rounded-full bg-green-500/10 flex items-center justify-center shrink-0">
                  <TrendingUp size={16} className="text-green-400" />
                </div>
                <div>
                  <p className="text-[10px] md:text-xs text-gray-400">Total TVL</p>
                  <p className="text-sm md:text-lg font-bold text-white">$48.2B</p>
                </div>
              </div>
              <div className="bg-[#111]/80 backdrop-blur-md border border-white/10 p-3 md:p-4 rounded-2xl flex items-center gap-3 md:gap-4 flex-1 md:flex-none">
                <div className="w-8 h-8 md:w-10 md:h-10 rounded-full bg-[#627EEA]/10 flex items-center justify-center shrink-0">
                  <ShieldCheck size={16} className="text-[#627EEA]" />
                </div>
                <div>
                  <p className="text-[10px] md:text-xs text-gray-400">Avg. APY</p>
                  <p className="text-sm md:text-lg font-bold text-white">14.2%</p>
                </div>
              </div>
            </div>
          </div>

          {/* CUSTOM POOL BUILDER */}
          <div className="bg-gradient-to-br from-[#1E3A8A]/40 to-[#111111]/80 backdrop-blur-md border border-[#627EEA]/30 rounded-3xl p-4 md:p-8 mb-8 md:mb-12 shadow-[0_0_30px_rgba(98,126,234,0.1)] relative">
            <div className="flex items-center gap-3 mb-4 md:mb-6 relative z-10">
              <div className="w-8 h-8 md:w-10 md:h-10 rounded-xl bg-[#627EEA]/20 flex items-center justify-center shrink-0">
                <Plus size={16} className="text-[#627EEA]" />
              </div>
              <div>
                <h2 className="text-base md:text-xl font-bold text-white">Create Custom Position</h2>
                <p className="text-[10px] md:text-sm text-gray-300">Pair any two tokens to find or create a custom liquidity pool.</p>
              </div>
            </div>

            {/* FIX: Stacked layout on mobile for the selectors */}
            <div className="flex flex-col md:flex-row items-center gap-3 md:gap-4 mb-4 md:mb-6 relative z-50">
              <TokenSelector label="Select Token A" selectedToken={tokenA} onSelect={setTokenA} />
              
              <div className="w-8 h-8 md:w-10 md:h-10 rounded-full bg-white/5 border border-white/10 flex items-center justify-center shrink-0">
                <Plus size={14} className="text-gray-400" />
              </div>

              <TokenSelector label="Select Token B" selectedToken={tokenB} onSelect={setTokenB} />

              <button 
                onClick={handleGeneratePool}
                disabled={!tokenA || !tokenB}
                className="bg-[#627EEA] hover:bg-blue-500 disabled:bg-gray-700 disabled:text-gray-400 text-white px-6 md:px-8 py-2.5 md:py-3 rounded-xl font-semibold transition shrink-0 w-full md:w-auto text-sm"
              >
                Find Pool
              </button>
            </div>

            {/* Generated Result */}
            <AnimatePresence>
              {customApy && tokenA && tokenB && (
                <motion.div 
                  initial={{ opacity: 0, height: 0, marginTop: 0 }}
                  animate={{ opacity: 1, height: "auto", marginTop: 16 }}
                  className="bg-black/40 border border-white/10 rounded-2xl p-4 md:p-6 flex flex-col md:flex-row items-center justify-between gap-4 relative z-10"
                >
                  <div className="flex items-center gap-3">
                    <div className="flex -space-x-2 md:-space-x-3">
                      <img src={tokenA.icon} alt={tokenA.symbol} className="w-8 h-8 md:w-10 md:h-10 rounded-full bg-white p-1 border-2 border-[#111]" />
                      <img src={tokenB.icon} alt={tokenB.symbol} className="w-8 h-8 md:w-10 md:h-10 rounded-full bg-white p-1 border-2 border-[#111]" />
                    </div>
                    <div>
                      <h3 className="text-sm md:text-lg font-bold text-white">{tokenA.symbol} / {tokenB.symbol}</h3>
                      <p className="text-[10px] md:text-xs text-green-400">{tokenA.isCustom || tokenB.isCustom ? "New Pool Created" : "Custom Pool Found"}</p>
                    </div>
                  </div>

                  <div className="flex items-center gap-4 md:gap-8 w-full md:w-auto justify-between">
                    <div>
                      <p className="text-[10px] text-gray-500 uppercase tracking-wider mb-1">Est. APY</p>
                      <p className="text-sm md:text-xl font-bold text-green-400">{customApy}</p>
                    </div>
                    <div>
                      <p className="text-[10px] text-gray-500 uppercase tracking-wider mb-1">TVL</p>
                      <p className="text-sm md:text-lg font-semibold text-white">$1.2M</p>
                    </div>
                    <button 
                      onClick={() => setIsWalletModalOpen(true)}
                      className="bg-white text-black hover:bg-gray-200 px-4 md:px-6 py-2 rounded-xl text-xs md:text-base font-medium transition"
                    >
                      Provide Liquidity
                    </button>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {/* Category Tabs */}
          <div className="flex items-center gap-2 md:gap-3 mb-6 md:mb-8 overflow-x-auto custom-scrollbar pb-2 relative z-10">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className={`px-3 md:px-5 py-1.5 md:py-2 rounded-xl text-[10px] md:text-sm font-medium transition-all whitespace-nowrap flex items-center gap-1 md:gap-2 ${
                  activeCategory === cat
                    ? "bg-[#627EEA] text-white shadow-[0_0_15px_rgba(98,126,234,0.4)]"
                    : "bg-[#111]/80 backdrop-blur-md border border-white/10 text-gray-400 hover:text-white"
                }`}
              >
                {cat === "Staking" && <Coins size={14} />}{cat === "Lending" && <Landmark size={14} />}{cat === "Liquidity Pool" && <Droplets size={14} />}{cat === "Vault" && <Layers size={14} />}{cat}
              </button>
            ))}
          </div>

          {/* Opportunities Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-6 mb-12 md:mb-16">
            {filteredOpps.map((opp, i) => (
              <motion.div
                key={opp.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4, delay: i * 0.05 }}
                className="bg-[#111111]/80 backdrop-blur-md border border-white/5 rounded-3xl p-4 md:p-6 hover:border-[#627EEA]/40 transition-all group flex flex-col relative overflow-hidden"
              >
                {opp.isHot && (
                  <div className="absolute top-0 right-0 bg-gradient-to-r from-orange-500 to-red-500 text-white text-[9px] md:text-[10px] font-bold px-3 py-1 rounded-bl-xl z-10">
                    HOT 🔥
                  </div>
                )}

                <div className="flex items-center gap-2 mb-4 md:mb-6">
                  <span className="text-[10px] md:text-xs font-medium text-gray-300 bg-white/10 px-2 md:px-2.5 py-1 rounded-lg border border-white/5">
                    {opp.protocol}
                  </span>
                  <span className="text-[10px] md:text-xs font-medium text-[#627EEA] bg-[#627EEA]/10 px-2 md:px-2.5 py-1 rounded-lg border border-[#627EEA]/20">
                    {opp.chain}
                  </span>
                </div>

                <div className="flex items-center gap-3 md:gap-4 mb-4 md:mb-6">
                  <div className="flex -space-x-3 md:-space-x-4">
                    {opp.icons.map((icon, idx) => (
                      <div 
                        key={idx} 
                        className="w-10 h-10 md:w-12 md:h-12 rounded-full bg-white flex items-center justify-center p-1.5 md:p-2 border-4 border-[#111111] relative z-10"
                      >
                        <img 
                          src={icon} 
                          alt="token" 
                          className="w-full h-full object-contain"
                          onError={(e) => {
                            e.currentTarget.style.display = 'none';
                            const p = e.currentTarget.parentElement!;
                            p.innerHTML = `<span class="text-[10px] md:text-xs font-bold text-black">${opp.assets[idx][0]}</span>`;
                          }}
                        />
                      </div>
                    ))}
                  </div>
                  <div>
                    <h3 className="text-white font-bold text-base md:text-lg group-hover:text-[#627EEA] transition-colors">
                      {opp.name}
                    </h3>
                    <p className="text-[10px] md:text-xs text-gray-500">{opp.type}</p>
                  </div>
                </div>

                <p className="text-xs md:text-sm text-gray-400 mb-4 md:mb-6 line-clamp-2 flex-grow">
                  {opp.description}
                </p>

                <div className="grid grid-cols-2 gap-3 md:gap-4 mb-4 md:mb-6 bg-black/40 rounded-2xl p-3 md:p-4 border border-white/5">
                  <div>
                    <p className="text-[9px] md:text-[10px] text-gray-500 uppercase tracking-wider mb-1">Net APY</p>
                    <p className="text-base md:text-xl font-bold text-green-400">{opp.apy}</p>
                  </div>
                  <div>
                    <p className="text-[9px] md:text-[10px] text-gray-500 uppercase tracking-wider mb-1">TVL</p>
                    <p className="text-sm md:text-lg font-semibold text-white">{opp.tvl}</p>
                  </div>
                </div>

                <button 
                  onClick={() => setIsWalletModalOpen(true)}
                  className="w-full bg-white/5 hover:bg-[#627EEA] border border-white/10 hover:border-transparent text-white py-2 md:py-3 rounded-xl text-xs md:text-sm font-medium transition-all duration-300 flex items-center justify-center gap-2 group/btn"
                >
                  Connect Wallet to Deposit <ChevronRight size={14} className="group-hover/btn:translate-x-1 transition-transform" />
                </button>
              </motion.div>
            ))}
          </div>

          {/* Risk Disclosure */}
          <div className="bg-yellow-500/10 backdrop-blur-md border border-yellow-500/20 rounded-2xl p-4 md:p-6 flex flex-col md:flex-row gap-3 md:gap-4 items-start mb-8">
            <div className="w-8 h-8 md:w-10 md:h-10 rounded-full bg-yellow-500/20 flex items-center justify-center shrink-0">
              <AlertTriangle size={18} className="text-yellow-500" />
            </div>
            <div>
              <h4 className="text-yellow-500 font-bold mb-1 text-xs md:text-sm">Risk Disclosure</h4>
              <p className="text-[10px] md:text-xs text-gray-300 leading-relaxed">
                Providing liquidity and staking involves significant risk, including the risk of permanent loss of your assets. 
                Smart contracts may contain vulnerabilities. Always do your own research. 
                <a href="https://arbitrum.io/tos" target="_blank" rel="noreferrer" className="text-yellow-500 hover:underline ml-1">
                  Read our Terms of Service.
                </a>
              </p>
            </div>
          </div>

        </div>
        <Footer />
      </div>
      <WalletModal isOpen={isWalletModalOpen} onClose={() => setIsWalletModalOpen(false)} />
    </main>
  );
}