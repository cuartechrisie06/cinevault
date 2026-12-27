import Link from "next/link";
import { Film } from "lucide-react";

export default function MovieNotFound() {
  return (
    <div className="mx-auto flex max-w-2xl flex-col items-center justify-center px-4 py-24 text-center sm:px-6">
      <div className="flex h-16 w-16 items-center justify-center rounded-2xl border border-white/10 bg-[#10131c] text-amber-400">
        <Film className="h-8 w-8" />
      </div>
      <h1 className="mt-6 font-display text-3xl font-extrabold text-white">
        Movie Not Found
      </h1>
      <p className="mt-2 text-sm text-zinc-400 sm:text-base">
        The film you&apos;re looking for doesn&apos;t exist or may have been
        removed from TMDB.
      </p>
      <div className="mt-8 flex flex-wrap justify-center gap-3">
        <Link
          href="/"
          className="rounded-full bg-amber-400 px-6 py-2.5 text-sm font-bold text-zinc-950 transition-colors hover:bg-amber-300"
        >
          Back to Home
        </Link>
        <Link
          href="/browse"
          className="rounded-full border border-white/15 bg-white/5 px-6 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-white/10"
        >
          Browse Movies
        </Link>
      </div>
    </div>
  );
}
