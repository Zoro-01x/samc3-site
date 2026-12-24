import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { links } from "@/lib/links";

const anchors = [
  { href: "/#work", label: "What gets automated" },
  { href: "/#builds", label: "Proof" },
  { href: "/#method", label: "Method" },
  { href: "/#faq", label: "FAQ" },
];

export function Nav() {
  return (
    <header className="sticky top-0 z-50 border-b border-line bg-paper/90 backdrop-blur-md">
      <div className="mx-auto flex h-16 w-full max-w-6xl items-center justify-between gap-3 px-4 sm:px-6">
        <Link href="/" className="flex items-baseline gap-2" aria-label="Sam — home">
          <span className="font-display text-2xl font-semibold tracking-tight text-ink">
            Sam<span className="text-brass">.</span>
          </span>
          <span className="hidden font-mono text-[11px] uppercase tracking-[0.18em] text-sage sm:inline">
            AI systems · Surat
          </span>
        </Link>

        <nav className="flex items-center gap-1 sm:gap-2">
          <div className="hidden items-center md:flex">
            {anchors.map((a) => (
              <Link
                key={a.href}
                href={a.href}
                className="flex min-h-11 items-center rounded-full px-3 text-sm text-sage transition-colors hover:bg-sand hover:text-ink"
              >
                {a.label}
              </Link>
            ))}
          </div>
          <a
            href={links.whatsapp()}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-11 items-center gap-1.5 rounded-full bg-forest px-4 text-sm font-semibold text-paper transition-colors hover:bg-forest-deep"
          >
            Start on WhatsApp
            <ArrowUpRight className="h-4 w-4" aria-hidden />
          </a>
        </nav>
      </div>
    </header>
  );
}
