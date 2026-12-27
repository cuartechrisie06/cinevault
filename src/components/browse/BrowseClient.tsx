"use client";

import { useRouter } from "next/navigation";
import { Film, Loader2, Search, SlidersHorizontal, X } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { MovieCard } from "@/components/movie/MovieCard";
import { MovieGridSkeleton } from "@/components/movie/MovieSkeleton";
import type { Genre, Movie, TmdbPaginatedResponse } from "@/types/movie";

interface BrowseClientProps {
  genres: Genre[];
  initialMovies: Movie[];
  initialTotalPages: number;
  initialTotalResults: number;
  initialQuery: string;
  initialGenre: number | null;
}

export function BrowseClient({
  genres,
  initialMovies,
  initialTotalPages,
  initialTotalResults,
  initialQuery,
  initialGenre,
}: BrowseClientProps) {
  const router = useRouter();

  const [searchInput, setSearchInput] = useState(initialQuery);
  const [debouncedQuery, setDebouncedQuery] = useState(initialQuery);
  const [selectedGenre, setSelectedGenre] = useState<number | null>(
    initialGenre
  );

  const [movies, setMovies] = useState<Movie[]>(initialMovies);
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(initialTotalPages);
  const [totalResults, setTotalResults] = useState(initialTotalResults);

  const [isLoading, setIsLoading] = useState(false);
  const [isLoadingMore, setIsLoadingMore] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const isFirstRender = useRef(true);

  // Debounce live search input
  useEffect(() => {
    const timer = window.setTimeout(() => {
      setDebouncedQuery(searchInput.trim());
    }, 300);
    return () => window.clearTimeout(timer);
  }, [searchInput]);

  // Sync URL query params and fetch filtered movies via our server-side route
  useEffect(() => {
    if (isFirstRender.current) {
      isFirstRender.current = false;
      return;
    }

    const params = new URLSearchParams();
    if (debouncedQuery) params.set("q", debouncedQuery);
    if (selectedGenre) params.set("genre", String(selectedGenre));

    const nextUrl = params.toString() ? `/browse?${params.toString()}` : "/browse";
    router.replace(nextUrl, { scroll: false });

    const controller = new AbortController();

    async function fetchMovies() {
      setIsLoading(true);
      setError(null);
      try {
        const apiParams = new URLSearchParams(params);
        apiParams.set("page", "1");

        const res = await fetch(`/api/movies?${apiParams.toString()}`, {
          signal: controller.signal,
        });

        if (!res.ok) {
          const errBody = (await res.json().catch(() => ({}))) as {
            message?: string;
          };
          throw new Error(errBody.message ?? "Failed to load movies.");
        }

        const data = (await res.json()) as TmdbPaginatedResponse<Movie>;
        setMovies(data.results ?? []);
        setPage(data.page ?? 1);
        setTotalPages(data.total_pages ?? 1);
        setTotalResults(data.total_results ?? 0);
      } catch (err) {
        if ((err as Error).name === "AbortError") return;
        setError(
          err instanceof Error ? err.message : "Could not load movies."
        );
      } finally {
        if (!controller.signal.aborted) {
          setIsLoading(false);
        }
      }
    }

    fetchMovies();

    return () => controller.abort();
  }, [debouncedQuery, selectedGenre, router]);

  const handleLoadMore = async () => {
    if (isLoadingMore || page >= totalPages) return;
    setIsLoadingMore(true);
    setError(null);

    try {
      const nextPage = page + 1;
      const params = new URLSearchParams();
      if (debouncedQuery) params.set("q", debouncedQuery);
      if (selectedGenre) params.set("genre", String(selectedGenre));
      params.set("page", String(nextPage));

      const res = await fetch(`/api/movies?${params.toString()}`);
      if (!res.ok) {
        throw new Error("Failed to load more movies.");
      }

      const data = (await res.json()) as TmdbPaginatedResponse<Movie>;
      setMovies((prev) => {
        const seen = new Set(prev.map((m) => m.id));
        const uniqueNext = (data.results ?? []).filter((m) => !seen.has(m.id));
        return [...prev, ...uniqueNext];
      });
      setPage(data.page ?? nextPage);
      setTotalPages(data.total_pages ?? totalPages);
    } catch (err) {
      setError(
        err instanceof Error ? err.message : "Could not load more movies."
      );
    } finally {
      setIsLoadingMore(false);
    }
  };

  const selectedGenreName =
    genres.find((g) => g.id === selectedGenre)?.name ?? null;

  const headingLabel = debouncedQuery
    ? `Results for "${debouncedQuery}"${selectedGenreName ? ` in ${selectedGenreName}` : ""}`
    : selectedGenreName
      ? `${selectedGenreName} Movies`
      : "Trending & Popular Movies";

  return (
    <div className="space-y-8">
      {/* Live Search Bar */}
      <div className="relative">
        <Search className="pointer-events-none absolute top-1/2 left-4 h-5 w-5 -translate-y-1/2 text-zinc-400" />
        <input
          type="search"
          value={searchInput}
          onChange={(e) => setSearchInput(e.target.value)}
          placeholder="Search movies by title (e.g., Dune, Interstellar, Parasite)..."
          aria-label="Search movies"
          className="w-full rounded-2xl border border-white/12 bg-[#0f1219] py-4 pr-12 pl-12 text-sm text-white placeholder-zinc-500 shadow-lg shadow-black/30 transition-all focus:border-amber-400/60 focus:bg-[#131722] focus:ring-2 focus:ring-amber-400/20 focus:outline-none sm:text-base"
        />
        {searchInput && (
          <button
            type="button"
            onClick={() => setSearchInput("")}
            aria-label="Clear search"
            className="absolute top-1/2 right-3.5 flex h-8 w-8 -translate-y-1/2 items-center justify-center rounded-full text-zinc-400 transition-colors hover:bg-white/10 hover:text-white"
          >
            <X className="h-4 w-4" />
          </button>
        )}
      </div>

      {/* Genre Filter Chips */}
      {genres.length > 0 && (
        <div className="space-y-3">
          <div className="flex items-center gap-2 text-xs font-semibold tracking-wider text-zinc-400 uppercase">
            <SlidersHorizontal className="h-3.5 w-3.5 text-amber-400" />
            <span>Filter by Genre</span>
          </div>
          <div className="no-scrollbar -mx-4 flex gap-2 overflow-x-auto px-4 pb-1 sm:mx-0 sm:flex-wrap sm:overflow-visible sm:px-0">
            <button
              type="button"
              onClick={() => setSelectedGenre(null)}
              className={`shrink-0 rounded-full border px-4 py-1.5 text-xs font-semibold transition-all duration-200 sm:text-sm ${
                selectedGenre === null
                  ? "border-amber-400 bg-amber-400 text-zinc-950 shadow-md shadow-amber-500/25"
                  : "border-white/10 bg-[#10131c] text-zinc-300 hover:border-white/25 hover:bg-white/10 hover:text-white"
              }`}
            >
              All Genres
            </button>

            {genres.map((genre) => {
              const active = selectedGenre === genre.id;
              return (
                <button
                  key={genre.id}
                  type="button"
                  onClick={() =>
                    setSelectedGenre((prev) =>
                      prev === genre.id ? null : genre.id
                    )
                  }
                  className={`shrink-0 rounded-full border px-4 py-1.5 text-xs font-semibold transition-all duration-200 sm:text-sm ${
                    active
                      ? "border-amber-400 bg-amber-400 text-zinc-950 shadow-md shadow-amber-500/25"
                      : "border-white/10 bg-[#10131c] text-zinc-300 hover:border-white/25 hover:bg-white/10 hover:text-white"
                  }`}
                >
                  {genre.name}
                </button>
              );
            })}
          </div>
        </div>
      )}

      {/* Results Header */}
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-white/10 pb-4">
        <h2 className="font-display text-lg font-bold text-white sm:text-xl">
          {headingLabel}
        </h2>
        {!isLoading && (
          <p className="text-xs font-medium text-zinc-400 sm:text-sm">
            Showing {movies.length}
            {totalResults > movies.length
              ? ` of ${totalResults.toLocaleString()} titles`
              : ` ${movies.length === 1 ? "title" : "titles"}`}
          </p>
        )}
      </div>

      {/* Error State */}
      {error && (
        <div className="rounded-2xl border border-rose-500/30 bg-rose-500/10 p-5 text-sm text-rose-200">
          {error}
        </div>
      )}

      {/* Loading Skeleton or Results Grid */}
      {isLoading ? (
        <MovieGridSkeleton count={10} />
      ) : movies.length === 0 ? (
        <div className="flex flex-col items-center justify-center rounded-3xl border border-white/10 bg-[#0f1219]/70 px-6 py-16 text-center">
          <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-white/5 text-zinc-400">
            <Film className="h-7 w-7" />
          </div>
          <h3 className="mt-4 font-display text-lg font-bold text-white">
            No matching movies found
          </h3>
          <p className="mt-1.5 max-w-md text-sm text-zinc-400">
            Try adjusting your search query or clearing the selected genre
            filter to explore more titles.
          </p>
          {(searchInput || selectedGenre !== null) && (
            <button
              type="button"
              onClick={() => {
                setSearchInput("");
                setSelectedGenre(null);
              }}
              className="mt-6 rounded-full bg-amber-400 px-5 py-2.5 text-sm font-bold text-zinc-950 transition-colors hover:bg-amber-300"
            >
              Reset Filters
            </button>
          )}
        </div>
      ) : (
        <>
          <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5">
            {movies.map((movie) => (
              <MovieCard key={movie.id} movie={movie} />
            ))}
          </div>

          {page < totalPages && (
            <div className="flex justify-center pt-4">
              <button
                type="button"
                onClick={handleLoadMore}
                disabled={isLoadingMore}
                className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-7 py-3 text-sm font-semibold text-white transition-all hover:border-amber-400/50 hover:bg-white/10 disabled:cursor-not-allowed disabled:opacity-60"
              >
                {isLoadingMore ? (
                  <>
                    <Loader2 className="h-4 w-4 animate-spin text-amber-400" />
                    <span>Loading more...</span>
                  </>
                ) : (
                  <span>Load More Movies</span>
                )}
              </button>
            </div>
          )}
        </>
      )}
    </div>
  );
}
