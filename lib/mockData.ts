// lib/mockData.ts
// Mocked TypeScript state for the ABTalks hackathon build.
// No backend / auth — everything below is local, in-memory data.

export type DayStatus = "completed" | "today" | "missed" | "upcoming";

export interface ChallengeDay {
  day: number;
  title: string;
  track: string;
  duration: string;
  status: DayStatus;
  description: string;
  objectives: string[];
  starterRepoUrl: string;
}

export interface StudentProfile {
  id: string;
  name: string;
  college: string;
  track: string;
  currentDay: number;
  streak: number;
  completedDays: number;
  totalDays: number;
  momentum: number;
  rank: number;
  totalStudents: number;
  rankDelta: number;
  avatarInitials: string;
  missedYesterday: boolean;
}

export const TOTAL_DAYS = 60;

/**
 * Three edge-case profiles for the judge-facing "state switcher"
 * on the dashboard. Swapping between these demonstrates the
 * new-student, active-student, and recovered-streak experiences
 * without needing real auth or multiple accounts.
 */
export const studentProfiles: Record<"active" | "newStudent" | "recovered", StudentProfile> = {
  active: {
    id: "active",
    name: "Akash Singh",
    college: "NIT Agartala",
    track: "Full Stack Development",
    currentDay: 12,
    streak: 11,
    completedDays: 11,
    totalDays: TOTAL_DAYS,
    momentum: 86,
    rank: 14,
    totalStudents: 1240,
    rankDelta: 6,
    avatarInitials: "AS",
    missedYesterday: false,
  },
  newStudent: {
    id: "newStudent",
    name: "Akash Singh",
    college: "NIT Agartala",
    track: "Full Stack Development",
    currentDay: 1,
    streak: 0,
    completedDays: 0,
    totalDays: TOTAL_DAYS,
    momentum: 0,
    rank: 1240,
    totalStudents: 1240,
    rankDelta: 0,
    avatarInitials: "AS",
    missedYesterday: false,
  },
  recovered: {
    id: "recovered",
    name: "Akash Singh",
    college: "NIT Agartala",
    track: "Full Stack Development",
    currentDay: 12,
    streak: 0,
    completedDays: 10,
    totalDays: TOTAL_DAYS,
    momentum: 42,
    rank: 61,
    totalStudents: 1240,
    rankDelta: -9,
    avatarInitials: "AS",
    missedYesterday: true,
  },
};

const trackPool = [
  "Frontend Development",
  "Backend Development",
  "Full Stack Development",
  "AI / ML",
  "Data Science",
  "Competitive Programming",
];

const titlePool = [
  "Build a Personal Landing Page",
  "Build a Responsive Navbar",
  "Build a Todo App with LocalStorage",
  "Build a Weather Dashboard",
  "Build a REST API with Express",
  "Build a JWT Auth Middleware",
  "Build a Rate Limiter",
  "Build a Markdown Previewer",
  "Build a Kanban Board",
  "Build a Chat UI with WebSockets",
  "Build a Custom React Hook Library",
  "Build a Custom Hook for Dynamic LocalStorage Sync",
  "Build a File Upload Service",
  "Build a Caching Layer with Redis",
  "Build a CLI Tool in Node.js",
];

function buildChallengeCalendar(currentDay: number, missedDay?: number): ChallengeDay[] {
  const days: ChallengeDay[] = [];
  for (let day = 1; day <= TOTAL_DAYS; day++) {
    let status: DayStatus;
    if (missedDay && day === missedDay) status = "missed";
    else if (day < currentDay) status = "completed";
    else if (day === currentDay) status = "today";
    else status = "upcoming";

    days.push({
      day,
      title: titlePool[(day - 1) % titlePool.length],
      track: trackPool[(day - 1) % trackPool.length],
      duration: `${30 + ((day * 7) % 45)} min`,
      status,
      description:
        "Build a simple, focused project that reinforces one core concept. Ship it, commit it, and post your progress.",
      objectives: [
        "Plan the smallest working version first",
        "Implement the core logic end-to-end",
        "Handle at least one edge case explicitly",
        "Write a short commit message that explains the 'why'",
      ],
      starterRepoUrl: "https://github.com/abtalks/starter-templates",
    });
  }
  return days;
}

