import { NextRequest, NextResponse } from "next/server";
import {
  discoverMovies,
  getTrendingMovies,
  searchMovies,
  TmdbApiError,
  TmdbConfigError,
} from "@/lib/tmdb";

export async function GET(request: NextRequest) {
  const { searchParams } = request.nextUrl;
  const query = searchParams.get("q")?.trim() ?? "";
  const genreParam = searchParams.get("genre")?.trim() ?? "";
  const pageParam = searchParams.get("page")?.trim() ?? "1";

  const parsedPage = Number.parseInt(pageParam, 10);
  const page = Number.isFinite(parsedPage)
    ? Math.min(Math.max(parsedPage, 1), 500)
    : 1;

  const parsedGenre = genreParam ? Number.parseInt(genreParam, 10) : undefined;
  const genreId =
    parsedGenre && Number.isFinite(parsedGenre) && parsedGenre > 0
      ? parsedGenre
      : undefined;

  try {
    if (query) {
      const data = await searchMovies(query, page);
      const filteredResults = genreId
        ? data.results.filter((movie) => movie.genre_ids?.includes(genreId))
        : data.results;

      return NextResponse.json({
        page: data.page,
        results: filteredResults,
        total_pages: data.total_pages,
        total_results: genreId ? filteredResults.length : data.total_results,
      });
    }

    if (genreId) {
      const data = await discoverMovies({ genreId, page });
      return NextResponse.json(data);
    }

    const data = await getTrendingMovies(page);
    return NextResponse.json(data);
  } catch (error) {
    if (error instanceof TmdbConfigError) {
      return NextResponse.json(
        {
          error: "TMDB_NOT_CONFIGURED",
          message:
            "TMDB_API_KEY is not configured. Add it to .env.local on the server.",
        },
        { status: 503 }
      );
    }

    if (error instanceof TmdbApiError) {
      const status = error.status === 401 ? 502 : error.status;
      return NextResponse.json(
        {
          error: "TMDB_API_ERROR",
          message: "Unable to fetch movies from TMDB right now.",
        },
        { status }
      );
    }

    return NextResponse.json(
      {
        error: "INTERNAL_ERROR",
        message: "An unexpected error occurred while fetching movies.",
      },
      { status: 500 }
    );
  }
}
