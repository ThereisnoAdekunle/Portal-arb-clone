import Link from "next/link";
import { ArrowUpRight, ArrowDownRight } from "lucide-react";

const projects = [
  { name: "Vertex", desc: "Cross-margin orderbook DEX", vol: "$2.4M", change: "+12.5%", up: true, url: "https://vertexprotocol.com/" },
  { name: "Vesta", desc: "Decentralized borrowing protocol", vol: "$1.1M", change: "-5.2%", up: false, url: "https://vestafinance.xyz/" },
  { name: "Morpho", desc: "Peer-to-peer lending protocol", vol: "$4.8M", change: "+8.4%", up: true, url: "https://morpho.org/" },
];

export default function Trending() {
  return (
    <div className="w-full max-w-5xl mx-auto px-4 py-6">
      <div className="flex items-end justify-between mb-4">
        <div>
          <h2 className="text-lg font-bold text-white">Trending Projects</h2>
          <p className="text-xs text-gray-400 mt-1">Projects experiencing high volume on Ethereum today.</p>
        </div>
        <Link href="/explore" className="text-xs text-[#627EEA] hover:text-white transition">View all &rarr;</Link>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {projects.map((p, i) => (
          <a 
            key={i} 
            href={p.url}
            target="_blank"
            rel="noopener noreferrer"
            className="bg-[#111]/80 backdrop-blur-md border border-white/5 rounded-xl p-5 hover:border-[#627EEA]/50 transition cursor-pointer group block"
          >
            <div className="flex items-center justify-between mb-4">
              <div className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center font-bold text-white">
                {p.name[0]}
              </div>
              <ArrowUpRight size={16} className="text-gray-500 group-hover:text-white transition" />
            </div>
            <h3 className="text-white font-semibold mb-1">{p.name}</h3>
            <p className="text-xs text-gray-400 mb-4 line-clamp-2">{p.desc}</p>
            <div className="flex items-center justify-between text-xs">
              <span className="text-gray-500">Vol: <span className="text-white">{p.vol}</span></span>
              <span className={`flex items-center gap-1 ${p.up ? 'text-green-400' : 'text-red-400'}`}>
                {p.up ? <ArrowUpRight size={12} /> : <ArrowDownRight size={12} />}
                {p.change}
              </span>
            </div>
          </a>
        ))}
      </div>
    </div>
  );
}