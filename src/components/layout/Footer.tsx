import Link from "next/link";
import { Film } from "lucide-react";

export function Footer() {
  return (
    <footer className="mt-20 border-t border-white/10 bg-[#050609]">
      <div className="mx-auto flex max-w-7xl flex-col items-start justify-between gap-6 px-4 py-10 sm:flex-row sm:items-center sm:px-6 lg:px-8">
        <div className="flex items-center gap-3">
          <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-amber-400/15 text-amber-400 ring-1 ring-amber-400/30">
            <Film className="h-4 w-4" />
          </span>
          <div>
            <p className="font-display text-sm font-semibold tracking-wider text-white">
              CINE<span className="text-amber-400">VAULT</span>
            </p>
            <p className="text-xs text-zinc-500">
              Movie data &amp; imagery provided by TMDB. Not endorsed or
              certified by TMDB.
            </p>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-5 text-xs font-medium text-zinc-400">
          <Link href="/" className="transition-colors hover:text-amber-400">
            Home
          </Link>
          <Link
            href="/browse"
            className="transition-colors hover:text-amber-400"
          >
            Search &amp; Browse
          </Link>
          <Link
            href="/watchlist"
            className="transition-colors hover:text-amber-400"
          >
            Watchlist
          </Link>
        </div>
      </div>
    </footer>
  );
}
