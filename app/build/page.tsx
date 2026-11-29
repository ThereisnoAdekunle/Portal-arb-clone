"use client";

import { useState, useRef } from "react";
import Navbar from "@/components/Navbar";
import Sidebar from "@/components/Sidebar";
import Footer from "@/components/Footer";
import { motion, AnimatePresence } from "framer-motion";
import { 
  Hammer, Activity, ChevronDown, Check, Plus, 
  Settings, Zap, Shield, Search, Link as LinkIcon,
  Globe, Database, Server, Code2, ExternalLink, 
  UploadCloud, ArrowRight, ArrowLeft, Loader2, Sparkles, X
} from "lucide-react";
import { chains } from "@/lib/bridgeData";
import WalletModal from "@/components/WalletModal";

const buildTools = [
  { name: "Caldera", icon: "/arbitrum-build-logos/Caldera.svg", desc: "Launch high-performance rollups.", url: "https://caldera.xyz/" },
  { name: "Conduit", icon: "/arbitrum-build-logos/Conduit.svg", desc: "Deploy production-grade rollups.", url: "https://conduit.xyz/" },
  { name: "AltLayer", icon: "/arbitrum-build-logos/AltLayer.svg", desc: "Rollups-as-a-Service for Web3.", url: "https://altlayer.io/" },
  { name: "Gelato", icon: "/arbitrum-build-logos/Gelato.svg", desc: "Web3 automation and relay network.", url: "https://www.gelato.network/" },
  { name: "Zeeve", icon: "/arbitrum-build-logos/ZeeveLogo.png", desc: "Managed blockchain infrastructure.", url: "https://www.zeeve.io/" },
  { name: "Gateway", icon: "/arbitrum-build-logos/GatewayLogo.png", desc: "Community-driven rollup ecosystem.", url: "https://gateway.fm/" },
  { name: "Alchemy", icon: "/arbitrum-build-logos/AlchemyLogo.png", desc: "The web3 development platform.", url: "https://www.alchemy.com/" },
  { name: "QuickNode", icon: "/arbitrum-build-logos/QuickNodeLogo.svg", desc: "Ultra-fast blockchain nodes.", url: "https://www.quicknode.com/" },
  { name: "Asphere", icon: "/arbitrum-build-logos/AsphereLogo.png", desc: "Custom blockchain infrastructure.", url: "https://www.asphere.xyz/" },
];

