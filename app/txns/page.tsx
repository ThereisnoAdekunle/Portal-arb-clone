"use client";

import { useState, useEffect } from "react";
import Navbar from "@/components/Navbar";
import Sidebar from "@/components/Sidebar";
import { 
  Search, ChevronDown, Check, Info, ArrowUpRight, 
  ArrowDownLeft, Clock, Loader2, AlertCircle
} from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { chains } from "@/lib/bridgeData";
import { useWallet } from "@/context/WalletContext";

// --- CHAIN FILTER MODAL COMPONENT ---
function ChainFilterModal({ 
  isOpen, 
  onClose, 
  onSelectChain, 
  selectedChainId 
}: { 
  isOpen: boolean; 
  onClose: () => void; 
  onSelectChain: (chainId: number, name: string) => void;
  selectedChainId: number;
}) {
  const [testnetMode, setTestnetMode] = useState(true);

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
            initial={{ opacity: 0, scale: 0.95, y: 10 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 10 }}
            // FIXED: Added max-w so it doesn't overflow on mobile
            className="absolute top-full left-0 mt-2 w-[340px] max-w-[calc(100vw-2rem)] bg-[#111111] border border-white/10 rounded-xl shadow-2xl z-[101] overflow-hidden"
          >
            <div className="p-3 border-b border-white/5">
              <div className="relative">
                <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-500" />
                <input
                  type="text"
                  placeholder="Search by network name"
                  className="w-full bg-black/50 border border-white/10 rounded-lg py-2 pl-9 pr-4 text-sm text-white focus:outline-none focus:border-[#627EEA]"
                />
              </div>
            </div>

            <div className="max-h-[300px] overflow-y-auto p-2 custom-scrollbar">
              <button 
                onClick={() => { onSelectChain(1, "All Core Chains (Ethereum)"); onClose(); }}
                className={`w-full flex items-center justify-between p-2 rounded-lg mb-2 transition ${
                  selectedChainId === 1 ? "bg-[#1E3A8A]/40 text-[#60A5FA]" : "hover:bg-white/5 text-gray-300"
                }`}
              >
                <div className="flex items-center gap-3">
                  <div className="w-4 h-4 rounded-full border border-current flex items-center justify-center">
                    {selectedChainId === 1 && <div className="w-2 h-2 rounded-full bg-current" />}
                  </div>
                  <span className="text-sm font-medium">All Core Chains (Ethereum)</span>
                </div>
              </button>

              <div className="text-[10px] font-bold text-gray-500 uppercase tracking-wider px-2 py-1 mt-2">EVM Chains</div>
              {chains.map(chain => {
                const isSelected = selectedChainId === chain.chainId;
                return (
                  <div 
                    key={chain.id} 
                    onClick={() => { onSelectChain(chain.chainId, chain.name); onClose(); }} 
                    className="flex items-center justify-between p-2 hover:bg-white/5 rounded-lg cursor-pointer transition"
                  >
                    <div className="flex items-center gap-3">
                      <div className="w-4 h-4 rounded border border-gray-600 flex items-center justify-center">
                        {isSelected && <Check size={12} className="text-[#627EEA]" />}
                      </div>
                      <span className="text-sm text-gray-300">{chain.name}</span>
                    </div>
                    <span className="text-[10px] bg-blue-500/20 text-blue-400 px-2 py-0.5 rounded font-medium">Chain ID: {chain.chainId}</span>
                  </div>
                );
              })}
            </div>

            <div className="p-3 border-t border-white/5 flex items-center justify-between bg-[#151515]">
              <span className="text-xs text-gray-400">Testnet mode ON</span>
              <button 
                onClick={() => setTestnetMode(!testnetMode)}
                className={`w-10 h-5 rounded-full relative transition-colors ${testnetMode ? 'bg-white' : 'bg-gray-600'}`}
              >
                <div className={`absolute top-0.5 w-4 h-4 rounded-full transition-transform ${testnetMode ? 'bg-black translate-x-5' : 'bg-white translate-x-0.5'}`} />
              </button>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}

