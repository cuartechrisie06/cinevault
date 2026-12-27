import { MovieGridSkeleton } from "@/components/movie/MovieSkeleton";

export default function BrowseLoading() {
  return (
    <div className="mx-auto max-w-7xl space-y-8 px-4 py-10 sm:px-6 lg:px-8">
      <div className="space-y-3">
        <div className="cinema-skeleton h-4 w-32 rounded-md" />
        <div className="cinema-skeleton h-10 w-64 rounded-xl" />
        <div className="cinema-skeleton h-4 w-96 max-w-full rounded-md" />
      </div>

      <div className="cinema-skeleton h-14 w-full rounded-2xl" />

      <div className="flex flex-wrap gap-2">
        {Array.from({ length: 10 }).map((_, i) => (
          <div key={i} className="cinema-skeleton h-9 w-24 rounded-full" />
        ))}
      </div>

      <MovieGridSkeleton count={10} />
    </div>
  );
}
