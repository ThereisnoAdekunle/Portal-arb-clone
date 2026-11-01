"use client";

import { useState } from "react";
import Navbar from "@/components/Navbar";
import Sidebar from "@/components/Sidebar";
import Footer from "@/components/Footer";
import { motion, AnimatePresence } from "framer-motion";
import { 
  TrendingUp, ShieldCheck, AlertTriangle, ChevronRight, 
  Layers, Droplets, Coins, Landmark, Search, Plus, Sparkles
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
    // Create a mock token object for the unlisted token
    const customToken = {
      symbol: search.toUpperCase().slice(0, 8), // Limit length for UI
      name: search,
      icon: "/logos/ethereum-eth-logo.png", // Fallback generic icon
      isCustom: true
    };
    onSelect(customToken);
    setIsOpen(false);
    setSearch("");
  };

  return (
    <div className="relative flex-1 w-full">
      <button
        onClick={() => setIsOpen(!isOpen)}
        className={`w-full flex items-center justify-between bg-[#1A1A1A] border border-white/10 hover:border-white/30 px-4 py-3 rounded-xl transition ${
          selectedToken ? "text-white" : "text-gray-400"
        }`}
      >
        <div className="flex items-center gap-2">
          {selectedToken ? (
            <>
              <img src={selectedToken.icon} alt={selectedToken.symbol} className="w-6 h-6 rounded-full bg-white p-0.5 object-contain" onError={(e) => e.currentTarget.style.display = 'none'} />
              <span className="font-semibold">{selectedToken.symbol}</span>
              {selectedToken.isCustom && <span className="bg-[#627EEA]/20 text-[#627EEA] text-[10px] px-1.5 py-0.5 rounded ml-1">NEW</span>}
            </>
          ) : (
            <span>{label}</span>
          )}
        </div>
        <ChevronRight size={16} className={`transition-transform ${isOpen ? 'rotate-90' : ''}`} />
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
              <div className="p-3 border-b border-white/10">
                <div className="relative">
                  <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-500" />
                  <input
                    type="text"
                    placeholder="Search token name or symbol..."
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                    className="w-full bg-black/50 border border-white/10 rounded-lg py-2 pl-9 pr-4 text-sm text-white focus:outline-none focus:border-[#627EEA]"
                    autoFocus
                  />
                </div>
              </div>
              
              {/* Scrollable List */}
              <div className="max-h-64 overflow-y-auto custom-scrollbar p-2">
                {filteredTokens.map((token) => (
                  <button
                    key={token.symbol}
                    onClick={() => {
                      onSelect(token);
                      setIsOpen(false);
                      setSearch("");
                    }}
                    className="w-full flex items-center gap-3 p-2.5 hover:bg-white/10 rounded-lg transition text-left"
                  >
                    <img src={token.icon} alt={token.symbol} className="w-7 h-7 rounded-full bg-white p-0.5 object-contain" onError={(e) => e.currentTarget.style.display = 'none'} />
                    <div>
                      <div className="text-sm font-semibold text-white">{token.symbol}</div>
                      <div className="text-xs text-gray-400">{token.name}</div>
                    </div>
                  </button>
                ))}

                {/* NO RESULTS FOUND -> SHOW CREATE BUTTON */}
                {filteredTokens.length === 0 && search.length > 0 && (
                  <div className="p-4 flex flex-col items-center justify-center text-center">
                    <div className="w-12 h-12 rounded-full bg-[#627EEA]/10 flex items-center justify-center mb-3">
                      <Sparkles size={20} className="text-[#627EEA]" />
                    </div>
                    <p className="text-sm text-gray-400 mb-4">
                      Token "{search}" not found in our list.
                    </p>
                    <button
                      onClick={handleCreateCustomToken}
                      className="w-full flex items-center justify-center gap-2 bg-[#627EEA] hover:bg-blue-500 text-white py-2.5 rounded-xl text-sm font-medium transition"
                    >
                      <Plus size={16} /> Create Pool with {search}
                    </button>
                  </div>
                )}

                {/* EMPTY SEARCH */}
                {filteredTokens.length === 0 && search.length === 0 && (
                  <div className="text-center text-gray-500 text-sm py-6">
                    Start typing to search...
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

  // Custom Pool State
  const [tokenA, setTokenA] = useState<any>(null);
  const [tokenB, setTokenB] = useState<any>(null);
  const [customApy, setCustomApy] = useState<string | null>(null);

  const handleGeneratePool = () => {
    if (tokenA && tokenB) {
      // Simulate an APY calculation
      const randomApy = (Math.random() * 40 + 5).toFixed(2);
      setCustomApy(`${randomApy}%`);
    }
  };

  const filteredOpps = earnOpportunities.filter(
    (opp) => activeCategory === "All" || opp.type === activeCategory
  );

  return (
    <main className="min-h-screen bg-black text-white flex flex-col">
      <Navbar />
      <Sidebar />

      <div className="flex-1 flex flex-col pl-20 pt-16">
        
        <div className="max-w-7xl mx-auto w-full px-6 py-12 flex-1">
          
          {/* Header */}
          <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-6 mb-12">
            <div>
              <h1 className="text-4xl md:text-5xl font-bold mb-4 tracking-tight">Earn</h1>
              <p className="text-gray-400 max-w-xl text-sm md:text-base">
                Put your crypto to work across the entire Ethereum ecosystem. Explore the best yield opportunities, staking, and liquidity pools.
              </p>
            </div>
            
            <div className="flex gap-4">
              <div className="bg-[#111] border border-white/10 p-4 rounded-2xl flex items-center gap-4">
                <div className="w-10 h-10 rounded-full bg-green-500/10 flex items-center justify-center">
                  <TrendingUp size={20} className="text-green-400" />
                </div>
                <div>
                  <p className="text-xs text-gray-400">Total TVL</p>
                  <p className="text-lg font-bold text-white">$48.2B</p>
                </div>
              </div>
              <div className="bg-[#111] border border-white/10 p-4 rounded-2xl flex items-center gap-4">
                <div className="w-10 h-10 rounded-full bg-[#627EEA]/10 flex items-center justify-center">
                  <ShieldCheck size={20} className="text-[#627EEA]" />
                </div>
                <div>
                  <p className="text-xs text-gray-400">Avg. APY</p>
                  <p className="text-lg font-bold text-white">14.2%</p>
                </div>
              </div>
            </div>
          </div>

          {/* CUSTOM POOL BUILDER */}
          <div className="bg-gradient-to-br from-[#1E3A8A]/40 to-[#111111] border border-[#627EEA]/30 rounded-3xl p-8 mb-12 shadow-[0_0_30px_rgba(98,126,234,0.1)] relative">
            <div className="absolute top-0 right-0 w-64 h-64 bg-[#627EEA]/10 blur-[80px] rounded-full pointer-events-none overflow-hidden rounded-3xl" />
            
            <div className="flex items-center gap-3 mb-6 relative z-10">
              <div className="w-10 h-10 rounded-xl bg-[#627EEA]/20 flex items-center justify-center">
                <Plus size={20} className="text-[#627EEA]" />
              </div>
              <div>
                <h2 className="text-xl font-bold text-white">Create Custom Position</h2>
                <p className="text-sm text-gray-400">Pair any two tokens to find or create a custom liquidity pool.</p>
              </div>
            </div>

            <div className="flex flex-col md:flex-row items-center gap-4 mb-6 relative z-50">
              <TokenSelector label="Select Token A" selectedToken={tokenA} onSelect={setTokenA} />
              
              <div className="w-10 h-10 rounded-full bg-white/5 border border-white/10 flex items-center justify-center shrink-0">
                <Plus size={16} className="text-gray-400" />
              </div>

              <TokenSelector label="Select Token B" selectedToken={tokenB} onSelect={setTokenB} />

              <button 
                onClick={handleGeneratePool}
                disabled={!tokenA || !tokenB}
                className="bg-[#627EEA] hover:bg-blue-500 disabled:bg-gray-700 disabled:text-gray-400 text-white px-8 py-3 rounded-xl font-semibold transition shrink-0 w-full md:w-auto mt-2 md:mt-0"
              >
                Find Pool
              </button>
            </div>

            {/* Generated Result */}
            <AnimatePresence>
              {customApy && tokenA && tokenB && (
                <motion.div 
                  initial={{ opacity: 0, height: 0, marginTop: 0 }}
                  animate={{ opacity: 1, height: "auto", marginTop: 24 }}
                  className="bg-black/40 border border-white/10 rounded-2xl p-6 flex flex-col md:flex-row items-center justify-between gap-6 relative z-10"
                >
                  <div className="flex items-center gap-4">
                    <div className="flex -space-x-3">
                      <img src={tokenA.icon} alt={tokenA.symbol} className="w-10 h-10 rounded-full bg-white p-1 border-2 border-[#111]" />
                      <img src={tokenB.icon} alt={tokenB.symbol} className="w-10 h-10 rounded-full bg-white p-1 border-2 border-[#111]" />
                    </div>
                    <div>
                      <h3 className="text-lg font-bold text-white">{tokenA.symbol} / {tokenB.symbol}</h3>
                      <p className="text-xs text-green-400">
                        {tokenA.isCustom || tokenB.isCustom ? "New Custom Pool Created" : "Custom Pool Found"}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-center gap-8">
                    <div>
                      <p className="text-[10px] text-gray-500 uppercase tracking-wider mb-1">Est. APY</p>
                      <p className="text-xl font-bold text-green-400">{customApy}</p>
                    </div>
                    <div>
                      <p className="text-[10px] text-gray-500 uppercase tracking-wider mb-1">TVL</p>
                      <p className="text-lg font-semibold text-white">$1.2M</p>
                    </div>
                    <button 
                      onClick={() => setIsWalletModalOpen(true)}
                      className="bg-white text-black hover:bg-gray-200 px-6 py-2.5 rounded-xl font-medium transition flex items-center gap-2"
                    >
                      Provide Liquidity
                    </button>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {/* Category Tabs */}
          <div className="flex items-center gap-3 mb-8 overflow-x-auto custom-scrollbar pb-2 relative z-10">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className={`px-5 py-2 rounded-xl text-sm font-medium transition-all whitespace-nowrap flex items-center gap-2 ${
                  activeCategory === cat
                    ? "bg-[#627EEA] text-white shadow-[0_0_15px_rgba(98,126,234,0.4)]"
                    : "bg-[#111] border border-white/10 text-gray-400 hover:text-white hover:bg-white/5"
                }`}
              >
                {cat === "Staking" && <Coins size={16} />}
                {cat === "Lending" && <Landmark size={16} />}
                {cat === "Liquidity Pool" && <Droplets size={16} />}
                {cat === "Vault" && <Layers size={16} />}
                {cat}
              </button>
            ))}
          </div>

          {/* Predefined Opportunities Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-16">
            {filteredOpps.map((opp, i) => (
              <motion.div
                key={opp.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4, delay: i * 0.05 }}
                className="bg-[#111111] border border-white/5 rounded-3xl p-6 hover:border-[#627EEA]/40 hover:bg-[#151515] transition-all group flex flex-col relative overflow-hidden"
              >
                {opp.isHot && (
                  <div className="absolute top-0 right-0 bg-gradient-to-r from-orange-500 to-red-500 text-white text-[10px] font-bold px-3 py-1 rounded-bl-xl z-10">
                    HOT 🔥
                  </div>
                )}

                <div className="flex items-center gap-2 mb-6">
                  <span className="text-xs font-medium text-gray-300 bg-white/10 px-2.5 py-1 rounded-lg border border-white/5">
                    {opp.protocol}
                  </span>
                  <span className="text-xs font-medium text-[#627EEA] bg-[#627EEA]/10 px-2.5 py-1 rounded-lg border border-[#627EEA]/20">
                    {opp.chain}
                  </span>
                </div>

                <div className="flex items-center gap-4 mb-6">
                  <div className="flex -space-x-4">
                    {opp.icons.map((icon, idx) => (
                      <div 
                        key={idx} 
                        className="w-12 h-12 rounded-full bg-white flex items-center justify-center p-2 border-4 border-[#111111] relative z-10"
                      >
                        <img 
                          src={icon} 
                          alt="token" 
                          className="w-full h-full object-contain"
                          onError={(e) => {
                            e.currentTarget.style.display = 'none';
                            const p = e.currentTarget.parentElement!;
                            p.innerHTML = `<span class="text-xs font-bold text-black">${opp.assets[idx][0]}</span>`;
                          }}
                        />
                      </div>
                    ))}
                  </div>
                  <div>
                    <h3 className="text-white font-bold text-lg group-hover:text-[#627EEA] transition-colors">
                      {opp.name}
                    </h3>
                    <p className="text-xs text-gray-500">{opp.type}</p>
                  </div>
                </div>

                <p className="text-sm text-gray-400 mb-6 line-clamp-2 flex-grow">
                  {opp.description}
                </p>

                <div className="grid grid-cols-2 gap-4 mb-6 bg-black/40 rounded-2xl p-4 border border-white/5">
                  <div>
                    <p className="text-[10px] text-gray-500 uppercase tracking-wider mb-1">Net APY</p>
                    <p className="text-xl font-bold text-green-400">{opp.apy}</p>
                  </div>
                  <div>
                    <p className="text-[10px] text-gray-500 uppercase tracking-wider mb-1">TVL</p>
                    <p className="text-lg font-semibold text-white">{opp.tvl}</p>
                  </div>
                </div>

                <button 
                  onClick={() => setIsWalletModalOpen(true)}
                  className="w-full bg-white/5 hover:bg-[#627EEA] border border-white/10 hover:border-transparent text-white py-3 rounded-xl font-medium transition-all duration-300 flex items-center justify-center gap-2 group/btn"
                >
                  Connect Wallet to Deposit <ChevronRight size={16} className="group-hover/btn:translate-x-1 transition-transform" />
                </button>
              </motion.div>
            ))}
          </div>

          {/* Risk Disclosure */}
          <div className="bg-yellow-500/5 border border-yellow-500/20 rounded-2xl p-6 flex flex-col md:flex-row gap-4 items-start mb-8">
            <div className="w-10 h-10 rounded-full bg-yellow-500/10 flex items-center justify-center shrink-0">
              <AlertTriangle size={20} className="text-yellow-500" />
            </div>
            <div>
              <h4 className="text-yellow-500 font-bold mb-1 text-sm">Risk Disclosure</h4>
              <p className="text-xs text-gray-400 leading-relaxed">
                Providing liquidity and staking involves significant risk, including the risk of permanent loss of your assets. 
                Smart contracts may contain vulnerabilities, and you may be exposed to impermanent loss. The APY rates displayed are 
                dynamic and subject to change. Always do your own research and never invest more than you can afford to lose. 
                The Ethereum Portal does not manage your funds or guarantee returns. 
                <a href="https://arbitrum.io/tos" target="_blank" rel="noreferrer" className="text-yellow-500 hover:underline ml-1">
                  Read our Terms of Service.
                </a>
              </p>
            </div>
          </div>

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