"use client";

import Link from "next/link";
import { Search, ChevronDown, Home, ArrowRightLeft, Percent, Compass, Code2, Menu, X } from "lucide-react";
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
    { name: "Home", href: "/", icon: Home },
    { name: "Bridge", href: "/bridge", icon: ArrowRightLeft },
    { name: "Earn", href: "/earn", icon: Percent, isSpecial: true },
    { name: "Explore", href: "/explore", icon: Compass },
    { name: "Build", href: "/build", icon: Code2 },
  ];

  return (
    <>
      {/* DESKTOP NAVBAR */}
      <nav className="hidden md:flex fixed top-0 left-0 right-0 z-50 w-full h-16 items-center justify-between px-6 bg-black border-b border-white/10">
        <Link href="/" className="flex items-center gap-2 group hover:opacity-80 transition">
          <div className="flex items-center justify-center w-10 h-10 bg-[#1A1A1A] rounded-xl group-hover:bg-white/10 transition">
            <svg width="18" height="28" viewBox="0 0 12 18" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path d="M6 0L0 9L6 12.5L12 9L6 0Z" fill="#627EEA"/>
              <path d="M6 13.5L0 10L6 18L12 10L6 13.5Z" fill="#627EEA" fillOpacity="0.7"/>
            </svg>
          </div>
          <span className="text-white font-bold text-lg tracking-tight hidden lg:block">Ethereum Portal</span>
        </Link>

        <div className="flex items-center bg-[#111111] border border-white/5 rounded-full px-2 py-1.5 shadow-lg">
          {navLinks.map((link) => {
            const isActive = link.href === "/" ? pathname === "/" : pathname.startsWith(link.href);
            return (
              <Link 
                key={link.name}
                href={link.href} 
                className={`px-4 py-1.5 text-sm font-medium rounded-full transition-all duration-200 flex items-center gap-1 ${
                  isActive ? "bg-[#222222] text-white shadow-sm" 
                  : link.isSpecial ? "text-blue-400 hover:text-blue-300 hover:bg-white/5" 
                  : "text-gray-400 hover:text-white hover:bg-white/5"
                }`}
              >
                {link.name} {link.isSpecial && <span className="text-xs">✨</span>}
              </Link>
            );
          })}
        </div>

        <button 
          onClick={() => setIsWalletModalOpen(true)}
          className="flex items-center gap-2 bg-[#111111] border border-white/5 rounded-full pl-2 pr-3 py-1.5 hover:bg-white/5 transition"
        >
          <div className="w-6 h-6 rounded-full bg-yellow-400 flex items-center justify-center">
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
              <circle cx="12" cy="12" r="10" fill="#EAB308"/>
              <circle cx="9" cy="10" r="1.5" fill="#000"/>
              <circle cx="15" cy="10" r="1.5" fill="#000"/>
              <path d="M8 15C9.5 17 14.5 17 16 15" stroke="#000" strokeWidth="1.5" strokeLinecap="round"/>
            </svg>
          </div>
          <span className="text-sm font-mono text-white">
            {isConnected && address ? `${address.slice(0, 4)}...${address.slice(-4)}` : "Connect"}
          </span>
          <ChevronDown size={14} className="text-gray-500" />
        </button>
      </nav>

      {/* MOBILE TOP HEADER */}
      <nav className="md:hidden fixed top-0 left-0 right-0 z-50 w-full h-16 flex items-center justify-between px-4 bg-black border-b border-white/10">
        <div className="flex items-center gap-3">
          <button onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)} className="text-gray-400 hover:text-white p-2 -ml-2">
            {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
          <Link href="/" className="flex items-center justify-center w-10 h-10 bg-[#1A1A1A] rounded-xl">
            <svg width="18" height="28" viewBox="0 0 12 18" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path d="M6 0L0 9L6 12.5L12 9L6 0Z" fill="#627EEA"/>
              <path d="M6 13.5L0 10L6 18L12 10L6 13.5Z" fill="#627EEA" fillOpacity="0.7"/>
            </svg>
          </Link>
        </div>
        
        <div className="flex items-center gap-2">
          <button className="w-10 h-10 bg-[#111111] border border-white/10 rounded-xl flex items-center justify-center text-gray-400">
            <Search size={18} />
          </button>
          <button 
            onClick={() => setIsWalletModalOpen(true)}
            className="bg-[#627EEA] text-white px-4 py-2 rounded-xl text-sm font-semibold"
          >
            {isConnected && address ? `${address.slice(0, 4)}...${address.slice(-4)}` : "Connect Wallet"}
          </button>
        </div>
      </nav>

      {/* MOBILE BOTTOM NAVIGATION (Bigger Tappable Area) */}
      <div className="md:hidden fixed bottom-0 left-0 right-0 z-50 w-full bg-[#0A0A0A] border-t border-white/10 pb-safe">
        <div className="flex items-center justify-around h-20">
          {navLinks.map((link) => {
            const isActive = link.href === "/" ? pathname === "/" : pathname.startsWith(link.href);
            const Icon = link.icon;
            return (
              <Link 
                key={link.name}
                href={link.href} 
                className={`flex flex-col items-center justify-center gap-1 w-full h-full transition-colors ${
                  isActive ? "text-white" : "text-gray-500"
                }`}
              >
                <Icon size={24} className={isActive ? "text-[#627EEA]" : ""} />
                <span className="text-[11px] font-medium">{link.name}</span>
              </Link>
            );
          })}
        </div>
      </div>

      {/* MOBILE DRAWER MENU */}
      {isMobileMenuOpen && (
        <div className="fixed inset-0 top-16 bottom-20 bg-black/95 z-40 flex flex-col p-6 md:hidden overflow-y-auto">
          <div className="flex flex-col gap-6 text-lg font-medium text-gray-300">
            <Link href="/chains" onClick={() => setIsMobileMenuOpen(false)} className="flex items-center gap-3"><Compass size={20}/> Chains</Link>
            <Link href="/my-apps" onClick={() => setIsMobileMenuOpen(false)} className="flex items-center gap-3"><Code2 size={20}/> My Apps</Link>
            <Link href="/manual-connect" onClick={() => setIsMobileMenuOpen(false)} className="flex items-center gap-3"><Percent size={20}/> Support</Link>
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