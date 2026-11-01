import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

const newProjects = [
  { name: "Plume", desc: "RWA-focused modular blockchain", icon: "P", url: "https://plumenetwork.xyz/" },
  { name: "Aurora", desc: "DeFi made easy", icon: "A", url: "https://aurora.dev/" },
  { name: "SODA", desc: "Synthetic asset protocol", icon: "S", url: "https://soda.finance/" },
  { name: "Delta", desc: "Advanced trading platform", icon: "D", url: "https://delta.trade/" },
];

export default function ResourcesAndNewProjects() {
  return (
    <div className="w-full max-w-5xl mx-auto px-4 py-6 grid grid-cols-1 md:grid-cols-2 gap-8">
      
      <div>
        <h2 className="text-lg font-bold text-white mb-4">Resources</h2>
        <div className="flex flex-col gap-4">
          <a href="https://blog.arbitrum.io/" target="_blank" rel="noopener noreferrer" className="bg-[#1E3A8A] rounded-xl p-6 h-40 flex flex-col justify-between cursor-pointer hover:bg-[#1E3A8A]/80 transition block">
            <div className="w-8 h-8 rounded-full bg-white/20 flex items-center justify-center text-white">✍️</div>
            <div>
              <h3 className="text-white font-semibold mb-1">Ethereum Blog</h3>
              <p className="text-xs text-blue-200">Explore guides, market insights, technical breakdowns, and more.</p>
            </div>
          </a>
          
          <Link href="/explore" className="bg-[#0EA5E9] rounded-xl p-6 h-40 flex flex-col justify-between cursor-pointer hover:bg-[#0EA5E9]/80 transition block">
            <div className="w-8 h-8 rounded-full bg-white/20 flex items-center justify-center text-white">🔗</div>
            <div>
              <h3 className="text-white font-semibold mb-1">Ethereum Chains</h3>
              <p className="text-xs text-sky-100">Explore projects built with Ethereum technology.</p>
            </div>
          </Link>
        </div>
      </div>

      <div>
        <h2 className="text-lg font-bold text-white mb-4">New Projects</h2>
        <div className="flex flex-col gap-2">
          {newProjects.map((project) => (
            <a 
              key={project.name} 
              href={project.url} 
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-between p-3 bg-[#111]/80 backdrop-blur-md border border-white/5 rounded-xl hover:border-white/20 transition cursor-pointer group"
            >
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center text-white font-bold">
                  {project.icon}
                </div>
                <div>
                  <h4 className="text-sm font-semibold text-white group-hover:text-[#627EEA] transition">{project.name}</h4>
                  <p className="text-xs text-gray-500 line-clamp-1">{project.desc}</p>
                </div>
              </div>
              <ArrowUpRight size={16} className="text-gray-600 group-hover:text-white transition" />
            </a>
          ))}
        </div>
      </div>

    </div>
  );
}