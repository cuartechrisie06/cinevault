import type { Metadata } from "next";
import { BrowseClient } from "@/components/browse/BrowseClient";
import { ApiKeyNotice } from "@/components/ui/ApiKeyNotice";
import {
  discoverMovies,
  getGenres,
  getTrendingMovies,
  searchMovies,
  TmdbConfigError,
} from "@/lib/tmdb";
import type { Genre, Movie } from "@/types/movie";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Search & Browse",
  description: "Live search movies and filter cinema by genre.",
};

interface BrowsePageProps {
  searchParams: Promise<{
    q?: string;
    genre?: string;
  }>;
}

export default async function BrowsePage({ searchParams }: BrowsePageProps) {
  const params = await searchParams;
  const initialQuery = params.q?.trim() ?? "";
  const parsedGenre = params.genre ? Number.parseInt(params.genre, 10) : NaN;
  const initialGenre =
    Number.isFinite(parsedGenre) && parsedGenre > 0 ? parsedGenre : null;

  let genres: Genre[] = [];
  let initialMovies: Movie[] = [];
  let initialTotalPages = 1;
  let initialTotalResults = 0;
  let configError = false;
  let fetchError: string | null = null;

  try {
    const [genresList, moviesRes] = await Promise.all([
      getGenres(),
      initialQuery
        ? searchMovies(initialQuery, 1)
        : initialGenre
          ? discoverMovies({ genreId: initialGenre, page: 1 })
          : getTrendingMovies(1),
    ]);

    genres = genresList;
    initialMovies =
      initialQuery && initialGenre
        ? (moviesRes.results ?? []).filter((m) =>
            m.genre_ids?.includes(initialGenre)
          )
        : (moviesRes.results ?? []);
    initialTotalPages = moviesRes.total_pages ?? 1;
    initialTotalResults =
      initialQuery && initialGenre
        ? initialMovies.length
        : (moviesRes.total_results ?? initialMovies.length);
  } catch (error) {
    if (error instanceof TmdbConfigError) {
      configError = true;
    } else {
      fetchError =
        "Unable to fetch movies from TMDB right now. Please try again shortly.";
    }
  }

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
      <div className="mb-8 space-y-2">
        <p className="text-xs font-semibold tracking-[0.22em] text-amber-400 uppercase">
          Discover Cinema
        </p>
        <h1 className="font-display text-3xl font-extrabold tracking-tight text-white sm:text-4xl">
          Search &amp; Browse
        </h1>
        <p className="max-w-2xl text-sm text-zinc-400 sm:text-base">
          Explore thousands of films with instant live search and curated genre
          filters.
        </p>
      </div>

      {configError ? (
        <ApiKeyNotice />
      ) : fetchError ? (
        <ApiKeyNotice title="Could Not Load Catalog" description={fetchError} />
      ) : (
        <BrowseClient
          genres={genres}
          initialMovies={initialMovies}
          initialTotalPages={initialTotalPages}
          initialTotalResults={initialTotalResults}
          initialQuery={initialQuery}
          initialGenre={initialGenre}
        />
      )}
    </div>
  );
}
