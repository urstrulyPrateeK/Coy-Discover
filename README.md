# Coy -> Discover Tab

A swipe-based discovery feature for [Coy](https://app.getcoy.com), built as a standalone Next.js app. Swipe right to like, left to pass — matches happen only when both sides like each other.

## Tech Stack

| Layer    | Tool                                              |
| -------- | ------------------------------------------------- |
| Frontend | Next.js 14, React 18, Tailwind CSS, Framer Motion |
| Backend  | Next.js API Routes                                |
| Storage  | JSON file store (persists across reloads)         |

## Getting Started

```bash
git clone https://github.com/urstrulyPrateeK/Coy-Discover.git
cd Coy-Discover
npm install
npm run dev
```

Open **http://localhost:3000** — the app defaults to the Discover tab.

## API Reference

| Method   | Endpoint         | Description                                                     |
| -------- | ---------------- | --------------------------------------------------------------- |
| `GET`  | `/api/feed`    | Returns profiles the user hasn't swiped on yet                  |
| `POST` | `/api/swipe`   | Records a like or pass; returns `{ matched, matchedProfile }` |
| `GET`  | `/api/matches` | Returns all mutual matches                                      |

**POST /api/swipe** expects:

```json
{ "profileId": 1, "action": "like" }
```

## What's Inside

- **32 seeded profiles** — name, age, photo, bio, city/college, interests
- **12 profiles** pre-configured to like the current user (so matches happen during demo)
- **Swipe cards** with drag gestures (mobile) and like/pass buttons (desktop)
- **LIKE / NOPE overlays** that fade in as you drag
- **"It's a Match!" screen** with confetti when both sides like each other
- **Matches tab** showing all mutual matches
- **Privacy** — who liked you is never exposed unless it's mutual
- **Persistence** — swipes and matches survive page reloads

## Project Structure

```
src/
├── app/
│   ├── api/
│   │   ├── feed/route.js
│   │   ├── swipe/route.js
│   │   └── matches/route.js
│   ├── globals.css
│   ├── layout.js
│   └── page.js
├── components/
│   ├── DiscoverTab.js
│   ├── SwipeCard.js
│   ├── MatchModal.js
│   ├── MatchesTab.js
│   ├── HomeTab.js
│   ├── EmptyState.js
│   └── TabBar.js
└── lib/
    └── db.js
data/
├── profiles.json
├── swipes.json
└── matches.json
```

## What's Inside

- **32 seeded profiles** — name, age, photo, bio, city/college, interests
- **12 profiles** pre-configured to like the current user (so matches happen during demo)
- **Swipe cards** with drag gestures (mobile) and like/pass buttons (desktop)
- **LIKE / NOPE overlays** that fade in as you drag
- **"It's a Match!" screen** with confetti when both sides like each other
- **Matches tab** showing all mutual matches
- **Privacy** — who liked you is never exposed unless it's mutual
- **Persistence** — swipes and matches survive page reloads

## Project Structure

```
src/
├── app/
│   ├── api/
│   │   ├── feed/route.js
│   │   ├── swipe/route.js
│   │   └── matches/route.js
│   ├── globals.css
│   ├── layout.js
│   └── page.js
├── components/
│   ├── DiscoverTab.js
│   ├── SwipeCard.js
│   ├── MatchModal.js
│   ├── MatchesTab.js
│   ├── HomeTab.js 
│   ├── EmptyState.js
│   └── TabBar.js
└── lib/
    └── db.js
data/
├── profiles.json
├── swipes.json
└── matches.json
```
