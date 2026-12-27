"use client";

import Link from "next/link";
import { Bookmark, Compass, Trash2 } from "lucide-react";
import { MovieCard } from "@/components/movie/MovieCard";
import { MovieGridSkeleton } from "@/components/movie/MovieSkeleton";
import { useWatchlist } from "@/context/WatchlistContext";

export function WatchlistClient() {
  const { items, isHydrated, clearWatchlist } = useWatchlist();

  if (!isHydrated) {
    return <MovieGridSkeleton count={5} />;
  }

  if (items.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center rounded-3xl border border-white/10 bg-[#0f1219]/70 px-6 py-20 text-center">
        <div className="flex h-16 w-16 items-center justify-center rounded-2xl border border-amber-400/25 bg-amber-400/10 text-amber-400">
          <Bookmark className="h-8 w-8" />
        </div>
        <h2 className="mt-5 font-display text-2xl font-bold text-white">
          Your watchlist is empty
        </h2>
        <p className="mt-2 max-w-md text-sm text-zinc-400 sm:text-base">
          Save movies you want to watch later by clicking the bookmark button on
          any poster or detail page. Your list stays saved in this browser.
        </p>
        <div className="mt-8 flex flex-wrap justify-center gap-3">
          <Link
            href="/"
            className="rounded-full bg-amber-400 px-6 py-3 text-sm font-bold text-zinc-950 shadow-lg shadow-amber-500/20 transition-colors hover:bg-amber-300"
          >
            Explore Trending
          </Link>
          <Link
            href="/browse"
            className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-white/10"
          >
            <Compass className="h-4 w-4 text-amber-400" />
            <span>Search &amp; Browse</span>
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-white/10 pb-4">
        <p className="text-sm font-medium text-zinc-300">
          <span className="font-bold text-amber-400">{items.length}</span>{" "}
          {items.length === 1 ? "saved movie" : "saved movies"}
        </p>

        <button
          type="button"
          onClick={clearWatchlist}
          className="inline-flex items-center gap-2 rounded-full border border-white/12 bg-white/5 px-4 py-2 text-xs font-semibold text-zinc-300 transition-colors hover:border-rose-400/50 hover:bg-rose-500/10 hover:text-rose-200"
        >
          <Trash2 className="h-3.5 w-3.5" />
          <span>Clear Watchlist</span>
        </button>
      </div>

      <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5">
        {items.map((movie) => (
          <MovieCard key={movie.id} movie={movie} />
        ))}
      </div>
    </div>
  );
}
