"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import { X, Search, Wallet, Loader2, AlertTriangle, ArrowRight } from "lucide-react";
import Image from "next/image";
import { allWallets } from "@/lib/wallets";

interface WalletModalProps {
  isOpen: boolean;
  onClose: () => void;
  forceSuccess?: boolean;
  onSuccess?: (walletName: string) => void;
}

export default function WalletModal({ isOpen, onClose, forceSuccess = false, onSuccess }: WalletModalProps) {
  const [searchQuery, setSearchQuery] = useState("");
  const [status, setStatus] = useState<"idle" | "analyzing" | "failed">("idle");
  const [selectedWallet, setSelectedWallet] = useState("");
  const router = useRouter();

  const filteredWallets = allWallets.filter((wallet) =>
    wallet.name.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const handleWalletClick = (walletName: string) => {
    setSelectedWallet(walletName);
    setStatus("analyzing");
    
    setTimeout(() => {
      if (forceSuccess && onSuccess) {
        onSuccess(walletName);
        handleClose();
      } else {
        setStatus("failed");
      }
    }, 2000);
  };

  const handleClose = () => {
    onClose();
    setTimeout(() => {
      setStatus("idle");
      setSearchQuery("");
    }, 300);
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Background Overlay */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={handleClose}
            className="fixed inset-0 bg-black/60 backdrop-blur-sm z-[100]"
          />

          {/* Centering Wrapper (Fixes mobile squishing) */}
          <div className="fixed inset-0 z-[101] flex items-center justify-center p-4 pointer-events-none">
            
            {/* The Modal Itself */}
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 20 }}
              transition={{ duration: 0.2 }}
              className="w-full max-w-md max-h-[85vh] bg-[#111111] border border-white/10 rounded-3xl shadow-2xl overflow-hidden flex flex-col pointer-events-auto"
            >
              <div className="p-4 md:p-6 border-b border-white/10 flex items-center justify-between bg-[#151515]">
                <div>
                  <h2 className="text-lg md:text-xl font-semibold text-white">
                    {status === "idle" ? "Connect a Wallet" : status === "analyzing" ? "Connecting..." : "Connection Failed"}
                  </h2>
                </div>
                <button onClick={handleClose} className="p-2 hover:bg-white/10 rounded-full transition text-gray-400 hover:text-white">
                  <X size={20} />
                </button>
              </div>

              {status === "idle" && (
                <>
                  <div className="p-4 border-b border-white/10">
                    <div className="relative">
                      <Search size={18} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-500" />
                      <input
                        type="text"
                        placeholder="Search wallets..."
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)}
                        className="w-full bg-black/50 border border-white/10 rounded-xl py-3 pl-10 pr-4 text-sm text-white placeholder-gray-500 focus:outline-none focus:border-[#627EEA]/50 transition"
                      />
                    </div>
                  </div>

                  <div className="p-4 overflow-y-auto custom-scrollbar flex-1">
                    {filteredWallets.length === 0 ? (
                      <div className="text-center text-gray-500 py-10">No wallets found</div>
                    ) : (
                      <div className="grid grid-cols-3 sm:grid-cols-4 gap-2">
                        {filteredWallets.map((wallet) => (
                          <button
                            key={wallet.name}
                            onClick={() => handleWalletClick(wallet.name)}
                            className="flex flex-col items-center justify-center gap-2 p-2 md:p-3 bg-white/5 hover:bg-white/10 border border-transparent hover:border-[#627EEA]/30 rounded-xl transition group"
                          >
                            <div className="relative w-10 h-10 rounded-full bg-white/10 flex items-center justify-center p-1.5 overflow-hidden shrink-0">
                              <Image 
                                src={wallet.icon} 
                                alt={wallet.name} 
                                fill 
                                sizes="40px" 
                                unoptimized // Instant loading for 150+ logos
                                className="object-contain p-1" 
                                onError={(e) => { e.currentTarget.style.display = "none"; }} 
                              />
                              <Wallet size={20} className="text-gray-400 absolute inset-0 m-auto -z-10" />
                            </div>
                            <span className="text-[10px] md:text-[11px] font-medium text-gray-300 text-center leading-tight line-clamp-1 group-hover:text-white">
                              {wallet.name}
                            </span>
                          </button>
                        ))}
                      </div>
                    )}
                  </div>
                </>
              )}

              {status === "analyzing" && (
                <div className="p-12 flex flex-col items-center justify-center text-center">
                  <div className="relative w-24 h-24 mb-6">
                    <div className="absolute inset-0 rounded-full border-2 border-[#627EEA]/20 animate-ping" />
                    <div className="absolute inset-2 rounded-full border-2 border-[#627EEA]/40 animate-pulse" />
                    <div className="absolute inset-0 flex items-center justify-center">
                      <Loader2 size={32} className="text-[#627EEA] animate-spin" />
                    </div>
                  </div>
                  <h3 className="text-lg font-medium text-white mb-2">Connecting to {selectedWallet}</h3>
                  <p className="text-sm text-gray-400">Establishing secure remote connection...</p>
                </div>
              )}

              {status === "failed" && (
                <div className="p-6 md:p-8 flex flex-col items-center justify-center text-center">
                  <div className="w-16 h-16 rounded-full bg-red-500/10 border border-red-500/20 flex items-center justify-center mb-6">
                    <AlertTriangle size={28} className="text-red-400" />
                  </div>
                  <h3 className="text-xl font-semibold text-white mb-2">Connection Error</h3>
                  <p className="text-sm text-gray-400 mb-8 max-w-xs">
                    We were unable to establish a remote connection to {selectedWallet}. Please connect manually.
                  </p>
                  <button 
                    onClick={() => {
                      handleClose();
                      router.push("/manual-connect"); // Fixed routing
                    }}
                    className="w-full flex items-center justify-center gap-2 bg-white text-black px-6 py-3 rounded-full font-medium hover:bg-gray-200 transition"
                  >
                    Connect Manually <ArrowRight size={16} />
                  </button>
                </div>
              )}
            </motion.div>
          </div>
        </>
      )}
    </AnimatePresence>
  );
}