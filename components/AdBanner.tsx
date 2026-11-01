import Link from "next/link";

export default function AdBanner() {
  return (
    <div className="w-full max-w-5xl mx-auto px-4 py-6">
      <Link href="https://globaldollar.network" target="_blank" rel="noopener noreferrer" className="relative w-full rounded-2xl overflow-hidden bg-gradient-to-r from-[#1B4332] via-[#2D6A4F] to-[#1B4332] p-8 md:p-12 flex flex-col md:flex-row items-center justify-between cursor-pointer group hover:ring-2 ring-white/20 transition-all block">
        
        <div className="flex items-center gap-4 z-10">
          <div className="w-12 h-12 bg-white rounded-full flex items-center justify-center font-bold text-black text-xl">
            G
          </div>
          <div>
            <h3 className="text-xl md:text-2xl font-bold text-white">Global Dollar Network</h3>
            <p className="text-sm text-green-200 mt-1">The future of stablecoins</p>
          </div>
        </div>

        <div className="text-white/50 text-2xl font-light my-4 md:my-0 z-10">×</div>

        <div className="flex items-center gap-4 z-10">
          <div className="w-12 h-12 bg-white rounded-full flex items-center justify-center">
             <svg width="24" height="36" viewBox="0 0 12 18" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path d="M6 0L0 9L6 12.5L12 9L6 0Z" fill="#627EEA"/>
              <path d="M6 13.5L0 10L6 18L12 10L6 13.5Z" fill="#627EEA" fillOpacity="0.7"/>
            </svg>
          </div>
          <div>
            <h3 className="text-xl md:text-2xl font-bold text-white">ETHEREUM</h3>
          </div>
        </div>

        <div className="absolute inset-0 bg-white/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
      </Link>
    </div>
  );
}