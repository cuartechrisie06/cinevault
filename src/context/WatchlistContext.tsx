"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from "react";
import { toWatchlistItem } from "@/lib/tmdb-images";
import type { Movie, WatchlistItem } from "@/types/movie";

const STORAGE_KEY = "cinevault_watchlist_v1";

interface WatchlistContextValue {
  items: WatchlistItem[];
  isHydrated: boolean;
  isInWatchlist: (movieId: number) => boolean;
  toggleWatchlist: (movie: Movie | WatchlistItem) => void;
  removeFromWatchlist: (movieId: number) => void;
  clearWatchlist: () => void;
}

const WatchlistContext = createContext<WatchlistContextValue | null>(null);

function readStoredWatchlist(): WatchlistItem[] {
  if (typeof window === "undefined") return [];
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed)) return [];
    return parsed.filter(
      (item): item is WatchlistItem =>
        Boolean(item) &&
        typeof item.id === "number" &&
        typeof item.title === "string"
    );
  } catch {
    return [];
  }
}

function writeStoredWatchlist(items: WatchlistItem[]): void {
  if (typeof window === "undefined") return;
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
  } catch {
    // Ignore quota or storage restriction errors gracefully
  }
}

export function WatchlistProvider({ children }: { children: ReactNode }) {
  const [items, setItems] = useState<WatchlistItem[]>([]);
  const [isHydrated, setIsHydrated] = useState(false);

  useEffect(() => {
    setItems(readStoredWatchlist());
    setIsHydrated(true);

    const handleStorage = (event: StorageEvent) => {
      if (event.key === STORAGE_KEY) {
        setItems(readStoredWatchlist());
      }
    };

    window.addEventListener("storage", handleStorage);
    return () => window.removeEventListener("storage", handleStorage);
  }, []);

  const idSet = useMemo(() => new Set(items.map((item) => item.id)), [items]);

  const isInWatchlist = useCallback(
    (movieId: number) => idSet.has(movieId),
    [idSet]
  );

  const toggleWatchlist = useCallback((movie: Movie | WatchlistItem) => {
    setItems((prev) => {
      const exists = prev.some((item) => item.id === movie.id);
      const next = exists
        ? prev.filter((item) => item.id !== movie.id)
        : [
            "addedAt" in movie
              ? { ...movie, addedAt: Date.now() }
              : toWatchlistItem(movie),
            ...prev,
          ];
      writeStoredWatchlist(next);
      return next;
    });
  }, []);

  const removeFromWatchlist = useCallback((movieId: number) => {
    setItems((prev) => {
      const next = prev.filter((item) => item.id !== movieId);
      writeStoredWatchlist(next);
      return next;
    });
  }, []);

  const clearWatchlist = useCallback(() => {
    setItems([]);
    writeStoredWatchlist([]);
  }, []);

  const value = useMemo<WatchlistContextValue>(
    () => ({
      items,
      isHydrated,
      isInWatchlist,
      toggleWatchlist,
      removeFromWatchlist,
      clearWatchlist,
    }),
    [
      items,
      isHydrated,
      isInWatchlist,
      toggleWatchlist,
      removeFromWatchlist,
      clearWatchlist,
    ]
  );

  return (
    <WatchlistContext.Provider value={value}>
      {children}
    </WatchlistContext.Provider>
  );
}

export function useWatchlist(): WatchlistContextValue {
  const ctx = useContext(WatchlistContext);
  if (!ctx) {
    throw new Error("useWatchlist must be used within a WatchlistProvider");
  }
  return ctx;
}
