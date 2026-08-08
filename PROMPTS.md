# PROMPTS.md — AI Usage Log

This file documents the AI-assisted workflow used to design and build the ABTalks redesign, for Stage 2 Authenticity verification. It reflects the actual prompt history for this project and will be updated as development continues.

## Executive Summary

The project was built in a single AI-assisted session using Claude. The workflow had two stages:

1. **Product & UX brief** — a detailed written specification covering the problem statement, required routes, product vision, visual direction, per-screen structure, copy, mock data shape, and judging criteria.
2. **Technical build prompt** — a follow-up prompt that converted the brief into concrete implementation constraints (Next.js 14 App Router, TypeScript, Tailwind, Lucide, a specific dark color system, and the exact three required routes) and asked for production-ready, copy-pasteable code across a defined file structure.

Claude then generated the full codebase (config files, `lib/mockData.ts`, `app/page.tsx`, `app/dashboard/page.tsx`, `app/day/[id]/page.tsx`, shared components), installed dependencies, ran a production build, and fixed the build/lint errors it surfaced (a Next.js security-patch version bump, and a JSX comment-syntax lint error) before packaging the project for download.

No fabricated history is included below — only prompts actually used.

---

## 1. Product Design Prompt

**Goal:** establish the problem, product vision, and full UX spec before writing any code.

> "I am participating in the ABTalks Vibe Code Hackathon. Build a polished, production-quality-looking mobile-first redesign of ABTalks... [full brief covering: problem statement; required routes `/`, `/dashboard`, `/day/12`; hackathon constraint to skip real auth/backend/DB; tech stack (React, Vite, Tailwind, React Router, Lucide); product vision (GitHub + Linear + Duolingo + coding journal); visual direction (avoid purple gradients/glassmorphism, use strong typography and one or two accent colors); brand name and tagline; and a full section-by-section spec for the landing page, dashboard, and challenge-day screen, plus mock data shape, component architecture, accessibility, and judging criteria]."

This established the emotional loop (see progress → see mission → build → submit proof → maintain streak → return tomorrow), the three required routes, and the thoughtful features to prioritize: **Momentum**, graceful **missed-day recovery**, and **reflections**.

## 2. UI Implementation Prompt (Dashboard, Day Page, Routing)

**Goal:** translate the brief into a concrete, framework-specific technical spec.

> "You are an expert Principal Frontend Architect... Build a complete, fully functional Next.js 14 (App Router) codebase styled with Tailwind CSS and Lucide React icons. Mobile-First Design Baseline: everything optimized for a 390px mobile viewport (dark ambient theme using zinc-950 base, zinc-100 text, emerald-500 and orange-500 accents). Required Routes: `/`, `/dashboard`, `/day/12`. No real backend or auth — use mocked TypeScript state."

This prompt specified, per screen:

- **Landing (`app/page.tsx`)** — hero explaining the daily protocol, stat cards, step breakdown, primary CTA to `/dashboard`.
- **Dashboard (`app/dashboard/page.tsx`)** — student header (Akash Singh, NIT Agartala), streak badge, a **Night-Owl Grace Period** banner, a judge-facing **edge-case state switcher** (Active / Day-1 / Missed-day), today's mission card linking to `/day/12`, 60-day progress bar, and institute standing card.
- **Challenge Day (`app/day/[id]/page.tsx`)** — Day 12 task header, overview card, starter-repo download link, and a dual-proof submission form (GitHub URL + LinkedIn URL) with client-side domain validation and a loading/success state.

## 3. Responsive & Design-System Refinement

Applied throughout implementation rather than as a separate pass: all spacing, type scale, and component sizing were built mobile-first at a 390px baseline (per the brief), with the dark token system (`zinc-950` base, `zinc-900` surface, `emerald-500`/`orange-500` accents) encoded directly into `tailwind.config.ts` so every screen pulls from the same palette instead of ad hoc hex values.

## 4. Debugging Prompts (Self-Directed)

After generating the codebase, Claude ran the actual build pipeline and fixed what it found:

- `npm install` flagged a known security vulnerability in the pinned Next.js version → bumped `next` from `14.2.5` to the latest patched `14.2.x` release and reinstalled.
- `next build` failed on `react/jsx-no-comment-textnodes` in the Day page's expected-output code block (raw `//` comments inside JSX) → wrapped the comment strings in `{"..."}` expressions and rebuilt successfully.
- Final `next build` produced a clean production build covering all three required routes (`/`, `/dashboard`, `/day/[id]`).

## 5. AI Usage Log Prompt (this file)

> "Generate the complete content for a PROMPTS.md file to include in the root of my GitHub repository... Executive summary of the AI-assisted architecture and development workflow. The exact prompt history used to design the UI/UX, page routes, mobile 390px layout adaptations, and edge case handlers. Formatted cleanly in Markdown."

---

## V2 — Visual and Product Refinement

V2 was scoped as an upgrade, not a rebuild: the existing routes, components, and mock-data shape were kept and extended in place. Two prompts drove this iteration — a broad "V2 upgrade" brief, followed by a narrower prompt naming five concrete features and the exact files to modify.

### Theme System

