import { KeyRound, Terminal } from "lucide-react";

interface ApiKeyNoticeProps {
  title?: string;
  description?: string;
}

export function ApiKeyNotice({
  title = "TMDB API Key Required",
  description = "Add your server-side TMDB API key to .env.local to load live trending, top-rated, upcoming movies, cast, and trailers.",
}: ApiKeyNoticeProps) {
  return (
    <div className="mx-auto my-12 max-w-2xl rounded-3xl border border-amber-400/25 bg-[#0f1219]/90 p-6 shadow-2xl shadow-black/50 backdrop-blur-md sm:p-8">
      <div className="flex items-start gap-4">
        <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-amber-400/15 text-amber-400 ring-1 ring-amber-400/30">
          <KeyRound className="h-6 w-6" />
        </div>
        <div className="space-y-2">
          <h2 className="font-display text-xl font-bold text-white">{title}</h2>
          <p className="text-sm leading-relaxed text-zinc-400">{description}</p>
        </div>
      </div>

      <div className="mt-6 space-y-3 rounded-2xl border border-white/10 bg-[#07080c] p-4 font-mono text-xs text-zinc-300">
        <div className="flex items-center gap-2 text-amber-400">
          <Terminal className="h-3.5 w-3.5" />
          <span>Quick Setup</span>
        </div>
        <ol className="list-inside list-decimal space-y-1.5 text-zinc-400">
          <li>
            Copy <code className="text-zinc-200">.env.example</code> to{" "}
            <code className="text-zinc-200">.env.local</code> in the project
            root.
          </li>
          <li>
            Set <code className="text-amber-300">TMDB_API_KEY</code> to your
            TMDB v3 API key or v4 Read Access Token.
          </li>
          <li>Restart the Next.js development server.</li>
        </ol>
      </div>
    </div>
  );
}
