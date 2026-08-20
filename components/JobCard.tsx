'use client';

import Link from 'next/link';
import { freshnessFor, Job } from '@/lib/jobs';
import { ratingFor, scoreJob } from '@/lib/match';
import { JOB_STATE_LABELS, useApp } from '@/lib/store';

export default function JobCard({ job }: { job: Job }) {
  const { loggedIn, skills, saved, toggleSave, ratings } = useApp();
  const score = scoreJob(job, skills);
  const rating = ratingFor(job.id, ratings[job.id]);
  const isSaved = Boolean(saved[job.id]);
  const freshness = freshnessFor(job);

  return (
    <article className="job-card" style={{ borderLeftColor: score.accent }}>
      <span className="job-logo" style={{ background: job.logoBg, color: job.logoFg }}>
        {job.logoInitials}
      </span>

      <div className="job-body">
        <h3 style={{ margin: '0 0 3px' }}>{job.title}</h3>
        <p style={{ margin: '0 0 10px', fontSize: 14, color: '#4a5361' }}>
          {job.company} - {job.city} - {job.workType} - {job.employmentType}
        </p>
        <div className="row" style={{ gap: 6, alignItems: 'center' }}>
          {job.req.slice(0, 4).map((r) => (
            <span key={r} className={'chip' + (skills.includes(r) ? ' chip-have' : '')} style={{ fontSize: 12 }}>
              {r}
            </span>
          ))}
          {job.req.length === 0 ? <span className="chip" style={{ fontSize: 12 }}>Skills not listed</span> : null}
          <span className="chip chip-blue" style={{ fontSize: 12 }}>{job.field}</span>
          <span style={{ fontSize: 12, fontWeight: 600, color: '#b45309' }}>
            star {rating.avg.toFixed(1)} ({rating.total})
          </span>
          <span style={{ fontSize: 12, color: '#9ca3af' }}>via {job.source}</span>
        </div>
      </div>

      <div className="job-side">
        {loggedIn ? (
          <span className="badge" style={{ background: score.bg, color: score.fg }}>
            {score.match}% Match
          </span>
        ) : (
          <Link href="/login" className="pill" style={{ borderStyle: 'dashed', background: '#f7f9fd', color: 'var(--navy)' }}>
            See your match
          </Link>
        )}
        <span className={`badge freshness-${freshness.tone}`}>
          {freshness.label} - {freshness.detail}
        </span>
        {isSaved ? <span className="chip chip-blue">{JOB_STATE_LABELS[saved[job.id]]}</span> : null}
        <div className="row" style={{ gap: 8 }}>
          {loggedIn ? (
            <button
              onClick={() => toggleSave(job.id)}
              aria-label={isSaved ? 'Remove from saved' : 'Save this job'}
              className="btn btn-ghost"
              style={{ width: 36, padding: 0, background: isSaved ? 'var(--green-tint)' : '#fff', color: isSaved ? '#065f46' : 'var(--muted)' }}
            >
              {isSaved ? 'Saved' : 'Save'}
            </button>
          ) : null}
          <Link href={`/jobs/${job.id}`} className="btn btn-primary">
            View Job
          </Link>
        </div>
      </div>
    </article>
  );
}
