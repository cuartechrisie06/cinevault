import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  ArrowLeft,
  Calendar,
  Clock,
  Film,
  Play,
  Star,
} from "lucide-react";
import { CastRow } from "@/components/movie/CastRow";
import { TrailerPlayer } from "@/components/movie/TrailerPlayer";
import { WatchlistButton } from "@/components/movie/WatchlistButton";
import { ApiKeyNotice } from "@/components/ui/ApiKeyNotice";
import {
  getMovieDetails,
  TmdbApiError,
  TmdbConfigError,
} from "@/lib/tmdb";
import {
  formatRating,
  formatReleaseDate,
  formatRuntime,
  getBackdropUrl,
  getPosterUrl,
  pickBestTrailer,
} from "@/lib/tmdb-images";
import type { MovieDetails } from "@/types/movie";

export const dynamic = "force-dynamic";

interface MovieDetailPageProps {
  params: Promise<{ id: string }>;
}

export async function generateMetadata({
  params,
}: MovieDetailPageProps): Promise<Metadata> {
  const { id } = await params;
  if (!/^\d+$/.test(id)) {
    return { title: "Movie Not Found" };
  }

  try {
    const movie = await getMovieDetails(id);
    return {
      title: movie.title,
      description: movie.overview || `Details, cast, and trailer for ${movie.title}.`,
    };
  } catch {
    return { title: "Movie Details" };
  }
}

