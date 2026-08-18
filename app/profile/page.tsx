'use client';

import Link from 'next/link';
import { useState } from 'react';
import EmptyState from '@/components/EmptyState';
import ProfileHeader from '@/components/ProfileHeader';
import { PROFILE, useApp } from '@/lib/store';

export default function ProfilePage() {
  const { loggedIn, skills, removeSkill } = useApp();
  const [editing, setEditing] = useState(false);

  if (!loggedIn) {
    return (
      <section className="wrap" style={{ padding: '64px 22px' }}>
        <EmptyState title="Log in to see your profile" text="Your profile is what makes matches accurate.">
          <Link href="/login" className="btn btn-primary">Log in</Link>
          <Link href="/register" className="btn btn-ghost">Create account</Link>
        </EmptyState>
      </section>
    );
  }

  return (
    <>
      <ProfileHeader editing={editing} onToggleEdit={() => setEditing((e) => !e)} />

      <section className="wrap split" style={{ padding: '24px 22px 64px' }}>
        <div className="detail-main stack">
          <section className="card">
            <h2 style={{ marginBottom: 10 }}>About</h2>
            {editing ? (
              <label className="field">
                <textarea rows={3} defaultValue={PROFILE.about} />
              </label>
            ) : (
              <p style={{ margin: 0, lineHeight: 1.6, color: '#4a5361' }}>{PROFILE.about}</p>
            )}
          </section>

          <section className="card card-blue">
            <h2 style={{ marginBottom: 6 }}>Skills</h2>
            <p style={{ margin: '0 0 12px', fontSize: 13, color: '#4a5361' }}>
              These decide your match score on every job.
            </p>
            <div className="row" style={{ gap: 8 }}>
              {skills.map((s) => (
                <span key={s} className="chip" style={{ background: '#fff', border: '1px solid #d3e0f8', color: 'var(--navy-2)' }}>
                  {s}
                  {editing ? (
                    <button aria-label={`Remove ${s}`} onClick={() => removeSkill(s)} style={{ border: 'none', background: 'none', color: '#9ca3af', cursor: 'pointer', padding: 0 }}>
                      ✕
                    </button>
                  ) : null}
                </span>
              ))}
              {editing ? (
                <Link href="/resume" className="chip" style={{ background: '#fff', border: '1px dashed #bcd0ee', color: 'var(--blue)' }}>
                  + Add from resume
                </Link>
              ) : null}
            </div>
          </section>

          <section className="card">
            <h2 style={{ marginBottom: 14 }}>Experience</h2>
            <div className="stack" style={{ gap: 14 }}>
              <div className="row" style={{ gap: 14 }}>
                <span className="job-logo" style={{ width: 38, height: 38, flex: '0 0 38px', borderRadius: 8, background: 'var(--blue-tint)', color: 'var(--navy-2)', fontSize: 13 }}>BD</span>
                <div>
                  <p style={{ margin: 0, fontWeight: 600, color: 'var(--navy)' }}>Frontend Developer</p>
                  <p className="muted" style={{ margin: 0, fontSize: 14 }}>Bolt Digital · 2021–Present</p>
                </div>
              </div>
              <div className="row" style={{ gap: 14 }}>
                <span className="job-logo" style={{ width: 38, height: 38, flex: '0 0 38px', borderRadius: 8, background: 'var(--lav)', color: 'var(--navy-2)', fontSize: 13 }}>NW</span>
                <div>
                  <p style={{ margin: 0, fontWeight: 600, color: 'var(--navy)' }}>Junior Developer</p>
                  <p className="muted" style={{ margin: 0, fontSize: 14 }}>Northwind Studio · 2019–2021</p>
                </div>
              </div>
            </div>
          </section>

          <div className="row" style={{ gap: 16 }}>
            <section className="card card-lav" style={{ flex: '1 1 240px' }}>
              <h2 style={{ marginBottom: 10 }}>Languages</h2>
              <p style={{ margin: 0, color: '#3d4657', lineHeight: 1.7 }}>
                {PROFILE.languages.map((l) => (
                  <span key={l} style={{ display: 'block' }}>{l}</span>
                ))}
              </p>
            </section>
            <section className="card card-green" style={{ flex: '1 1 240px' }}>
              <h2 style={{ marginBottom: 10 }}>Preferred work type</h2>
              <div className="row" style={{ gap: 8 }}>
                {PROFILE.preferred.map((p) => (
                  <span key={p} className="chip" style={{ background: '#fff', border: '1px solid var(--green-border)', color: '#065f46' }}>{p}</span>
                ))}
              </div>
            </section>
          </div>
        </div>

        <aside className="detail-side stack" style={{ gap: 14 }}>
          <section className="card">
            <h2 style={{ marginBottom: 8 }}>Resume</h2>
            <p className="muted" style={{ margin: '0 0 14px', fontSize: 14 }}>{PROFILE.cv}</p>
            <Link href="/resume" className="btn btn-primary btn-block">Open resume</Link>
          </section>
          <section className="card card-navy">
            <p style={{ margin: '0 0 12px', fontSize: 14, color: 'rgba(255,255,255,0.85)' }}>
              Your profile helps JobMatch calculate better matches.
            </p>
            <Link href="/jobs" className="btn btn-light btn-block">See my best matches</Link>
          </section>
        </aside>
      </section>
    </>
  );
}
