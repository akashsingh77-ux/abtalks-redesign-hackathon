"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import {
  Flame,
  ArrowRight,
  Moon,
  RotateCcw,
  Check,
  Rocket,
  Code2,
  Briefcase,
  Lock,
  ChevronUp,
  ChevronDown,
  ChevronRight,
  UserCircle2,
  Share2,
  BookOpen,
  Settings2,
  X,
} from "lucide-react";
import Logo from "@/components/Logo";
import BottomNav from "@/components/BottomNav";
import ThemeToggle from "@/components/ThemeToggle";
import ShareModal from "@/components/ShareModal";
import {
  studentProfiles,
  challengesActive,
  challengesNew,
  challengesRecovered,
  getAchievements,
  getMomentumBreakdown,
  streakMilestones,
  nextMilestone,
  buildJourney,
  proofStatusLabel,
  buildShareText,
  TOTAL_DAYS,
  type StudentProfile,
  type ChallengeDay,
} from "@/lib/mockData";

type StateKey = "active" | "newStudent" | "recovered";

const stateMeta: Record<StateKey, { label: string; days: ChallengeDay[] }> = {
  active: { label: "Active", days: challengesActive },
  newStudent: { label: "Day 1", days: challengesNew },
  recovered: { label: "Recovered", days: challengesRecovered },
};

const iconMap = { flame: Flame, check: Check, rocket: Rocket, code: Code2, briefcase: Briefcase, lock: Lock };

function greeting() {
  const h = new Date().getHours();
  if (h < 12) return "Good morning";
  if (h < 18) return "Good afternoon";
  return "Good evening";
}

