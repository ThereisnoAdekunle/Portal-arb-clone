import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import { WalletProvider } from "@/context/WalletContext";
import DynamicBackground from "@/components/DynamicBackground";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter" });

export const metadata: Metadata = {
  title: "Ethereum Portal | The Future of Web3",
  description: "Explore the Ethereum ecosystem. Scale Ethereum, reduce gas fees, and experience the best dApps in Web3.",
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={`${inter.variable}`}>
      <body className="antialiased font-sans selection:bg-[#627EEA]/30 bg-transparent text-white">
        <WalletProvider>
          {/* The Animated Background sits at z-index -1 */}
          <DynamicBackground />
          
          {/* Main App Content sits on top */}
          <div className="relative z-10 min-h-screen flex flex-col">
            {children}
          </div>
        </WalletProvider>
      </body>
    </html>
  );
}