import Link from "next/link";
import { ArrowDown, ArrowRight, ArrowUpRight, Check, Instagram, MessageCircle } from "lucide-react";
import { Reveal } from "@/components/reveal";
import { Calculator } from "@/components/calculator";
import { BuildLog } from "@/components/build-log";
import { fetchRecentCommits } from "@/lib/github";
import { links } from "@/lib/links";

const dayRows = [
  { time: "07:42", text: "Overnight WhatsApp enquiry answered, call booked" },
  { time: "09:05", text: "Today\u2019s rate list prepared from your sheet" },
  { time: "11:30", text: "Stock warning flags an item running low \u2014 before the godown runs dry" },
  { time: "15:20", text: "Tomorrow\u2019s production summary drafted from today\u2019s entries" },
  { time: "18:40", text: "Payment follow-up drafted for your approval \u2014 you tap send" },
];

const services = [
  {
    n: "01",
    title: "A website that answers back",
    body: "Visitors enquire at midnight. Your site captures it, replies on WhatsApp and books the call \u2014 so nobody waits until morning to hear back from you.",
    first: "First build: enquiry \u2192 WhatsApp, live in days",
  },
  {
    n: "02",
    title: "Your Excel, on one screen",
    body: "Stock, rates, orders, attendance \u2014 the registers your team re-types every day become one fast screen everyone works from. Enter once; it flows everywhere.",
    first: "First build: your one most-typed register",
  },
  {
    n: "03",
    title: "Answers from your own records",
    body: "Years of chats, price lists and notes become a tool that drafts replies, reports and summaries \u2014 from your data, in your words, approved by you before anything sends.",
    first: "First build: one report or auto-reply",
  },
];

const systems = [
  {
    name: "Governance Kernel",
    repo: "software-development-governor",
    problem: "AI that remembers the rules, plans, and proves its work \u2014 across OpenAI, Anthropic and Gemini.",
    proof: "144 module tests \u00b7 99.86% pass rate \u00b7 6 frozen laws",
    url: "https://github.com/Zoro-01x/software-development-governor",
  },
  {
    name: "Supervisor",
    repo: "opencode-supervisor",
    problem: "An AI gatekeeper: every action passes gate \u2192 contract \u2192 verify \u2192 review before it can ship.",
    proof: "Production TypeScript \u00b7 input-gate pattern",
    url: "https://github.com/Zoro-01x/opencode-supervisor",
  },
  {
    name: "Orvyn v2",
    repo: "Orvyn-v2",
    problem: "An orchestrator that picks the right AI model for each task \u2014 agents are replaceable backends.",
    proof: "Replaceable-agent architecture, documented in public",
    url: "https://github.com/Zoro-01x/Orvyn-v2",
  },
  {
    name: "This site",
    repo: "samc3-site",
    problem: "Proof without a sales pitch: redesigned from scratch, logged commit by commit below.",
    proof: "You are looking at it \u00b7 meta-proof, live",
    url: "https://github.com/Zoro-01x/samc3-site",
  },
];

const microBuilds = [
  { name: "System Map \u2014 clickable architecture tree", time: "1h 40m" },
  { name: "Commit Feed \u2014 live GitHub build log", time: "45m" },
  { name: "System Card grid \u2014 four-repo proof wall", time: "1h 10m" },
];

const rules = [
  {
    n: "I",
    title: "Pin the context first",
    body: "Architecture, decisions and flow are written down and versioned before any code. Misunderstood context is the hidden tax on every project \u2014 we pay it once, in writing, yours to keep.",
    chip: "ARCHITECTURE.md + DECISIONS.md + FLOW.md",
  },
  {
    n: "II",
    title: "Read every diff, twice",
    body: "Nothing ships blind. Each change is reviewed against the decision log. If a diff contradicts a written decision, the diff is wrong \u2014 or we update both, together, on purpose.",
    chip: "diff vs. DECISIONS.md \u2014 every time",
  },
  {
    n: "III",
    title: "One task, one change",
    body: "Small, atomic, reviewable steps. One request = one scope = one merge. That is what makes rollbacks instant and surprises rare. It\u2019s boring. It ships.",
    chip: "request \u2192 plan \u2192 one diff \u2192 verify",
  },
  {
    n: "IV",
    title: "Always a way back",
    body: "Every change ships with its exit. If a build can\u2019t be undone in under a minute, it wasn\u2019t designed right. Software you can\u2019t roll back is software you can\u2019t trust.",
    chip: "rollback < 60 seconds, by design",
  },
];