export default function DashboardPage() {
  const [stateKey, setStateKey] = useState<StateKey>("active");
  const [showPreview, setShowPreview] = useState(false);
  const [profileComplete, setProfileComplete] = useState(true);
  const [selectedDay, setSelectedDay] = useState<ChallengeDay | null>(null);
  const [shareOpen, setShareOpen] = useState(false);
  const [journalOpen, setJournalOpen] = useState(false);
  const [reflections, setReflections] = useState([
    { day: 11, text: "Today I finally understood how browser storage events work across tabs.", when: "2 min ago" },
  ]);

  const profile: StudentProfile = studentProfiles[stateKey];
  const days = stateMeta[stateKey].days;
  const today = days.find((d) => d.status === "today") ?? days[Math.min(profile.currentDay - 1, days.length - 1)];
  const achievements = getAchievements(profile.streak, profile.completedDays);
  const momentum = getMomentumBreakdown(profile);
  const pctComplete = Math.round((profile.completedDays / profile.totalDays) * 100);
  const milestone = nextMilestone(profile.streak);
  const milestoneBase = [0, ...streakMilestones.map((m) => m.day)];
  const prevMilestoneDay = [...milestoneBase].reverse().find((d) => d <= profile.streak) ?? 0;
  const milestoneSpan = Math.max(milestone.day - prevMilestoneDay, 1);
  const milestonePct = Math.min(
    100,
    Math.round(((profile.streak - prevMilestoneDay) / milestoneSpan) * 100)
  );

  const weeks = useMemo(() => {
    const chunks: ChallengeDay[][] = [];
    for (let i = 0; i < days.length; i += 7) chunks.push(days.slice(i, i + 7));
    return chunks;
  }, [days]);

  const lastReflection = reflections[reflections.length - 1];
  const shareText = buildShareText(today?.day ?? profile.currentDay, profile.streak, profile.college);

  function handleCellTap(d: ChallengeDay) {
    if (d.status === "upcoming") return;
    setSelectedDay((cur) => (cur?.day === d.day ? null : d));
  }

  return (
    <main className="mx-auto max-w-md px-5 pb-28 sm:max-w-2xl">
      {/* Header */}
      <header className="flex items-center justify-between py-5">
        <Logo />
        <div className="flex items-center gap-2">
          <ThemeToggle />
          <div className="flex h-9 w-9 items-center justify-center rounded-full bg-surface-muted text-[11px] font-semibold text-foreground">
            {profile.avatarInitials}
          </div>
        </div>
      </header>

      {/* 1. WHERE AM I — greeting + day + streak, first thing above the fold */}
      <section>
        <h1 className="text-2xl font-bold text-foreground">
          {greeting()}, {profile.name.split(" ")[0]} 👋
        </h1>
        <div className="mt-1.5 flex items-center gap-2.5 text-[13px] text-muted">
          <span className="font-medium text-foreground">
            Day {profile.currentDay} of {profile.totalDays}
          </span>
          <span className="h-1 w-1 rounded-full bg-border-strong" />
          <span className="flex items-center gap-1 font-medium text-streak">
            <Flame size={13} /> {profile.streak} day streak
          </span>
        </div>
      </section>

      {/* Incomplete profile edge case */}
      {!profileComplete && (
        <section className="mt-4 card border-streak/25 bg-streak/[0.06] p-4">
          <div className="flex items-start gap-3">
            <UserCircle2 size={20} className="mt-0.5 flex-shrink-0 text-streak" />
            <div className="flex-1">
              <h3 className="text-[14px] font-semibold text-foreground">Complete your profile</h3>
              <p className="mt-1 text-[13px] leading-relaxed text-muted">
                Add your college and track to personalize your journey.
              </p>
              <button
                onClick={() => setProfileComplete(true)}
                className="focus-ring tap-target mt-3 rounded-lg bg-streak px-4 text-[13px] font-semibold text-accent-foreground"
              >
                Complete profile
              </button>
            </div>
          </div>
        </section>
      )}

      {/* Missed day recovery */}
      {profile.missedYesterday && (
        <section className="mt-4 card border-streak/25 bg-streak/[0.06] p-5 text-center">
          <div className="flex items-center justify-center gap-2 text-streak">
            <RotateCcw size={16} />
            <span className="text-[11px] font-semibold uppercase tracking-wider">
              Yesterday was missed
            </span>
          </div>
          <p className="mt-2 text-[14px] font-medium text-foreground">
            You didn&apos;t lose your journey.
          </p>
          <p className="mt-1 text-[13px] leading-relaxed text-muted">You&apos;re back today.</p>
          <Link
            href={`/day/${profile.currentDay}`}
            className="focus-ring tap-target mt-4 inline-flex items-center gap-2 rounded-lg bg-streak px-4 text-[13px] font-semibold text-accent-foreground"
          >
            Continue today&apos;s mission <ArrowRight size={14} />
          </Link>
        </section>
      )}

      {/* 2. WHAT DO I NEED TO DO — today's mission, high priority */}
      {today && (
        <section className="mt-4 card p-5">
          <p className="text-[11px] font-semibold uppercase tracking-wider text-muted">
            Today&apos;s mission · Day {today.day}
          </p>
          <h2 className="mt-2 text-[19px] font-bold leading-snug text-foreground">{today.title}</h2>
          <p className="mt-1 text-[13px] text-muted">{today.track}</p>
          <div className="mt-4 flex items-center gap-4 text-[12px] text-muted">
            <span>3 tasks</span>
            <span className="h-1 w-1 rounded-full bg-border-strong" />
            <span>1 submission</span>
            <span className="h-1 w-1 rounded-full bg-border-strong" />
            <span>{today.duration}</span>
          </div>
          <Link
            href={`/day/${today.day}`}
            className="focus-ring tap-target mt-5 flex items-center justify-center gap-2 rounded-xl bg-accent px-5 py-3.5 text-[15px] font-semibold text-accent-foreground transition-transform active:scale-[0.98]"
          >
            Start today&apos;s mission <ArrowRight size={18} />
          </Link>
        </section>
      )}

      {/* Night-owl grace period — framed as a real feature */}
      <section className="mt-4 flex items-start gap-3 rounded-xl border border-border bg-surface p-3.5">
        <Moon size={16} className="mt-0.5 flex-shrink-0 text-accent" />
        <div>
          <p className="text-[13px] font-semibold text-foreground">🌙 Night Owl Grace</p>
          <p className="mt-0.5 text-[12px] leading-relaxed text-muted">
            Still building tonight? Your work can count until 4:00 AM toward today&apos;s streak.
          </p>
        </div>
      </section>

      {/* 3. HOW AM I DOING — streak + milestone, progress, momentum */}
      <section className="mt-4 card overflow-hidden bg-gradient-to-br from-surface to-surface-muted p-5">
        <div className="flex items-center justify-between">
          <div>
            <Flame size={26} className="text-streak" />
            <div className="mt-2 flex items-baseline gap-1.5">
              <span className="text-4xl font-bold tabular-nums text-foreground">{profile.streak}</span>
              <span className="text-[13px] font-semibold uppercase tracking-wide text-muted">
                Day streak
              </span>
            </div>
            <p className="mt-1 text-[12px] text-muted">
              {profile.streak === 0
                ? "Every long streak starts with day one."
                : "You're building real momentum."}
            </p>
          </div>
          <button
            onClick={() => setShareOpen(true)}
            aria-label="Share your progress"
            className="focus-ring flex h-9 w-9 flex-shrink-0 items-center justify-center rounded-full border border-border-strong text-muted hover:text-foreground"
          >
            <Share2 size={15} />
          </button>
        </div>

        {/* Milestone progress */}
        <div className="mt-4">
          <div className="mb-1.5 flex justify-between text-[11px] text-muted">
            <span>
              {profile.streak} / {milestone.day} days
            </span>
            <span>Next: {milestone.label}</span>
          </div>
          <div className="h-1.5 w-full overflow-hidden rounded-full bg-surface-muted">
            <div
              className="h-full rounded-full bg-streak transition-all duration-500"
              style={{ width: `${milestonePct}%` }}
            />
          </div>
        </div>
      </section>

      {/* Momentum */}
      <section className="mt-4 card p-5">
        <div className="flex items-center justify-between">
          <p className="text-[11px] font-semibold uppercase tracking-wider text-muted">
            Your momentum
          </p>
          {profile.momentum > 0 && (
            <span className="flex items-center gap-1 text-[11px] font-semibold text-accent">
              <ChevronUp size={13} /> Strong
            </span>
          )}
        </div>
        <div className="mt-2 text-4xl font-bold tabular-nums text-foreground">{profile.momentum}</div>
        <p className="mt-1 text-[12px] text-muted">
          Momentum tracks consistency, not perfection — small daily wins add up.
        </p>
        <div className="mt-4 flex flex-col gap-1.5">
          {momentum.map((m) => (
            <div key={m.label} className="flex items-center justify-between text-[12px]">
              <span className="text-muted">{m.label}</span>
              {m.points > 0 && <span className="font-semibold text-accent">+{m.points}</span>}
            </div>
          ))}
        </div>
        <div className="mt-3 h-2 w-full overflow-hidden rounded-full bg-surface-muted">
          <div
            className="h-full rounded-full bg-accent transition-all"
            style={{ width: `${pctComplete}%` }}
          />
        </div>
        <div className="mt-2 flex justify-between text-[11px] text-muted">
          <span>{pctComplete}% of the challenge complete</span>
          <span>{profile.totalDays - profile.currentDay + 1} days remaining</span>
        </div>
      </section>

      {/* ---- secondary information below the fold ---- */}

      {/* Interactive contribution heatmap */}
      <section className="mt-8 card p-5">
        <p className="text-[11px] font-semibold uppercase tracking-wider text-muted">
          {TOTAL_DAYS}-day contribution grid
        </p>
        <div className="mt-4 flex flex-col gap-1.5">
          {weeks.map((week, wi) => (
            <div key={wi} className="flex gap-1.5">
              {week.map((d) => (
                <button
                  key={d.day}
                  onClick={() => handleCellTap(d)}
                  aria-label={`Day ${d.day}: ${d.status}`}
                  disabled={d.status === "upcoming"}
                  className={`h-3.5 flex-1 rounded-[3px] transition-transform ${
                    d.status !== "upcoming" ? "hover:scale-110 active:scale-95" : "cursor-default"
                  } ${
                    d.status === "completed"
                      ? "bg-accent"
                      : d.status === "today"
                      ? "bg-accent ring-2 ring-accent/40"
                      : d.status === "missed"
                      ? "bg-streak/50"
                      : "bg-surface-muted"
                  } ${selectedDay?.day === d.day ? "ring-2 ring-foreground/40" : ""}`}
                />
              ))}
            </div>
          ))}
        </div>
        <div className="mt-4 flex flex-wrap gap-x-4 gap-y-1.5 text-[11px] text-muted">
          <span className="flex items-center gap-1.5">
            <span className="h-2.5 w-2.5 rounded-[2px] bg-accent" /> Completed
          </span>
          <span className="flex items-center gap-1.5">
            <span className="h-2.5 w-2.5 rounded-[2px] bg-accent ring-2 ring-accent/40" /> Today
          </span>
          <span className="flex items-center gap-1.5">
            <span className="h-2.5 w-2.5 rounded-[2px] bg-streak/50" /> Missed
          </span>
          <span className="flex items-center gap-1.5">
            <span className="h-2.5 w-2.5 rounded-[2px] bg-surface-muted" /> Upcoming
          </span>
        </div>

        {/* Tapped-day detail preview */}
        {selectedDay && (
          <div className="animate-fade-up mt-4 rounded-xl border border-border bg-background p-3.5">
            <div className="flex items-center justify-between">
              <p className="text-[12px] font-semibold text-foreground">Day {selectedDay.day}</p>
              <button
                onClick={() => setSelectedDay(null)}
                aria-label="Close day preview"
                className="focus-ring text-muted hover:text-foreground"
              >
                <X size={14} />
              </button>
            </div>
            <p className="mt-1 text-[13px] text-foreground">{selectedDay.title}</p>
            <p className="mt-1 text-[12px] text-muted">{proofStatusLabel(selectedDay.status)}</p>
            {selectedDay.status === "today" && (
              <Link
                href={`/day/${selectedDay.day}`}
                className="focus-ring mt-2 inline-flex items-center gap-1 text-[12px] font-semibold text-accent"
              >
                Go to today&apos;s mission <ChevronRight size={13} />
              </Link>
            )}
          </div>
        )}
      </section>

      {/* Build journey */}
      <section id="journey" className="mt-4 card scroll-mt-6 p-5">
        <p className="text-[11px] font-semibold uppercase tracking-wider text-muted">
          Your build journey
        </p>
        <div className="mt-4 flex flex-col">
          {buildJourney.map((m, i) => {
            const done = profile.completedDays >= m.day;
            return (
              <div key={m.day} className="flex gap-3">
                <div className="flex flex-col items-center">
                  <span
                    className={`flex h-6 w-6 flex-shrink-0 items-center justify-center rounded-full text-[10px] font-bold ${
                      done ? "bg-accent text-accent-foreground" : "border border-border-strong text-muted"
                    }`}
                  >
                    {done ? <Check size={12} /> : m.day}
                  </span>
                  {i !== buildJourney.length - 1 && <span className="my-1 w-px flex-1 bg-border" />}
                </div>
                <div className="pb-5">
                  <div className="text-[11px] font-semibold uppercase tracking-wide text-muted">
                    Day {m.day}
                  </div>
                  <div className={`text-[14px] ${done ? "text-foreground" : "text-muted"}`}>{m.label}</div>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* Achievements */}
      <section className="mt-4 card p-5">
        <p className="text-[11px] font-semibold uppercase tracking-wider text-muted">Achievements</p>
        {profile.completedDays === 0 ? (
          <p className="mt-3 text-[13px] text-muted">
            Your first achievement is waiting. Complete today&apos;s mission.
          </p>
        ) : (
          <div className="mt-3 grid grid-cols-2 gap-2.5">
            {achievements.map((a) => {
              const Icon = iconMap[a.icon];
              return (
                <div
                  key={a.id}
                  className={`flex items-center gap-2 rounded-lg border px-3 py-2.5 ${
                    a.unlocked
                      ? "border-accent/25 bg-accent/[0.06] text-foreground"
                      : "border-border text-muted"
                  }`}
                >
                  <Icon size={15} className={a.unlocked ? "text-accent" : "text-muted"} />
                  <span className="text-[12px] font-medium leading-tight">{a.label}</span>
                </div>
              );
            })}
          </div>
        )}
      </section>

      {/* Learning journal */}
      <section className="mt-4 card p-5">
        <div className="flex items-center justify-between">
          <p className="text-[11px] font-semibold uppercase tracking-wider text-muted">
            Learning journal
          </p>
          <BookOpen size={14} className="text-muted" />
        </div>
        {lastReflection ? (
          <>
            <p className="mt-3 text-[13px] italic leading-relaxed text-foreground">
              &ldquo;{lastReflection.text}&rdquo;
            </p>
            <p className="mt-1.5 text-[11px] text-muted">
              Day {lastReflection.day} · {lastReflection.when}
            </p>
            <button
              onClick={() => setJournalOpen((v) => !v)}
              className="focus-ring mt-3 inline-flex items-center gap-1 text-[12px] font-semibold text-accent"
            >
              {journalOpen ? "Hide journal" : "View your journal"}
              <ChevronRight size={13} className={journalOpen ? "rotate-90 transition-transform" : "transition-transform"} />
            </button>
            {journalOpen && (
              <div className="animate-fade-up mt-3 flex flex-col gap-2.5 border-t border-border pt-3">
                {[...reflections].reverse().map((r) => (
                  <div key={r.day} className="rounded-lg bg-background p-3">
                    <p className="text-[12px] leading-relaxed text-foreground">{r.text}</p>
                    <p className="mt-1 text-[10px] text-muted">
                      Day {r.day} · {r.when}
                    </p>
                  </div>
                ))}
              </div>
            )}
          </>
        ) : (
          <p className="mt-3 text-[13px] text-muted">
            Complete a day and save a reflection to start your journal.
          </p>
        )}
      </section>

      {/* Standing + profile */}
      <section id="profile" className="mt-4 card scroll-mt-6 p-5">
        <p className="text-[11px] font-semibold uppercase tracking-wider text-muted">Your standing</p>
        <div className="mt-2 flex items-end justify-between">
          <div>
            <span className="text-3xl font-bold text-foreground">#{profile.rank}</span>
            <p className="mt-1 text-[12px] text-muted">
              out of {profile.totalStudents.toLocaleString()} students at {profile.college}
            </p>
          </div>
          {profile.rankDelta !== 0 && (
            <span
              className={`flex items-center gap-1 text-[12px] font-semibold ${
                profile.rankDelta > 0 ? "text-accent" : "text-streak"
              }`}
            >
              {profile.rankDelta > 0 ? <ChevronUp size={14} /> : <ChevronDown size={14} />}
              {Math.abs(profile.rankDelta)} places this week
            </span>
          )}
        </div>

        <div className="mt-4 flex items-center justify-between border-t border-border pt-4">
          <div>
            <p className="text-[14px] font-semibold text-foreground">{profile.name}</p>
            <p className="text-[12px] text-muted">
              {profile.college} · {profile.track}
            </p>
          </div>
          <button className="focus-ring rounded-lg border border-border px-3 py-2 text-[12px] font-medium text-foreground">
            Edit profile
          </button>
        </div>
      </section>

      {/* Judge preview switcher — tucked away, unobtrusive */}
      <section className="mt-6">
        <button
          onClick={() => setShowPreview((v) => !v)}
          className="focus-ring flex w-full items-center justify-between rounded-xl border border-dashed border-border-strong px-3.5 py-2.5 text-[11px] font-medium text-muted"
        >
          <span className="flex items-center gap-1.5">
            <Settings2 size={13} /> Preview states
          </span>
          <ChevronRight size={13} className={showPreview ? "rotate-90 transition-transform" : "transition-transform"} />
        </button>
        {showPreview && (
          <div className="animate-fade-up mt-2 grid grid-cols-3 gap-1.5">
            {(Object.keys(stateMeta) as StateKey[]).map((key) => (
              <button
                key={key}
                onClick={() => setStateKey(key)}
                className={`focus-ring tap-target rounded-lg px-2 text-[11px] font-medium transition-colors ${
                  stateKey === key
                    ? "bg-accent text-accent-foreground"
                    : "bg-surface-muted text-muted hover:text-foreground"
                }`}
              >
                {stateMeta[key].label}
              </button>
            ))}
          </div>
        )}
      </section>

      <ShareModal
        open={shareOpen}
        onClose={() => setShareOpen(false)}
        day={today?.day ?? profile.currentDay}
        streak={profile.streak}
        college={profile.college}
        shareText={shareText}
      />

      <BottomNav />
    </main>
  );
}
