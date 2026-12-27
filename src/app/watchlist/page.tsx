import type { Metadata } from "next";
import { WatchlistClient } from "@/components/watchlist/WatchlistClient";

export const metadata: Metadata = {
  title: "Watchlist",
  description: "Your saved cinema watchlist stored locally in your browser.",
};

export default function WatchlistPage() {
  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
      <div className="mb-8 space-y-2">
        <p className="text-xs font-semibold tracking-[0.22em] text-amber-400 uppercase">
          Personal Collection
        </p>
        <h1 className="font-display text-3xl font-extrabold tracking-tight text-white sm:text-4xl">
          My Watchlist
        </h1>
        <p className="max-w-2xl text-sm text-zinc-400 sm:text-base">
          Keep track of films you plan to watch next. Stored locally in your
          browser for instant access.
        </p>
      </div>

      <WatchlistClient />
    </div>
  );
}
