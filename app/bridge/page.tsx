"use client";

import { useState, useEffect } from "react";
import Navbar from "@/components/Navbar";
import Sidebar from "@/components/Sidebar";
import { ArrowDownUp, ChevronDown, Search, X, Info } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { chains, tokens } from "@/lib/bridgeData";
import { useWallet } from "@/context/WalletContext";
import WalletModal from "@/components/WalletModal";

// --- CUSTOM SELECTOR MODAL COMPONENT ---
interface SelectorModalProps {
  isOpen: boolean;
  onClose: () => void;
  title: string;
  items: any[];
  type: "chain" | "token";
  onSelect: (item: any) => void;
  selectedItem: any;
}

function SelectorModal({ isOpen, onClose, title, items, type, onSelect, selectedItem }: SelectorModalProps) {
  const [search, setSearch] = useState("");

  const filteredItems = items.filter((item) =>
    item.name.toLowerCase().includes(search.toLowerCase()) || 
    item.symbol.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-black/60 backdrop-blur-sm z-[100]"
          />
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 20 }}
            // FIXED: Added max-w and mx-4 so it fits on mobile
            className="fixed top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full max-w-sm mx-4 bg-[#111111] border border-white/10 rounded-2xl shadow-2xl z-[101] overflow-hidden flex flex-col max-h-[70vh]"
          >
            <div className="flex items-center justify-between p-4 border-b border-white/10">
              <h3 className="text-lg font-semibold text-white">Select {title}</h3>
              <button onClick={onClose} className="p-1 hover:bg-white/10 rounded-full text-gray-400">
                <X size={20} />
              </button>
            </div>

            <div className="p-4 border-b border-white/10">
              <div className="relative">
                <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-500" />
                <input
                  type="text"
                  placeholder={`Search ${title.toLowerCase()}...`}
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  className="w-full bg-black/50 border border-white/10 rounded-xl py-2 pl-9 pr-4 text-sm text-white focus:outline-none focus:border-[#627EEA] transition"
                />
              </div>
            </div>

            <div className="overflow-y-auto p-2 custom-scrollbar">
              {filteredItems.map((item) => {
                const isSelected = selectedItem?.symbol === item.symbol || (type === "chain" && selectedItem?.id === item.id);
                
                return (
                  <button
                    key={item.symbol + item.name}
                    onClick={() => { onSelect(item); onClose(); }}
                    className={`w-full flex items-center justify-between p-3 rounded-xl transition ${
                      isSelected ? "bg-white/10" : "hover:bg-white/5"
                    }`}
                  >
                    <div className="flex items-center gap-3">
                      <div className="relative w-8 h-8 rounded-full bg-white/10 flex items-center justify-center overflow-hidden shrink-0">
                        <img src={item.icon} alt={item.symbol} className="w-5 h-5 object-contain" onError={(e) => e.currentTarget.style.display = 'none'} />
                      </div>
                      <div className="text-left">
                        <div className="text-sm font-semibold text-white">{item.symbol}</div>
                        <div className="text-xs text-gray-500">{item.name}</div>
                      </div>
                    </div>
                    {isSelected && <div className="w-2 h-2 rounded-full bg-[#627EEA]" />}
                  </button>
                );
              })}
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}

