# Coy — Discover Tab

A swipe-based discovery feature for Coy, built as a standalone app.

## Tech Stack

- **Frontend**: Next.js 14, React, Tailwind CSS, Framer Motion
- **Backend**: Next.js API Routes
- **Database**: JSON file store

## Setup

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

## API Endpoints

| Method | Route | Description |
|--------|-------|-------------|
| GET | `/api/feed` | Profiles the user hasn't swiped on |
| POST | `/api/swipe` | Record a like/pass, returns match status |
| GET | `/api/matches` | All mutual matches |

## Features

- Swipe right to like, left to pass (drag on mobile, buttons on desktop)
- Match detection when both users like each other
- "It's a Match!" screen with confetti
- Matches view with all mutual matches
- Persistent swipes and matches across reloads
- 32 seeded profiles with 12 pre-set to like the current user