> "Add a Theme Toggle System (Light / Dark / OLED Dark Mode). Create a `ThemeToggle` component supporting Light, Dark (zinc-950), and OLED Midnight modes. Store theme selection in localStorage with SSR hydration safety (prevent initial theme flash). Adapt all Tailwind color tokens across `/`, `/dashboard`, and `/day/12` so text, cards, borders, and gradients maintain high contrast and readability in both Light and Dark modes."

Implemented as CSS-variable tokens (`--background`, `--surface`, `--foreground`, `--accent`, `--streak`, etc.) set per `[data-theme]` value in `globals.css`, mapped into `tailwind.config.ts` so classes like `bg-surface` and `text-muted` resolve per theme instead of hardcoded `zinc-*`/`emerald-*` utilities. `app/layout.tsx` inlines a small blocking script that reads `localStorage` (falling back to system preference) and sets `data-theme` on `<html>` before hydration, with `suppressHydrationWarning` to avoid a false-positive mismatch warning on that attribute. Every existing screen (`app/page.tsx`, `app/dashboard/page.tsx`, `app/day/[id]/page.tsx`, `BottomNav`, `Logo`) was migrated from literal `zinc-*`/`emerald-*`/`orange-*` classes to the new tokens rather than adding per-component conditionals.

### Streak Experience

> "The current streak system should become more emotionally engaging... show a small milestone indicator... Create milestones: Day 1 Started, Day 7 First streak, Day 14 Consistency, Day 30 Serious builder, Day 60 Challenge complete."

Added `streakMilestones` and `nextMilestone()` to `lib/mockData.ts`, and a compact progress bar on the dashboard's streak card showing progress toward the next milestone rather than only the raw streak count.

### Learning Journey

> "Add a section called YOUR BUILD JOURNEY. Show milestones such as: 01 First Landing Page ✓ / 10 First Full Project ✓ / 20 First Deployment ✓ / 30 First API ○ / 45 Advanced Project ○ / 60 Challenge Complete ○."

Added `buildJourney` mock data and a vertical milestone list on the dashboard, distinct from the streak — it reflects cumulative completed days rather than consecutive ones.

### Learning Journal

> "Expand the reflection concept into a lightweight learning journal... The dashboard can show: LAST REFLECTION ... Day 12 · 2 min ago ... View your journal →. Prefer a modal/drawer/expandable section rather than introducing unnecessary routes."

Implemented as local component state (`reflections`) on the dashboard with a "View your journal" expandable section — no new route. The Day 12 page's reflection box was expanded into a two-part **Reflection & Key Takeaway** notepad (a short text reflection plus an optional code-snippet textarea), matching the later, more specific prompt: *"Add an optional 'Daily Reflection & Key Takeaway' markdown textarea to the submission card. Allow students to attach a quick 2-3 line summary or C++/JavaScript code snippet of what they built."*

### Completion Experience & Social Proof

> "After successful submission show: ✓ DAY 12 COMPLETE ... 🔥 12 → 13 day streak ... Momentum 86 → 89 ... 1 milestone closer to your next badge." and, from the follow-up prompt: "Add a 'Share Progress' button that opens a styled modal displaying a downloadable/copyable streak banner... Include a quick 'Copy for LinkedIn' button with formatted post text and hashtags."

The Day 12 completion card now shows an explicit before → after streak and momentum transition with a subtle unlock animation. A shared `ShareModal` component (used from both `/dashboard` and `/day/12`) renders the streak banner preview, a formatted, hashtagged post text, a "Copy for LinkedIn" button (Clipboard API), and a native "Share" button via the Web Share API when available, falling back to copy-only otherwise.

### Judge-Facing Testing Aids

> "Add a judge-friendly 'Auto-fill Demo Proof' button near the submission form on `/day/12`. Tapping this button instantly populates realistic sample GitHub commit URLs and LinkedIn post URLs, allowing evaluators to test verification without manual typing." and: "Keep the [state] switcher useful for testing, but make it visually unobtrusive... place it under a small 'Preview states' control."

Added a small "Auto-fill demo" button beside the submission form that fills all three proof fields with the exact sample URLs specified. The existing dashboard state switcher was moved out of the primary flow into a collapsed "Preview states" disclosure at the bottom of the page.

### Interactive Contribution Heatmap

> "Add a GitHub/LeetCode-style 60-day interactive contribution grid on the Dashboard... Allow tapping on any past day block to reveal a tooltip preview showing task name and proof status."

The existing static grid became tappable: selecting a completed/missed/today cell opens an inline detail panel below the grid (task title + a `proofStatusLabel()` derived from the day's status) rather than a floating tooltip, chosen for reliability on touch/mobile over a positioned hover tooltip. Tapping today's cell offers a direct link into `/day/12`.

### Mobile Refinement

Reflowed the dashboard's information hierarchy per the brief's explicit ordering — greeting/day/streak, then today's mission, then progress/momentum, with achievements/journey/journal/standing moved below the fold — and re-verified all three routes at a 390px viewport after the token migration and new components (heatmap detail panel, share modal, theme menu) to confirm no overflow, clipped text, or sub-44px tap targets.

### Build Verification

After implementation: `npm install` (no new dependencies added — theming and the demo/share features used only existing packages), then `npm run build`, which completed with zero errors across all three routes on the first pass following this iteration.

---

*This log reflects the prompts actually used to build this submission. Update it here as development continues rather than starting a new file.*
