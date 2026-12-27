import { HeroBanner } from "@/components/home/HeroBanner";
import { MovieRow } from "@/components/home/MovieRow";
import { ApiKeyNotice } from "@/components/ui/ApiKeyNotice";
import {
  getTopRatedMovies,
  getTrendingMovies,
  getUpcomingMovies,
  TmdbConfigError,
} from "@/lib/tmdb";
import type { Movie } from "@/types/movie";

export const dynamic = "force-dynamic";

export default async function HomePage() {
  let trending: Movie[] = [];
  let topRated: Movie[] = [];
  let upcoming: Movie[] = [];
  let configError = false;
  let fetchError: string | null = null;

  try {
    const [trendingRes, topRatedRes, upcomingRes] = await Promise.all([
      getTrendingMovies(1),
      getTopRatedMovies(1),
      getUpcomingMovies(1),
    ]);

    trending = trendingRes.results ?? [];
    topRated = topRatedRes.results ?? [];
    upcoming = upcomingRes.results ?? [];
  } catch (error) {
    if (error instanceof TmdbConfigError) {
      configError = true;
    } else {
      fetchError =
        "Unable to connect to TMDB right now. Please verify your API key and internet connection.";
    }
  }

  if (configError) {
    return (
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <ApiKeyNotice />
      </div>
    );
  }

  if (fetchError) {
    return (
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <ApiKeyNotice
          title="Could Not Load Movies"
          description={fetchError}
        />
      </div>
    );
  }

  const heroMovie =
    trending.find((m) => Boolean(m.backdrop_path)) ?? trending[0] ?? null;

  return (
    <div className="pb-12">
      {heroMovie && <HeroBanner movie={heroMovie} />}

      <div className="mx-auto max-w-7xl space-y-12 px-4 pt-10 sm:px-6 sm:pt-12 lg:px-8">
        <MovieRow
          title="Trending Now"
          subtitle="Most talked-about films across cinema this week"
          movies={trending}
          exploreHref="/browse"
        />

        <MovieRow
          title="Top Rated"
          subtitle="Critically acclaimed masterpieces and audience favorites"
          movies={topRated}
          exploreHref="/browse"
        />

        <MovieRow
          title="Upcoming Releases"
          subtitle="Fresh titles arriving soon to theaters"
          movies={upcoming}
          exploreHref="/browse"
        />
      </div>
    </div>
  );
}
