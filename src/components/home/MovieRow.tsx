"use client";

import Link from "next/link";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { useRef } from "react";
import { MovieCard } from "@/components/movie/MovieCard";
import type { Movie } from "@/types/movie";

interface MovieRowProps {
  title: string;
  subtitle?: string;
  movies: Movie[];
  exploreHref?: string;
}

export function MovieRow({
  title,
  subtitle,
  movies,
  exploreHref,
}: MovieRowProps) {
  const railRef = useRef<HTMLDivElement>(null);

  const scrollRail = (direction: "left" | "right") => {
    const el = railRef.current;
    if (!el) return;
    const distance = Math.max(el.clientWidth * 0.78, 320);
    el.scrollBy({
      left: direction === "left" ? -distance : distance,
      behavior: "smooth",
    });
  };

  if (movies.length === 0) return null;

  return (
    <section className="space-y-4">
      <div className="flex items-end justify-between gap-4">
        <div className="flex items-center gap-3">
          <span className="h-7 w-1 rounded-full bg-gradient-to-b from-amber-400 to-amber-600" />
          <div>
            <h2 className="font-display text-xl font-bold tracking-tight text-white sm:text-2xl">
              {title}
            </h2>
            {subtitle && (
              <p className="text-xs text-zinc-400 sm:text-sm">{subtitle}</p>
            )}
          </div>
        </div>

        <div className="flex items-center gap-2">
          {exploreHref && (
            <Link
              href={exploreHref}
              className="mr-1 text-xs font-semibold text-amber-400 transition-colors hover:text-amber-300 sm:text-sm"
            >
              Explore all
            </Link>
          )}
          <div className="hidden items-center gap-1.5 md:flex">
            <button
              type="button"
              onClick={() => scrollRail("left")}
              aria-label={`Scroll ${title} left`}
              className="flex h-9 w-9 items-center justify-center rounded-full border border-white/10 bg-white/5 text-zinc-300 transition-colors hover:border-amber-400/40 hover:bg-white/10 hover:text-white"
            >
              <ChevronLeft className="h-4 w-4" />
            </button>
            <button
              type="button"
              onClick={() => scrollRail("right")}
              aria-label={`Scroll ${title} right`}
              className="flex h-9 w-9 items-center justify-center rounded-full border border-white/10 bg-white/5 text-zinc-300 transition-colors hover:border-amber-400/40 hover:bg-white/10 hover:text-white"
            >
              <ChevronRight className="h-4 w-4" />
            </button>
          </div>
        </div>
      </div>

      <div
        ref={railRef}
        className="no-scrollbar -mx-4 flex snap-x snap-mandatory gap-4 overflow-x-auto px-4 pt-2 pb-2 sm:-mx-6 sm:px-6 lg:-mx-8 lg:px-8"
      >
        {movies.map((movie, index) => (
          <div
            key={movie.id}
            className="w-[154px] shrink-0 snap-start sm:w-[180px] md:w-[196px]"
          >
            <MovieCard movie={movie} priority={index < 4} />
          </div>
        ))}
      </div>
    </section>
  );
}
