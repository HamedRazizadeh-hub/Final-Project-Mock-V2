'use client';

import { useMemo, useState } from 'react';
import Link from 'next/link';
import ApplicationStatus from '@/components/ApplicationStatus';
import EmptyState from '@/components/EmptyState';
import JobStatusSummary from '@/components/JobStatusSummary';
import { getJob } from '@/lib/jobs';
import { ratingFor, scoreJob } from '@/lib/match';
import { JOB_STATES, JobState, useApp } from '@/lib/store';

export default function SavedPage() {
  const { loggedIn, saved, skills, ratings, setStatus, toggleSave } = useApp();
  const [statusFilter, setStatusFilter] = useState<JobState | 'ALL'>('ALL');
  const items = Object.keys(saved)
    .map((id) => getJob(id))
    .filter((j): j is NonNullable<ReturnType<typeof getJob>> => Boolean(j));
  const counts = useMemo(
    () =>
      JOB_STATES.reduce(
        (acc, state) => ({ ...acc, [state]: items.filter((job) => saved[job.id] === state).length }),
        {} as Record<JobState, number>,
      ),
    [items, saved],
  );
  const filteredItems = statusFilter === 'ALL' ? items : items.filter((job) => saved[job.id] === statusFilter);

  return (
    <>
      <section className="hero">
        <div className="wrap hero-split">
          <div>
            <h1 style={{ fontSize: 32 }}>Your saved opportunities</h1>
            <p style={{ margin: '8px 0 0', fontSize: 16 }}>
              Keep your favourite jobs in one place and track what you applied to.
            </p>
          </div>
        </div>
      </section>

      <section className="wrap" style={{ padding: '24px 22px 64px' }}>
        {!loggedIn ? (
          <EmptyState title="Log in to save jobs" text="Saved jobs and application status live in your account.">
            <Link href="/login" className="btn btn-primary">Log in</Link>
            <Link href="/register" className="btn btn-ghost">Create account</Link>
          </EmptyState>
        ) : (
          <div className="split saved-layout">
            <div className="split-main stack" style={{ gap: 12 }}>
              {items.length === 0 ? (
                <EmptyState title="Nothing saved yet" text="Save a job while browsing and it appears here.">
                  <Link href="/jobs" className="btn btn-primary">Find jobs</Link>
                </EmptyState>
              ) : filteredItems.length === 0 ? (
                <div className="dashed center">
                  <p style={{ margin: '0 0 6px', fontFamily: "'Roboto Condensed', sans-serif", fontSize: 20, fontWeight: 700, color: 'var(--navy)' }}>
                    No jobs in this status
                  </p>
                  <p className="muted" style={{ margin: '0 0 18px' }}>Choose another status or show the full list.</p>
                  <button className="btn btn-primary" onClick={() => setStatusFilter('ALL')}>Show all jobs</button>
                </div>
              ) : (
                filteredItems.map((job) => {
                  const score = scoreJob(job, skills);
                  const status = saved[job.id];
                  const rating = ratingFor(job.id, ratings[job.id]);
                  return (
                    <article
                      key={job.id}
                      className="job-card"
                      style={{
                        alignItems: 'center',
                        borderLeftColor: score.accent,
                        background:
                          status === 'APPLIED' || status === 'ACCEPTED'
                            ? 'var(--green-tint)'
                            : status === 'REJECTED' || status === 'DECLINED'
                              ? '#f6f7f9'
                              : '#fff',
                      }}
                    >
                      <span className="job-logo" style={{ background: job.logoBg, color: job.logoFg }}>{job.logoInitials}</span>
                      <div className="job-body">
                        <h3 style={{ margin: '0 0 3px' }}>{job.title}</h3>
                        <p style={{ margin: 0, fontSize: 14, color: '#4a5361' }}>
                          {job.company} - {job.city} - {job.workType} - star {rating.avg.toFixed(1)}
                        </p>
                      </div>
                      <div className="job-side">
                        <span className="badge" style={{ background: score.bg, color: score.fg }}>
                          {score.match}% - {score.label}
                        </span>
                        <ApplicationStatus value={status} onChange={(s) => setStatus(job.id, s)} />
                      </div>
                      <div className="row" style={{ gap: 8, flex: '0 0 auto' }}>
                        <Link href={`/jobs/${job.id}`} className="btn btn-primary">View</Link>
                        <button className="btn btn-ghost" onClick={() => toggleSave(job.id)}>Remove</button>
                      </div>
                    </article>
                  );
                })
              )}
            </div>
            <JobStatusSummary counts={counts} total={items.length} active={statusFilter} onSelect={setStatusFilter} />
          </div>
        )}
      </section>
    </>
  );
}
