import {
  HeroBannerSkeleton,
  MovieRowSkeleton,
} from "@/components/movie/MovieSkeleton";

export default function HomeLoading() {
  return (
    <div className="pb-12">
      <HeroBannerSkeleton />
      <div className="mx-auto max-w-7xl space-y-12 px-4 pt-10 sm:px-6 sm:pt-12 lg:px-8">
        <MovieRowSkeleton />
        <MovieRowSkeleton />
        <MovieRowSkeleton />
      </div>
    </div>
  );
}
