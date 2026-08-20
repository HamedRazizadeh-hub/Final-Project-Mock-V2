'use client';

import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useState } from 'react';
import ApplicationStatus from '@/components/ApplicationStatus';
import MatchSummary from '@/components/MatchSummary';
import RatingPanel from '@/components/RatingPanel';
import { freshnessFor, getJob } from '@/lib/jobs';
import { useApp } from '@/lib/store';

export default function JobDetails({ id }: { id: string }) {
  const job = getJob(id)!;
  const router = useRouter();
  const { loggedIn, saved, toggleSave, setStatus } = useApp();
  const [askApply, setAskApply] = useState(false);
  const freshness = freshnessFor(job);

  return (
    <>
      <section className="hero">
        <div className="wrap" style={{ paddingTop: 30, paddingBottom: 36 }}>
          <Link href="/jobs" style={{ color: '#9dbcf5', fontSize: 14 }}>Back to results</Link>
          <div className="row" style={{ gap: 26, alignItems: 'center', justifyContent: 'space-between', marginTop: 18 }}>
            <div className="row" style={{ gap: 16, flex: '1 1 340px', alignItems: 'flex-start' }}>
              <span
                className="job-logo"
                style={{ width: 56, height: 56, flex: '0 0 56px', borderRadius: 12, background: 'rgba(255,255,255,0.15)', color: '#fff', fontSize: 19 }}
              >
                {job.logoInitials}
              </span>
              <div style={{ minWidth: 0 }}>
                <p style={{ margin: '0 0 4px', color: '#9dbcf5', fontWeight: 500 }}>{job.company}</p>
                <h1 style={{ fontSize: 32, marginBottom: 8 }}>{job.title}</h1>
                <p style={{ margin: 0, fontSize: 14 }}>
                  {job.city} - {job.workType} - {job.employmentType} - via {job.source}
                </p>
              </div>
            </div>
            <div className="stack" style={{ gap: 10, flex: '0 0 auto', justifyItems: 'end' }}>
              <button
                className="btn btn-green btn-lg"
                onClick={() => {
                  window.open('https://example.com/apply', '_blank', 'noopener');
                  if (loggedIn) setAskApply(true);
                }}
              >
                Apply on company site
              </button>
              {loggedIn ? (
                <button
                  className="btn"
                  style={{ background: 'rgba(255,255,255,0.1)', color: '#fff', border: '1px solid rgba(255,255,255,0.3)' }}
                  onClick={() => toggleSave(job.id)}
                >
                  {saved[job.id] ? 'Saved' : 'Save job'}
                </button>
              ) : null}
            </div>
          </div>
        </div>
      </section>

      <section className="wrap split" style={{ padding: '24px 22px 64px' }}>
        <div className="detail-main stack">
          <section className="card">
            <h2 style={{ marginBottom: 10 }}>About the role</h2>
            <p style={{ margin: 0, lineHeight: 1.6, color: '#4a5361', textWrap: 'pretty' }}>{job.about}</p>
          </section>

          <section className="card card-lav">
            <h2 style={{ marginBottom: 12 }}>Requirements</h2>
            <ul style={{ margin: 0, paddingLeft: 18, display: 'grid', gap: 8 }}>
              {job.requirements.map((requirement) => (
                <li key={requirement} style={{ color: '#3d4657' }}>{requirement}</li>
              ))}
            </ul>
          </section>

          <section className="card">
            <h2 style={{ marginBottom: 12 }}>Skills</h2>
            <div className="row" style={{ gap: 8 }}>
              {job.req.length > 0 ? job.req.map((skill) => <span key={skill} className="chip">{skill}</span>) : <span className="chip">Skills not listed</span>}
            </div>
          </section>

          <section className="card">
            <h2 style={{ marginBottom: 12 }}>Job details</h2>
            <div className="detail-grid">
              <p><strong>Location</strong><span>{job.city}</span></p>
              <p><strong>Work mode</strong><span>{job.workType}</span></p>
              <p><strong>Employment</strong><span>{job.employmentType}</span></p>
              <p><strong>Experience</strong><span>{job.experienceYears}+ years</span></p>
              <p><strong>Salary</strong><span>{job.salary ?? 'Salary not listed'}</span></p>
              <p><strong>Source</strong><span>{job.source}</span></p>
            </div>
          </section>

          <RatingPanel jobId={job.id} />
        </div>

        <aside className="detail-side stack" style={{ gap: 14 }}>
          {loggedIn ? (
            <MatchSummary job={job} />
          ) : (
            <section className="card card-navy">
              <p style={{ margin: '0 0 6px', fontFamily: "'Roboto Condensed', sans-serif", fontSize: 21, fontWeight: 700 }}>
                Does this job fit you?
              </p>
              <p style={{ margin: '0 0 18px', color: 'rgba(255,255,255,0.75)', fontSize: 14 }}>
                Log in to see your personal match score and the reasons behind it.
              </p>
              <Link href="/login" className="btn btn-light btn-block">See your match</Link>
            </section>
          )}

          <section className="card card-blue">
            <p style={{ margin: '0 0 8px', fontSize: 13, fontWeight: 600, color: 'var(--navy-2)' }}>Listing freshness / trust</p>
            <p style={{ margin: '0 0 8px', fontFamily: "'Roboto Condensed', sans-serif", fontSize: 21, fontWeight: 700, color: 'var(--navy)' }}>
              {freshness.label}
            </p>
            <p style={{ margin: 0, fontSize: 13, color: '#4a5361' }}>
              Posted {freshness.detail}. {job.activeSignal ? `${job.activeSignal}. ` : ''}
              {job.reposts ? `Seen reposted ${job.reposts} ${job.reposts === 1 ? 'time' : 'times'}. ` : ''}
              Applications go directly to {job.company}.
            </p>
          </section>

          {loggedIn && saved[job.id] ? (
            <section className="card">
              <h2 style={{ marginBottom: 10 }}>Application status</h2>
              <ApplicationStatus value={saved[job.id]} onChange={(status) => setStatus(job.id, status)} />
            </section>
          ) : null}
        </aside>
      </section>

      {askApply ? (
        <div className="modal-scrim">
          <div className="modal" role="dialog" aria-label="Did you apply?">
            <h2 style={{ fontSize: 21, marginBottom: 8 }}>Did you apply?</h2>
            <p className="muted" style={{ margin: '0 0 22px', fontSize: 14 }}>We can keep the status in your saved jobs.</p>
            <div className="stack" style={{ gap: 10 }}>
              <button
                className="btn btn-green btn-block"
                onClick={() => {
                  if (!saved[job.id]) toggleSave(job.id);
                  setStatus(job.id, 'APPLIED');
                  setAskApply(false);
                  router.push('/saved');
                }}
              >
                Yes, mark as Applied
              </button>
              <button className="btn btn-ghost btn-block" onClick={() => setAskApply(false)}>Not yet</button>
            </div>
          </div>
        </div>
      ) : null}
    </>
  );
}
