import "server-only";
import type {
  Genre,
  Movie,
  MovieDetails,
  TmdbPaginatedResponse,
} from "@/types/movie";

const TMDB_BASE_URL = "https://api.themoviedb.org/3";

export class TmdbConfigError extends Error {
  constructor(
    message = "TMDB_API_KEY is missing or not configured in .env.local."
  ) {
    super(message);
    this.name = "TmdbConfigError";
  }
}

export class TmdbApiError extends Error {
  status: number;

  constructor(message: string, status: number) {
    super(message);
    this.name = "TmdbApiError";
    this.status = status;
  }
}

function getApiKey(): string {
  const key = process.env.TMDB_API_KEY?.trim();
  if (!key || key === "your_tmdb_api_key_here") {
    throw new TmdbConfigError();
  }
  return key;
}

export function isTmdbConfigured(): boolean {
  const key = process.env.TMDB_API_KEY?.trim();
  return Boolean(key && key !== "your_tmdb_api_key_here");
}

function isV4ReadToken(key: string): boolean {
  return key.startsWith("eyJ") && key.includes(".");
}

async function tmdbFetch<T>(
  endpoint: string,
  params: Record<string, string | number | boolean | undefined> = {},
  revalidate = 300
): Promise<T> {
  const apiKey = getApiKey();
  const url = new URL(`${TMDB_BASE_URL}${endpoint}`);

  const headers: HeadersInit = {
    Accept: "application/json",
  };

  if (isV4ReadToken(apiKey)) {
    headers.Authorization = `Bearer ${apiKey}`;
  } else {
    url.searchParams.set("api_key", apiKey);
  }

  url.searchParams.set("language", "en-US");

  for (const [key, value] of Object.entries(params)) {
    if (value !== undefined && value !== "") {
      url.searchParams.set(key, String(value));
    }
  }

  const response = await fetch(url.toString(), {
    headers,
    next: { revalidate },
  });

  if (!response.ok) {
    let message = `TMDB request failed with status ${response.status}`;
    try {
      const errBody = (await response.json()) as { status_message?: string };
      if (errBody?.status_message) {
        message = errBody.status_message;
      }
    } catch {
      // Ignore JSON parsing failure for non-JSON error responses
    }
    throw new TmdbApiError(message, response.status);
  }

  return (await response.json()) as T;
}

export async function getTrendingMovies(
  page = 1
): Promise<TmdbPaginatedResponse<Movie>> {
  return tmdbFetch<TmdbPaginatedResponse<Movie>>(
    "/trending/movie/week",
    { page },
    300
  );
}

export async function getTopRatedMovies(
  page = 1
): Promise<TmdbPaginatedResponse<Movie>> {
  return tmdbFetch<TmdbPaginatedResponse<Movie>>(
    "/movie/top_rated",
    { page },
    600
  );
}

export async function getUpcomingMovies(
  page = 1
): Promise<TmdbPaginatedResponse<Movie>> {
  return tmdbFetch<TmdbPaginatedResponse<Movie>>(
    "/movie/upcoming",
    { page },
    600
  );
}

export async function getGenres(): Promise<Genre[]> {
  const data = await tmdbFetch<{ genres: Genre[] }>(
    "/genre/movie/list",
    {},
    86400
  );
  return data.genres ?? [];
}

export async function searchMovies(
  query: string,
  page = 1
): Promise<TmdbPaginatedResponse<Movie>> {
  return tmdbFetch<TmdbPaginatedResponse<Movie>>(
    "/search/movie",
    {
      query,
      page,
      include_adult: false,
    },
    60
  );
}

export async function discoverMovies(options: {
  genreId?: number;
  page?: number;
  sortBy?: string;
}): Promise<TmdbPaginatedResponse<Movie>> {
  return tmdbFetch<TmdbPaginatedResponse<Movie>>(
    "/discover/movie",
    {
      with_genres: options.genreId,
      page: options.page ?? 1,
      sort_by: options.sortBy ?? "popularity.desc",
      include_adult: false,
      "vote_count.gte": options.genreId ? 50 : undefined,
    },
    300
  );
}

export async function getMovieDetails(
  id: string | number
): Promise<MovieDetails> {
  return tmdbFetch<MovieDetails>(
    `/movie/${encodeURIComponent(String(id))}`,
    {
      append_to_response: "credits,videos",
    },
    300
  );
}
