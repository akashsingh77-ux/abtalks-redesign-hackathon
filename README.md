# ⚡ ABTalks — 60 Days. 60 Builds. One Version of You.

> **A mobile-first redesign of ABTalks for the ABTalks Vibe Code Hackathon.**

ABTalks is a 60-day coding challenge built for college students.

Every day, you build something.

Every day, you prove it.

**GitHub commit + LinkedIn post = public proof of work.**

This redesign turns that simple idea into a motivating daily product experience built around one loop:

**Discover → Build → Prove → Grow → Return**

---

## 🚀 The Idea

Most coding platforms tell students **what to learn**.

ABTalks asks a different question:

> **"What did you actually build today?"**

The redesign is designed around the reality of college students — limited time, late-night coding sessions, inconsistent motivation, and the difficulty of showing recruiters tangible progress.

Instead of treating a missed day as failure, ABTalks is designed to help students **come back and keep building**.

The result is a 60-day developer journey where progress becomes visible.

---

## ✨ What I Built

### 🏠 Landing — `/`

A first-time experience designed to explain ABTalks within seconds.

It communicates:

* What the 60-day challenge is
* Why proof of work matters
* How the daily loop works
* Available coding tracks
* What the student's journey can become

**Goal:** Turn curiosity into commitment.

---

### 📊 Student Dashboard — `/dashboard`

The student's command center.

It answers two questions immediately:

> **Where am I?**

and

> **What should I do today?**

The dashboard includes:

* 🔥 Current streak
* 🎯 Today's mission
* 📈 60-day progress
* ⚡ Momentum score
* 🗓️ Interactive contribution journey
* 🏆 Achievements
* 📍 Student standing
* 🌱 Build milestones
* 📖 Learning journal
* 🌙 Night-Owl Grace Period

**Goal:** Make progress visible and the next action obvious.

---

### 🛠️ Challenge Day — `/day/12`

The complete experience for a single challenge day.

A student can:

* Read the mission
* Understand what needs to be built
* See expected output
* Submit GitHub repository proof
* Submit GitHub commit proof
* Submit LinkedIn proof
* Write a reflection
* Save learning notes
* Share their progress
* Complete the day

**Goal:** Remove friction between "I need to build" and "I finished today's work."

---

# 💡 Product Decisions

This isn't just a visual redesign.

Several features were intentionally designed around real student behavior.

## ⚡ Momentum > Streak

A streak only tells you:

> "How many consecutive days did you complete?"

Momentum asks:

> **"How consistently are you moving forward?"**

The Momentum score combines signals such as:

* Daily completion
* GitHub proof
* LinkedIn proof
* Reflections
* Recent consistency

This makes progress feel more meaningful than a single number.

---

## 🌙 Night-Owl Grace Period

College students don't always build at 6 PM.

Sometimes the coding happens at **1 AM**.

ABTalks therefore includes a Night-Owl Grace Period:

> **Complete your work before 4:00 AM and it still counts toward the previous day.**

The feature is designed around the actual behavior of students rather than forcing an arbitrary schedule.

---

## 🌱 Build Journey

A streak tells you that you showed up.

A Build Journey tells you:

> **"Look how far you've come."**

Milestones represent increasing technical confidence:

```text
First Landing Page
       ↓
First Full Project
       ↓
First Deployment
       ↓
First API
       ↓
Advanced Project
       ↓
60-Day Completion
```

This separates **consistency** from **growth**.

---

## 📖 Learning Journal

Building is only half the journey.

After completing a mission, students can record:

> **What did I learn today?**

Reflections become part of a lightweight learning journal.

After 60 days, the student doesn't just have:

**60 completed days.**

They have:

**60 pieces of evidence showing how they grew.**

---

## 🧠 Resilient Streaks

Missing a day shouldn't make a student abandon a 60-day challenge.

Instead of:

> ❌ You failed. Start again.

ABTalks says:

> **You missed yesterday. That's okay. Today is still yours.**

The recovery experience is intentionally designed to encourage students to return.

---

# 🎨 Design Philosophy

The product is designed **mobile-first at 390px** because that is how the hackathon evaluates the submission — and how the target audience is expected to use the product.

The visual language combines:

**Developer tooling + productivity software + learning motivation**

with a distinct ABTalks identity.

### Design principles

* Strong visual hierarchy
* Minimal cognitive load
* Large, readable numbers
* Clear primary actions
* Comfortable touch targets
* Subtle motion
* Purposeful color
* Accessible contrast
* No unnecessary decoration