const steps = [
  {
    n: "1",
    title: "You message me",
    time: "2 minutes for you",
    body: "One line on WhatsApp or Instagram about your business is enough. The message is pre-written \u2014 just finish the sentence.",
  },
  {
    n: "2",
    title: "I reply within 6 working hours",
    time: "same day",
    body: "I ask 2\u20133 short questions about what you\u2019re doing manually today.",
  },
  {
    n: "3",
    title: "A 15-minute WhatsApp call",
    time: "15 minutes",
    body: "No deck, no pitch. I listen to the work, then tell you honestly whether software can kill it.",
  },
  {
    n: "4",
    title: "A one-page scope in 48 hours",
    time: "48 hours",
    body: "One page: what I\u2019d build, rough cost, rough timeline. No commitment \u2014 decide after you\u2019ve read it.",
  },
];

const faqs = [
  {
    q: "How do payments work?",
    a: "In INR \u2014 UPI, bank transfer (NEFT/RTGS), or cash. Larger projects are split into three milestones: 30% to start, 40% at the working demo, 30% on go-live. You never pay for the last part before it works.",
  },
  {
    q: "I just need a website, not AI. Is that okay?",
    a: "Completely. About a third of my work is plain business websites with no AI at all. And if you\u2019re not sure you need AI, that\u2019s exactly what the free first call is for \u2014 I\u2019ll tell you honestly.",
  },
  {
    q: "Are you only for Surat businesses?",
    a: "Most of my clients are in Surat and South Gujarat, because that\u2019s where I am. I work with businesses anywhere in India over WhatsApp, and a few clients abroad over Google Meet.",
  },
  {
    q: "Is my business too small for this?",
    a: "Probably not \u2014 and the first conversation is free either way. If you\u2019re a one-person textile shop, I\u2019ll give you one thing you can fix this week, or tell you straight that I can\u2019t help and point you to someone who can.",
  },
];

function Eyebrow({ children }: { children: React.ReactNode }) {
  return (
    <p className="font-mono text-[11px] font-medium uppercase tracking-[0.22em] text-brass">
      {children}
    </p>
  );
}

