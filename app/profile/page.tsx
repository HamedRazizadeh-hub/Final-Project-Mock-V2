'use client';

import Link from 'next/link';
import { useState } from 'react';
import EmptyState from '@/components/EmptyState';
import ProfileHeader from '@/components/ProfileHeader';
import { SKILL_LIBRARY } from '@/lib/jobs';
import { PROFILE, useApp } from '@/lib/store';

export default function ProfilePage() {
  const { loggedIn, skills, removeSkill, toggleSkill } = useApp();
  const [editing, setEditing] = useState(false);

  if (!loggedIn) {
    return (
      <section className="wrap" style={{ padding: '64px 22px' }}>
        <EmptyState title="Log in to build your Match Profile" text="Your Match Profile powers job fit, saved jobs, and tracking.">
          <Link href="/login" className="btn btn-primary">Log in</Link>
          <Link href="/register" className="btn btn-ghost">Create account</Link>
        </EmptyState>
      </section>
    );
  }

  return (
    <>
      <ProfileHeader editing={editing} onToggleEdit={() => setEditing((value) => !value)} />

      <section className="wrap split" style={{ padding: '24px 22px 64px' }}>
        <div className="detail-main stack">
          <section className="card">
            <p className="eyebrow" style={{ color: 'var(--blue)', marginBottom: 8 }}>Match Profile</p>
            <h2 style={{ fontSize: 26, marginBottom: 6 }}>Build your Job Profile</h2>
            <p className="muted" style={{ margin: 0 }}>
              Tell us what you are looking for so we can show you better matches.
            </p>
          </section>

          <section className="card card-blue">
            <h2 style={{ marginBottom: 10 }}>What roles are you looking for?</h2>
            <div className="row" style={{ gap: 8 }}>
              {PROFILE.targetRoles.map((role) => (
                <span key={role} className="chip" style={{ background: '#fff', border: '1px solid #d3e0f8', color: 'var(--navy-2)' }}>{role}</span>
              ))}
            </div>
          </section>

          <section className="card">
            <h2 style={{ marginBottom: 6 }}>What skills do you have?</h2>
            <p className="muted" style={{ margin: '0 0 12px', fontSize: 13 }}>
              Skills are one of the strongest match signals.
            </p>
            <div className="row" style={{ gap: 8 }}>
              {skills.map((skill) => (
                <span key={skill} className="chip chip-have">
                  {skill}
                  {editing ? (
                    <button aria-label={`Remove ${skill}`} onClick={() => removeSkill(skill)} style={{ border: 'none', background: 'none', color: '#6b7280', cursor: 'pointer', padding: 0 }}>
                      x
                    </button>
                  ) : null}
                </span>
              ))}
            </div>
            {editing ? (
              <div className="row" style={{ gap: 8, marginTop: 14 }}>
                {SKILL_LIBRARY.filter((skill) => !skills.includes(skill)).map((skill) => (
                  <button key={skill} className="pill" onClick={() => toggleSkill(skill)}>Add {skill}</button>
                ))}
              </div>
            ) : null}
          </section>

          <div className="profile-grid">
            <section className="card">
              <h2 style={{ marginBottom: 10 }}>Where would you like to work?</h2>
              <div className="row" style={{ gap: 8 }}>
                {PROFILE.preferredCities.map((city) => (
                  <span key={city} className="chip chip-blue">{city}</span>
                ))}
              </div>
            </section>

            <section className="card">
              <h2 style={{ marginBottom: 10 }}>Work mode preference</h2>
              <div className="row" style={{ gap: 8 }}>
                {PROFILE.preferred.map((mode) => (
                  <span key={mode} className="chip chip-have">{mode}</span>
                ))}
              </div>
            </section>

            <section className="card">
              <h2 style={{ marginBottom: 10 }}>Employment preference</h2>
              <div className="row" style={{ gap: 8 }}>
                {PROFILE.employment.map((type) => (
                  <span key={type} className="chip">{type}</span>
                ))}
              </div>
              <p className="muted" style={{ margin: '10px 0 0', fontSize: 13 }}>Treated as a preference, not a strict requirement.</p>
            </section>

            <section className="card">
              <h2 style={{ marginBottom: 10 }}>Experience</h2>
              <p style={{ margin: 0, fontFamily: "'Roboto Condensed', sans-serif", fontSize: 28, fontWeight: 700, color: 'var(--navy)' }}>
                {PROFILE.experienceYears} years
              </p>
              <p className="muted" style={{ margin: 0, fontSize: 13 }}>Relevant frontend experience</p>
            </section>
          </div>

          <section className="card card-lav">
            <h2 style={{ marginBottom: 10 }}>Optional preferences</h2>
            <div className="detail-grid">
              <p><strong>Minimum salary</strong><span>{PROFILE.salary}</span></p>
              <p><strong>Visa sponsorship</strong><span>{PROFILE.visa}</span></p>
            </div>
          </section>
        </div>

        <aside className="detail-side stack" style={{ gap: 14 }}>
          <section className="card card-navy">
            <p style={{ margin: '0 0 12px', fontSize: 14, color: 'rgba(255,255,255,0.85)' }}>
              Your Match Profile helps JobMatch calculate fit. It is separate from listing freshness and trust.
            </p>
            <Link href="/jobs" className="btn btn-light btn-block">See my best matches</Link>
          </section>

          <section className="card">
            <h2 style={{ marginBottom: 8 }}>Resume Builder</h2>
            <p className="muted" style={{ margin: '0 0 14px', fontSize: 14 }}>
              Optional. Turn your profile into a resume for external applications when you need one.
            </p>
            <Link href="/resume" className="btn btn-primary btn-block">Build a Resume</Link>
          </section>
        </aside>
      </section>
    </>
  );
}
