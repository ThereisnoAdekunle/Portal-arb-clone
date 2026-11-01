"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Grid, Link as LinkIcon, Bookmark, Hammer } from "lucide-react";

const navItems = [
  { name: "Projects", href: "/explore", icon: Grid },
  { name: "Chains", href: "/chains", icon: LinkIcon },
  { name: "My Apps", href: "/my-apps", icon: Bookmark },
  { name: "Build", href: "/build", icon: Hammer },
];

export default function Sidebar() {
  const pathname = usePathname();

  return (
    <aside className="hidden md:flex fixed left-0 top-16 bottom-0 w-20 flex-col items-center py-6 gap-6 border-r border-white/5 bg-[#0A0A0A]/80 backdrop-blur-md z-40">
      {navItems.map((item) => {
        const isActive = pathname === item.href || pathname.startsWith(item.href + "/");
        const Icon = item.icon;

        return (
          <Link
            key={item.name}
            href={item.href}
            className={`flex flex-col items-center justify-center gap-1.5 w-full py-3 transition-colors group ${
              isActive ? "text-white" : "text-gray-500 hover:text-white"
            }`}
          >
            <div className={`p-2 rounded-xl transition-colors ${isActive ? "bg-white/10" : "group-hover:bg-white/5"}`}>
              <Icon size={20} />
            </div>
            <span className="text-[10px] font-medium">{item.name}</span>
          </Link>
        );
      })}
    </aside>
  );
}