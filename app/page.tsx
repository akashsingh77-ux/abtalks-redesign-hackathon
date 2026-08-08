import Link from "next/link";
import {
  ArrowRight,
  Github,
  Linkedin,
  GitCommitHorizontal,
  Compass,
  Hammer,
  Radar,
  Menu,
} from "lucide-react";
import Logo from "@/components/Logo";
import ThemeToggle from "@/components/ThemeToggle";

const stats = [
  { value: "60", label: "Projects shipped, not just started" },
  { value: "1,200+", label: "Students building in public" },
  { value: "100%", label: "Public code — no private submissions" },
];

const steps = [
  {
    n: "01",
    title: "Choose your track",
    body: "Frontend, backend, full stack, AI/ML, data science, or competitive programming.",
    icon: Compass,
  },
  {
    n: "02",
    title: "Build every day",
    body: "One focused project a day. Small scope, real code, no filler.",
    icon: Hammer,
  },
  {
    n: "03",
    title: "Submit your proof",
    body: "A GitHub commit and a LinkedIn post — the two things recruiters actually check.",
    icon: GitCommitHorizontal,
  },
  {
    n: "04",
    title: "Build your public streak",
    body: "60 days of visible, verifiable work sitting on your profile.",
    icon: Radar,
  },
];

const tracks = [
  { name: "Frontend Development", desc: "UI, layout, interaction" },
  { name: "Backend Development", desc: "APIs, databases, auth" },
  { name: "Full Stack", desc: "End-to-end product builds" },
  { name: "AI / ML", desc: "Models, pipelines, inference" },
  { name: "Data Science", desc: "Analysis, viz, notebooks" },
  { name: "Competitive Programming", desc: "DSA, contests, speed" },
];

const journey = [
  { day: "Day 01", label: "First commit" },
  { day: "Day 15", label: "First deployed project" },
  { day: "Day 30", label: "30 public builds" },
  { day: "Day 45", label: "Strong project portfolio" },
  { day: "Day 60", label: "60 days of proof" },
];

// Mock 21-day preview grid — dot states only, purely illustrative.
const weekPreview = [
  [1, 1, 1, 1, 1, 1, 1],
  [1, 1, 1, 0, 1, 1, 1],
  [1, 1, 1, 1, 1, 1, 1],
];

