"use client";

import { useState } from "react";
import Link from "next/link";
import { useParams } from "next/navigation";
import {
  ArrowLeft,
  Github,
  Linkedin,
  Download,
  CheckCircle2,
  Loader2,
  Flame,
  ArrowRight,
  AlertCircle,
  Wand2,
  Share2,
  Code2,
} from "lucide-react";
import { day12, studentProfiles, buildShareText } from "@/lib/mockData";
import ThemeToggle from "@/components/ThemeToggle";
import ShareModal from "@/components/ShareModal";

type FieldErrors = { repo?: string; commit?: string; linkedin?: string };

function isValidUrl(value: string) {
  try {
    new URL(value);
    return true;
  } catch {
    return false;
  }
}

const DEMO_REPO = "https://github.com/akash-singh/abtalks-60day";
const DEMO_COMMIT = "https://github.com/akash-singh/abtalks-60day/commit/a8f9c12";
const DEMO_LINKEDIN = "https://linkedin.com/posts/akashsingh-dev-day12-streak";

export default function ChallengeDayPage() {
  const params = useParams<{ id: string }>();
  const dayId = Number(params.id);
  // This build ships full bespoke content for Day 12 (the required route).
  // Other day numbers fall back to the same shape with adjusted heading.
  const challenge = dayId === 12 ? day12 : { ...day12, day: dayId };
  const profile = studentProfiles.active;

  const [repoUrl, setRepoUrl] = useState("");
  const [commitUrl, setCommitUrl] = useState("");
  const [linkedinUrl, setLinkedinUrl] = useState("");
  const [errors, setErrors] = useState<FieldErrors>({});
  const [status, setStatus] = useState<"idle" | "loading" | "success">("idle");
  const [reflection, setReflection] = useState("");
  const [snippet, setSnippet] = useState("");
  const [reflectionSaved, setReflectionSaved] = useState(false);
  const [shareOpen, setShareOpen] = useState(false);

  const streakBefore = profile.streak;
  const streakAfter = streakBefore + 1;
  const momentumBefore = profile.momentum;
  const momentumAfter = Math.min(100, momentumBefore + 3);
  const shareText = buildShareText(challenge.day, streakAfter, profile.college);

  function validate(): boolean {
    const next: FieldErrors = {};
    if (!repoUrl.trim()) next.repo = "Please add your GitHub repository URL.";
    else if (!isValidUrl(repoUrl) || !repoUrl.includes("github.com"))
      next.repo = "Enter a valid github.com URL.";

    if (!commitUrl.trim()) next.commit = "Please add your GitHub commit URL.";
    else if (!isValidUrl(commitUrl) || !commitUrl.includes("github.com"))
      next.commit = "Enter a valid github.com URL.";

    if (!linkedinUrl.trim()) next.linkedin = "Please add your LinkedIn post URL.";
    else if (!isValidUrl(linkedinUrl) || !linkedinUrl.includes("linkedin.com"))
      next.linkedin = "Enter a valid linkedin.com URL.";

    setErrors(next);
    return Object.keys(next).length === 0;
  }

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!validate()) return;
    setStatus("loading");
    // Mocked async submission — no real API call.
    setTimeout(() => setStatus("success"), 1100);
  }

  function handleAutoFill() {
    setRepoUrl(DEMO_REPO);
    setCommitUrl(DEMO_COMMIT);
    setLinkedinUrl(DEMO_LINKEDIN);
    setErrors({});
  }

  function handleSaveReflection() {
    if (!reflection.trim()) return;
    setReflectionSaved(true);
  }

  return (
    <main className="mx-auto max-w-md px-5 pb-16 sm:max-w-2xl">
      {/* Header */}
      <header className="flex items-center justify-between py-5">
        <div className="flex items-center gap-3">
          <Link
            href="/dashboard"
            className="focus-ring tap-target -ml-2 rounded-lg px-2 text-muted"
            aria-label="Back to dashboard"
          >
            <ArrowLeft size={20} />
          </Link>
          <p className="text-[11px] font-semibold uppercase tracking-wider text-muted">
            Day {challenge.day} / 60 · {challenge.track}
          </p>
        </div>
        <ThemeToggle />
      </header>

      <h1 className="text-2xl font-bold leading-snug text-foreground">{challenge.title}</h1>
      <p className="mt-2 text-[14px] leading-relaxed text-muted">{challenge.description}</p>

      {status !== "success" ? (
        <>
          {/* Overview */}
          <section className="mt-6 card p-5">
            <div className="flex items-center gap-3 text-[12px] text-muted">
              <span className="rounded-full bg-surface-muted px-2.5 py-1 font-medium text-foreground">
                {challenge.duration}
              </span>
              <span className="rounded-full bg-surface-muted px-2.5 py-1 font-medium text-foreground">
                {challenge.track}
              </span>
            </div>

            <p className="mt-4 text-[11px] font-semibold uppercase tracking-wider text-muted">
              What you&apos;ll build
            </p>
            <ul className="mt-2.5 flex flex-col gap-2">
              {challenge.objectives.map((obj) => (
                <li key={obj} className="flex items-start gap-2.5 text-[13px] leading-relaxed text-foreground">
                  <CheckCircle2 size={15} className="mt-0.5 flex-shrink-0 text-accent" />
                  {obj}
                </li>
              ))}
            </ul>

            <a
              href={challenge.starterRepoUrl}
              target="_blank"
              rel="noreferrer"
              className="focus-ring tap-target mt-5 flex items-center justify-center gap-2 rounded-xl border border-border px-4 text-[13px] font-medium text-foreground"
            >
              <Download size={15} /> Download starter repository
            </a>
          </section>

          {/* Expected output */}
          <section className="mt-4 card p-5">
            <p className="text-[11px] font-semibold uppercase tracking-wider text-muted">
              Expected behavior
            </p>
            <div className="mt-3 overflow-x-auto rounded-lg bg-background p-3.5 font-mono text-[12px] leading-relaxed text-foreground">
              <div className="text-accent">const [value, setValue] = useLocalStorageSync(</div>
              <div className="pl-4">&quot;prefs&quot;, defaultPrefs</div>
              <div className="text-accent">);</div>
              <div className="mt-2 text-muted">{"// updates in one tab"}</div>
              <div className="text-muted">{"// sync automatically to every other open tab"}</div>
            </div>
          </section>

          {/* Submission */}
          <section className="mt-4 card p-5">
            <div className="flex items-start justify-between gap-3">
              <div>
                <p className="text-[11px] font-semibold uppercase tracking-wider text-muted">
                  Prove your work
                </p>
                <p className="mt-1.5 text-[13px] leading-relaxed text-muted">
                  Your build counts when you submit both GitHub and LinkedIn proof.
                </p>
              </div>
              <button
                type="button"
                onClick={handleAutoFill}
                className="focus-ring tap-target flex flex-shrink-0 items-center gap-1.5 rounded-lg border border-border-strong px-3 text-[11px] font-semibold text-muted transition-colors hover:text-foreground"
                title="Fills the form with sample proof so judges can test submission without typing"
              >
                <Wand2 size={13} /> Auto-fill demo
              </button>
            </div>

            <form onSubmit={handleSubmit} className="mt-4 flex flex-col gap-4" noValidate>
              <div>
                <label htmlFor="repo" className="mb-1.5 block text-[12px] font-medium text-foreground">
                  GitHub repository URL
                </label>
                <div className="relative">
                  <Github size={15} className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-muted" />
                  <input
                    id="repo"
                    type="text"
                    inputMode="url"
                    value={repoUrl}
                    onChange={(e) => setRepoUrl(e.target.value)}
                    placeholder="https://github.com/username/project"
                    className={`focus-ring w-full rounded-lg border bg-background py-3 pl-9 pr-3 text-[13px] text-foreground placeholder:text-muted ${
                      errors.repo ? "border-danger/60" : "border-border"
                    }`}
                  />
                </div>
                {errors.repo && (
                  <p className="mt-1.5 flex items-center gap-1.5 text-[12px] text-danger">
                    <AlertCircle size={12} /> {errors.repo}
                  </p>
                )}
              </div>

              <div>
                <label htmlFor="commit" className="mb-1.5 block text-[12px] font-medium text-foreground">
                  GitHub commit URL
                </label>
                <div className="relative">
                  <Github size={15} className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-muted" />
                  <input
                    id="commit"
                    type="text"
                    inputMode="url"
                    value={commitUrl}
                    onChange={(e) => setCommitUrl(e.target.value)}
                    placeholder="https://github.com/username/project/commit/..."
                    className={`focus-ring w-full rounded-lg border bg-background py-3 pl-9 pr-3 text-[13px] text-foreground placeholder:text-muted ${
                      errors.commit ? "border-danger/60" : "border-border"
                    }`}
                  />
                </div>
                {errors.commit && (
                  <p className="mt-1.5 flex items-center gap-1.5 text-[12px] text-danger">
                    <AlertCircle size={12} /> {errors.commit}
                  </p>
                )}
              </div>

              <div>
                <label htmlFor="linkedin" className="mb-1.5 block text-[12px] font-medium text-foreground">
                  LinkedIn post URL
                </label>
                <div className="relative">
                  <Linkedin size={15} className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-muted" />
                  <input
                    id="linkedin"
                    type="text"
                    inputMode="url"
                    value={linkedinUrl}
                    onChange={(e) => setLinkedinUrl(e.target.value)}
                    placeholder="https://linkedin.com/posts/..."
                    className={`focus-ring w-full rounded-lg border bg-background py-3 pl-9 pr-3 text-[13px] text-foreground placeholder:text-muted ${
                      errors.linkedin ? "border-danger/60" : "border-border"
                    }`}
                  />
                </div>
                {errors.linkedin && (
                  <p className="mt-1.5 flex items-center gap-1.5 text-[12px] text-danger">
                    <AlertCircle size={12} /> {errors.linkedin}
                  </p>
                )}
              </div>

              <button
                type="submit"
                disabled={status === "loading"}
                className="focus-ring tap-target mt-1 flex items-center justify-center gap-2 rounded-xl bg-accent px-5 py-3.5 text-[15px] font-semibold text-accent-foreground transition-transform active:scale-[0.98] disabled:opacity-70"
              >
                {status === "loading" ? (
                  <>
                    <Loader2 size={18} className="animate-spin" /> Submitting proof...
                  </>
                ) : (
                  <>
                    Submit today&apos;s proof <ArrowRight size={18} />
                  </>
                )}
              </button>
            </form>
          </section>

          {/* Reflection & code snippet — available before submission too, saved either way */}
          <section className="mt-4 card p-5">
            <p className="flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-wider text-muted">
              <Code2 size={13} /> Reflection & key takeaway
            </p>
            <p className="mt-1.5 text-[13px] text-muted">
              Optional — jot a 2-3 line summary or a snippet of what you built.
            </p>
            <textarea
              value={reflection}
              onChange={(e) => setReflection(e.target.value)}
              placeholder="What did you learn today?"
              rows={2}
              className="focus-ring mt-3 w-full resize-none rounded-lg border border-border bg-background p-3 text-[13px] text-foreground placeholder:text-muted"
            />
            <textarea
              value={snippet}
              onChange={(e) => setSnippet(e.target.value)}
              placeholder={"// optional C++ / JavaScript snippet\nfunction useLocalStorageSync(key, initial) { ... }"}
              rows={3}
              spellCheck={false}
              className="focus-ring mt-2 w-full resize-none rounded-lg border border-border bg-background p-3 font-mono text-[12px] text-foreground placeholder:text-muted"
            />
          </section>
        </>
      ) : (
        <>
          {/* Completion state */}
          <section className="mt-6 card animate-scale-in overflow-hidden p-6 text-center">
            <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-accent/10">
              <CheckCircle2 size={26} className="text-accent" />
            </div>
            <p className="mt-4 text-[11px] font-semibold uppercase tracking-wider text-accent">
              Day {challenge.day} complete
            </p>
            <h2 className="mt-1 text-xl font-bold text-foreground">You showed up today.</h2>

            <div className="mt-4 flex items-center justify-center gap-2">
              <Flame size={22} className="text-streak" />
              <span className="animate-unlock text-2xl font-bold tabular-nums text-foreground">
                {streakBefore} → {streakAfter} day streak
              </span>
            </div>

            <div className="mt-3 flex items-center justify-center gap-2 text-[13px] text-muted">
              <span>Momentum</span>
              <span className="font-semibold text-foreground">
                {momentumBefore} → {momentumAfter}
              </span>
            </div>

            <p className="mt-3 text-[12px] text-muted">
              1 milestone closer to your next badge · {60 - challenge.day} days remaining
            </p>

            <div className="mt-6 flex flex-col gap-2.5">
              <button
                onClick={() => setShareOpen(true)}
                className="focus-ring tap-target flex items-center justify-center gap-2 rounded-xl bg-accent px-5 py-3 text-[14px] font-semibold text-accent-foreground transition-transform active:scale-[0.98]"
              >
                <Share2 size={16} /> Share progress
              </button>
              <Link
                href="/dashboard"
                className="focus-ring tap-target flex items-center justify-center gap-2 rounded-xl border border-border px-5 py-3 text-[14px] font-medium text-foreground"
              >
                Back to dashboard
              </Link>
            </div>
          </section>

          {/* Reflection */}
          <section className="mt-4 card p-5">
            <p className="text-[11px] font-semibold uppercase tracking-wider text-muted">
              What did you learn today?
            </p>
            <p className="mt-1.5 text-[13px] text-muted">
              Write one thing you learned while building today&apos;s project.
            </p>
            {!reflectionSaved ? (
              <>
                <textarea
                  value={reflection}
                  onChange={(e) => setReflection(e.target.value)}
                  placeholder="Your reflection..."
                  rows={3}
                  className="focus-ring mt-3 w-full resize-none rounded-lg border border-border bg-background p-3 text-[13px] text-foreground placeholder:text-muted"
                />
                {snippet && (
                  <pre className="focus-ring mt-2 w-full overflow-x-auto rounded-lg border border-border bg-background p-3 font-mono text-[12px] text-foreground">
                    {snippet}
                  </pre>
                )}
                <button
                  onClick={handleSaveReflection}
                  className="focus-ring tap-target mt-3 rounded-lg bg-surface-muted px-4 text-[13px] font-semibold text-foreground"
                >
                  Save reflection
                </button>
              </>
            ) : (
              <p className="mt-3 flex items-center gap-1.5 text-[13px] font-medium text-accent">
                <CheckCircle2 size={15} /> Reflection saved ✓
              </p>
            )}
          </section>
        </>
      )}

      <ShareModal
        open={shareOpen}
        onClose={() => setShareOpen(false)}
        day={challenge.day}
        streak={streakAfter}
        college={profile.college}
        shareText={shareText}
      />
    </main>
  );
}
