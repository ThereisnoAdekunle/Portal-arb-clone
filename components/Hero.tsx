import { ArrowRight } from "lucide-react";
import Image from "next/image";
import Link from "next/link";

export default function Hero() {
  return (
    <div className="w-full max-w-5xl mx-auto px-4 pt-28 pb-8">
      <div className="relative w-full rounded-2xl overflow-hidden bg-gradient-to-br from-[#6D28D9] via-[#4C1D95] to-[#1E3A8A] p-8 md:p-12 min-h-[320px] flex items-center">
        
        <div className="relative z-10 max-w-md">
          <h1 className="text-3xl md:text-4xl font-bold text-white mb-4 tracking-tight">
            Ethereum's Leading <br /> Ecosystem
          </h1>
          <p className="text-sm md:text-base text-purple-100 mb-6 leading-relaxed">
            Step into the Ethereum Portal and discover one of the fastest-growing blockchain ecosystems built on Ethereum.
          </p>
          <Link 
            href="/explore" 
            className="bg-white text-black px-6 py-2 rounded-full text-sm font-semibold hover:bg-gray-200 transition inline-block"
          >
            Explore Apps
          </Link>
        </div>

        {/* Floating Logos (Static placeholder for simplicity, you can add the cycling logic back if needed) */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
           <div className="absolute w-12 h-12 rounded-full bg-blue-500 flex items-center justify-center text-white font-bold text-xl shadow-lg border-2 border-white/20" style={{ left: "75%", top: "20%" }}>A</div>
           <div className="absolute w-12 h-12 rounded-full bg-pink-500 flex items-center justify-center text-white font-bold text-xl shadow-lg border-2 border-white/20" style={{ left: "88%", top: "40%" }}>U</div>
           <div className="absolute w-12 h-12 rounded-full bg-purple-500 flex items-center justify-center text-white font-bold text-xl shadow-lg border-2 border-white/20" style={{ left: "65%", top: "70%" }}>S</div>
        </div>

      </div>
    </div>
  );
}