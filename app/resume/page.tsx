'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import ResumeWizard from '@/components/ResumeWizard';
import UploadCv from '@/components/UploadCv';
import { useApp } from '@/lib/store';

export default function ResumePage() {
  const [mode, setMode] = useState<'hub' | 'build' | 'upload'>('hub');
  const router = useRouter();
  const { hydrated, loggedIn, strength } = useApp();

  useEffect(() => {
    if (hydrated && !loggedIn) router.replace('/login');
  }, [hydrated, loggedIn, router]);

  if (!hydrated || !loggedIn) return null;

  if (mode === 'build') return <ResumeWizard onExit={() => setMode('hub')} />;
  if (mode === 'upload') return <UploadCv onExit={() => setMode('hub')} />;

  return (
    <section className="hero">
      <div className="wrap hero-split" style={{ paddingTop: 48, paddingBottom: 44 }}>
        <div>
          <h1 style={{ fontSize: 38, marginBottom: 12 }}>Create a resume that represents you.</h1>
          <p style={{ margin: '0 0 28px', fontSize: 17 }}>Build one step by step or upload your existing CV.</p>
          <div className="stack" style={{ gap: 12, maxWidth: 470 }}>
            <button className="choice" onClick={() => setMode('build')}>
              <span className="choice-icon" style={{ background: 'var(--blue-tint)', color: 'var(--blue)', fontFamily: "'Roboto Condensed', sans-serif", fontWeight: 700, fontSize: 18 }}>1</span>
              <span>
                <span className="choice-title" style={{ display: 'block' }}>Build a Resume</span>
                <span className="muted" style={{ display: 'block', fontSize: 14 }}>Six short steps. A few fields at a time.</span>
              </span>
            </button>
            <button className="choice" onClick={() => setMode('upload')}>
              <span className="choice-icon" style={{ background: 'var(--green-tint)', color: 'var(--green)', fontSize: 20 }}>↑</span>
              <span>
                <span className="choice-title" style={{ display: 'block' }}>Upload My CV</span>
                <span className="muted" style={{ display: 'block', fontSize: 14 }}>We fill in what we can. You review it.</span>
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
            <p className="muted" style={{ margin: '8px 0 0', fontSize: 12 }}>Profile strength {strength}%</p>
          </div>
        </div>
      </div>
    </section>
  );
}
