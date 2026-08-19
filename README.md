# JobMatch — Next.js prototype

High-fidelity interactive prototype. No backend, no real auth, no real AI — all
state is mocked in a client context and persisted to localStorage.

## Run

Requires Node 20.9+ (Next 16 minimum).

```bash
npm install
npm run dev     # http://localhost:3000
npm run build   # production build
npm audit
```

`package-lock.json` is **not** committed — run `npm install` once and npm
generates it against the registry. (A hand-written lockfile would carry fake
integrity hashes.)

## Next 16 notes

- `app/jobs/[id]/page.tsx` is an async **server** component: in Next 16
  `params` is a `Promise` and must be awaited. It awaits `params`, 404s on an
  unknown id, and renders `components/JobDetails.tsx` — the client component
  holding the interactive parts (save, apply loop, rating, match).
- `generateStaticParams()` pre-renders the six mock job routes.
- No deprecated APIs: no `next/legacy/image`, no `AppDir` experimental flags,
  no `next/router`, no `getServerSideProps`.

## Stack

- Next.js **16.3.1**, **App Router**
- React 19.2
- TypeScript
- Plain CSS with design tokens (`app/globals.css`) — no CSS framework
- Client-side mock store (`lib/store.tsx`)

## Routes

| Route | Page |
| --- | --- |
| `/` | Home — "What do you want to do today?" |
| `/jobs` | Find Jobs — search, filters, results |
| `/jobs/[id]` | Job Details — match, rating, apply loop |
| `/saved` | Saved Jobs + application status |
| `/resume` | Resume hub → build wizard / CV upload |
| `/profile` | Candidate profile (view / edit) |
| `/login`, `/register` | Auth (mock) |

## How the mock works

- **Guest vs logged in** — `useApp()`; guests see jobs but match, save,
  ratings, saved and profile are locked behind login.
- **Match** — computed, not hardcoded: `scoreJob()` in `lib/match.ts`
  compares the job's required skills with the profile skills. Tapping a
  *Missing* chip adds the skill to the profile and every score updates.
- **Rating** — 5 stars only, no written comments. The user's star is added to
  the seeded distribution in `lib/jobs.ts`.
- **Resume → Profile** — the wizard and the CV upload both write skills into
  the same profile state that drives matching.
- **Application status** - backend-aligned job states: Saved / Applied /
  Rejected / Accepted / Declined, shown in Saved and Job Details.

## Components

`Navbar`, `Footer`, `PrimaryChoiceCard`, `JobCard`, `FilterPanel`,
`MatchSummary`, `RatingPanel`, `StarRating`, `LockedFeature`,
`ProfileHeader`, `ResumeWizard`, `UploadCv`, `ApplicationStatus`,
`EmptyState`, `LoadingState`.
