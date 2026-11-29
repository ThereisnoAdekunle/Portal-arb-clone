"use client";

import { useState, Suspense } from "react";
import { useSearchParams, useRouter } from "next/navigation";
import Navbar from "@/components/Navbar";
import Sidebar from "@/components/Sidebar";
import Footer from "@/components/Footer";
import { motion, AnimatePresence } from "framer-motion";
import { 
  Search, ChevronDown, Bookmark, Plus, 
  Settings2, Link as LinkIcon, ArrowUpDown, X, LayoutGrid, ExternalLink, AlertTriangle
} from "lucide-react";
import { exploreProjects, mainCategories } from "@/lib/dappsData";
import WalletModal from "@/components/WalletModal";

// --- FILTER DROPDOWN COMPONENTS ---
function FilterDropdown({ title, icon: Icon, selected, onChange }: any) {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className="relative">
      <button 
        onClick={() => setIsOpen(!isOpen)}
        className="flex items-center gap-2 bg-[#111]/80 backdrop-blur-md border border-white/10 px-3 md:px-4 py-2 rounded-xl text-xs md:text-sm text-white hover:bg-white/10 transition"
      >
        <Icon size={14} className="text-gray-400" />
        {title}
        {selected.length > 0 && <span className="bg-[#627EEA] text-white text-[10px] px-1.5 py-0.5 rounded-full ml-1">{selected.length}</span>}
        <ChevronDown size={12} className={`text-gray-500 transition-transform ${isOpen ? 'rotate-180' : ''}`} />
      </button>

      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 10 }}
            className="absolute top-full left-0 mt-2 w-[280px] md:w-[400px] bg-[#151515] border border-white/10 rounded-xl shadow-2xl z-50 p-4"
          >
            <div className="grid grid-cols-2 md:grid-cols-3 gap-4 md:gap-6">
              <div className="col-span-1">
                <h4 className="text-xs md:text-sm font-semibold text-white mb-2">DeFi</h4>
                {["DEX", "Lending/Borrowing", "Perpetuals"].map(opt => (
                  <label key={opt} className="flex items-center gap-2 py-1 cursor-pointer">
                    <input type="checkbox" className="accent-[#627EEA]" checked={selected.includes(opt)} onChange={() => onChange(opt)} />
                    <span className="text-[10px] md:text-xs text-gray-400">{opt}</span>
                  </label>
                ))}
              </div>
              <div className="col-span-1">
                <h4 className="text-xs md:text-sm font-semibold text-white mb-2">Infra</h4>
                {["Chains", "Bridges", "Oracles"].map(opt => (
                  <label key={opt} className="flex items-center gap-2 py-1 cursor-pointer">
                    <input type="checkbox" className="accent-[#627EEA]" checked={selected.includes(opt)} onChange={() => onChange(opt)} />
                    <span className="text-[10px] md:text-xs text-gray-400">{opt}</span>
                  </label>
                ))}
              </div>
              <div className="col-span-1">
                <h4 className="text-xs md:text-sm font-semibold text-white mb-2">Other</h4>
                {["Fiat On-Ramp", "Gaming", "Tokens"].map(opt => (
                  <label key={opt} className="flex items-center gap-2 py-1 cursor-pointer">
                    <input type="checkbox" className="accent-[#627EEA]" checked={selected.includes(opt)} onChange={() => onChange(opt)} />
                    <span className="text-[10px] md:text-xs text-gray-400">{opt}</span>
                  </label>
                ))}
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