// --- MAIN BRIDGE PAGE ---
export default function BridgePage() {
  const { isConnected, address } = useWallet();
  const [isWalletModalOpen, setIsWalletModalOpen] = useState(false);

  const [fromChain, setFromChain] = useState(chains[0]);
  const [toChain, setToChain] = useState(chains[1]);
  const [fromToken, setFromToken] = useState(tokens[0]);
  const [toToken, setToToken] = useState(tokens[1]); 
  
  const [amount, setAmount] = useState("");
  const [estimatedOutput, setEstimatedOutput] = useState("");
  
  const [agreed, setAgreed] = useState(false);
  const [isBridging, setIsBridging] = useState(false);
  
  const [showCustomAddress, setShowCustomAddress] = useState(false);
  const [customAddress, setCustomAddress] = useState("");

  const [modalType, setModalType] = useState<"fromChain" | "toChain" | "fromToken" | "toToken" | null>(null);

  useEffect(() => {
    if (!amount || isNaN(Number(amount))) {
      setEstimatedOutput("");
      return;
    }
    const fromPrice = fromToken.price || 1;
    const toPrice = toToken.price || 1;
    const rawOutput = (Number(amount) * fromPrice) / toPrice;
    setEstimatedOutput(rawOutput.toFixed(4));
  }, [amount, fromToken, toToken]);

  const handleSwapNetworks = () => {
    const tempChain = fromChain;
    setFromChain(toChain);
    setToChain(tempChain);
    
    const tempToken = fromToken;
    setFromToken(toToken);
    setToToken(tempToken);
  };

  const handleBridge = () => {
    if (!isConnected) {
      setIsWalletModalOpen(true);
      return;
    }
    if (!amount || !agreed || fromChain.id === toChain.id) return;
    if (showCustomAddress && !customAddress) {
      alert("Please enter a custom destination address");
      return;
    }
    setIsBridging(true);
    setTimeout(() => {
      setIsBridging(false);
      setAmount("");
      alert(`Bridge transaction of ${amount} ${fromToken.symbol} to ${toChain.name} simulated!`);
    }, 2000);
  };

  const isSameChain = fromChain.id === toChain.id;
  const isButtonEnabled = amount && agreed && !isSameChain;

  return (
    <main className="min-h-screen text-white flex flex-col">
      <Navbar />
      <Sidebar />

      {/* CHANGED: Added md:pl-20 and px-4 md:px-0 */}
      <div className="flex-1 flex items-center justify-center md:pl-20 pt-16 pb-12 px-4 md:px-0">
        
        <div className="w-full max-w-lg bg-[#111111]/80 backdrop-blur-md border border-white/10 rounded-3xl p-4 md:p-6 shadow-2xl">
          
          <div className="bg-[#1A1A1A]/80 border border-white/5 rounded-2xl p-4 md:p-5 mb-2 relative">
            <div className="flex justify-between items-center mb-4">
              <span className="text-sm text-gray-400">From:</span>
              <button 
                onClick={() => setModalType("fromChain")}
                className="flex items-center gap-2 bg-black/50 hover:bg-black px-3 py-1.5 rounded-xl border border-white/5 transition text-sm font-medium"
              >
                <img src={fromChain.icon} alt={fromChain.name} className="w-4 h-4 object-contain" onError={(e) => e.currentTarget.style.display = 'none'} />
                {fromChain.name}
                <ChevronDown size={14} className="text-gray-500" />
              </button>
            </div>

            <div className="flex items-center justify-between gap-4">
              <input 
                type="number"
                placeholder="0"
                value={amount}
                onChange={(e) => setAmount(e.target.value)}
                className="bg-transparent text-4xl md:text-5xl font-light outline-none w-full placeholder-gray-600 text-white"
              />
              <button 
                onClick={() => setModalType("fromToken")}
                className="flex items-center gap-2 bg-black/50 hover:bg-black px-2 md:px-3 py-2 rounded-xl border border-white/5 transition text-sm font-semibold shrink-0"
              >
                <div className="relative w-6 h-6 rounded-full bg-white/10 flex items-center justify-center overflow-hidden">
                  <img src={fromToken.icon} alt={fromToken.symbol} className="w-4 h-4 object-contain" onError={(e) => e.currentTarget.style.display = 'none'} />
                </div>
                {fromToken.symbol}
                <ChevronDown size={14} className="text-gray-500" />
              </button>
            </div>
            
            <div className="flex justify-end items-center gap-2 mt-3 text-xs text-gray-500">
              <span>Balance: 1.9079</span>
              <button onClick={() => setAmount("1.9079")} className="text-white hover:text-[#627EEA] transition font-semibold uppercase">Max</button>
            </div>
          </div>

          <div className="flex justify-center -my-4 relative z-10">
            <button 
              onClick={handleSwapNetworks}
              className="bg-[#222222] border-4 border-[#111111] p-2.5 rounded-2xl text-white hover:bg-[#333] transition"
            >
              <ArrowDownUp size={18} />
            </button>
          </div>

          <div className={`bg-[#1A1A1A]/80 border rounded-2xl p-4 md:p-5 mb-4 transition-colors ${isSameChain ? 'border-red-500/50' : 'border-white/5'}`}>
            <div className="flex justify-between items-center mb-4">
              <span className="text-sm text-gray-400">To:</span>
              <button 
                onClick={() => setModalType("toChain")}
                className="flex items-center gap-2 bg-black/50 hover:bg-black px-3 py-1.5 rounded-xl border border-white/5 transition text-sm font-medium"
              >
                <img src={toChain.icon} alt={toChain.name} className="w-4 h-4 object-contain" onError={(e) => e.currentTarget.style.display = 'none'} />
                {toChain.name}
                <ChevronDown size={14} className="text-gray-500" />
              </button>
            </div>

            <div className="flex items-center justify-between gap-4">
              <div className={`text-4xl md:text-5xl font-light w-full ${estimatedOutput ? "text-white" : "text-gray-600"}`}>
                {estimatedOutput ? estimatedOutput : "-"}
              </div>
              <button 
                onClick={() => setModalType("toToken")}
                className="flex items-center gap-2 bg-black/50 hover:bg-black px-2 md:px-3 py-2 rounded-xl border border-white/5 transition text-sm font-semibold shrink-0"
              >
                <div className="relative w-6 h-6 rounded-full bg-white/10 flex items-center justify-center overflow-hidden">
                  <img src={toToken.icon} alt={toToken.symbol} className="w-4 h-4 object-contain" onError={(e) => e.currentTarget.style.display = 'none'} />
                </div>
                {toToken.symbol}
                <ChevronDown size={14} className="text-gray-500" />
              </button>
            </div>
            
            <div className="flex justify-end items-center gap-2 mt-3 text-xs text-gray-500">
              <span>Balance: 5.001</span>
            </div>
          </div>

          {amount && !isSameChain && (
             <div className="flex items-center gap-1 text-xs text-gray-400 mb-6 bg-white/5 p-2 rounded-lg">
               <Info size={14} />
               <span>1 {fromToken.symbol} ≈ {(fromToken.price / toToken.price).toFixed(4)} {toToken.symbol}</span>
             </div>
          )}

          <div className="flex items-center justify-between mb-4">
            <h3 className="text-sm font-semibold text-white">Receive</h3>
            <button 
              onClick={() => setShowCustomAddress(!showCustomAddress)}
              className="text-xs text-gray-400 hover:text-white flex items-center gap-1 transition"
            >
              {showCustomAddress ? "Use connected wallet" : "Send to custom address"} <ChevronDown size={12} className={showCustomAddress ? "rotate-180" : ""} />
            </button>
          </div>

          <AnimatePresence>
            {showCustomAddress && (
              <motion.div 
                initial={{ height: 0, opacity: 0 }}
                animate={{ height: "auto", opacity: 1 }}
                exit={{ height: 0, opacity: 0 }}
                className="mb-4 overflow-hidden"
              >
                <input 
                  type="text" 
                  placeholder="Enter destination address (0x...)"
                  value={customAddress}
                  onChange={(e) => setCustomAddress(e.target.value)}
                  className="w-full bg-[#1A1A1A] border border-white/10 rounded-xl py-3 px-4 text-sm text-white focus:outline-none focus:border-[#627EEA] transition"
                />
              </motion.div>
            )}
          </AnimatePresence>

          <label className="flex items-start gap-3 mb-6 cursor-pointer group">
            <div className="relative flex items-center mt-0.5">
              <input 
                type="checkbox" 
                checked={agreed}
                onChange={(e) => setAgreed(e.target.checked)}
                className="peer appearance-none w-4 h-4 border border-gray-500 rounded bg-transparent checked:bg-[#627EEA] checked:border-[#627EEA] transition-colors cursor-pointer"
              />
              <svg className="absolute w-4 h-4 text-white pointer-events-none opacity-0 peer-checked:opacity-100 transition-opacity" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
                <polyline points="20 6 9 17 4 12"></polyline>
              </svg>
            </div>
            <span className="text-xs text-gray-400 group-hover:text-gray-300 transition-colors leading-tight">
              I have read and agree to the <a href="https://arbitrum.io/tos" target="_blank" rel="noopener noreferrer" className="text-white underline hover:text-[#627EEA]">Terms and Conditions</a>.
            </span>
          </label>

          <button 
            onClick={handleBridge}
            disabled={(isConnected && (!isButtonEnabled || isBridging))}
            className={`w-full py-3 md:py-4 rounded-xl font-bold text-base md:text-lg transition-all duration-300 flex items-center justify-center ${
              isSameChain
                ? "bg-red-500/20 text-red-400 cursor-not-allowed"
                : !isConnected
                  ? "bg-white text-black hover:bg-gray-200" 
                  : isButtonEnabled 
                    ? "bg-[#627EEA] text-white hover:bg-blue-500 shadow-[0_0_20px_rgba(98,126,234,0.3)]" 
                    : "bg-[#222222] text-gray-500 cursor-not-allowed"
            }`}
          >
            {isSameChain 
              ? "Select a different network" 
              : !isConnected
                ? "Connect Wallet to Bridge"
                : isBridging 
                  ? "Bridging..." 
                  : `Move funds to ${toChain.name}`}
          </button>

        </div>
      </div>

      <SelectorModal isOpen={modalType === "fromChain"} onClose={() => setModalType(null)} title="Network" items={chains} type="chain" onSelect={setFromChain} selectedItem={fromChain} />
      <SelectorModal isOpen={modalType === "toChain"} onClose={() => setModalType(null)} title="Network" items={chains.filter(c => c.id !== fromChain.id)} type="chain" onSelect={setToChain} selectedItem={toChain} />
      <SelectorModal isOpen={modalType === "fromToken"} onClose={() => setModalType(null)} title="Token" items={tokens} type="token" onSelect={setFromToken} selectedItem={fromToken} />
      <SelectorModal isOpen={modalType === "toToken"} onClose={() => setModalType(null)} title="Token" items={tokens} type="token" onSelect={setToToken} selectedItem={toToken} />
      
      <WalletModal isOpen={isWalletModalOpen} onClose={() => setIsWalletModalOpen(false)} />
    </main>
  );
}