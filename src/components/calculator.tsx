"use client";

import { useState } from "react";
import { ArrowRight } from "lucide-react";
import { links } from "@/lib/links";

export function Calculator() {
  const [hours, setHours] = useState(12);
  const [people, setPeople] = useState(3);
  const yearly = hours * 52;
  const perPersonYear = people > 0 ? Math.round(yearly / people) : 0;

  return (
    <div className="grid gap-10 lg:grid-cols-2">
      <div>
        <label htmlFor="calc-hours" className="flex items-baseline justify-between">
          <span className="text-base font-medium text-ink">
            Hours/week your team spends on repeat work
          </span>
          <span className="font-mono text-lg text-forest">{hours}h</span>
        </label>
        <input
          id="calc-hours"
          type="range"
          min={1}
          max={80}
          value={hours}
          onChange={(e) => setHours(Number(e.target.value))}
          aria-label="Repetitive hours per week"
        />
        <p className="text-sm text-sage">
          Replies, follow-ups, data entry, reports, rate lists — the stuff done
          the same way every day.
        </p>

        <label htmlFor="calc-people" className="mt-8 flex items-baseline justify-between">
          <span className="text-base font-medium text-ink">People doing that work</span>
          <span className="font-mono text-lg text-forest">{people}</span>
        </label>
        <input
          id="calc-people"
          type="range"
          min={1}
          max={15}
          value={people}
          onChange={(e) => setPeople(Number(e.target.value))}
          aria-label="Number of people doing repetitive work"
        />
      </div>

      <div className="rounded-2xl bg-forest-deep p-8 text-paper">
        <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-paper/60">
          Your rough math
        </p>
        <p className="mt-4 font-display text-5xl font-medium leading-none sm:text-6xl">
          {yearly.toLocaleString("en-IN")}
          <span className="ml-2 text-2xl text-paper/70">hrs / year</span>
        </p>
        <p className="mt-4 text-base leading-relaxed text-paper/80">
          That&apos;s about{" "}
          <strong className="font-semibold text-paper">
            {perPersonYear.toLocaleString("en-IN")} hours each, every year
          </strong>{" "}
          — time that could be selling, following up, or building the business.
        </p>
        <a
          href={links.whatsappCalc(hours, people)}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-6 inline-flex min-h-12 items-center gap-2 rounded-full bg-paper px-6 text-sm font-semibold text-forest-deep transition-colors hover:bg-sand"
        >
          Automate the biggest chunk first
          <ArrowRight className="h-4 w-4" aria-hidden />
        </a>
        <p className="mt-4 text-xs leading-relaxed text-paper/55">
          Rough math with your numbers — no sales pitch baked in. On the free
          15-minute call we find the one task worth automating first, or I tell
          you honestly if there isn&apos;t one.
        </p>
      </div>
    </div>
  );
}
