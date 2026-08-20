'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import ResumeWizard from '@/components/ResumeWizard';
import { useApp } from '@/lib/store';

export default function ResumePage() {
  const [mode, setMode] = useState<'hub' | 'build'>('hub');
  const router = useRouter();
  const { hydrated, loggedIn, strength } = useApp();

  useEffect(() => {
    if (hydrated && !loggedIn) router.replace('/login');
  }, [hydrated, loggedIn, router]);

  if (!hydrated || !loggedIn) return null;

  if (mode === 'build') return <ResumeWizard onExit={() => setMode('hub')} />;

  return (
    <section className="hero">
      <div className="wrap hero-split" style={{ paddingTop: 48, paddingBottom: 44 }}>
        <div>
          <p className="eyebrow">Optional</p>
          <h1 style={{ fontSize: 38, marginBottom: 12 }}>Build a Resume from your profile.</h1>
          <p style={{ margin: '0 0 28px', fontSize: 17 }}>
            Your Match Profile helps us match you with jobs. If you want, turn it into a resume for external applications.
          </p>
          <div className="stack" style={{ gap: 12, maxWidth: 470 }}>
            <button className="choice" onClick={() => setMode('build')}>
              <span className="choice-icon" style={{ background: 'var(--blue-tint)', color: 'var(--blue)', fontFamily: "'Roboto Condensed', sans-serif", fontWeight: 700, fontSize: 18 }}>1</span>
              <span>
                <span className="choice-title" style={{ display: 'block' }}>Build a Resume - Optional</span>
                <span className="muted" style={{ display: 'block', fontSize: 14 }}>Use profile details, add experience and education, then preview.</span>
              </span>
            </button>
          </div>
        </div>

        <div style={{ display: 'grid', placeItems: 'center' }}>
          <div style={{ width: '100%', maxWidth: 300, background: '#fff', borderRadius: 14, padding: 20 }}>
            <div className="row" style={{ gap: 12, alignItems: 'center', marginBottom: 16 }}>
              <span style={{ width: 40, height: 40, borderRadius: 9999, background: 'var(--blue-tint)' }} />
              <span style={{ flex: 1, display: 'grid', gap: 5 }}>
                <span style={{ height: 8, width: '70%', background: '#e3e9f2', borderRadius: 4 }} />
                <span style={{ height: 6, width: '45%', background: '#eef1f6', borderRadius: 3 }} />
              </span>
            </div>
            <div className="stack" style={{ gap: 9 }}>
              <span style={{ height: 6, background: '#eef1f6', borderRadius: 3 }} />
              <span style={{ height: 6, background: '#eef1f6', borderRadius: 3 }} />
              <span style={{ height: 6, width: '60%', background: '#eef1f6', borderRadius: 3 }} />
            </div>
            <div className="row" style={{ gap: 6, margin: '16px 0 14px' }}>
              <span style={{ background: 'var(--blue-tint)', height: 20, width: 54, borderRadius: 4 }} />
              <span style={{ background: 'var(--green-tint)', height: 20, width: 44, borderRadius: 4 }} />
              <span style={{ background: 'var(--lav)', height: 20, width: 62, borderRadius: 4 }} />
            </div>
            <div className="progress"><span style={{ width: `${strength}%`, background: 'var(--green)' }} /></div>
            <p className="muted" style={{ margin: '8px 0 0', fontSize: 12 }}>Match Profile strength {strength}%</p>
          </div>
        </div>
      </div>
    </section>
  );
}
