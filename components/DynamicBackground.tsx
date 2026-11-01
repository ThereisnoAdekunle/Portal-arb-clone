"use client";

import { motion, AnimatePresence } from "framer-motion";
import { useEffect, useState } from "react";

// All your downloaded images
const backgroundImages = [
  "download.webp",
  "download (1).webp",
  "download (2).webp",
  "download (3).webp",
  "download (4).webp",
  "download (5).webp",
  "download (6).webp",
  "download (7).webp",
  "download (8).webp",
  "download (9).webp"
];

export default function DynamicBackground() {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    // Change image every 3 seconds
    const interval = setInterval(() => {
      setIndex((prev) => (prev + 1) % backgroundImages.length);
    }, 3000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="fixed inset-0 z-[-1] overflow-hidden bg-black pointer-events-none">
      <AnimatePresence mode="popLayout">
        <motion.div
          key={index}
          initial={{ opacity: 0, scale: 1.05 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 1.5, ease: "easeInOut" }}
          className="absolute inset-0 w-full h-full"
          style={{ 
            // WE ADDED QUOTES INSIDE URL() TO HANDLE SPACES
            backgroundImage: `url('/${backgroundImages[index]}')`,
            backgroundSize: "cover",
            backgroundPosition: "center"
          }}
        />
      </AnimatePresence>
      
      {/* Dark overlay so text remains readable */}
      <div className="absolute inset-0 bg-black/70 backdrop-blur-[2px]" />
    </div>
  );
}