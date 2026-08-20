# JobMatch - Next.js prototype

High-fidelity interactive prototype. No backend, no real auth, no real AI.
State is mocked in a client context for the demo.

## Run

Requires Node 20.9+.

```bash
npm install
npm run dev
npm run build
```

## Stack

- Next.js 16.3.1 with App Router
- React 19.2
- TypeScript
- Plain CSS with design tokens in `app/globals.css`
- Client-side mock store in `lib/store.tsx`

## Routes

| Route | Page |
| --- | --- |
| `/` | Home search by job title, keyword or skill |
| `/jobs` | Find Jobs with filters, results, match and freshness signals |
| `/jobs/[id]` | Public Job Details with external apply loop |
| `/saved` | Saved Jobs and application status tracking |
| `/profile` | Structured Match Profile |
| `/resume` | Optional Resume Builder |
| `/login`, `/register` | Mock auth |

## Product Model

- **Guest flow** - guests can search, filter, view job details and apply externally.
- **Member flow** - members can manage a Match Profile, view match information, save jobs, apply externally, return to JobMatch and update status.
- **Mock jobs** - `lib/jobs.ts` generates 167 deterministic listings across frontend, backend, full-stack, data, cloud, DevOps, QA, product, UX, marketing, sales, support, finance, HR, operations, security and mobile.
- **Match** - `scoreJob()` in `lib/match.ts` compares available listing data with structured profile skills and explains available factors.
- **Freshness / trust** - listing age and repost information are displayed separately from match score.
- **Resume Builder** - optional; it reuses profile information and supports multiple work experience entries plus a secondary PDF export action.
- **Application status** - preserved states: SAVED, APPLIED, REJECTED, ACCEPTED, DECLINED.

## Components

`Navbar`, `Footer`, `JobCard`, `FilterPanel`, `JobDetails`, `MatchSummary`,
`RatingPanel`, `StarRating`, `LockedFeature`, `ProfileHeader`,
`ResumeWizard`, `ApplicationStatus`, `JobStatusSummary`, `EmptyState`,
`LoadingState`.