export default async function MovieDetailPage({
  params,
}: MovieDetailPageProps) {
  const { id } = await params;

  if (!/^\d+$/.test(id)) {
    notFound();
  }

  let movie: MovieDetails | null = null;
  let configError = false;
  let fetchError: string | null = null;

  try {
    movie = await getMovieDetails(id);
  } catch (error) {
    if (error instanceof TmdbConfigError) {
      configError = true;
    } else if (error instanceof TmdbApiError && error.status === 404) {
      notFound();
    } else {
      fetchError =
        "Unable to load movie details from TMDB right now. Please try again shortly.";
    }
  }

  if (configError) {
    return (
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <ApiKeyNotice />
      </div>
    );
  }

  if (fetchError || !movie) {
    return (
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <ApiKeyNotice
          title="Could Not Load Movie"
          description={fetchError ?? "Movie details are temporarily unavailable."}
        />
      </div>
    );
  }

  const backdropUrl = getBackdropUrl(movie.backdrop_path, "original");
  const posterUrl = getPosterUrl(movie.poster_path, "w780");
  const rating = formatRating(movie.vote_average);
  const runtime = formatRuntime(movie.runtime);
  const releaseDate = formatReleaseDate(movie.release_date);
  const trailer = pickBestTrailer(movie.videos?.results);
  const cast = movie.credits?.cast ?? [];

  return (
    <article className="pb-16">
      {/* Cinematic Backdrop Banner */}
      <div className="relative h-[46vh] min-h-[320px] max-h-[540px] w-full overflow-hidden bg-[#0a0c12]">
        {backdropUrl ? (
          <Image
            src={backdropUrl}
            alt={movie.title}
            fill
            priority
            sizes="100vw"
            className="object-cover object-center opacity-70"
          />
        ) : (
          <div className="absolute inset-0 bg-gradient-to-br from-amber-950/35 via-[#101420] to-[#07080c]" />
        )}

        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#07080c] via-[#07080c]/60 to-[#07080c]/25" />
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-r from-[#07080c]/90 via-transparent to-[#07080c]/40" />

        {/* Back Link */}
        <div className="relative mx-auto max-w-7xl px-4 pt-6 sm:px-6 lg:px-8">
          <Link
            href="/browse"
            className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-black/50 px-4 py-2 text-xs font-semibold text-zinc-200 backdrop-blur-md transition-colors hover:border-amber-400/50 hover:text-white"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            <span>Back to Browse</span>
          </Link>
        </div>
      </div>

      {/* Main Content Container */}
      <div className="relative mx-auto -mt-36 max-w-7xl space-y-14 px-4 sm:-mt-44 sm:px-6 lg:px-8">
        {/* Poster + Metadata Grid */}
        <div className="grid gap-8 md:grid-cols-[260px_1fr] lg:grid-cols-[300px_1fr] lg:gap-10">
          {/* Poster */}
          <div className="mx-auto w-56 sm:w-64 md:mx-0 md:w-full">
            <div className="relative aspect-[2/3] overflow-hidden rounded-3xl border border-white/15 bg-[#10131c] shadow-2xl shadow-black/80">
              {posterUrl ? (
                <Image
                  src={posterUrl}
                  alt={movie.title}
                  fill
                  priority
                  sizes="(max-width: 768px) 256px, 300px"
                  className="object-cover"
                />
              ) : (
                <div className="flex h-full w-full flex-col items-center justify-center gap-3 p-6 text-center text-zinc-500">
                  <Film className="h-12 w-12" />
                  <span className="font-display text-sm font-medium">
                    {movie.title}
                  </span>
                </div>
              )}
            </div>
          </div>

          {/* Info Column */}
          <div className="flex flex-col justify-end space-y-6 md:pt-20">
            <div className="space-y-2.5">
              <h1 className="font-display text-3xl font-extrabold tracking-tight text-white sm:text-4xl lg:text-5xl">
                {movie.title}
              </h1>
              {movie.tagline && (
                <p className="text-base font-medium text-amber-300/90 italic sm:text-lg">
                  &ldquo;{movie.tagline}&rdquo;
                </p>
              )}
            </div>

            {/* Key Stats Row */}
            <div className="flex flex-wrap items-center gap-2.5 text-sm">
              <span className="inline-flex items-center gap-1.5 rounded-full border border-amber-400/35 bg-amber-400/15 px-3.5 py-1.5 font-bold text-amber-300">
                <Star className="h-4 w-4 fill-amber-400 text-amber-400" />
                <span>{rating}</span>
                {movie.vote_count > 0 && (
                  <span className="font-normal text-amber-200/70">
                    ({movie.vote_count.toLocaleString()})
                  </span>
                )}
              </span>

              <span className="inline-flex items-center gap-1.5 rounded-full border border-white/10 bg-white/5 px-3.5 py-1.5 text-zinc-200">
                <Calendar className="h-4 w-4 text-zinc-400" />
                <span>{releaseDate}</span>
              </span>

              {runtime && (
                <span className="inline-flex items-center gap-1.5 rounded-full border border-white/10 bg-white/5 px-3.5 py-1.5 text-zinc-200">
                  <Clock className="h-4 w-4 text-zinc-400" />
                  <span>{runtime}</span>
                </span>
              )}
            </div>

            {/* Genres */}
            {movie.genres && movie.genres.length > 0 && (
              <div className="flex flex-wrap gap-2">
                {movie.genres.map((genre) => (
                  <Link
                    key={genre.id}
                    href={`/browse?genre=${genre.id}`}
                    className="rounded-full border border-white/12 bg-[#121622] px-3.5 py-1 text-xs font-semibold text-zinc-200 transition-colors hover:border-amber-400/50 hover:text-amber-300"
                  >
                    {genre.name}
                  </Link>
                ))}
              </div>
            )}

            {/* Overview */}
            <div className="space-y-2">
              <h2 className="text-xs font-semibold tracking-[0.2em] text-zinc-400 uppercase">
                Overview
              </h2>
              <p className="max-w-3xl text-sm leading-relaxed text-zinc-300 sm:text-base">
                {movie.overview || "No synopsis available for this title yet."}
              </p>
            </div>

            {/* Action Buttons */}
            <div className="flex flex-wrap items-center gap-3 pt-1">
              {trailer && (
                <a
                  href="#trailer"
                  className="inline-flex items-center justify-center gap-2 rounded-full bg-amber-400 px-6 py-3 text-sm font-bold text-zinc-950 shadow-lg shadow-amber-500/25 transition-all hover:bg-amber-300"
                >
                  <Play className="h-4 w-4 fill-current" />
                  <span>Watch Trailer</span>
                </a>
              )}
              <WatchlistButton movie={movie} variant="outline" />
            </div>
          </div>
        </div>

        {/* Top Cast */}
        <CastRow cast={cast} />

        {/* Embedded YouTube Trailer */}
        <TrailerPlayer trailer={trailer} movieTitle={movie.title} />
      </div>
    </article>
  );
}