The interface supports three appearance modes:

### ☀️ Light

Clean, warm, and highly readable.

### 🌙 Dark

Designed for comfortable late-night coding sessions.

### 🖤 OLED Midnight

A deeper black theme optimized for OLED displays and low-light environments.

Theme preference persists across sessions.

---

# 📱 Mobile-First

The primary design target is:

```text
390px
```

The experience is also responsive for larger screens, but mobile is treated as the **primary product surface**, not a compressed desktop layout.

---

# 🧩 Core Experience

The entire product is built around one simple loop:

```text
        DISCOVER
           ↓
     Today's Mission
           ↓
          BUILD
           ↓
      Submit Proof
           ↓
         PROVE
           ↓
     Momentum Grows
           ↓
         RETURN
           ↓
      Build Tomorrow
```

The goal isn't to make students stare at a dashboard.

The goal is to make them **come back and build again tomorrow.**

---

# 🛠️ Tech Stack

| Technology          | Purpose                 |
| ------------------- | ----------------------- |
| **Next.js 14**      | Application framework   |
| **TypeScript**      | Type safety             |
| **Tailwind CSS**    | Styling                 |
| **CSS Variables**   | Theme system            |
| **Lucide React**    | Icons                   |
| **Local Mock Data** | Student/challenge state |
| **React State**     | Interactive flows       |

### No backend required

This hackathon explicitly allows mocked data.

The application intentionally does **not** require:

* Authentication
* MongoDB
* Production database
* Real GitHub API
* Real LinkedIn API
* Admin dashboard

The focus is on the **student experience**.

---

# 🗺️ Route Map

The three required hackathon routes are:

```text
/
/dashboard
/day/12
```

---

# ⚡ Quick Start

### 1. Clone

```bash
git clone https://github.com/YOUR_USERNAME/abtalks-redesign.git
cd abtalks-redesign
```

### 2. Install dependencies

```bash
npm install
```

### 3. Start development server

```bash
npm run dev
```

Open:

```text
http://localhost:3000
```

### 4. Production build

```bash
npm run build
npm run start
```

---

# 🧪 Demo States

The application includes mocked student states to demonstrate real-world edge cases.

### Active Student

```text
Day 12
11+ day streak
Active momentum
```

### New Student

```text
Day 1
0 streak
No previous builds
```

### Recovered Student

```text
Missed yesterday
Returned today
Streak recovery experience
```

These states make it possible to evaluate how the product behaves beyond the "perfect user" scenario.

---

# 🏆 Hackathon Focus

This project was designed specifically around the judging requirements:

### Mobile-first

The experience is optimized for the required **390px viewport**.

### Product thinking

Features such as Momentum, Night-Owl Grace, Build Journey, and resilient streak recovery go beyond simply displaying requirements.

### Real-world edge cases

The experience handles:

* First-day users
* Missed days
* Returning students
* Incomplete profiles

### Proof of work

GitHub and LinkedIn submissions are treated as a core part of the product loop.

### AI-assisted development

The project was built through an iterative AI-assisted development workflow.

The prompts and development process are documented in:

`PROMPTS.md`

---

# 🤖 AI Usage

This project was developed using AI as an active development partner for:

* Product architecture
* UX exploration
* Component generation
* TypeScript implementation
* Responsive design
* Theme system
* Interaction design
* Debugging
* Visual refinement
* Documentation

The actual AI development history is documented in:

```text
PROMPTS.md
```

The goal was not to generate the entire application in one shot, but to **iterate, test, refine, and improve the product through AI-assisted development.**

---

# 📸 The Three Screens

| Route        | Purpose                                 |
| ------------ | --------------------------------------- |
| `/`          | Convince a new student to start         |
| `/dashboard` | Show progress and today's next action   |
| `/day/12`    | Help the student build and submit proof |

Together they form the complete ABTalks daily loop.

---

# 🌐 Live Demo

**Coming soon**

> The live deployment URL will be added here after deployment.

---

# 👨‍💻 Built For

**ABTalks Vibe Code Hackathon**

### Problem Statement 1 — Redesign ABTalks

Built with the goal of turning a functional coding challenge into a product students actually want to return to.

---

## The Goal

A student should open ABTalks at 1 AM after a long day of college and immediately know:

> **What am I building today?**

Then after finishing:

> **I did it. I'm one day closer.**

And tomorrow:

> **Let's build again.**
