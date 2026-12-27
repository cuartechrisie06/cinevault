"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Bookmark, Compass, Film, Home, Menu, Search, X } from "lucide-react";
import { useState } from "react";
import { useWatchlist } from "@/context/WatchlistContext";

const NAV_LINKS = [
  { href: "/", label: "Home", icon: Home },
  { href: "/browse", label: "Search & Browse", icon: Compass },
  { href: "/watchlist", label: "Watchlist", icon: Bookmark },
];

export function Navbar() {
  const pathname = usePathname();
  const { items, isHydrated } = useWatchlist();
  const [mobileOpen, setMobileOpen] = useState(false);

  const isActive = (href: string) => {
    if (href === "/") return pathname === "/";
    return pathname.startsWith(href);
  };

  return (
    <header className="sticky top-0 z-50 border-b border-white/10 bg-[#07080c]/80 backdrop-blur-xl">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        {/* Brand */}
        <Link
          href="/"
          className="group flex items-center gap-2.5 focus:outline-none"
        >
          <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-amber-400 to-amber-600 text-zinc-950 shadow-lg shadow-amber-500/20 transition-transform duration-300 group-hover:scale-105">
            <Film className="h-5 w-5" strokeWidth={2.25} />
          </span>
          <div className="flex flex-col leading-none">
            <span className="font-display text-lg font-bold tracking-wider text-white">
              CINE<span className="text-amber-400">VAULT</span>
            </span>
            <span className="text-[10px] font-medium tracking-[0.22em] text-zinc-400 uppercase">
              Dark Cinema
            </span>
          </div>
        </Link>

        {/* Desktop Nav */}
        <nav
          aria-label="Primary navigation"
          className="hidden items-center gap-1 md:flex"
        >
          {NAV_LINKS.map(({ href, label, icon: Icon }) => {
            const active = isActive(href);
            const showBadge =
              href === "/watchlist" && isHydrated && items.length > 0;

            return (
              <Link
                key={href}
                href={href}
                className={`relative flex items-center gap-2 rounded-full px-4 py-2 text-sm font-medium transition-all duration-200 ${
                  active
                    ? "bg-white/10 text-white shadow-inner shadow-white/5"
                    : "text-zinc-400 hover:bg-white/5 hover:text-zinc-100"
                }`}
              >
                <Icon
                  className={`h-4 w-4 ${active ? "text-amber-400" : "text-zinc-400"}`}
                />
                <span>{label}</span>
                {showBadge && (
                  <span className="ml-0.5 inline-flex min-w-5 items-center justify-center rounded-full bg-amber-400 px-1.5 py-0.5 text-[11px] font-bold text-zinc-950">
                    {items.length}
                  </span>
                )}
              </Link>
            );
          })}
        </nav>

        {/* Quick Search CTA + Mobile Toggle */}
        <div className="flex items-center gap-2">
          <Link
            href="/browse"
            className="hidden items-center gap-2 rounded-full border border-white/10 bg-white/5 px-3.5 py-1.5 text-xs font-medium text-zinc-300 transition-all hover:border-amber-400/40 hover:bg-white/10 hover:text-white sm:inline-flex"
          >
            <Search className="h-3.5 w-3.5 text-amber-400" />
            <span>Quick Search</span>
          </Link>

          <button
            type="button"
            aria-label={mobileOpen ? "Close menu" : "Open menu"}
            aria-expanded={mobileOpen}
            onClick={() => setMobileOpen((prev) => !prev)}
            className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-white/10 bg-white/5 text-zinc-200 transition-colors hover:bg-white/10 md:hidden"
          >
            {mobileOpen ? (
              <X className="h-5 w-5" />
            ) : (
              <Menu className="h-5 w-5" />
            )}
          </button>
        </div>
      </div>

      {/* Mobile Nav Drawer */}
      {mobileOpen && (
        <nav
          aria-label="Mobile navigation"
          className="border-t border-white/10 bg-[#0b0d14]/95 px-4 py-3 backdrop-blur-xl md:hidden"
        >
          <div className="flex flex-col gap-1">
            {NAV_LINKS.map(({ href, label, icon: Icon }) => {
              const active = isActive(href);
              const showBadge =
                href === "/watchlist" && isHydrated && items.length > 0;

              return (
                <Link
                  key={href}
                  href={href}
                  onClick={() => setMobileOpen(false)}
                  className={`flex items-center justify-between rounded-xl px-3.5 py-2.5 text-sm font-medium transition-colors ${
                    active
                      ? "bg-amber-400/15 text-amber-300"
                      : "text-zinc-300 hover:bg-white/5 hover:text-white"
                  }`}
                >
                  <span className="flex items-center gap-3">
                    <Icon className="h-4 w-4" />
                    {label}
                  </span>
                  {showBadge && (
                    <span className="inline-flex min-w-5 items-center justify-center rounded-full bg-amber-400 px-1.5 py-0.5 text-[11px] font-bold text-zinc-950">
                      {items.length}
                    </span>
                  )}
                </Link>
              );
            })}
          </div>
        </nav>
      )}
    </header>
  );
}
