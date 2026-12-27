import { Film, PlayCircle } from "lucide-react";
import type { MovieVideo } from "@/types/movie";

interface TrailerPlayerProps {
  trailer: MovieVideo | null;
  movieTitle: string;
}

export function TrailerPlayer({ trailer, movieTitle }: TrailerPlayerProps) {
  return (
    <section id="trailer" className="scroll-mt-24 space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-3">
          <span className="h-7 w-1 rounded-full bg-gradient-to-b from-amber-400 to-amber-600" />
          <h2 className="font-display text-xl font-bold text-white sm:text-2xl">
            Official Trailer
          </h2>
        </div>

        {trailer && (
          <span className="inline-flex items-center gap-1.5 rounded-full border border-white/10 bg-white/5 px-3 py-1 text-xs font-medium text-zinc-300">
            <PlayCircle className="h-3.5 w-3.5 text-amber-400" />
            {trailer.name}
          </span>
        )}
      </div>

      {trailer ? (
        <div className="overflow-hidden rounded-3xl border border-white/10 bg-black shadow-2xl shadow-black/60">
          <div className="relative aspect-video w-full">
            <iframe
              src={`https://www.youtube-nocookie.com/embed/${encodeURIComponent(trailer.key)}?rel=0&modestbranding=1`}
              title={`${movieTitle} — ${trailer.name}`}
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
              allowFullScreen
              loading="lazy"
              className="h-full w-full border-0"
            />
          </div>
        </div>
      ) : (
        <div className="flex flex-col items-center justify-center rounded-3xl border border-white/10 bg-[#0f1219]/80 px-6 py-14 text-center">
          <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-white/5 text-zinc-500">
            <Film className="h-6 w-6" />
          </div>
          <p className="mt-3 font-display text-base font-semibold text-zinc-200">
            No YouTube trailer available yet
          </p>
          <p className="mt-1 text-sm text-zinc-500">
            Check back closer to release for official trailers and previews.
          </p>
        </div>
      )}
    </section>
  );
}