export const challengesActive = buildChallengeCalendar(12);
export const challengesNew = buildChallengeCalendar(1);
export const challengesRecovered = buildChallengeCalendar(12, 11);

// Day 12 gets bespoke, hand-written content since it's the required route.
export const day12: ChallengeDay = {
  day: 12,
  title: "Build a Custom Hook for Dynamic LocalStorage Sync",
  track: "Full Stack Development",
  duration: "60 min",
  status: "today",
  description:
    "Build a reusable React hook that keeps component state in sync with localStorage — including updates that happen in other browser tabs.",
  objectives: [
    "Read the initial value from localStorage on mount, with a safe fallback",
    "Persist state changes back to localStorage automatically",
    "Listen for the 'storage' event to stay in sync across tabs",
    "Handle malformed or missing localStorage data without crashing",
  ],
  starterRepoUrl: "https://github.com/abtalks/starter-templates/tree/main/day-12-use-local-storage",
};

export interface Achievement {
  id: string;
  label: string;
  icon: "flame" | "check" | "rocket" | "code" | "briefcase" | "lock";
  unlocked: boolean;
}

export function getAchievements(streak: number, completedDays: number): Achievement[] {
  return [
    { id: "first-build", label: "First Build", icon: "check", unlocked: completedDays >= 1 },
    { id: "streak-7", label: "7 Day Streak", icon: "flame", unlocked: streak >= 7 },
    { id: "first-deploy", label: "First Deployment", icon: "rocket", unlocked: completedDays >= 3 },
    { id: "builds-10", label: "10 Builds", icon: "code", unlocked: completedDays >= 10 },
    { id: "posts-10", label: "10 Public Posts", icon: "briefcase", unlocked: completedDays >= 10 },
    { id: "streak-30", label: "30 Day Streak", icon: "lock", unlocked: streak >= 30 },
  ];
}

export interface MomentumBreakdownItem {
  label: string;
  points: number;
}

export function getMomentumBreakdown(profile: StudentProfile): MomentumBreakdownItem[] {
  if (profile.completedDays === 0) {
    return [{ label: "Complete today's build to start earning momentum", points: 0 }];
  }
  return [
    { label: "Today's build", points: 10 },
    { label: "GitHub proof", points: 5 },
    { label: "LinkedIn proof", points: 3 },
    { label: "Reflection", points: 2 },
  ];
}

/** Streak milestones shown as a compact horizontal journey on the dashboard. */
export interface StreakMilestone {
  day: number;
  label: string;
}

export const streakMilestones: StreakMilestone[] = [
  { day: 1, label: "Started" },
  { day: 7, label: "First streak" },
  { day: 14, label: "Consistency" },
  { day: 30, label: "Serious builder" },
  { day: 60, label: "Challenge complete" },
];

export function nextMilestone(streak: number): StreakMilestone {
  return streakMilestones.find((m) => m.day > streak) ?? streakMilestones[streakMilestones.length - 1];
}

/** Build-journey milestones — proof that the student is growing, not just streaking. */
export interface JourneyMilestone {
  day: number;
  label: string;
}

export const buildJourney: JourneyMilestone[] = [
  { day: 1, label: "First Landing Page" },
  { day: 10, label: "First Full Project" },
  { day: 20, label: "First Deployment" },
  { day: 30, label: "First API" },
  { day: 45, label: "Advanced Project" },
  { day: 60, label: "Challenge Complete" },
];

/** Judge-friendly demo values so the Day 12 form can be filled in one tap. */
export const demoProof = {
  repoUrl: "https://github.com/akash-singh/abtalks-60day",
  commitUrl: "https://github.com/akash-singh/abtalks-60day/commit/a8f9c12",
  linkedinUrl: "https://linkedin.com/posts/akashsingh-dev-day12-streak",
};

export function proofStatusLabel(status: DayStatus): string {
  switch (status) {
    case "completed":
      return "GitHub + LinkedIn verified";
    case "today":
      return "In progress";
    case "missed":
      return "No submission";
    default:
      return "Not started";
  }
}

export function buildShareText(day: number, streak: number, college: string): string {
  return `Day ${day}/60 complete ✓\n\n${streak} day streak 🔥 at ${college}\nABTalks 60-Day Challenge\n\n#ABTalks #60DayChallenge #BuildInPublic`;
}

