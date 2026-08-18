'use client';

import { ratingFor } from '@/lib/match';
import { useApp } from '@/lib/store';
import LockedFeature from './LockedFeature';
import StarRating from './StarRating';

/** Ratings only — by design there is no free-text review input. */
export default function RatingPanel({ jobId }: { jobId: string }) {
  const { loggedIn, ratings, rate } = useApp();
  const mine = ratings[jobId] || 0;
  const { avg, total, bars } = ratingFor(jobId, mine || undefined);

  const body = (
    <>
      <div className="row" style={{ gap: 26, alignItems: 'flex-start' }}>
        <div className="center" style={{ flex: '0 0 auto', minWidth: 130 }}>
          <p style={{ margin: 0, fontFamily: "'Roboto Condensed', sans-serif", fontSize: 44, fontWeight: 700, lineHeight: 1, color: 'var(--navy)' }}>
            {avg.toFixed(1)}
          </p>
          <div style={{ display: 'flex', justifyContent: 'center', margin: '6px 0 4px' }}>
            <StarRating value={Math.round(avg)} />
          </div>
          <p className="muted" style={{ margin: 0, fontSize: 13 }}>{total} ratings</p>
        </div>
        <div style={{ flex: '1 1 240px', minWidth: 0, display: 'grid', gap: 6 }}>
          {bars.map((b) => (
            <div key={b.stars} style={{ display: 'flex', gap: 10, alignItems: 'center' }}>
              <span className="muted" style={{ fontSize: 13, flex: '0 0 34px' }}>{b.stars} ★</span>
              <span className="bar"><span style={{ width: `${b.pct}%` }} /></span>
              <span style={{ fontSize: 12, color: '#9ca3af', flex: '0 0 38px', textAlign: 'right' }}>{b.pct}%</span>
            </div>
          ))}
        </div>
      </div>

      {loggedIn ? (
        <div className="row" style={{ marginTop: 18, borderTop: '1px solid #eef2f7', paddingTop: 16, justifyContent: 'space-between', alignItems: 'center' }}>
          <div>
            <p style={{ margin: '0 0 2px', fontWeight: 600, color: 'var(--navy)' }}>Rate this job</p>
            <p className="muted" style={{ margin: 0, fontSize: 13 }}>
              {mine ? `You rated this job ${mine} out of 5` : 'Tap a star — no written comments, ratings only'}
            </p>
          </div>
          <StarRating value={mine} onRate={(n) => rate(jobId, n)} />
        </div>
      ) : null}
    </>
  );

  return (
    <section className="card locked">
      <h2 style={{ marginBottom: 14 }}>Candidate rating</h2>
      {loggedIn ? body : <LockedFeature message="Create an account to see and give ratings.">{body}</LockedFeature>}
    </section>
  );
}
