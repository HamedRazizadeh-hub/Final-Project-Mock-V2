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
            Match based on available job information.
          </p>
        </div>
      </div>

      <h2 style={{ marginBottom: 8 }}>Why this matches</h2>
      <ul style={{ margin: '0 0 14px', paddingLeft: 18, display: 'grid', gap: 6, color: '#3d4657' }}>
        {score.availableFactors.map((factor) => (
          <li key={factor}>{factor}</li>
        ))}
      </ul>

      {score.have.length > 0 ? (
        <div className="row" style={{ gap: 6, marginBottom: 14 }}>
          {score.have.map((skill) => (
            <span key={skill} className="chip chip-have">Matched: {skill}</span>
          ))}
        </div>
      ) : null}

      {score.missing.length > 0 ? (
        <>
          <p style={{ margin: '0 0 8px', fontSize: 12, fontWeight: 600, letterSpacing: 0.4, textTransform: 'uppercase', color: '#92400e' }}>
            Missing skills
          </p>
          <div className="row" style={{ gap: 6 }}>
            {score.missing.map((skill) => (
              <button key={skill} className="chip chip-missing" onClick={() => addSkill(skill)}>
                Add {skill}
              </button>
            ))}
          </div>
        </>
      ) : null}

      {score.considerations.length > 0 ? (
        <>
          <h2 style={{ margin: '16px 0 8px' }}>Things to consider</h2>
          <ul style={{ margin: 0, paddingLeft: 18, display: 'grid', gap: 6, color: '#4a5361' }}>
            {score.considerations.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </>
      ) : null}

      <details style={{ marginTop: 16 }}>
        <summary style={{ cursor: 'pointer', fontWeight: 500, color: 'var(--navy)' }}>Why this match?</summary>
        <p className="muted" style={{ margin: '10px 0 0', fontSize: 14 }}>
          This mock score uses structured Match Profile data and the listing fields that are available. Missing listing
          details are shown as unknown rather than counted against you.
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
