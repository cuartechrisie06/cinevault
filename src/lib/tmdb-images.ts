import type { Movie, MovieVideo, WatchlistItem } from "@/types/movie";

const TMDB_IMAGE_BASE = "https://image.tmdb.org/t/p";

export function getPosterUrl(
  path: string | null | undefined,
  size: "w342" | "w500" | "w780" | "original" = "w500"
): string | null {
  if (!path) return null;
  return `${TMDB_IMAGE_BASE}/${size}${path}`;
}

export function getBackdropUrl(
  path: string | null | undefined,
  size: "w780" | "w1280" | "original" = "w1280"
): string | null {
  if (!path) return null;
  return `${TMDB_IMAGE_BASE}/${size}${path}`;
}

export function getProfileUrl(
  path: string | null | undefined,
  size: "w185" | "h632" = "w185"
): string | null {
  if (!path) return null;
  return `${TMDB_IMAGE_BASE}/${size}${path}`;
}

export function formatReleaseYear(date?: string | null): string {
  if (!date || date.length < 4) return "TBA";
  return date.slice(0, 4);
}

export function formatReleaseDate(date?: string | null): string {
  if (!date) return "Release date TBA";
  const parsed = new Date(`${date}T00:00:00Z`);
  if (Number.isNaN(parsed.getTime())) return date;
  return parsed.toLocaleDateString("en-US", {
    year: "numeric",
    month: "long",
    day: "numeric",
    timeZone: "UTC",
  });
}

export function formatRuntime(minutes?: number | null): string | null {
  if (!minutes || minutes <= 0) return null;
  const hrs = Math.floor(minutes / 60);
  const mins = minutes % 60;
  if (hrs === 0) return `${mins}m`;
  if (mins === 0) return `${hrs}h`;
  return `${hrs}h ${mins}m`;
}

export function formatRating(voteAverage?: number | null): string {
  if (typeof voteAverage !== "number" || voteAverage <= 0) return "NR";
  return voteAverage.toFixed(1);
}

export function pickBestTrailer(videos?: MovieVideo[]): MovieVideo | null {
  if (!videos || videos.length === 0) return null;
  const youtubeVideos = videos.filter(
    (v) => v.site.toLowerCase() === "youtube" && Boolean(v.key)
  );
  if (youtubeVideos.length === 0) return null;

  const score = (video: MovieVideo): number => {
    let points = 0;
    if (video.type === "Trailer") points += 100;
    else if (video.type === "Teaser") points += 60;
    else if (video.type === "Clip") points += 20;
    if (video.official) points += 30;
    if (/official\s+trailer/i.test(video.name)) points += 15;
    return points;
  };

  return [...youtubeVideos].sort((a, b) => score(b) - score(a))[0] ?? null;
}

export function toWatchlistItem(movie: Movie): WatchlistItem {
  return {
    id: movie.id,
    title: movie.title,
    poster_path: movie.poster_path,
    backdrop_path: movie.backdrop_path,
    release_date: movie.release_date,
    vote_average: movie.vote_average,
    genre_ids: movie.genre_ids ?? movie.genres?.map((g) => g.id),
    addedAt: Date.now(),
  };
}
