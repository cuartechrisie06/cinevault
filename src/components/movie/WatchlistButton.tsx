"use client";

import { Bookmark, Check } from "lucide-react";
import { useWatchlist } from "@/context/WatchlistContext";
import type { Movie, WatchlistItem } from "@/types/movie";

interface WatchlistButtonProps {
  movie: Movie | WatchlistItem;
  variant?: "icon" | "solid" | "outline";
  className?: string;
}

export function WatchlistButton({
  movie,
  variant = "solid",
  className = "",
}: WatchlistButtonProps) {
  const { isHydrated, isInWatchlist, toggleWatchlist } = useWatchlist();
  const saved = isHydrated && isInWatchlist(movie.id);

  const handleClick = (e: React.MouseEvent<HTMLButtonElement>) => {
    e.preventDefault();
    e.stopPropagation();
    toggleWatchlist(movie);
  };

  if (variant === "icon") {
    return (
      <button
        type="button"
        onClick={handleClick}
        aria-label={saved ? `Remove ${movie.title} from watchlist` : `Add ${movie.title} to watchlist`}
        aria-pressed={saved}
        title={saved ? "In Watchlist" : "Add to Watchlist"}
        className={`flex h-9 w-9 items-center justify-center rounded-full border backdrop-blur-md transition-all duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-amber-400 ${
          saved
            ? "border-amber-400/70 bg-amber-400 text-zinc-950 shadow-lg shadow-amber-500/30"
            : "border-white/20 bg-black/60 text-white hover:border-amber-400/60 hover:bg-black/80 hover:text-amber-300"
        } ${className}`}
      >
        {saved ? (
          <Check className="h-4 w-4" strokeWidth={2.75} />
        ) : (
          <Bookmark className="h-4 w-4" />
        )}
      </button>
    );
  }

  const baseStyles =
    variant === "outline"
      ? saved
        ? "border-amber-400/60 bg-amber-400/15 text-amber-300 hover:bg-amber-400/25"
        : "border-white/20 bg-white/5 text-white hover:border-white/40 hover:bg-white/10"
      : saved
        ? "border-amber-400/60 bg-amber-400/20 text-amber-200 hover:bg-amber-400/30"
        : "border-white/15 bg-white/10 text-white hover:bg-white/20";

  return (
    <button
      type="button"
      onClick={handleClick}
      aria-pressed={saved}
      className={`inline-flex items-center justify-center gap-2 rounded-full border px-5 py-3 text-sm font-semibold backdrop-blur-md transition-all duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-amber-400 ${baseStyles} ${className}`}
    >
      {saved ? (
        <>
          <Check className="h-4 w-4 text-amber-400" strokeWidth={2.5} />
          <span>In Watchlist</span>
        </>
      ) : (
        <>
          <Bookmark className="h-4 w-4" />
          <span>Add to Watchlist</span>
        </>
      )}
    </button>
  );
}
