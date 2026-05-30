"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { navItems } from "@/lib/constants";
import { cn } from "@/lib/utils";

export const Sidebar = () => {
  const pathname = usePathname();

  return (
    <aside className="sticky top-0 hidden h-screen w-64 shrink-0 border-r border-white/10 bg-slate-950/80 p-5 backdrop-blur-xl lg:block">
      <div className="mb-8">
        <p className="text-xs uppercase tracking-[0.28em] text-cyan-300/70">AI Career Stack</p>
        <h2 className="mt-2 text-xl font-bold text-white">DevElevate AI</h2>
      </div>

      <nav className="space-y-2">
        {navItems.map((item) => (
          <Link
            key={item.href}
            href={item.href}
            className={cn(
              "block rounded-xl px-3 py-2.5 text-sm transition",
              pathname === item.href
                ? "bg-gradient-to-r from-cyan-400/20 to-blue-500/20 text-cyan-200"
                : "text-slate-300 hover:bg-white/5 hover:text-white"
            )}
          >
            {item.label}
          </Link>
        ))}
      </nav>
    </aside>
  );
};
