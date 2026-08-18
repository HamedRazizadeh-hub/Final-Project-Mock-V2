'use client';

import Link from 'next/link';
import { Job } from '@/lib/jobs';
import { scoreJob } from '@/lib/match';
import { useApp } from '@/lib/store';

export default function MatchSummary({ job }: { job: Job }) {
  const { skills, addSkill } = useApp();
  const score = scoreJob(job, skills);
  const ringColor = score.match >= 50 ? 'var(--green)' : '#9ca3af';
  const cardClass = score.match >= 75 ? 'card card-green' : score.match >= 50 ? 'card card-blue' : 'card';

  return (
    <section className={cardClass}>
      <div className="row" style={{ gap: 14, alignItems: 'center', marginBottom: 16 }}>
        <span
          className="ring"
          style={{ background: `conic-gradient(${ringColor} 0 ${score.match}%, #e6eaf0 ${score.match}% 100%)` }}
        >
          <span>{score.match}%</span>
        </span>
        <div>
          <p style={{ margin: 0, fontFamily: "'Roboto Condensed', sans-serif", fontSize: 21, fontWeight: 700, color: 'var(--navy)' }}>
            {score.label}
          </p>
          <p className="muted" style={{ margin: '2px 0 0', fontSize: 13 }}>
            {score.have.length} of {job.req.length} required skills
          </p>
        </div>
      </div>

      <p style={{ margin: '0 0 8px', fontSize: 12, fontWeight: 600, letterSpacing: 0.4, textTransform: 'uppercase', color: '#065f46' }}>
        You match
      </p>
      <div className="row" style={{ gap: 6, marginBottom: 14 }}>
        {score.have.map((h) => (
          <span key={h} className="chip chip-have">✓ {h}</span>
        ))}
      </div>

      {score.missing.length > 0 ? (
        <>
          <p style={{ margin: '0 0 8px', fontSize: 12, fontWeight: 600, letterSpacing: 0.4, textTransform: 'uppercase', color: '#92400e' }}>
            Missing — tap to add to your profile
          </p>
          <div className="row" style={{ gap: 6 }}>
            {score.missing.map((m) => (
              <button key={m} className="chip chip-missing" onClick={() => addSkill(m)}>
                + {m}
              </button>
            ))}
          </div>
        </>
      ) : null}

      <details style={{ marginTop: 16 }}>
        <summary style={{ cursor: 'pointer', fontWeight: 500, color: 'var(--navy)' }}>Why this match?</summary>
        <p className="muted" style={{ margin: '10px 0 0', fontSize: 14 }}>
          You cover {score.have.length} of {job.req.length} required skills for this role at {job.company}. Adding a
          missing skill to your profile updates this score immediately.
        </p>
      </details>

      {score.match < 50 ? (
        <div className="stack" style={{ marginTop: 16, gap: 8 }}>
          <Link href="/jobs" className="btn btn-primary btn-block">View Better Matches</Link>
          <Link href="/jobs" className="btn btn-ghost btn-block">Back to Results</Link>
        </div>
      ) : null}
    </section>
  );
}
