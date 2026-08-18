'use client';

import { useRouter } from 'next/navigation';
import { useState } from 'react';
import LoadingState from './LoadingState';
import { PROFILE, useApp } from '@/lib/store';

const EXTRACTED = ['React', 'TypeScript', 'CSS', 'Git'];

type Phase = 'idle' | 'busy' | 'review' | 'done';

export default function UploadCv({ onExit }: { onExit: () => void }) {
  const router = useRouter();
  const { addSkill, logIn } = useApp();
  const [phase, setPhase] = useState<Phase>('idle');

  const start = () => {
    setPhase('busy');
    window.setTimeout(() => setPhase('review'), 1600);
  };

  return (
    <section className="wrap" style={{ maxWidth: 720, padding: '40px 22px 64px' }}>
      <button className="link-btn" onClick={onExit}>← Resume options</button>

      <div className="card" style={{ borderRadius: 14, padding: 30 }}>
        {phase === 'idle' ? (
          <div className="center">
            <h1 style={{ fontSize: 26, marginBottom: 8 }}>Upload your CV</h1>
            <p className="muted" style={{ margin: '0 0 22px' }}>PDF or Word. We fill in what we can find.</p>
            <button
              onClick={start}
              style={{ width: '100%', border: '2px dashed #bcd0ee', background: 'var(--blue-tint)', borderRadius: 12, padding: '42px 20px', cursor: 'pointer', display: 'grid', gap: 10, justifyItems: 'center' }}
            >
              <span style={{ width: 52, height: 52, borderRadius: 9999, background: '#fff', color: 'var(--blue)', display: 'grid', placeItems: 'center', fontSize: 22 }}>↑</span>
              <span style={{ fontSize: 16, fontWeight: 600, color: 'var(--navy)' }}>Choose a file</span>
              <span className="muted" style={{ fontSize: 13 }}>or drag it here</span>
            </button>
          </div>
        ) : null}

        {phase === 'busy' ? <LoadingState label="Reading your CV…" sub={PROFILE.cv.split(' ·')[0]} /> : null}

        {phase === 'review' ? (
          <div>
            <h1 style={{ fontSize: 26, marginBottom: 6 }}>Check what we found</h1>
            <p className="muted" style={{ margin: '0 0 20px' }}>Everything below can be edited before saving.</p>
            <div className="stack" style={{ gap: 14 }}>
              <label className="field">Full name<input defaultValue={PROFILE.name} /></label>
              <label className="field">Current role<input defaultValue="Frontend Developer at Bolt Digital" /></label>
              <label className="field">City<input defaultValue="Utrecht" /></label>
              <div>
                <p style={{ margin: '0 0 8px', fontSize: 13, fontWeight: 600, color: '#374151' }}>Skills found</p>
                <div className="row" style={{ gap: 6 }}>
                  {EXTRACTED.map((s) => (
                    <span key={s} className="chip chip-blue">{s}</span>
                  ))}
                </div>
              </div>
            </div>
            <button
              className="btn btn-primary btn-block"
              style={{ marginTop: 24 }}
              onClick={() => {
                EXTRACTED.forEach(addSkill);
                logIn();
                setPhase('done');
              }}
            >
              Save to Profile
            </button>
          </div>
        ) : null}

        {phase === 'done' ? (
          <div className="center" style={{ padding: '18px 0' }}>
            <span style={{ width: 56, height: 56, borderRadius: 9999, background: 'var(--green-tint)', color: 'var(--green)', display: 'grid', placeItems: 'center', fontSize: 26, margin: '0 auto' }}>✓</span>
            <p style={{ margin: '18px 0 6px', fontFamily: "'Roboto Condensed', sans-serif", fontSize: 22, fontWeight: 700, color: 'var(--navy)' }}>
              Saved to your profile
            </p>
            <p className="muted" style={{ margin: '0 0 22px' }}>Your matches were recalculated.</p>
            <div className="row" style={{ justifyContent: 'center', gap: 10 }}>
              <button className="btn btn-primary" onClick={() => router.push('/jobs')}>See better matches</button>
              <button className="btn btn-ghost" onClick={() => router.push('/profile')}>View profile</button>
            </div>
          </div>
        ) : null}
      </div>
    </section>
  );
}
