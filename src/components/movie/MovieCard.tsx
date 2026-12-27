"use client";

import Image from "next/image";
import Link from "next/link";
import { Film, Star } from "lucide-react";
import {
  formatRating,
  formatReleaseYear,
  getPosterUrl,
} from "@/lib/tmdb-images";
import type { Movie, WatchlistItem } from "@/types/movie";
import { WatchlistButton } from "./WatchlistButton";

interface MovieCardProps {
  movie: Movie | WatchlistItem;
  priority?: boolean;
}

export function MovieCard({ movie, priority = false }: MovieCardProps) {
  const posterUrl = getPosterUrl(movie.poster_path, "w500");
  const year = formatReleaseYear(movie.release_date);
  const rating = formatRating(movie.vote_average);

  return (
    <article className="group relative flex flex-col">
      <Link
        href={`/movie/${movie.id}`}
        className="relative block aspect-[2/3] w-full overflow-hidden rounded-2xl border border-white/10 bg-[#10131c] shadow-lg shadow-black/40 transition-all duration-300 ease-out group-hover:-translate-y-1.5 group-hover:border-amber-400/50 group-hover:shadow-[0_20px_40px_-16px_rgba(245,158,11,0.3)] focus:outline-none focus-visible:ring-2 focus-visible:ring-amber-400"
      >
        {posterUrl ? (
          <Image
            src={posterUrl}
            alt={movie.title}
            fill
            priority={priority}
            sizes="(max-width: 640px) 46vw, (max-width: 1024px) 28vw, 20vw"
            className="object-cover transition-transform duration-500 ease-out group-hover:scale-105"
          />
        ) : (
          <div className="flex h-full w-full flex-col items-center justify-center gap-3 bg-gradient-to-b from-[#151925] to-[#0b0d14] p-4 text-center">
            <Film className="h-10 w-10 text-zinc-600" />
            <span className="line-clamp-3 font-display text-sm font-medium text-zinc-400">
              {movie.title}
            </span>
          </div>
        )}

        {/* Hover Vignette & View Details Cue */}
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#07080c] via-[#07080c]/20 to-transparent opacity-60 transition-opacity duration-300 group-hover:opacity-90" />

        {/* Rating Pill */}
        <div className="pointer-events-none absolute top-2.5 left-2.5 inline-flex items-center gap-1 rounded-full border border-white/15 bg-black/70 px-2.5 py-1 text-xs font-semibold text-zinc-100 backdrop-blur-md">
          <Star className="h-3 w-3 fill-amber-400 text-amber-400" />
          <span>{rating}</span>
        </div>

        {/* Bottom Hover Caption */}
        <div className="pointer-events-none absolute inset-x-3 bottom-3 flex translate-y-2 items-center justify-between opacity-0 transition-all duration-300 group-hover:translate-y-0 group-hover:opacity-100">
          <span className="rounded-full bg-amber-400 px-3 py-1 text-[11px] font-bold tracking-wide text-zinc-950 uppercase">
            View Details
          </span>
          <span className="text-xs font-medium text-zinc-300">{year}</span>
        </div>
      </Link>

      {/* Floating Watchlist Toggle */}
      <div className="absolute top-2.5 right-2.5 z-10 opacity-95 transition-transform duration-200 group-hover:-translate-y-1.5">
        <WatchlistButton movie={movie} variant="icon" />
      </div>

      {/* Title & Year */}
      <div className="mt-3 px-0.5">
        <Link
          href={`/movie/${movie.id}`}
          className="line-clamp-1 font-display text-sm font-semibold text-zinc-100 transition-colors group-hover:text-amber-300 sm:text-[15px]"
        >
          {movie.title}
        </Link>
        <p className="mt-0.5 text-xs text-zinc-500">{year}</p>
      </div>
    </article>
  );
}