// --- MAIN EXPLORE PAGE CONTENT ---
function ExploreContent() {
  const searchParams = useSearchParams();
  const router = useRouter();
  const initialCategory = searchParams.get("category");
  
  const [activeTab, setActiveTab] = useState("All");
  const [selectedCategories, setSelectedCategories] = useState<string[]>(
    initialCategory ? [initialCategory] : []
  );
  const [selectedChains, setSelectedChains] = useState<string[]>([]);
  const [searchQuery, setSearchQuery] = useState("");
  
  const [isWalletModalOpen, setIsWalletModalOpen] = useState(false);
  const [externalUrl, setExternalUrl] = useState<string | null>(null);

  const clearCategoryFilter = (catToRemove: string) => {
    const newCats = selectedCategories.filter(c => c !== catToRemove);
    setSelectedCategories(newCats);
    if (initialCategory === catToRemove) {
      router.replace('/explore');
    }
  };

  const handleProjectClick = (project: any) => {
    if (project.category === "Fiat On-Ramp" && project.url) {
      setExternalUrl(project.url);
    } else {
      setIsWalletModalOpen(true);
    }
  };

  const filteredProjects = exploreProjects.filter((project) => {
    const matchesTab = activeTab === "All" || project.category === activeTab || project.tags.includes(activeTab);
    const matchesSearch = project.name.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesCategory = selectedCategories.length === 0 || 
                            selectedCategories.some(c => project.category === c || project.tags.includes(c));
    
    return matchesTab && matchesSearch && matchesCategory;
  });

  const groupedProjects = filteredProjects.reduce((acc, project) => {
    const cat = project.category;
    if (!acc[cat]) acc[cat] = [];
    acc[cat].push(project);
    return acc;
  }, {} as Record<string, typeof exploreProjects>);

  return (
    <>
      <div className="flex-1 flex flex-col md:pl-20 pt-16">
        <div className="max-w-7xl mx-auto w-full px-4 md:px-6 py-6 md:py-8">
          
          <h1 className="text-2xl md:text-3xl font-bold mb-4 md:mb-6 text-white">Projects</h1>

          {/* HERO TABS (Angled design) */}
          <div className="flex h-20 md:h-24 mb-6 md:mb-8 overflow-x-auto custom-scrollbar bg-[#111]/80 backdrop-blur-md rounded-xl overflow-hidden relative border border-white/5">
            {mainCategories.map((cat, i) => {
              const isActive = activeTab === cat;
              return (
                <button
                  key={cat}
                  onClick={() => setActiveTab(cat)}
                  className={`relative flex-1 min-w-[100px] md:min-w-[120px] flex items-end p-3 md:p-4 transition-all duration-300 group overflow-hidden ${
                    isActive ? "opacity-100" : "opacity-50 hover:opacity-80"
                  }`}
                  style={{ clipPath: "polygon(15px 0, 100% 0, 100% 100%, 0 100%)" }}
                >
                  <div className={`absolute inset-0 bg-gradient-to-br from-[${
                    i % 2 === 0 ? '#1E3A8A' : '#312E81'
                  }] to-black z-0`} />
                  <div className="absolute inset-0 bg-black/40 group-hover:bg-black/20 z-10 transition-colors" />
                  <span className="relative z-20 text-white font-semibold text-xs md:text-sm whitespace-nowrap">{cat}</span>
                </button>
              );
            })}
          </div>

          {/* FILTER BAR */}
          <div className="flex flex-col lg:flex-row items-start lg:items-center justify-between gap-4 mb-6 md:mb-8">
            <div className="flex flex-wrap items-center gap-2 md:gap-3 w-full lg:w-auto">
              <FilterDropdown 
                title="Categories" 
                icon={Settings2} 
                selected={selectedCategories} 
                onChange={(val: string) => setSelectedCategories(prev => prev.includes(val) ? prev.filter(x=>x!==val) : [...prev, val])} 
              />
              <FilterDropdown 
                title="Chains" 
                icon={LinkIcon} 
                selected={selectedChains} 
                onChange={(val: string) => setSelectedChains(prev => prev.includes(val) ? prev.filter(x=>x!==val) : [...prev, val])} 
              />
              <button className="flex items-center gap-2 bg-[#111]/80 backdrop-blur-md border border-white/10 px-3 md:px-4 py-2 rounded-xl text-xs md:text-sm text-white hover:bg-white/10 transition">
                <ArrowUpDown size={14} className="text-gray-400" />
                Sort
                <ChevronDown size={12} className="text-gray-500" />
              </button>
            </div>

            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 w-full lg:w-auto">
              <div className="relative w-full sm:w-64">
                 <Search size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-500" />
                 <input
                   type="text"
                   placeholder="Search projects..."
                   value={searchQuery}
                   onChange={(e) => setSearchQuery(e.target.value)}
                   className="w-full bg-[#111]/80 backdrop-blur-md border border-white/10 rounded-lg py-2 pl-9 pr-4 text-xs md:text-sm text-white placeholder-gray-500 focus:outline-none focus:border-[#627EEA] transition"
                 />
              </div>
              <button className="flex items-center justify-center gap-2 bg-[#1A1A1A]/80 backdrop-blur-md border border-white/10 text-white px-3 md:px-4 py-2 rounded-xl text-xs md:text-sm hover:bg-white/10 transition shrink-0">
                <Plus size={14} /> Add project
              </button>
            </div>
          </div>

          {/* ACTIVE FILTER BANNER */}
          {selectedCategories.length > 0 && (
            <div className="flex flex-wrap items-center gap-2 mb-6">
              <span className="text-xs md:text-sm text-gray-400">
                {filteredProjects.length} projects filtered by
              </span>
              {selectedCategories.map(cat => (
                <span key={cat} className="flex items-center gap-1 bg-[#1E3A8A]/40 text-[#60A5FA] px-2 py-1 rounded-md text-[10px] md:text-xs font-medium border border-blue-500/20">
                  {cat} 
                  <X size={12} className="cursor-pointer hover:text-white" onClick={() => clearCategoryFilter(cat)} />
                </span>
              ))}
            </div>
          )}

          {/* DYNAMIC GROUPED PROJECT GRID */}
          <div className="space-y-10 md:space-y-12">
            {Object.entries(groupedProjects).map(([categoryName, projects]) => (
              <div key={categoryName}>
                {/* Category Header */}
                <div className="flex items-center gap-2 md:gap-3 mb-4 md:mb-6">
                  <h2 className="text-lg md:text-xl font-bold text-white">{categoryName}</h2>
                  <span className="bg-white/10 text-gray-400 text-[10px] md:text-xs px-2 py-0.5 rounded-full">
                    {projects.length}
                  </span>
                </div>

                {/* Grid for this category */}
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-3 md:gap-4">
                  {projects.map((project, i) => (
                    <motion.div
                      key={`${project.name}-${i}`} // <-- Added index to fix duplicate key errors
                      onClick={() => handleProjectClick(project)} 
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.3, delay: i * 0.02 }}
                      className="bg-[#111111]/80 backdrop-blur-md border border-white/5 rounded-2xl p-4 md:p-5 hover:border-white/20 transition-all cursor-pointer group flex flex-col h-full"
                    >
                      {/* Header Row */}
                      <div className="flex items-start justify-between mb-3">
                        <div className="flex items-center gap-3">
                          <div className="w-10 h-10 md:w-12 md:h-12 rounded-xl bg-white flex items-center justify-center p-1 md:p-1.5 shrink-0 overflow-hidden">
                            <img 
                              src={project.icon} 
                              alt={project.name} 
                              className="w-full h-full object-contain"
                              onError={(e) => {
                                e.currentTarget.style.display = 'none';
                                const parent = e.currentTarget.parentElement!;
                                parent.className = "w-10 h-10 md:w-12 md:h-12 rounded-xl bg-gradient-to-br from-[#1E3A8A] to-[#312E81] flex items-center justify-center shrink-0 border border-white/10";
                                parent.innerHTML = `<span class="text-base md:text-lg font-bold text-white">${project.name[0]}</span>`;
                              }}
                            />
                          </div>
                          <h3 className="text-white text-sm md:text-base font-semibold group-hover:text-[#627EEA] transition-colors leading-tight line-clamp-2">
                            {project.name}
                          </h3>
                        </div>
                        <Bookmark size={14} className="text-gray-500 hover:text-white transition-colors shrink-0" />
                      </div>

                      {/* Description */}
                      <p className="text-[10px] md:text-xs text-gray-400 mb-4 line-clamp-2 flex-grow">
                        {project.desc}
                      </p>
                      
                      {/* Tags */}
                      <div className="flex flex-wrap gap-1.5 mt-auto">
                        {project.isComingSoon && (
                          <span className="text-[9px] md:text-[10px] bg-yellow-500/20 text-yellow-400 px-2 py-0.5 rounded">
                            Coming Soon
                          </span>
                        )}
                        {project.tags.map(tag => (
                           <span key={tag} className="text-[9px] md:text-[10px] bg-[#1A1A1A] border border-white/10 text-gray-400 px-2 py-0.5 rounded">
                             {tag}
                           </span>
                        ))}
                      </div>
                    </motion.div>
                  ))}
                </div>
              </div>
            ))}

            {Object.keys(groupedProjects).length === 0 && (
              <div className="text-center py-20 text-gray-500 flex flex-col items-center">
                <LayoutGrid size={40} className="mb-3 md:mb-4 text-gray-600" />
                <p className="text-sm md:text-base">No projects found matching your filters.</p>
              </div>
            )}
          </div>

        </div>
        <Footer />
      </div>

      {/* WALLET MODAL */}
      <WalletModal 
        isOpen={isWalletModalOpen} 
        onClose={() => setIsWalletModalOpen(false)} 
      />

      {/* EXTERNAL LINK WARNING MODAL (FIXED) */}
      <AnimatePresence>
        {externalUrl && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setExternalUrl(null)}
              className="fixed inset-0 bg-black/60 backdrop-blur-sm z-[100]"
            />
            
            {/* Centering Wrapper */}
            <div className="fixed inset-0 z-[101] flex items-center justify-center p-4 pointer-events-none">
              <motion.div
                initial={{ opacity: 0, scale: 0.95, y: 20 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.95, y: 20 }}
                className="w-full max-w-md bg-[#111111] border border-white/10 rounded-2xl shadow-2xl p-5 md:p-6 pointer-events-auto"
              >
                <div className="flex flex-col items-center text-center">
                  <div className="w-12 h-12 md:w-16 md:h-16 rounded-full bg-yellow-500/10 border border-yellow-500/20 flex items-center justify-center mb-4">
                    <AlertTriangle size={24} className="text-yellow-500" />
                  </div>
                  
                  <h3 className="text-lg md:text-xl font-bold text-white mb-2">Leaving Website</h3>
                  <p className="text-xs md:text-sm text-gray-400 mb-6">
                    You are about to leave the Ethereum Portal and visit a third-party partner website. 
                    Please review their terms of service and privacy policy.
                  </p>

                  <div className="flex flex-col sm:flex-row items-center gap-3 w-full">
                    <button 
                      onClick={() => setExternalUrl(null)}
                      className="w-full bg-white/5 hover:bg-white/10 border border-white/10 text-white py-2.5 rounded-xl font-medium transition text-xs md:text-sm"
                    >
                      Cancel
                    </button>
                    <a 
                      href={externalUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      onClick={() => setExternalUrl(null)}
                      className="w-full bg-[#627EEA] hover:bg-blue-500 text-white py-2.5 rounded-xl font-medium transition flex items-center justify-center gap-2 text-xs md:text-sm"
                    >
                      Continue <ExternalLink size={14} />
                    </a>
                  </div>
                </div>
              </motion.div>
            </div>
          </>
        )}
      </AnimatePresence>
    </>
  );
}

// WRAP IN SUSPENSE FOR NEXT.JS USE SEARCH PARAMS
export default function ExplorePage() {
  return (
    <main className="min-h-screen text-white flex flex-col">
      <Navbar />
      <Sidebar />
      <Suspense fallback={<div className="flex-1 flex items-center justify-center text-white">Loading projects...</div>}>
        <ExploreContent />
      </Suspense>
    </main>
  );
}