export function MovieCardSkeleton() {
  return (
    <div className="flex flex-col">
      <div className="cinema-skeleton aspect-[2/3] w-full rounded-2xl border border-white/5" />
      <div className="cinema-skeleton mt-3 h-4 w-4/5 rounded-md" />
      <div className="cinema-skeleton mt-1.5 h-3 w-1/3 rounded-md" />
    </div>
  );
}

export function MovieRowSkeleton({ count = 6 }: { count?: number }) {
  return (
    <section className="space-y-4">
      <div className="flex items-center justify-between">
        <div className="cinema-skeleton h-7 w-44 rounded-lg" />
        <div className="cinema-skeleton h-5 w-20 rounded-full" />
      </div>
      <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6">
        {Array.from({ length: count }).map((_, i) => (
          <MovieCardSkeleton key={i} />
        ))}
      </div>
    </section>
  );
}

export function MovieGridSkeleton({ count = 10 }: { count?: number }) {
  return (
    <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5">
      {Array.from({ length: count }).map((_, i) => (
        <MovieCardSkeleton key={i} />
      ))}
    </div>
  );
}

export function HeroBannerSkeleton() {
  return (
    <div className="relative h-[68vh] min-h-[460px] max-h-[680px] w-full overflow-hidden border-b border-white/10 bg-[#0a0c12]">
      <div className="cinema-skeleton absolute inset-0 opacity-60" />
      <div className="relative mx-auto flex h-full max-w-7xl flex-col justify-end px-4 pb-12 sm:px-6 lg:px-8">
        <div className="max-w-2xl space-y-4">
          <div className="cinema-skeleton h-6 w-36 rounded-full" />
          <div className="cinema-skeleton h-12 w-3/4 rounded-xl" />
          <div className="space-y-2">
            <div className="cinema-skeleton h-4 w-full rounded-md" />
            <div className="cinema-skeleton h-4 w-5/6 rounded-md" />
          </div>
          <div className="flex gap-3 pt-2">
            <div className="cinema-skeleton h-12 w-36 rounded-full" />
            <div className="cinema-skeleton h-12 w-40 rounded-full" />
          </div>
        </div>
      </div>
    </div>
  );
}

export function MovieDetailSkeleton() {
  return (
    <div className="pb-16">
      <div className="cinema-skeleton h-[44vh] min-h-[300px] w-full" />
      <div className="mx-auto -mt-36 max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-8 md:grid-cols-[260px_1fr] lg:grid-cols-[300px_1fr]">
          <div className="cinema-skeleton aspect-[2/3] w-52 rounded-2xl border border-white/10 md:w-full" />
          <div className="space-y-4 pt-4 md:pt-20">
            <div className="cinema-skeleton h-10 w-2/3 rounded-xl" />
            <div className="flex flex-wrap gap-2">
              <div className="cinema-skeleton h-7 w-20 rounded-full" />
              <div className="cinema-skeleton h-7 w-24 rounded-full" />
              <div className="cinema-skeleton h-7 w-28 rounded-full" />
            </div>
            <div className="space-y-2 pt-2">
              <div className="cinema-skeleton h-4 w-full rounded-md" />
              <div className="cinema-skeleton h-4 w-11/12 rounded-md" />
              <div className="cinema-skeleton h-4 w-3/4 rounded-md" />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
