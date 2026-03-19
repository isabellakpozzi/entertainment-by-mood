# Moodflix — Entertainment by Mood

An AI-powered web application that recommends movies, books, and TV series tailored to your current mood, feelings, and demographics using the Anthropic Claude API.

## Features

- **3-step onboarding flow** — demographics, mood check-in, and cravings input
- **Deeply personalized recommendations** — Claude analyzes your emotional state, life stage, and preferences to suggest 3 movies, 3 books, and 3 TV series
- **Rich UI with animations** — smooth Framer Motion transitions, a warm dark color palette, and glassmorphism-inspired card design
- **Expandable cards** — each recommendation includes an emotional invocation, a personalized explanation, and a detailed "why this was chosen for you" section
- **Content filtering** — specify genres you enjoy and content you want to avoid
- **Zero data storage** — your responses are sent directly to the AI and never persisted

## Tech Stack

- **Next.js 14** (App Router)
- **TypeScript**
- **Tailwind CSS** with custom color palette (midnight purples + warm oranges)
- **Framer Motion** for page transitions and micro-animations
- **Anthropic SDK** (`@anthropic-ai/sdk`) — claude-sonnet-4-6 model
- **Lucide React** for icons

## Setup

### 1. Clone the repository

```bash
git clone <your-repo-url>
cd entertainment-by-mood
```

### 2. Install dependencies

```bash
npm install
```

### 3. Configure environment variables

Copy the example env file and add your Anthropic API key:

```bash
cp .env.local.example .env.local
```

Open `.env.local` and replace the placeholder:

```
ANTHROPIC_API_KEY=your_anthropic_api_key_here
```

Get your API key from [console.anthropic.com](https://console.anthropic.com).

### 4. Run the development server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

## How It Works

1. **Step 1 — Demographics**: The user provides their age range, gender, occupation/life stage, and optional location. This context helps Claude pick characters and storylines the user will relate to.

2. **Step 2 — Mood**: The user selects their current mood from 12 options, describes their feelings in free text, optionally shares recent events, and rates their energy level.

3. **Step 3 — Cravings**: The user describes what they want to feel after watching/reading, whether they prefer escapism or realism, selects preferred genres, and flags content they want to avoid.

4. **AI Processing**: The form data is sent to `/api/recommendations`, which constructs a detailed prompt and calls `claude-sonnet-4-6` via the Anthropic SDK. Claude responds with a structured JSON object containing 3 movies, 3 books, and 3 TV series, each with:
   - Title, year, creator, genre
   - A personalized explanation tailored to this specific user
   - An emotional invocation (evocative one-liner)
   - A deeper "why suggested" rationale referencing audience reception
   - An overall theme and a warm personal note

5. **Results**: Recommendations are displayed in animated cards organized by category, with expandable detail sections.

## Environment Variables

| Variable | Description |
|----------|-------------|
| `ANTHROPIC_API_KEY` | Your Anthropic API key (required) |

## Project Structure

```
src/
├── app/
│   ├── layout.tsx              # Root layout with metadata
│   ├── page.tsx                # Main page with multi-step form logic
│   ├── globals.css             # Global styles + Tailwind directives
│   └── api/
│       └── recommendations/
│           └── route.ts        # POST endpoint — calls Claude API
├── components/
│   ├── StepIndicator.tsx       # Animated progress indicator
│   ├── DemographicsStep.tsx    # Step 1: age, gender, occupation, location
│   ├── MoodStep.tsx            # Step 2: mood picker, feelings textarea, energy
│   ├── CravingsStep.tsx        # Step 3: aspirations, genres, content warnings
│   ├── LoadingState.tsx        # Animated loading screen with rotating messages
│   ├── RecommendationCard.tsx  # Individual recommendation with expand/collapse
│   └── RecommendationsOutput.tsx # Full results layout with 3 sections
└── types/
    └── index.ts                # TypeScript interfaces for all data shapes
```

## License

MIT
