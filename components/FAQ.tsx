"use client";

import { useState } from "react";
import { Plus, Minus } from "lucide-react";

const faqs = [
  { q: "What is Ethereum?", a: "Ethereum is a decentralized, open-source blockchain with smart contract functionality. Ether is the native cryptocurrency of the platform." },
  { q: "How do I move funds to Ethereum?", a: "You can bridge your assets from other chains using the official Ethereum bridge or third-party bridges listed in our ecosystem directory." },
  { q: "What is EIP-1559?", a: "EIP-1559 is a fee market change for ETH 1.0 chain. It introduces a base fee that is burned, reducing the overall supply of ETH over time." },
];

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <div className="w-full max-w-5xl mx-auto px-4 py-6">
      <h2 className="text-lg font-bold text-white mb-4">Frequently Asked Questions</h2>
      <div className="bg-[#111111] border border-white/5 rounded-xl overflow-hidden">
        {faqs.map((faq, i) => (
          <div key={i} className="border-b border-white/5 last:border-0">
            <button 
              onClick={() => setOpenIndex(openIndex === i ? null : i)}
              className="w-full flex items-center justify-between p-4 text-left hover:bg-white/5 transition"
            >
              <span className="text-sm font-medium text-white">{faq.q}</span>
              {openIndex === i ? <Minus size={16} className="text-gray-400" /> : <Plus size={16} className="text-gray-400" />}
            </button>
            {openIndex === i && (
              <div className="p-4 pt-0 text-sm text-gray-400 leading-relaxed">
                {faq.a}
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}