export default function LandingPage() {
  return (
    <main className="mx-auto flex min-h-screen max-w-md flex-col px-5 pb-16">
      {/* Header */}
      <header className="flex items-center justify-between py-5">
        <Logo />
        <div className="flex items-center gap-2">
          <ThemeToggle />
          <button
            className="focus-ring tap-target rounded-lg px-2 text-muted"
            aria-label="Open menu"
          >
            <Menu size={22} />
          </button>
        </div>
      </header>

      {/* Hero */}
      <section className="pt-6">
        <h1 className="text-[40px] font-bold leading-[1.05] tracking-tight text-foreground">
          60 days.
          <br />
          60 builds.
          <br />
          <span className="text-accent">One version</span>
          <br />
          of you.
        </h1>
        <p className="mt-5 text-[15px] leading-relaxed text-muted">
          Build something every day. Commit your work. Share your progress.
          Build proof that recruiters can see.
        </p>

        <div className="mt-7 flex flex-col gap-3">
          <Link
            href="/dashboard"
            className="focus-ring tap-target group flex items-center justify-center gap-2 rounded-xl bg-accent px-5 py-3.5 text-[15px] font-semibold text-accent-foreground transition-transform active:scale-[0.98]"
          >
            Start the 60-Day Challenge
            <ArrowRight size={18} className="transition-transform group-hover:translate-x-0.5" />
          </Link>
          <a
            href="#how-it-works"
            className="focus-ring tap-target rounded-xl border border-border px-5 py-3.5 text-center text-[15px] font-medium text-foreground"
          >
            See how it works
          </a>
        </div>
      </section>

      {/* Trust stats */}
      <section className="mt-10 rounded-2xl border border-border bg-surface p-5">
        <p className="mb-4 text-[11px] font-semibold uppercase tracking-wider text-muted">
          Since launch · illustrative figures
        </p>
        <div className="grid grid-cols-3 gap-3">
          {stats.map((s) => (
            <div key={s.label}>
              <div className="text-2xl font-bold text-foreground">{s.value}</div>
              <div className="mt-1 text-[11px] leading-snug text-muted">{s.label}</div>
            </div>
          ))}
        </div>
      </section>

      {/* How it works */}
      <section id="how-it-works" className="mt-12 scroll-mt-6">
        <h2 className="text-xs font-semibold uppercase tracking-wider text-muted">
          How it works
        </h2>
        <div className="mt-4 flex flex-col gap-3">
          {steps.map((step) => (
            <div key={step.n} className="card flex gap-4 p-4">
              <div className="flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-lg bg-surface-muted text-accent">
                <step.icon size={18} />
              </div>
              <div>
                <div className="flex items-baseline gap-2">
                  <span className="text-xs font-semibold text-muted">{step.n}</span>
                  <h3 className="text-[15px] font-semibold text-foreground">{step.title}</h3>
                </div>
                <p className="mt-1 text-[13px] leading-relaxed text-muted">{step.body}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Tracks */}
      <section className="mt-12">
        <h2 className="text-xs font-semibold uppercase tracking-wider text-muted">
          Challenge tracks
        </h2>
        <div className="no-scrollbar mt-4 -mx-5 flex gap-3 overflow-x-auto px-5 pb-1">
          {tracks.map((t) => (
            <div
              key={t.name}
              className="card w-[168px] flex-shrink-0 p-4"
            >
              <div className="text-[14px] font-semibold leading-snug text-foreground">
                {t.name}
              </div>
              <div className="mt-1.5 text-[12px] text-muted">{t.desc}</div>
            </div>
          ))}
        </div>
      </section>

      {/* Proof of work */}
      <section className="mt-12 card p-5">
        <h2 className="text-xs font-semibold uppercase tracking-wider text-muted">
          Proof of work
        </h2>
        <p className="mt-2 text-[13px] leading-relaxed text-muted">
          You don&apos;t just say you learned something. You prove it — publicly, every day.
        </p>
        <div className="mt-5 flex flex-col items-center gap-2">
          <div className="tap-target w-full rounded-lg bg-surface-muted px-4 text-center text-[13px] font-medium text-foreground">
            Build
          </div>
          <div className="h-4 w-px bg-border-strong" />
          <div className="tap-target flex w-full items-center justify-center gap-2 rounded-lg bg-surface-muted px-4 text-[13px] font-medium text-foreground">
            <Github size={15} /> GitHub commit
          </div>
          <div className="h-4 w-px bg-border-strong" />
          <div className="tap-target flex w-full items-center justify-center gap-2 rounded-lg bg-surface-muted px-4 text-[13px] font-medium text-foreground">
            <Linkedin size={15} /> LinkedIn post
          </div>
          <div className="h-4 w-px bg-border-strong" />
          <div className="tap-target w-full rounded-lg bg-accent/10 px-4 text-center text-[13px] font-semibold text-accent">
            Public proof
          </div>
        </div>
      </section>

      {/* Progress preview */}
      <section className="mt-12">
        <h2 className="text-xs font-semibold uppercase tracking-wider text-muted">
          Your 60-day journey
        </h2>
        <div className="card mt-4 p-5">
          {weekPreview.map((week, wi) => (
            <div key={wi} className="mb-3 last:mb-0">
              <div className="mb-1.5 text-[11px] font-medium text-muted">
                Week {wi + 1}
              </div>
              <div className="flex gap-2">
                {week.map((filled, di) => (
                  <span
                    key={di}
                    className={`h-3.5 w-3.5 rounded-[4px] ${
                      filled ? "bg-accent" : "bg-surface-muted"
                    }`}
                  />
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Transformation timeline */}
      <section className="mt-12">
        <h2 className="text-xs font-semibold uppercase tracking-wider text-muted">
          The transformation
        </h2>
        <div className="mt-4 flex flex-col">
          {journey.map((j, i) => (
            <div key={j.day} className="flex gap-4">
              <div className="flex flex-col items-center">
                <span className="h-2.5 w-2.5 rounded-full bg-streak" />
                {i !== journey.length - 1 && (
                  <span className="my-1 w-px flex-1 bg-border" />
                )}
              </div>
              <div className="pb-6">
                <div className="text-[11px] font-semibold uppercase tracking-wide text-streak">
                  {j.day}
                </div>
                <div className="text-[14px] text-foreground">{j.label}</div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Final CTA */}
      <section className="mt-4 rounded-2xl bg-gradient-to-b from-surface to-surface-muted p-6 text-center">
        <h2 className="text-2xl font-bold leading-tight text-foreground">
          Your next 60 days
          <br />
          can look different.
        </h2>
        <p className="mt-2 text-[13px] text-muted">Start building today.</p>
        <Link
          href="/dashboard"
          className="focus-ring tap-target mt-5 flex items-center justify-center gap-2 rounded-xl bg-accent px-5 py-3.5 text-[15px] font-semibold text-accent-foreground transition-transform active:scale-[0.98]"
        >
          Start the challenge <ArrowRight size={18} />
        </Link>
      </section>
    </main>
  );
}
