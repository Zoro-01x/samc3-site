import { ArrowUpRight } from "lucide-react";
import type { CommitEntry } from "@/lib/github";
import { links } from "@/lib/links";

function fmtDate(iso: string) {
  const d = new Date(iso);
  return d.toLocaleDateString("en-IN", { day: "numeric", month: "short", year: "numeric" });
}

export function BuildLog({ commits }: { commits: CommitEntry[] }) {
  return (
    <div>
      <div className="flex flex-wrap items-baseline justify-between gap-3">
        <h3 className="font-display text-2xl font-medium text-ink">
          This site&apos;s build log, live
        </h3>
        <a
          href="https://github.com/Zoro-01x/samc3-site/commits/master"
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex min-h-11 items-center gap-1 text-sm font-medium text-forest hover:underline"
        >
          Every commit on GitHub
          <ArrowUpRight className="h-4 w-4" aria-hidden />
        </a>
      </div>

      {commits.length > 0 ? (
        <ol className="mt-6 divide-y divide-line border-y border-line">
          {commits.map((c) => (
            <li key={c.sha} className="flex flex-wrap items-baseline gap-x-4 gap-y-1 py-3">
              <span className="w-28 shrink-0 font-mono text-xs text-sage">{fmtDate(c.date)}</span>
              <a
                href={c.url}
                target="_blank"
                rel="noopener noreferrer"
                className="min-w-0 flex-1 text-[15px] text-ink hover:text-forest hover:underline"
              >
                {c.message}
              </a>
              <span className="font-mono text-xs text-sage">{c.sha}</span>
            </li>
          ))}
        </ol>
      ) : (
        <p className="mt-6 border-y border-line py-4 text-sm text-sage">
          The live feed is resting —{" "}
          <a href={links.github} target="_blank" rel="noopener noreferrer" className="text-forest underline">
            see the commits on GitHub
          </a>
          .
        </p>
      )}
    </div>
  );
}
