import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { links } from "@/lib/links";

export function Footer() {
  return (
    <footer className="bg-forest-deep text-paper">
      <div className="mx-auto w-full max-w-6xl px-4 py-14 sm:px-6">
        <div className="flex flex-col gap-10 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="font-display text-4xl font-medium leading-tight sm:text-5xl">
              Tell me the task.
            </p>
            <p className="mt-2 max-w-md text-base text-paper/70">
              I&apos;ll tell you honestly — on a free 15-minute call — if software
              can kill it, and what it would take.
            </p>
            <a
              href={links.whatsapp()}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-6 inline-flex min-h-12 items-center gap-2 rounded-full bg-paper px-6 text-sm font-semibold text-forest-deep transition-colors hover:bg-sand"
            >
              Message me on WhatsApp
              <ArrowUpRight className="h-4 w-4" aria-hidden />
            </a>
          </div>

          <div className="grid grid-cols-2 gap-x-12 gap-y-3 text-sm">
            <p className="col-span-2 font-mono text-[11px] uppercase tracking-[0.18em] text-paper/50">
              Surat, Gujarat · Mon–Sat 10am–9pm IST
            </p>
            <Link href="/#work" className="text-paper/80 hover:text-paper">What gets automated</Link>
            <Link href="/#builds" className="text-paper/80 hover:text-paper">Proof</Link>
            <Link href="/#method" className="text-paper/80 hover:text-paper">Method</Link>
            <Link href="/#faq" className="text-paper/80 hover:text-paper">FAQ</Link>
            <a href={links.github} target="_blank" rel="noopener noreferrer" className="text-paper/80 hover:text-paper">
              GitHub ↗
            </a>
            <a href={links.instagram} target="_blank" rel="noopener noreferrer" className="text-paper/80 hover:text-paper">
              Instagram ↗
            </a>
          </div>
        </div>

        <div className="mt-12 flex flex-wrap items-center justify-between gap-3 border-t border-paper/15 pt-6 font-mono text-[11px] uppercase tracking-[0.18em] text-paper/50">
          <span>© 2026 Sam — AI systems, Surat</span>
          <span>Every claim on this page links to public proof</span>
        </div>
      </div>
    </footer>
  );
}
