# TOPIK AI Coach

A frontend MVP prototype for a goal-driven Korean learning app for TOPIK I Level 1-2.

This first version is intentionally frontend-only:

- No Supabase connection yet
- No OpenAI API connection yet
- All pages use mock data and local React state
- All core screens are clickable in one app flow

## Tech Stack

- Next.js App Router
- TypeScript
- Tailwind CSS
- Local mock data

## Included Pages

- Landing page
- Dashboard
- Goal setup page
- Mission list page
- Mission detail page
- Practice page
- Mistake notebook page
- Mock test page

## MVP Features

- Choose TOPIK Level 1 or Level 2
- Set exam date, weekly study days, daily study time, and current level
- View dashboard progress, countdown, streak, and today missions
- Browse mission cards with progress bars
- Open mission details with five-part mission structure
- Try a practice question and receive simple coach feedback
- Automatically add wrong practice answers to the mistake notebook
- Take a simple TOPIK I mock test with score and recommended weak area
- See a friendly AI coach panel across the app

## Local Setup

Install dependencies:

```bash
pnpm install
```

Start the development server:

```bash
pnpm dev
```

Open:

```text
http://localhost:3000
```

## Suggested Next Build Order

1. Expand the mission system and add more real TOPIK I lesson content.
2. Save goal, mission progress, mistakes, and quiz attempts in Supabase.
3. Add Supabase auth.
4. Connect OpenAI for coach feedback, mistake explanations, and roleplay.
5. Add real listening audio after the learning loop is stable.

## Planned Database Tables

- users
- goals
- missions
- user_mission_progress
- mistakes
- quiz_questions
- quiz_attempts
