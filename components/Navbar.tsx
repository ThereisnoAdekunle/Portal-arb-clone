"use client";

import Link from "next/link";
import { Search, ChevronDown, Menu, X } from "lucide-react";
import { useState } from "react";
import { usePathname } from "next/navigation";
import WalletModal from "./WalletModal";
import { useWallet } from "@/context/WalletContext";

export default function Navbar() {
  const [isWalletModalOpen, setIsWalletModalOpen] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const { isConnected, address, connect } = useWallet();
  const pathname = usePathname();

  const navLinks = [
    { name: "Home", href: "/" },
    { name: "Bridge", href: "/bridge" },
    { name: "Earn", href: "/earn", isSpecial: true },
    { name: "Explore", href: "/explore" },
    { name: "Build", href: "/build" },
  ];

  const mobileExtraLinks = [
    { name: "Projects", href: "/explore" },
    { name: "Chains", href: "/chains" },
    { name: "My Apps", href: "/my-apps" },
  ];

  return (
    <>
      <nav className="fixed top-0 left-0 right-0 z-50 w-full h-16 flex items-center justify-between px-4 md:px-6 bg-black border-b border-white/10">
        
        {/* Left: Logo & Mobile Menu Toggle */}
        <div className="flex items-center gap-3 md:gap-4">
          <button 
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className="md:hidden text-gray-400 hover:text-white transition"
          >
            {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>

          <Link href="/" className="flex items-center gap-2 group hover:opacity-80 transition">
            <div className="flex items-center justify-center w-10 h-10 bg-[#1A1A1A] rounded-xl group-hover:bg-white/10 transition">
              <svg width="18" height="28" viewBox="0 0 12 18" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M6 0L0 9L6 12.5L12 9L6 0Z" fill="#627EEA"/>
                <path d="M6 13.5L0 10L6 18L12 10L6 13.5Z" fill="#627EEA" fillOpacity="0.7"/>
              </svg>
            </div>
            <span className="text-white font-bold text-lg tracking-tight hidden lg:block">
              Ethereum Portal
            </span>
          </Link>
          
          <button className="hidden sm:flex items-center justify-center w-10 h-10 bg-[#1A1A1A] rounded-xl hover:bg-white/10 transition text-gray-400">
            <Search size={18} />
          </button>
        </div>

        {/* Center: Dynamic Navigation Pill (Desktop) */}
        <div className="hidden md:flex items-center bg-[#111111] border border-white/5 rounded-full px-2 py-1.5 shadow-lg">
          {navLinks.map((link) => {
            const isActive = link.href === "/" ? pathname === "/" : pathname.startsWith(link.href);
            return (
              <Link 
                key={link.name}
                href={link.href} 
                className={`px-3 lg:px-4 py-1.5 text-xs lg:text-sm font-medium rounded-full transition-all duration-200 flex items-center gap-1 ${
                  isActive 
                    ? "bg-[#222222] text-white shadow-sm" 
                    : link.isSpecial 
                      ? "text-blue-400 hover:text-blue-300 hover:bg-white/5" 
                      : "text-gray-400 hover:text-white hover:bg-white/5"
                }`}
              >
                {link.name} {link.isSpecial && <span className="text-xs">✨</span>}
              </Link>
            );
          })}
        </div>

        {/* Right: Connect Wallet */}
        <div className="flex items-center">
          <button 
            onClick={() => setIsWalletModalOpen(true)}
            className="flex items-center gap-2 bg-[#111111] border border-white/5 rounded-full pl-2 pr-2 md:pr-3 py-1.5 hover:bg-white/5 transition"
          >
            <div className="w-6 h-6 rounded-full bg-yellow-400 flex items-center justify-center">
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                <circle cx="12" cy="12" r="10" fill="#EAB308"/>
                <circle cx="9" cy="10" r="1.5" fill="#000"/>
                <circle cx="15" cy="10" r="1.5" fill="#000"/>
                <path d="M8 15C9.5 17 14.5 17 16 15" stroke="#000" strokeWidth="1.5" strokeLinecap="round"/>
              </svg>
            </div>
            <span className="text-xs md:text-sm font-mono text-white hidden sm:block">
              {isConnected && address ? `${address.slice(0, 4)}...${address.slice(-4)}` : "Connect"}
            </span>
            <ChevronDown size={14} className="text-gray-500 hidden sm:block" />
          </button>
        </div>
      </nav>

      {/* MOBILE MENU DRAWER */}
      {isMobileMenuOpen && (
        <div className="fixed inset-0 top-16 bg-black/95 z-40 flex flex-col p-6 md:hidden overflow-y-auto">
          <div className="flex flex-col gap-5 text-lg font-medium text-gray-300">
            {navLinks.map((link) => (
              <Link 
                key={link.name} 
                href={link.href} 
                onClick={() => setIsMobileMenuOpen(false)} 
                className={`${pathname === link.href ? "text-[#627EEA]" : ""}`}
              >
                {link.name}
              </Link>
            ))}
            
            <hr className="border-white/10 my-2" />
            <p className="text-xs text-gray-500 uppercase tracking-widest mb-1">Tools</p>
            
            {mobileExtraLinks.map((link) => (
              <Link 
                key={link.name} 
                href={link.href} 
                onClick={() => setIsMobileMenuOpen(false)} 
                className={`text-base ${pathname === link.href ? "text-[#627EEA]" : ""}`}
              >
                {link.name}
              </Link>
            ))}
          </div>
        </div>
      )}

      <WalletModal 
        isOpen={isWalletModalOpen}
        onClose={() => setIsWalletModalOpen(false)}
        onSuccess={connect}
      />
    </>
  );
}