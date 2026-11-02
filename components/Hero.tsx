"use client";

import { motion, AnimatePresence } from "framer-motion";
import { useState, useEffect } from "react";
import Link from "next/link";

const masterLogos = [
  "/logos/ethereum-eth-logo.png",
  "/logos/arbitrum-arb-logo.png",
  "/logos/solana-sol-logo.png",
  "/logos/chainlink-link-logo.png",
  "/logos/uniswap-uni-logo.png",
  "/logos/aave-aave-logo.png",
  "/logos/tether-usdt-logo.png",
  "/logos/usd-coin-usdc-logo.png",
  "/logos/the-graph-grt-logo.png",
  "/logos/cosmos-atom-logo.png",
  "/logos/polkadot-new-dot-logo.png",
  "/logos/maker-mkr-logo.png",
  "/logos/optimism-ethereum-op-logo.png",
  "/logos/polygon-matic-logo.png",
  "/logos/bnb-bnb-logo.png",
  "/logos/avalanche-avax-logo.png",
  "/logos/shiba-inu-shib-logo.png",
  "/logos/pepe-pepe-logo.png",
  "/arbitrum-chains-logos/apechain-logo.webp",
  "/arbitrum-chains-logos/plume-logo.webp",
  "/arbitrum-chains-logos/xai-logo.webp",
  "/arbitrum-chains-logos/zama-logo.webp",
];

export default function Hero() {
  const [currentLogos, setCurrentLogos] = useState<string[]>(masterLogos.slice(0, 5));
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setIndex((prevIndex) => (prevIndex + 5) % masterLogos.length);
    }, 2000);

    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    const nextLogos = [];
    for (let i = 0; i < 5; i++) {
      nextLogos.push(masterLogos[(index + i) % masterLogos.length]);
    }
    setCurrentLogos(nextLogos);
  }, [index]);

  const positions = [
    { x: "75%", y: "15%", delay: 0 },
    { x: "88%", y: "40%", delay: 0.5 },
    { x: "65%", y: "70%", delay: 1 },
    { x: "92%", y: "80%", delay: 1.5 },
    { x: "78%", y: "55%", delay: 2 },
  ];

  return (
    <div className="w-full max-w-5xl mx-auto px-4 pt-28 pb-8">
      <div className="relative w-full rounded-2xl overflow-hidden bg-gradient-to-br from-[#6D28D9] via-[#4C1D95] to-[#1E3A8A] p-8 md:p-12 min-h-[320px] flex items-center">
        
        {/* Text Content */}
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

        {/* Floating 3D Logos (Cycling) */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          {positions.map((pos, i) => {
            const logo = currentLogos[i];
            if (!logo) return null;

            return (
              <motion.div
                key={`${pos.x}-${pos.y}`} 
                className="absolute w-14 h-14 rounded-full bg-white flex items-center justify-center shadow-[0_0_20px_rgba(0,0,0,0.3)] border border-white/20 backdrop-blur-sm p-2"
                style={{ left: pos.x, top: pos.y }}
                animate={{
                  y: [0, -15, 0],
                  rotate: [0, 5, 0],
                }}
                transition={{
                  duration: 4,
                  repeat: Infinity,
                  ease: "easeInOut",
                  delay: pos.delay,
                }}
              >
                <AnimatePresence mode="wait">
                  <motion.div
                    key={logo}
                    initial={{ opacity: 0, scale: 0.5, rotate: -180 }}
                    animate={{ opacity: 1, scale: 1, rotate: 0 }}
                    exit={{ opacity: 0, scale: 0.5, rotate: 180 }}
                    transition={{ duration: 0.4 }}
                    className="w-full h-full flex items-center justify-center"
                  >
                    <img 
                      src={logo} 
                      alt="Token Logo" 
                      className="w-full h-full object-contain"
                      onError={(e) => {
                        e.currentTarget.style.display = 'none';
                      }}
                    />
                  </motion.div>
                </AnimatePresence>
              </motion.div>
            );
          })}
        </div>

      </div>
    </div>
  );
}