// --- MAIN TXNS PAGE ---
export default function TxnsPage() {
  const { isConnected, address } = useWallet();
  const [isChainModalOpen, setIsChainModalOpen] = useState(false);
  
  const [selectedChainId, setSelectedChainId] = useState<number>(1);
  const [selectedChainName, setSelectedChainName] = useState<string>("All Core Chains");

  const [activeTab, setActiveTab] = useState<"pending" | "settled">("settled");
  const [searchInput, setSearchInput] = useState("");
  const [searchedAddress, setSearchedAddress] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [transactions, setTransactions] = useState<any[]>([]);
  const [displayCount, setDisplayCount] = useState(10);
  const [apiError, setApiError] = useState<string | null>(null);

  useEffect(() => {
    if (isConnected && address && !searchInput) {
      setSearchInput(address);
      setSearchedAddress(address);
    }
  }, [isConnected, address]);

  useEffect(() => {
    if (!searchedAddress) {
      setTransactions([]);
      return;
    }

    const fetchEtherscanData = async () => {
      setIsLoading(true);
      setApiError(null);
      const apiKey = process.env.NEXT_PUBLIC_ETHERSCAN_API_KEY;

      if (!apiKey) {
        setApiError("Missing Etherscan API Key in .env.local");
        setIsLoading(false);
        return;
      }

      try {
        const txRes = await fetch(
          `https://api.etherscan.io/v2/api?chainid=${selectedChainId}&module=account&action=txlist&address=${searchedAddress}&startblock=0&endblock=99999999&page=1&offset=20&sort=desc&apikey=${apiKey}`
        );
        const txData = await txRes.json();

        const tokenRes = await fetch(
          `https://api.etherscan.io/v2/api?chainid=${selectedChainId}&module=account&action=tokentx&address=${searchedAddress}&page=1&offset=20&sort=desc&apikey=${apiKey}`
        );
        const tokenData = await tokenRes.json();

        if (txData.message === "NOTOK" || tokenData.message === "NOTOK") {
          const errorMsg = txData.result || tokenData.result;
          if (typeof errorMsg === 'string' && !errorMsg.includes("No transactions found")) {
             setApiError(`Etherscan API Error: ${errorMsg}`);
             setIsLoading(false);
             return;
          }
        }

        const formattedTxs: any[] = [];

        if (txData.status === "1" && Array.isArray(txData.result)) {
          txData.result.forEach((tx: any) => {
            const isSent = tx.from.toLowerCase() === searchedAddress.toLowerCase();
            const nativeSymbol = chains.find(c => c.chainId === selectedChainId)?.symbol || "ETH";
            const value = (parseInt(tx.value) / 1e18).toFixed(4);
            
            formattedTxs.push({
              id: tx.hash,
              type: "settled",
              from: isSent ? "Wallet" : tx.from.slice(0, 6) + "..." + tx.from.slice(-4),
              to: isSent ? tx.to.slice(0, 6) + "..." + tx.to.slice(-4) : "Wallet",
              amount: `${value} ${nativeSymbol}`,
              status: tx.isError === "0" ? "Success" : "Failed",
              timestamp: parseInt(tx.timeStamp),
              isSent: isSent
            });
          });
        }

        if (tokenData.status === "1" && Array.isArray(tokenData.result)) {
          tokenData.result.forEach((tx: any) => {
            const isSent = tx.from.toLowerCase() === searchedAddress.toLowerCase();
            const decimals = parseInt(tx.tokenDecimal);
            const tokenValue = (parseInt(tx.value) / Math.pow(10, decimals)).toFixed(4);
            formattedTxs.push({
              id: tx.hash,
              type: "settled",
              from: isSent ? "Wallet" : tx.from.slice(0, 6) + "..." + tx.from.slice(-4),
              to: isSent ? tx.to.slice(0, 6) + "..." + tx.to.slice(-4) : "Wallet",
              amount: `${tokenValue} ${tx.tokenSymbol}`,
              status: "Success", 
              timestamp: parseInt(tx.timeStamp),
              isSent: isSent
            });
          });
        }

        formattedTxs.sort((a, b) => b.timestamp - a.timestamp);
        setTransactions(formattedTxs);

      } catch (error) {
        console.error("Failed to fetch real on-chain data", error);
        setApiError("Network error. Failed to reach Etherscan V2.");
      } finally {
        setIsLoading(false);
      }
    };

    fetchEtherscanData();
  }, [searchedAddress, selectedChainId]);

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchInput.trim()) {
      setSearchedAddress(searchInput.trim());
    }
  };

  const filteredTx = transactions.filter(tx => tx.type === activeTab);

  return (
    <main className="min-h-screen text-white flex flex-col">
      <Navbar />
      <Sidebar />

      {/* CHANGED: Added md:pl-20 and px-4 for mobile spacing */}
      <div className="flex-1 flex flex-col md:pl-20 pt-16">
        <div className="max-w-7xl mx-auto w-full px-4 md:px-6 py-8">
          
          <div className="flex flex-col lg:flex-row items-start lg:items-center justify-between gap-4 bg-[#111111]/80 backdrop-blur-md border border-white/5 rounded-2xl p-4 mb-6 relative z-20">
            
            <div className="flex flex-col sm:flex-row items-start sm:items-center gap-3 w-full lg:w-auto">
              <span className="text-sm text-gray-400 shrink-0">Showing history for:</span>
              
              <div className="relative w-full sm:w-auto">
                <button 
                  onClick={() => setIsChainModalOpen(!isChainModalOpen)}
                  className="flex items-center justify-between gap-2 bg-[#1A1A1A] border border-white/10 px-3 py-1.5 rounded-lg text-sm text-white hover:bg-white/5 transition w-full lg:w-auto"
                >
                  <div className="flex items-center gap-2">
                    <div className="w-4 h-4 rounded-full border-2 border-[#627EEA] flex items-center justify-center">
                      <div className="w-2 h-2 rounded-full bg-[#627EEA]" />
                    </div>
                    {selectedChainName}
                  </div>
                  <ChevronDown size={14} className={`text-gray-500 transition-transform ${isChainModalOpen ? 'rotate-180' : ''}`} />
                </button>
                <ChainFilterModal 
                  isOpen={isChainModalOpen} 
                  onClose={() => setIsChainModalOpen(false)} 
                  onSelectChain={(id, name) => { setSelectedChainId(id); setSelectedChainName(name); }}
                  selectedChainId={selectedChainId}
                />
              </div>
            </div>

            <form onSubmit={handleSearch} className="flex items-center gap-2 w-full lg:w-auto bg-[#1A1A1A] border border-white/10 rounded-lg p-1 pr-3 mt-2 sm:mt-0">
              <button type="button" className="hidden sm:flex items-center gap-2 bg-black/50 px-3 py-1.5 rounded-md text-sm text-white border border-white/5 shrink-0">
                Address <ChevronDown size={14} className="text-gray-500" />
              </button>
              <div className="flex items-center gap-2 flex-1">
                <Search size={16} className="text-gray-500 ml-2 sm:ml-0" />
                <input 
                  type="text" 
                  value={searchInput}
                  onChange={(e) => setSearchInput(e.target.value)}
                  placeholder="Search by wallet address" 
                  className="bg-transparent border-none outline-none text-sm text-white w-full placeholder-gray-600 font-mono text-xs"
                />
              </div>
              <button type="submit" className="hidden">Search</button>
            </form>
          </div>

          {apiError && (
            <div className="bg-red-500/10 border border-red-500/20 rounded-xl p-3 flex items-center gap-3 mb-6 text-red-400 text-sm">
              <AlertCircle size={16} />
              {apiError}
            </div>
          )}

          {!searchedAddress ? (
             <div className="text-center py-20 text-gray-500">
               Connect your wallet or search an address to view transactions.
             </div>
          ) : isLoading ? (
            <div className="flex flex-col items-center justify-center py-20 text-gray-400">
              <Loader2 size={32} className="animate-spin mb-4 text-[#627EEA]" />
              <p>Fetching real on-chain data from {selectedChainName}...</p>
            </div>
          ) : (
            <div className="bg-[#111111]/80 backdrop-blur-md border border-white/5 rounded-2xl overflow-hidden min-h-[400px]">
              <div className="flex items-center border-b border-white/5 px-4 pt-2 overflow-x-auto custom-scrollbar whitespace-nowrap">
                <button 
                  onClick={() => setActiveTab("pending")}
                  className={`px-4 py-3 text-sm font-semibold transition-colors relative ${
                    activeTab === "pending" ? "text-white" : "text-gray-500 hover:text-gray-300"
                  }`}
                >
                  Pending transactions
                  {activeTab === "pending" && <motion.div layoutId="tab" className="absolute bottom-0 left-0 right-0 h-0.5 bg-white" />}
                </button>
                <button 
                  onClick={() => setActiveTab("settled")}
                  className={`px-4 py-3 text-sm font-semibold transition-colors relative ${
                    activeTab === "settled" ? "text-white" : "text-gray-500 hover:text-gray-300"
                  }`}
                >
                  Settled transactions
                  {activeTab === "settled" && <motion.div layoutId="tab" className="absolute bottom-0 left-0 right-0 h-0.5 bg-white" />}
                </button>
              </div>

              <div className="p-4">
                {filteredTx.length === 0 ? (
                  <div className="flex flex-col items-center justify-center py-16 text-gray-500 text-sm">
                    <div className="w-12 h-12 rounded-full bg-white/5 flex items-center justify-center mb-3">
                      <Clock size={20} />
                    </div>
                    No {activeTab} transactions found for this address on {selectedChainName}.
                  </div>
                ) : (
                  /* THE FIX: Added horizontal scrolling wrapper */
                  <div className="w-full overflow-x-auto custom-scrollbar pb-4">
                    <div className="min-w-[700px]">
                      <div className="grid grid-cols-5 gap-4 pb-3 border-b border-white/5 text-[11px] font-bold text-gray-500 uppercase tracking-wider mb-2">
                        <div className="col-span-1">From</div>
                        <div className="col-span-1">To</div>
                        <div className="col-span-1">Amount</div>
                        <div className="col-span-1">Status</div>
                        <div className="col-span-1 text-right">Date</div>
                      </div>
                      {filteredTx.slice(0, displayCount).map((tx) => {
                        const date = new Date(tx.timestamp * 1000).toLocaleDateString('en-US', {
                          month: 'short', day: 'numeric', year: 'numeric'
                        });
                        
                        return (
                          <div key={tx.id} className="grid grid-cols-5 gap-4 p-3 items-center text-sm border-b border-white/5 last:border-0 hover:bg-white/5 rounded-lg transition cursor-pointer">
                            <div className="col-span-1 flex items-center gap-2 text-white font-medium">
                              {tx.isSent ? <ArrowUpRight size={14} className="text-red-400" /> : <ArrowDownLeft size={14} className="text-green-400" />}
                              {tx.from}
                            </div>
                            <div className="col-span-1 flex items-center gap-2 text-gray-400">
                               {tx.isSent ? <ArrowDownLeft size={14} className="text-green-400 opacity-50" /> : <ArrowUpRight size={14} className="text-red-400 opacity-50" />}
                              {tx.to}
                            </div>
                            <div className="col-span-1 font-mono text-gray-300 text-xs">
                              {tx.amount}
                            </div>
                            <div className="col-span-1">
                              <span className={`inline-flex items-center gap-1.5 px-2 py-1 rounded text-xs font-medium ${
                                tx.status === 'Success' ? 'bg-green-500/10 text-green-400' : 'bg-red-500/10 text-red-400'
                              }`}>
                                <div className={`w-1.5 h-1.5 rounded-full ${tx.status === 'Success' ? 'bg-green-400' : 'bg-red-400'}`} /> 
                                {tx.status}
                              </span>
                            </div>
                            <div className="col-span-1 text-right text-gray-500 text-xs">
                              {date}
                            </div>
                          </div>
                        );
                      })}
                      
                      {displayCount < filteredTx.length && (
                        <div className="flex justify-center mt-6">
                          <button 
                            onClick={() => setDisplayCount(prev => prev + 10)}
                            className="flex items-center gap-2 bg-[#1A1A1A] hover:bg-[#222] border border-white/10 text-white text-sm px-6 py-2 rounded-full transition"
                          >
                            Load more <ChevronDown size={14} />
                          </button>
                        </div>
                      )}
                    </div>
                  </div>
                )}
              </div>
            </div>
          )}

        </div>
      </div>
    </main>
  );
}