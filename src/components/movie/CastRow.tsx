import Image from "next/image";
import { User } from "lucide-react";
import { getProfileUrl } from "@/lib/tmdb-images";
import type { CastMember } from "@/types/movie";

interface CastRowProps {
  cast: CastMember[];
}

export function CastRow({ cast }: CastRowProps) {
  const topCast = cast.slice(0, 12);
  if (topCast.length === 0) return null;

  return (
    <section className="space-y-5">
      <div className="flex items-center gap-3">
        <span className="h-7 w-1 rounded-full bg-gradient-to-b from-amber-400 to-amber-600" />
        <h2 className="font-display text-xl font-bold text-white sm:text-2xl">
          Top Cast
        </h2>
      </div>

      <div className="no-scrollbar -mx-4 flex snap-x snap-mandatory gap-4 overflow-x-auto px-4 pb-2 sm:-mx-6 sm:px-6 lg:mx-0 lg:grid lg:grid-cols-6 lg:overflow-visible lg:px-0">
        {topCast.map((person) => {
          const profileUrl = getProfileUrl(person.profile_path, "w185");
          return (
            <div
              key={`${person.id}-${person.character}`}
              className="group w-[138px] shrink-0 snap-start overflow-hidden rounded-2xl border border-white/10 bg-[#0f1219] transition-colors hover:border-white/20 lg:w-auto"
            >
              <div className="relative aspect-[3/4] w-full overflow-hidden bg-[#151925]">
                {profileUrl ? (
                  <Image
                    src={profileUrl}
                    alt={person.name}
                    fill
                    sizes="(max-width: 1024px) 140px, 180px"
                    className="object-cover object-top transition-transform duration-500 group-hover:scale-105"
                  />
                ) : (
                  <div className="flex h-full w-full items-center justify-center text-zinc-600">
                    <User className="h-10 w-10" />
                  </div>
                )}
              </div>
              <div className="p-3">
                <p className="line-clamp-1 font-display text-sm font-semibold text-white">
                  {person.name}
                </p>
                <p className="mt-0.5 line-clamp-1 text-xs text-zinc-400">
                  {person.character || "Cast"}
                </p>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}