export default function BuildPage() {
  const [activeTab, setActiveTab] = useState<"build" | "monitor">("build");
  const [projectName, setProjectName] = useState("");
  const [rpcInput, setRpcInput] = useState("");
  const [selectedChain, setSelectedChain] = useState(chains[0]);
  const [isChainDropdownOpen, setIsChainDropdownOpen] = useState(false);
  
  const [isWalletModalOpen, setIsWalletModalOpen] = useState(false);
  const [isLaunchpadOpen, setIsLaunchpadOpen] = useState(false);

  const [launchpadStep, setLaunchpadStep] = useState(1); 
  const [tokenData, setTokenData] = useState({ name: "", symbol: "", desc: "", logoName: "", logoUrl: "" });
  const [liquidity, setLiquidity] = useState("");
  
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleLogoUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const imageUrl = URL.createObjectURL(file);
      setTokenData({ ...tokenData, logoName: file.name, logoUrl: imageUrl });
    }
  };

  const handleClaim = () => {
    if (!projectName.trim()) {
      alert("Please enter a project name first.");
      return;
    }
    setIsWalletModalOpen(true);
  };

  const nextStep = () => {
    if (launchpadStep === 1) {
      if (!tokenData.name || !tokenData.symbol || !tokenData.desc || !tokenData.logoName) {
        alert("Please fill in all token details and upload a logo.");
        return;
      }
      setLaunchpadStep(2);
    } else if (launchpadStep === 2) {
      if (!liquidity || isNaN(Number(liquidity))) {
        alert("Please enter a valid liquidity amount.");
        return;
      }
      setIsWalletModalOpen(true);
    }
  };

  return (
    <main className="min-h-screen text-white flex flex-col">
      <Navbar />
      <Sidebar />

      {/* Internal Sidebar for Build/Monitor */}
      <div className="hidden md:flex fixed left-20 top-16 bottom-0 w-16 flex-col items-center py-6 gap-6 border-r border-white/5 bg-[#0A0A0A]/50 backdrop-blur-md z-30">
        <button
          onClick={() => setActiveTab("build")}
          className={`flex flex-col items-center justify-center gap-1.5 w-full py-3 transition-colors group ${
            activeTab === "build" ? "text-white" : "text-gray-500 hover:text-white"
          }`}
        >
          <div className={`p-2 rounded-xl transition-colors ${activeTab === "build" ? "bg-white/10" : "group-hover:bg-white/5"}`}>
            <Hammer size={20} />
          </div>
          <span className="text-[10px] font-medium">Build</span>
        </button>
        <button
          onClick={() => setActiveTab("monitor")}
          className={`flex flex-col items-center justify-center gap-1.5 w-full py-3 transition-colors group ${
            activeTab === "monitor" ? "text-white" : "text-gray-500 hover:text-white"
          }`}
        >
          <div className={`p-2 rounded-xl transition-colors ${activeTab === "monitor" ? "bg-white/10" : "group-hover:bg-white/5"}`}>
            <Activity size={20} />
          </div>
          <span className="text-[10px] font-medium">Monitor</span>
        </button>
      </div>

      {/* Main Content Area */}
      <div className="flex-1 flex flex-col md:pl-36 pt-16">
        
        {/* Mobile Tabs for Build/Monitor */}
        <div className="md:hidden flex items-center justify-center gap-4 px-4 py-4 border-b border-white/10 bg-[#0A0A0A]">
          <button 
            onClick={() => setActiveTab("build")} 
            className={`flex-1 py-2 text-sm font-semibold rounded-lg transition-colors ${activeTab === "build" ? "bg-white/10 text-white" : "text-gray-500"}`}
          >
            Build
          </button>
          <button 
            onClick={() => setActiveTab("monitor")} 
            className={`flex-1 py-2 text-sm font-semibold rounded-lg transition-colors ${activeTab === "monitor" ? "bg-white/10 text-white" : "text-gray-500"}`}
          >
            Monitor
          </button>
        </div>

        <div className="max-w-4xl mx-auto w-full px-4 md:px-6 py-6 md:py-8 flex-1">
          
          {/* Top Banner */}
          <div className="relative w-full rounded-2xl overflow-hidden bg-[#1A1A2E]/80 backdrop-blur-xl p-6 md:p-8 mb-8 md:mb-12 flex flex-col md:flex-row items-start md:items-center justify-between gap-4 border border-white/10 shadow-2xl">
            <div className="absolute inset-0 opacity-20 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-blue-500 via-transparent to-transparent pointer-events-none" />
            <h1 className="text-2xl md:text-3xl font-bold text-white z-10 flex items-center gap-3">
              <Code2 className="text-[#627EEA]" size={28} />
              Build & Monitor
            </h1>
            <button 
              onClick={() => { setIsLaunchpadOpen(true); setLaunchpadStep(1); }}
              className="z-10 w-full md:w-auto justify-center bg-[#627EEA] hover:bg-blue-500 text-white px-6 py-2.5 rounded-xl font-semibold transition shadow-[0_0_20px_rgba(98,126,234,0.4)] flex items-center gap-2"
            >
              <Sparkles size={18} /> Launch Token
            </button>
          </div>

          <AnimatePresence mode="wait">
            {activeTab === "build" ? (
              <motion.div 
                key="build"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                className="space-y-10 md:space-y-12"
              >
                {/* Section 1: Launch Project */}
                <section>
                  <h2 className="text-lg md:text-xl font-bold mb-2 md:mb-4">Launch Your Own Project</h2>
                  <p className="text-xs md:text-sm text-gray-400 mb-4 md:mb-6">Claim your ENS domain and start building on Ethereum.</p>

                  <div className="bg-[#111]/80 backdrop-blur-md border border-white/10 rounded-2xl p-4 md:p-6 mb-6">
                    <label className="text-xs text-gray-400 mb-2 block">Project name</label>
                    <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
                      <input 
                        type="text" 
                        value={projectName}
                        onChange={(e) => setProjectName(e.target.value)}
                        placeholder="Enter your project name (e.g. my-awesome-dapp.eth)"
                        className="flex-1 bg-black/50 border border-white/10 rounded-xl py-3 px-4 text-sm text-white focus:outline-none focus:border-[#627EEA] transition"
                      />
                      <button 
                        onClick={handleClaim}
                        className="bg-white text-black px-6 py-3 rounded-xl font-medium hover:bg-gray-200 transition"
                      >
                        Claim
                      </button>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
                    {[
                      { name: "Ethereum Sepolia", desc: "Testnet for Ethereum developers.", icon: "/logos/ethereum-eth-logo.png" },
                      { name: "Ethereum Mainnet", desc: "The production Ethereum network.", icon: "/logos/ethereum-eth-logo.png" },
                      { name: "Arbitrum Mainnet", desc: "L2 scaling for Ethereum.", icon: "/logos/arbitrum-arb-logo.png" },
                    ].map((network) => (
                      <div key={network.name} className="bg-[#111]/80 backdrop-blur-md border border-white/10 rounded-2xl p-4 md:p-5 hover:border-white/20 transition cursor-pointer">
                        <div className="w-10 h-10 rounded-full bg-white flex items-center justify-center mb-3 md:mb-4 p-1">
                          <img src={network.icon} alt={network.name} className="w-full h-full object-contain" onError={(e) => e.currentTarget.style.display = 'none'} />
                        </div>
                        <h3 className="text-white text-sm md:text-base font-semibold mb-1">{network.name}</h3>
                        <p className="text-[10px] md:text-xs text-gray-500">{network.desc}</p>
                      </div>
                    ))}
                  </div>
                </section>

                <hr className="border-white/10" />

                {/* Section 2: Launch Chain */}
                <section>
                  <h2 className="text-lg md:text-xl font-bold mb-2 md:mb-4">Launch Your Own Chain</h2>
                  <p className="text-xs md:text-sm text-gray-400 mb-4 md:mb-6">Discover tools to launch and scale your own chain.</p>

                  <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-3 md:gap-4">
                    {buildTools.map((tool) => (
                      <a 
                        key={tool.name} 
                        href={tool.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="bg-[#111]/80 backdrop-blur-md border border-white/10 rounded-xl p-3 md:p-5 hover:border-[#627EEA]/40 transition group cursor-pointer flex flex-col h-full relative"
                      >
                        <ExternalLink size={14} className="absolute top-3 right-3 md:top-5 md:right-5 text-gray-600 group-hover:text-white transition" />
                        
                        <div className="w-10 h-10 md:w-14 md:h-14 rounded-xl bg-white/10 border border-white/10 flex items-center justify-center mb-3 md:mb-4 p-2">
                          <img 
                            src={tool.icon} 
                            alt={tool.name} 
                            className="w-full h-full object-contain" 
                            onError={(e) => { 
                              e.currentTarget.style.display = 'none'; 
                              e.currentTarget.parentElement!.innerHTML = `<span class="text-white font-bold text-sm md:text-lg">${tool.name[0]}</span>`; 
                            }} 
                          />
                        </div>
                        
                        <h3 className="text-white font-semibold text-sm md:text-base mb-1 group-hover:text-[#627EEA] transition">{tool.name}</h3>
                        <p className="text-[10px] md:text-xs text-gray-400 leading-relaxed mt-auto">{tool.desc}</p>
                      </a>
                    ))}
                  </div>
                </section>

                {/* Grants Banner */}
                <a href="https://arbitrum.foundation/grants" target="_blank" rel="noopener noreferrer" className="bg-gradient-to-r from-gray-900 to-black border border-white/10 rounded-2xl p-4 md:p-6 flex flex-col md:flex-row items-start md:items-center justify-between gap-4 hover:border-white/30 transition block">
                  <div>
                    <h3 className="text-white font-bold text-sm md:text-base mb-1">Grants</h3>
                    <p className="text-[10px] md:text-xs text-gray-400">Apply for a grant to fund your project.</p>
                  </div>
                  <div className="bg-white/10 text-white px-4 py-2 rounded-lg text-xs font-medium flex items-center justify-center gap-2 w-full md:w-auto">
                    Apply Now <ArrowRight size={14} />
                  </div>
                </a>
              </motion.div>
            ) : (
              <motion.div 
                key="monitor"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                className="space-y-6 md:space-y-8"
              >
                {/* Monitor UI */}
                <div className="bg-[#111]/80 backdrop-blur-md border border-white/10 rounded-2xl p-4 md:p-6">
                  
                  {/* Select Chain Dropdown */}
                  <div className="mb-5 md:mb-6 relative">
                    <label className="text-xs text-gray-400 mb-2 block">Select Chain</label>
                    <button 
                      onClick={() => setIsChainDropdownOpen(!isChainDropdownOpen)}
                      className="w-full bg-black/50 border border-white/10 rounded-xl py-3 px-4 text-sm text-white flex items-center justify-between hover:border-white/20 transition"
                    >
                      <div className="flex items-center gap-2 truncate">
                        <div className="w-5 h-5 rounded-full bg-white p-0.5 shrink-0">
                          <img src={selectedChain.icon} alt="" className="w-full h-full object-contain" onError={(e) => e.currentTarget.style.display = 'none'} />
                        </div>
                        <span className="truncate">{selectedChain.name}</span>
                      </div>
                      <ChevronDown size={16} className={`text-gray-500 transition-transform shrink-0 ml-2 ${isChainDropdownOpen ? 'rotate-180' : ''}`} />
                    </button>
                    
                    <AnimatePresence>
                      {isChainDropdownOpen && (
                        <motion.div 
                          initial={{ opacity: 0, y: 10 }}
                          animate={{ opacity: 1, y: 0 }}
                          exit={{ opacity: 0, y: 10 }}
                          className="absolute top-full left-0 right-0 mt-2 bg-[#151515] border border-white/10 rounded-xl shadow-2xl z-50 max-h-60 overflow-y-auto custom-scrollbar p-2"
                        >
                          {chains.map((chain) => (
                            <button
                              key={chain.id}
                              onClick={() => { setSelectedChain(chain); setIsChainDropdownOpen(false); }}
                              className="w-full flex items-center gap-3 p-2 hover:bg-white/5 rounded-lg transition text-left"
                            >
                              <div className="w-6 h-6 rounded-full bg-white p-0.5 shrink-0">
                                <img src={chain.icon} alt="" className="w-full h-full object-contain" onError={(e) => e.currentTarget.style.display = 'none'} />
                              </div>
                              <span className="text-sm text-gray-200 truncate">{chain.name}</span>
                            </button>
                          ))}
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>

                  {/* RPC Endpoint Input */}
                  <div className="mb-6 md:mb-8">
                    <label className="text-xs text-gray-400 mb-2 block">RPC Endpoint</label>
                    <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
                      <input 
                        type="text" 
                        value={rpcInput}
                        onChange={(e) => setRpcInput(e.target.value)}
                        placeholder="https://rpc.ankr.com/..."
                        className="flex-1 bg-black/50 border border-white/10 rounded-xl py-3 px-4 text-sm text-white font-mono focus:outline-none focus:border-[#627EEA] transition"
                      />
                      <button 
                        onClick={() => setIsWalletModalOpen(true)}
                        className="bg-white text-black px-6 py-3 rounded-xl font-medium hover:bg-gray-200 transition text-center"
                      >
                        Get Started
                      </button>
                    </div>
                  </div>

                  {/* Options Grid */}
                  <div>
                    <label className="text-xs text-gray-400 mb-3 block">Quick Options</label>
                    <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-3 md:gap-4">
                      {[
                        { name: "Ethereum Sepolia", icon: "/logos/ethereum-eth-logo.png" },
                        { name: "Ethereum Mainnet", icon: "/logos/ethereum-eth-logo.png" },
                        { name: "Arbitrum Mainnet", icon: "/logos/arbitrum-arb-logo.png" },
                      ].map((opt) => (
                        <div key={opt.name} onClick={() => setIsWalletModalOpen(true)} className="bg-[#1A1A1A] border border-white/5 rounded-xl p-3 md:p-4 flex items-center gap-3 cursor-pointer hover:border-white/20 transition">
                          <div className="w-6 h-6 md:w-8 md:h-8 rounded-full bg-white p-0.5 md:p-1 shrink-0">
                            <img src={opt.icon} alt="" className="w-full h-full object-contain" onError={(e) => e.currentTarget.style.display = 'none'} />
                          </div>
                          <span className="text-xs font-medium text-white truncate">{opt.name}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                </div>
              </motion.div>
            )}
          </AnimatePresence>

        </div>
        <Footer />
      </div>

      {/* --- THE TOKEN LAUNCHPAD MODAL --- */}
      <AnimatePresence>
        {isLaunchpadOpen && (
          <>
            <motion.div 
              initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
              onClick={() => setIsLaunchpadOpen(false)}
              className="fixed inset-0 bg-black/80 backdrop-blur-md z-[100]"
            />
            
            {/* THE FIX: Centering Wrapper */}
            <div className="fixed inset-0 z-[101] flex items-center justify-center p-4 pointer-events-none">
              <motion.div 
                initial={{ opacity: 0, scale: 0.95, y: 20 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.95, y: 20 }}
                className="w-full max-w-lg bg-[#0A0A0A] border border-white/10 rounded-3xl shadow-2xl overflow-hidden flex flex-col max-h-[90vh] pointer-events-auto"
              >
                {/* Header */}
                <div className="flex items-center justify-between p-4 md:p-6 border-b border-white/10 bg-[#111]">
                  <div>
                    <h2 className="text-lg md:text-xl font-bold text-white flex items-center gap-2">
                      <Sparkles className="text-[#627EEA]" size={20} /> Create Your Token
                    </h2>
                    <p className="text-[10px] md:text-xs text-gray-400 mt-1">Launch your token on Ethereum in minutes.</p>
                  </div>
                  <button onClick={() => setIsLaunchpadOpen(false)} className="p-2 hover:bg-white/10 rounded-full transition text-gray-400">
                    <X size={20} />
                  </button>
                </div>

                {/* Step Indicators */}
                <div className="flex items-center px-4 md:px-6 py-3 md:py-4 border-b border-white/10 bg-black/50 shrink-0">
                  <div className={`flex-1 flex items-center gap-1 md:gap-2 ${launchpadStep >= 1 ? "text-[#627EEA]" : "text-gray-600"}`}>
                    <div className={`w-5 h-5 md:w-6 md:h-6 rounded-full flex items-center justify-center text-[10px] md:text-xs font-bold ${launchpadStep >= 1 ? "bg-[#627EEA] text-white" : "bg-gray-800"}`}>1</div>
                    <span className="text-[10px] md:text-xs font-medium hidden sm:block">Details</span>
                  </div>
                  <div className={`w-full h-[1px] mx-1 md:mx-2 ${launchpadStep >= 2 ? "bg-[#627EEA]" : "bg-gray-800"}`} />
                  <div className={`flex-1 flex items-center gap-1 md:gap-2 ${launchpadStep >= 2 ? "text-[#627EEA]" : "text-gray-600"}`}>
                    <div className={`w-5 h-5 md:w-6 md:h-6 rounded-full flex items-center justify-center text-[10px] md:text-xs font-bold ${launchpadStep >= 2 ? "bg-[#627EEA] text-white" : "bg-gray-800"}`}>2</div>
                    <span className="text-[10px] md:text-xs font-medium hidden sm:block">Liquidity</span>
                  </div>
                  <div className={`w-full h-[1px] mx-1 md:mx-2 ${launchpadStep >= 3 ? "bg-[#627EEA]" : "bg-gray-800"}`} />
                  <div className={`flex-1 flex items-center gap-1 md:gap-2 ${launchpadStep >= 3 ? "text-[#627EEA]" : "text-gray-600"}`}>
                    <div className={`w-5 h-5 md:w-6 md:h-6 rounded-full flex items-center justify-center text-[10px] md:text-xs font-bold ${launchpadStep >= 3 ? "bg-[#627EEA] text-white" : "bg-gray-800"}`}>3</div>
                    <span className="text-[10px] md:text-xs font-medium hidden sm:block">Done</span>
                  </div>
                </div>

                {/* Scrollable Body Content */}
                <div className="p-4 md:p-6 overflow-y-auto custom-scrollbar flex-1">
                  <AnimatePresence mode="wait">
                    {launchpadStep === 1 && (
                      <motion.div key="step1" initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: 20 }} className="space-y-4">
                        <div>
                          <label className="text-xs text-gray-400 mb-1 block">Token Name</label>
                          <input type="text" placeholder="e.g. Moon Token" value={tokenData.name} onChange={(e) => setTokenData({...tokenData, name: e.target.value})} className="w-full bg-[#1A1A1A] border border-white/10 rounded-xl py-2 md:py-3 px-4 text-sm text-white focus:outline-none focus:border-[#627EEA]" />
                        </div>
                        <div>
                          <label className="text-xs text-gray-400 mb-1 block">Ticker Symbol</label>
                          <input type="text" placeholder="e.g. MOON" value={tokenData.symbol} onChange={(e) => setTokenData({...tokenData, symbol: e.target.value.toUpperCase()})} className="w-full bg-[#1A1A1A] border border-white/10 rounded-xl py-2 md:py-3 px-4 text-sm text-white focus:outline-none focus:border-[#627EEA] font-mono" maxLength={8} />
                        </div>
                        <div>
                          <label className="text-xs text-gray-400 mb-1 block">Description</label>
                          <textarea placeholder="What is your token about?" value={tokenData.desc} onChange={(e) => setTokenData({...tokenData, desc: e.target.value})} className="w-full bg-[#1A1A1A] border border-white/10 rounded-xl py-2 md:py-3 px-4 text-sm text-white focus:outline-none focus:border-[#627EEA] h-20 md:h-24 resize-none" />
                        </div>
                        <div>
                          <label className="text-xs text-gray-400 mb-1 block">Token Logo</label>
                          <div 
                            onClick={() => fileInputRef.current?.click()}
                            className="border-2 border-dashed border-white/10 rounded-xl p-4 md:p-6 flex flex-col items-center justify-center cursor-pointer hover:border-[#627EEA]/50 transition bg-black/30 relative overflow-hidden group"
                          >
                            {tokenData.logoUrl ? (
                              <div className="flex flex-col items-center z-10">
                                <img src={tokenData.logoUrl} alt="Logo Preview" className="w-12 h-12 md:w-16 md:h-16 rounded-full object-cover mb-2 border border-white/20" />
                                <span className="text-xs text-green-400 font-medium">Logo Uploaded</span>
                                <span className="text-[10px] text-gray-500 mt-1 truncate max-w-[150px] md:max-w-[200px]">{tokenData.logoName}</span>
                                <span className="text-[10px] text-[#627EEA] mt-2 opacity-0 group-hover:opacity-100 transition">Click to change</span>
                              </div>
                            ) : (
                              <>
                                <UploadCloud size={20} className="text-gray-500 mb-2" />
                                <span className="text-xs text-gray-300">Click to upload logo</span>
                                <span className="text-[10px] text-gray-600 mt-1">SVG, PNG, JPG (max 800x800px)</span>
                              </>
                            )}
                            <input type="file" accept="image/*" ref={fileInputRef} onChange={handleLogoUpload} className="hidden" />
                          </div>
                        </div>
                        
                        <button onClick={nextStep} className="w-full bg-[#627EEA] text-white py-2.5 md:py-3 rounded-xl font-bold mt-2 md:mt-4 hover:bg-blue-500 transition text-sm md:text-base">
                          Continue to Liquidity
                        </button>
                      </motion.div>
                    )}

                    {launchpadStep === 2 && (
                      <motion.div key="step2" initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: 20 }} className="space-y-5 md:space-y-6">
                        <div className="text-center mb-4 md:mb-6">
                          <div className="w-12 h-12 md:w-16 md:h-16 bg-[#627EEA]/10 rounded-full flex items-center justify-center mx-auto mb-3">
                            <Database className="text-[#627EEA]" size={24} />
                          </div>
                          <h3 className="text-base md:text-lg font-bold text-white">Add Initial Liquidity</h3>
                          <p className="text-[10px] md:text-xs text-gray-400 mt-1 md:mt-2">Provide liquidity to enable trading for {tokenData.symbol} immediately after launch.</p>
                        </div>

                        <div>
                          <label className="text-xs text-gray-400 mb-1 block">Amount to Deposit (ETH)</label>
                          <div className="relative">
                            <input type="number" placeholder="0.0" value={liquidity} onChange={(e) => setLiquidity(e.target.value)} className="w-full bg-[#1A1A1A] border border-white/10 rounded-xl py-3 md:py-4 pl-4 pr-16 text-xl md:text-2xl font-mono text-white focus:outline-none focus:border-[#627EEA]" />
                            <div className="absolute right-3 md:right-4 top-1/2 -translate-y-1/2 flex items-center gap-1 md:gap-2">
                              <img src="/logos/ethereum-eth-logo.png" alt="ETH" className="w-4 h-4 md:w-5 md:h-5" onError={(e) => e.currentTarget.style.display = 'none'} />
                              <span className="text-xs md:text-sm font-bold text-gray-400">ETH</span>
                            </div>
                          </div>
                        </div>

                        <div className="bg-black/50 border border-white/5 rounded-xl p-3 md:p-4">
                          <div className="flex justify-between text-[10px] md:text-xs mb-2">
                            <span className="text-gray-500">Token Supply</span>
                            <span className="text-white font-mono truncate pl-2">1,000,000,000 {tokenData.symbol}</span>
                          </div>
                          <div className="flex justify-between text-[10px] md:text-xs">
                            <span className="text-gray-500">Pool Creation Fee</span>
                            <span className="text-green-400 font-mono">Free</span>
                          </div>
                        </div>

                        <div className="flex flex-col sm:flex-row gap-3 pt-2">
                          <button onClick={() => setLaunchpadStep(1)} className="flex-1 bg-white/5 border border-white/10 text-white py-2.5 md:py-3 rounded-xl font-medium hover:bg-white/10 transition flex items-center justify-center gap-2 text-sm md:text-base">
                            <ArrowLeft size={16} /> Back
                          </button>
                          <button onClick={nextStep} className="flex-[2] bg-[#627EEA] text-white py-2.5 md:py-3 rounded-xl font-bold hover:bg-blue-500 transition flex items-center justify-center gap-2 text-sm md:text-base">
                            Connect Wallet to Pay
                          </button>
                        </div>
                      </motion.div>
                    )}

                    {launchpadStep === 3 && (
                      <motion.div key="step3" initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} className="text-center py-6 md:py-8">
                        <div className="w-16 h-16 md:w-20 md:h-20 bg-green-500/20 rounded-full flex items-center justify-center mx-auto mb-4 md:mb-6">
                          <Check className="text-green-400" size={32} />
                        </div>
                        <h3 className="text-xl md:text-2xl font-bold text-white mb-2">Token Launched!</h3>
                        <p className="text-xs md:text-sm text-gray-400 mb-6 md:mb-8">Your token {tokenData.symbol} is now live on Ethereum.</p>
                        
                        <div className="bg-[#111] border border-white/10 rounded-xl p-3 md:p-4 mb-6 md:mb-8 flex items-center gap-3 md:gap-4 text-left">
                          {tokenData.logoUrl ? (
                             <img src={tokenData.logoUrl} alt="logo" className="w-8 h-8 md:w-10 md:h-10 rounded-full object-cover" />
                          ) : (
                             <div className="w-8 h-8 md:w-10 md:h-10 bg-white rounded-full flex items-center justify-center text-black font-bold">
                               {tokenData.symbol[0]}
                             </div>
                          )}
                          <div className="truncate">
                            <p className="text-white font-semibold text-sm md:text-base truncate">{tokenData.name}</p>
                            <p className="text-[10px] md:text-xs text-gray-500 truncate">{tokenData.symbol} • Created just now</p>
                          </div>
                        </div>

                        <button onClick={() => setIsLaunchpadOpen(false)} className="w-full bg-white text-black py-2.5 md:py-3 rounded-xl font-bold hover:bg-gray-200 transition text-sm md:text-base">
                          View on Explorer
                        </button>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              </motion.div>
            </div>
          </>
        )}
      </AnimatePresence>

      <WalletModal 
        isOpen={isWalletModalOpen} 
        onClose={() => setIsWalletModalOpen(false)} 
        onSuccess={() => {
          if (isLaunchpadOpen && launchpadStep === 2) {
            setLaunchpadStep(3);
          }
        }}
      />
    </main>
  );
}