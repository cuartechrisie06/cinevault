import Image from "next/image";
import Link from "next/link";
import { Calendar, Flame, Play, Star } from "lucide-react";
import { WatchlistButton } from "@/components/movie/WatchlistButton";
import {
  formatRating,
  formatReleaseYear,
  getBackdropUrl,
} from "@/lib/tmdb-images";
import type { Movie } from "@/types/movie";

interface HeroBannerProps {
  movie: Movie;
}

export function HeroBanner({ movie }: HeroBannerProps) {
  const backdropUrl = getBackdropUrl(movie.backdrop_path, "original");
  const year = formatReleaseYear(movie.release_date);
  const rating = formatRating(movie.vote_average);

  return (
    <section className="relative isolate min-h-[520px] w-full overflow-hidden border-b border-white/10 bg-[#07080c] sm:min-h-[600px] lg:min-h-[660px]">
      {/* Backdrop Image */}
      {backdropUrl ? (
        <Image
          src={backdropUrl}
          alt={movie.title}
          fill
          priority
          sizes="100vw"
          className="object-cover object-center opacity-75"
        />
      ) : (
        <div className="absolute inset-0 bg-gradient-to-br from-amber-950/40 via-[#0d1018] to-[#07080c]" />
      )}

      {/* Cinema Vignette Overlays */}
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#07080c] via-[#07080c]/55 to-[#07080c]/20" />
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-r from-[#07080c] via-[#07080c]/75 to-transparent" />
      <div className="pointer-events-none absolute inset-x-0 top-0 h-28 bg-gradient-to-b from-[#07080c]/70 to-transparent" />

      {/* Content */}
      <div className="relative mx-auto flex min-h-[520px] max-w-7xl flex-col justify-end px-4 pt-20 pb-12 sm:min-h-[600px] sm:px-6 sm:pb-16 lg:min-h-[660px] lg:px-8">
        <div className="max-w-2xl space-y-5">
          {/* Eyebrow + Metadata */}
          <div className="flex flex-wrap items-center gap-2.5 text-xs font-semibold">
            <span className="inline-flex items-center gap-1.5 rounded-full border border-amber-400/35 bg-amber-400/15 px-3 py-1 tracking-wider text-amber-300 uppercase backdrop-blur-md">
              <Flame className="h-3.5 w-3.5 text-amber-400" />
              Trending #1
            </span>
            <span className="inline-flex items-center gap-1 rounded-full border border-white/15 bg-black/50 px-3 py-1 text-zinc-200 backdrop-blur-md">
              <Star className="h-3.5 w-3.5 fill-amber-400 text-amber-400" />
              {rating}
            </span>
            <span className="inline-flex items-center gap-1 rounded-full border border-white/15 bg-black/50 px-3 py-1 text-zinc-300 backdrop-blur-md">
              <Calendar className="h-3.5 w-3.5 text-zinc-400" />
              {year}
            </span>
          </div>

          {/* Movie Title */}
          <h1 className="font-display text-4xl font-extrabold tracking-tight text-white drop-shadow-sm sm:text-5xl lg:text-6xl">
            {movie.title}
          </h1>

          {/* Overview */}
          {movie.overview && (
            <p className="line-clamp-3 max-w-xl text-sm leading-relaxed text-zinc-300 sm:text-base">
              {movie.overview}
            </p>
          )}

          {/* Actions */}
          <div className="flex flex-wrap items-center gap-3 pt-2">
            <Link
              href={`/movie/${movie.id}`}
              className="inline-flex items-center justify-center gap-2 rounded-full bg-amber-400 px-6 py-3 text-sm font-bold text-zinc-950 shadow-lg shadow-amber-500/25 transition-all duration-200 hover:bg-amber-300 hover:shadow-amber-400/40 focus:outline-none focus-visible:ring-2 focus-visible:ring-amber-300"
            >
              <Play className="h-4 w-4 fill-current" />
              <span>Watch Trailer &amp; Details</span>
            </Link>

            <WatchlistButton movie={movie} variant="solid" />
          </div>
        </div>
      </div>
    </section>
  );
}