export default async function HomePage() {
  const commits = await fetchRecentCommits();

  return (
    <>
      {/* ——— Hero ——— */}
      <section className="border-b border-line">
        <div className="mx-auto grid w-full max-w-6xl gap-12 px-4 pb-16 pt-14 sm:px-6 sm:pt-20 lg:grid-cols-12 lg:gap-8">
          <div className="lg:col-span-7">
            <Reveal>
              <Eyebrow>For textile · diamond · manufacturing — Surat</Eyebrow>
              <h1 className="mt-5 font-display text-5xl font-medium leading-[1.04] tracking-tight text-ink sm:text-6xl lg:text-7xl">
                The work you repeat every day now{" "}
                <em className="font-light italic text-forest">runs itself.</em>
              </h1>
              <p className="mt-6 max-w-xl text-lg leading-relaxed text-sage">
                I&apos;m Sam, in Surat. I build small, custom software for
                businesses that make real things — WhatsApp replies, order
                follow-ups, stock &amp; rate tools, and reports built from your
                Excel, chats and notes.
              </p>
              <div className="mt-8 flex flex-wrap items-center gap-3">
                <a
                  href="#contact"
                  className="inline-flex min-h-12 items-center gap-2 rounded-full bg-forest px-6 text-base font-semibold text-paper transition-colors hover:bg-forest-deep"
                >
                  Describe your manual work
                  <ArrowRight className="h-4 w-4" aria-hidden />
                </a>
                <a
                  href="#builds"
                  className="inline-flex min-h-12 items-center gap-2 rounded-full border border-ink/20 px-6 text-base font-medium text-ink transition-colors hover:border-forest hover:text-forest"
                >
                  See the proof first
                  <ArrowDown className="h-4 w-4" aria-hidden />
                </a>
              </div>
              <ul className="mt-8 flex flex-col gap-2 text-sm text-sage sm:flex-row sm:flex-wrap sm:gap-x-6">
                {["Free 15-minute first call", "Reply within 6 working hours", "One-page scope in 48 hours"].map(
                  (t) => (
                    <li key={t} className="flex items-center gap-1.5">
                      <Check className="h-4 w-4 shrink-0 text-forest" aria-hidden />
                      {t}
                    </li>
                  )
                )}
              </ul>
            </Reveal>
          </div>

          <div className="lg:col-span-5">
            <Reveal delay={120}>
              <div className="rounded-2xl border border-line bg-cream p-6 shadow-[0_24px_48px_-24px_rgba(22,33,27,0.25)]">
                <div className="flex items-baseline justify-between gap-3">
                  <h2 className="font-display text-xl font-medium text-ink">
                    A working day, automated
                  </h2>
                  <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-sage">
                    Sample day · illustrative
                  </span>
                </div>
                <ol className="mt-5 space-y-4">
                  {dayRows.map((r) => (
                    <li key={r.time} className="flex gap-4">
                      <span className="w-12 shrink-0 font-mono text-sm text-brass">{r.time}</span>
                      <span className="text-[15px] leading-snug text-ink/85">{r.text}</span>
                    </li>
                  ))}
                </ol>
                <p className="mt-5 border-t border-line pt-4 text-sm text-sage">
                  Anything customer-facing goes out only after{" "}
                  <span className="font-medium text-ink">you approve it.</span>
                </p>
              </div>
            </Reveal>
          </div>
        </div>

        <div className="border-t border-line bg-sand/60">
          <div className="mx-auto flex w-full max-w-6xl flex-wrap items-center gap-x-8 gap-y-2 px-4 py-3.5 font-mono text-[11px] uppercase tracking-[0.18em] text-sage sm:px-6">
            <span>16 public repositories</span>
            <span aria-hidden className="text-brass">✳</span>
            <span>4 systems, documented in public</span>
            <span aria-hidden className="text-brass">✳</span>
            <span>Every build logged, commit by commit</span>
          </div>
        </div>
      </section>

      {/* ——— Services ——— */}
      <section id="work" className="scroll-mt-20">
        <div className="mx-auto w-full max-w-6xl px-4 py-20 sm:px-6">
          <Reveal>
            <Eyebrow>What gets automated</Eyebrow>
            <h2 className="mt-4 max-w-2xl font-display text-4xl font-medium leading-tight tracking-tight text-ink sm:text-5xl">
              Three kinds of relief, most businesses need this year
            </h2>
          </Reveal>

          <div className="mt-12 border-t border-line">
            {services.map((s, i) => (
              <Reveal key={s.n} delay={i * 80}>
                <article className="group grid gap-4 border-b border-line py-8 transition-colors hover:bg-cream sm:grid-cols-12 sm:gap-6 sm:px-4">
                  <div className="sm:col-span-1">
                    <span className="font-display text-3xl font-light italic text-brass">{s.n}</span>
                  </div>
                  <div className="sm:col-span-7">
                    <h3 className="font-display text-2xl font-medium tracking-tight text-ink sm:text-3xl">
                      {s.title}
                    </h3>
                    <p className="mt-3 max-w-xl leading-relaxed text-sage">{s.body}</p>
                    <p className="mt-4 inline-block rounded-full bg-sand px-3.5 py-1.5 font-mono text-[11px] uppercase tracking-[0.14em] text-forest">
                      {s.first}
                    </p>
                  </div>
                  <div className="flex items-start sm:col-span-4 sm:justify-end">
                    <a
                      href={links.whatsappService(s.title)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex min-h-11 items-center gap-2 rounded-full border border-forest px-5 text-sm font-semibold text-forest transition-colors hover:bg-forest hover:text-paper"
                    >
                      <MessageCircle className="h-4 w-4" aria-hidden />
                      Start with this
                      <ArrowUpRight className="h-4 w-4" aria-hidden />
                    </a>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ——— Calculator ——— */}
      <section id="cost" className="scroll-mt-20 border-y border-line bg-cream">
        <div className="mx-auto w-full max-w-6xl px-4 py-20 sm:px-6">
          <Reveal>
            <Eyebrow>The honest math</Eyebrow>
            <h2 className="mt-4 font-display text-4xl font-medium leading-tight tracking-tight text-ink sm:text-5xl">
              What is repeat work costing you?
            </h2>
            <p className="mt-4 max-w-xl leading-relaxed text-sage">
              Move the sliders to your real week. This is the time most owners
              feel but never count.
            </p>
          </Reveal>
          <Reveal delay={100}>
            <div className="mt-10">
              <Calculator />
            </div>
          </Reveal>
        </div>
      </section>

      {/* ——— Builds / proof ——— */}
      <section id="builds" className="scroll-mt-20">
        <div className="mx-auto w-full max-w-6xl px-4 py-20 sm:px-6">
          <Reveal>
            <Eyebrow>Proof, not promises</Eyebrow>
            <h2 className="mt-4 max-w-2xl font-display text-4xl font-medium leading-tight tracking-tight text-ink sm:text-5xl">
              Built in public. Inspect it yourself.
            </h2>
          </Reveal>

          <div className="mt-12 grid gap-px overflow-hidden rounded-2xl border border-line bg-line md:grid-cols-2">
            {systems.map((s, i) => (
              <Reveal key={s.repo} delay={i * 70} className="h-full">
                <a
                  href={s.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex h-full flex-col bg-cream p-7 transition-colors hover:bg-paper"
                >
                  <div className="flex items-baseline justify-between gap-3">
                    <h3 className="font-display text-2xl font-medium tracking-tight text-ink">
                      {s.name}
                    </h3>
                    <ArrowUpRight
                      className="h-5 w-5 shrink-0 text-sage transition-colors group-hover:text-forest"
                      aria-hidden
                    />
                  </div>
                  <p className="mt-1 font-mono text-xs text-sage">{s.repo}</p>
                  <p className="mt-4 flex-1 leading-relaxed text-ink/80">{s.problem}</p>
                  <p className="mt-5 border-t border-line pt-4 font-mono text-xs uppercase tracking-[0.12em] text-forest">
                    {s.proof}
                  </p>
                </a>
              </Reveal>
            ))}
          </div>

          <Reveal delay={80}>
            <div className="mt-8 flex flex-wrap gap-2.5">
              <span className="font-mono text-[11px] uppercase tracking-[0.18em] text-sage py-2">
                Recent micro-builds:
              </span>
              {microBuilds.map((m) => (
                <span
                  key={m.name}
                  className="rounded-full border border-line bg-cream px-3.5 py-2 text-sm text-ink/80"
                >
                  {m.name}{" "}
                  <span className="font-mono text-xs text-brass">· {m.time}</span>
                </span>
              ))}
            </div>
          </Reveal>

          <Reveal delay={100}>
            <div className="mt-14">
              <BuildLog commits={commits} />
            </div>
          </Reveal>
        </div>
      </section>

      {/* ——— Method ——— */}
      <section id="method" className="scroll-mt-20 border-y border-line bg-forest-deep text-paper">
        <div className="mx-auto w-full max-w-6xl px-4 py-20 sm:px-6">
          <Reveal>
            <Eyebrow>No black boxes</Eyebrow>
            <h2 className="mt-4 font-display text-4xl font-medium leading-tight tracking-tight sm:text-5xl">
              Four rules on every build
            </h2>
          </Reveal>

          <div className="mt-12 grid gap-px overflow-hidden rounded-2xl bg-paper/15 sm:grid-cols-2">
            {rules.map((r, i) => (
              <Reveal key={r.n} delay={i * 70} className="h-full">
                <div className="flex h-full flex-col bg-forest-deep p-7">
                  <span className="font-display text-2xl font-light italic text-brass">{r.n}</span>
                  <h3 className="mt-3 font-display text-2xl font-medium tracking-tight">{r.title}</h3>
                  <p className="mt-3 flex-1 leading-relaxed text-paper/75">{r.body}</p>
                  <p className="mt-5 inline-block self-start rounded-md bg-paper/10 px-3 py-2 font-mono text-xs text-paper/85">
                    {r.chip}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ——— FAQ + Contact ——— */}
      <section id="contact" className="scroll-mt-20">
        <div className="mx-auto w-full max-w-6xl px-4 py-20 sm:px-6">
          <div className="grid gap-14 lg:grid-cols-12">
            <div className="lg:col-span-6">
              <Reveal>
                <Eyebrow>Start here</Eyebrow>
                <h2 className="mt-4 font-display text-4xl font-medium leading-tight tracking-tight text-ink sm:text-5xl">
                  One message is enough
                </h2>
                <p className="mt-4 leading-relaxed text-sage">
                  Tell me what your business is doing manually right now — Excel,
                  WhatsApp forwards, paper, a website that doesn&apos;t sell. I&apos;ll
                  tell you if it can run itself.
                </p>
              </Reveal>

              <ol className="mt-10 space-y-0">
                {steps.map((s, i) => (
                  <Reveal key={s.n} delay={i * 70}>
                    <li className="flex gap-5 border-t border-line py-5 last:border-b">
                      <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-forest font-mono text-sm font-medium text-forest">
                        {s.n}
                      </span>
                      <div>
                        <div className="flex flex-wrap items-baseline gap-x-3">
                          <h3 className="font-semibold text-ink">{s.title}</h3>
                          <span className="font-mono text-[11px] uppercase tracking-[0.14em] text-brass">
                            {s.time}
                          </span>
                        </div>
                        <p className="mt-1.5 text-[15px] leading-relaxed text-sage">{s.body}</p>
                      </div>
                    </li>
                  </Reveal>
                ))}
              </ol>
            </div>

            <div className="lg:col-span-6">
              <Reveal delay={100}>
                <div className="space-y-4">
                  <a
                    href={links.whatsapp()}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group block rounded-2xl bg-forest p-7 text-paper transition-colors hover:bg-forest-deep"
                  >
                    <span className="flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.18em] text-paper/70">
                      <MessageCircle className="h-4 w-4" aria-hidden /> WhatsApp · fastest reply
                    </span>
                    <span className="mt-3 flex items-center justify-between gap-3">
                      <span className="font-display text-2xl font-medium">Message me on WhatsApp</span>
                      <ArrowUpRight className="h-6 w-6 shrink-0 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" aria-hidden />
                    </span>
                    <span className="mt-2 block text-[15px] text-paper/75">
                      The message is pre-written — finish the sentence about your
                      manual work and hit send.
                    </span>
                  </a>

                  <a
                    href={links.instagram}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group block rounded-2xl border border-line bg-cream p-7 transition-colors hover:border-forest"
                  >
                    <span className="flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.18em] text-sage">
                      <Instagram className="h-4 w-4" aria-hidden /> Instagram DM
                    </span>
                    <span className="mt-3 flex items-center justify-between gap-3">
                      <span className="font-display text-2xl font-medium text-ink">@x0__sam__0x</span>
                      <ArrowUpRight className="h-6 w-6 shrink-0 text-sage transition-colors group-hover:text-forest" aria-hidden />
                    </span>
                    <span className="mt-2 block text-[15px] text-sage">
                      Prefer chatting here? Same pre-written opener, straight to my DMs.
                    </span>
                  </a>

                  <p className="px-1 pt-1 text-sm text-sage">
                    Mon–Sat, 10am–9pm IST · Replies within 6 working hours ·
                    Overnight messages answered by noon next day.
                  </p>
                </div>
              </Reveal>

              <div id="faq" className="mt-12 scroll-mt-24">
                <Reveal>
                  <h3 className="font-display text-2xl font-medium text-ink">
                    Asked before you ask
                  </h3>
                </Reveal>
                <div className="mt-5 space-y-3">
                  {faqs.map((f, i) => (
                    <Reveal key={f.q} delay={i * 60}>
                      <details className="group rounded-xl border border-line bg-cream open:bg-paper">
                        <summary className="flex min-h-12 cursor-pointer items-center justify-between gap-4 px-5 py-4 font-medium text-ink marker:hidden">
                          {f.q}
                          <span aria-hidden className="font-display text-xl text-brass transition-transform group-open:rotate-45">
                            +
                          </span>
                        </summary>
                        <p className="px-5 pb-5 leading-relaxed text-sage">{f.a}</p>
                      </details>
                    </Reveal>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ——— Peak-end close ——— */}
      <section className="border-t border-line">
        <div className="mx-auto w-full max-w-6xl px-4 py-20 text-center sm:px-6">
          <Reveal>
            <p className="mx-auto max-w-3xl font-display text-4xl font-medium leading-tight tracking-tight text-ink sm:text-5xl">
              The manual work you did today{" "}
              <em className="font-light italic text-forest">shouldn&apos;t exist</em> next
              month.
            </p>
            <p className="mt-5 text-sage">
              Send one sentence about it. Worst case, you get a useful idea for free.
            </p>
            <Link
              href="#contact"
              className="mt-8 inline-flex min-h-12 items-center gap-2 rounded-full bg-forest px-7 text-base font-semibold text-paper transition-colors hover:bg-forest-deep"
            >
              Start with one sentence
              <ArrowUpRight className="h-4 w-4" aria-hidden />
            </Link>
          </Reveal>
        </div>
      </section>
    </>
  );
}
