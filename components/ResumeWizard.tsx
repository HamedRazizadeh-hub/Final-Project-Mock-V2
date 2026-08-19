'use client';

import { useRouter } from 'next/navigation';
import { useState } from 'react';
import { SKILL_LIBRARY } from '@/lib/jobs';
import { PROFILE, useApp } from '@/lib/store';

const STEPS = [
  { title: 'Personal Information', hint: 'Just the basics.' },
  { title: 'Experience', hint: 'Add the roles that show your path.' },
  { title: 'Education', hint: 'Highest completed level.' },
  { title: 'Skills', hint: 'Pick what you actually use.' },
  { title: 'Languages', hint: 'Add what you speak.' },
  { title: 'Preview', hint: 'This is what employers see.' },
];

type Experience = {
  id: string;
  jobTitle: string;
  company: string;
  location: string;
  startDate: string;
  endDate: string;
  current: boolean;
  description: string;
};

const initialExperiences: Experience[] = [
  {
    id: 'exp-1',
    jobTitle: 'Frontend Developer',
    company: 'Bolt Digital',
    location: 'Utrecht',
    startDate: '2021-01',
    endDate: '',
    current: true,
    description: 'Built product interfaces in React and improved reusable components across the hiring dashboard.',
  },
];

const blankExperience = (): Experience => ({
  id: `exp-${Date.now()}-${Math.round(Math.random() * 1000)}`,
  jobTitle: '',
  company: '',
  location: '',
  startDate: '',
  endDate: '',
  current: false,
  description: '',
});

export default function ResumeWizard({ onExit }: { onExit: () => void }) {
  const router = useRouter();
  const { skills, toggleSkill, logIn } = useApp();
  const [step, setStep] = useState(1);
  const [experiences, setExperiences] = useState<Experience[]>(initialExperiences);
  const current = STEPS[step - 1];

  const updateExperience = <K extends keyof Experience>(id: string, key: K, value: Experience[K]) =>
    setExperiences((items) => items.map((item) => (item.id === id ? { ...item, [key]: value } : item)));

  return (
    <section className="wrap" style={{ maxWidth: 720, padding: '40px 22px 64px' }}>
      <button className="link-btn" onClick={onExit}>Back to resume options</button>

      <div className="card" style={{ borderRadius: 14, padding: 28 }}>
        <p style={{ margin: '0 0 4px', fontSize: 13, fontWeight: 600, color: 'var(--blue)' }}>Step {step} of 6</p>
        <h1 style={{ fontSize: 28, marginBottom: 6 }}>{current.title}</h1>
        <p className="muted" style={{ margin: '0 0 18px' }}>{current.hint}</p>
        <div className="progress" style={{ marginBottom: 24 }}>
          <span style={{ width: `${Math.round((step / 6) * 100)}%` }} />
        </div>

        {step === 1 ? (
          <div className="stack" style={{ gap: 14 }}>
            <label className="field">Full name<input defaultValue={PROFILE.name} /></label>
            <label className="field">Preferred role<input defaultValue={PROFILE.role} /></label>
            <label className="field">City<input defaultValue="Utrecht" /></label>
          </div>
        ) : null}

        {step === 2 ? (
          <div className="stack" style={{ gap: 16 }}>
            {experiences.map((experience, index) => (
              <section key={experience.id} className="card" style={{ background: '#f8fafd', padding: 18 }}>
                <div className="row" style={{ justifyContent: 'space-between', alignItems: 'center', marginBottom: 14 }}>
                  <h2>Experience {index + 1}</h2>
                  {experiences.length > 1 ? (
                    <button
                      className="link-btn"
                      style={{ color: '#b91c1c' }}
                      onClick={() => setExperiences((items) => items.filter((item) => item.id !== experience.id))}
                    >
                      Remove
                    </button>
                  ) : null}
                </div>
                <div className="stack" style={{ gap: 14 }}>
                  <label className="field">
                    Job title
                    <input value={experience.jobTitle} onChange={(e) => updateExperience(experience.id, 'jobTitle', e.target.value)} />
                  </label>
                  <div className="row" style={{ gap: 12 }}>
                    <label className="field" style={{ flex: '1 1 180px' }}>
                      Company
                      <input value={experience.company} onChange={(e) => updateExperience(experience.id, 'company', e.target.value)} />
                    </label>
                    <label className="field" style={{ flex: '1 1 180px' }}>
                      Location
                      <input value={experience.location} onChange={(e) => updateExperience(experience.id, 'location', e.target.value)} />
                    </label>
                  </div>
                  <div className="row" style={{ gap: 12, alignItems: 'end' }}>
                    <label className="field" style={{ flex: '1 1 140px' }}>
                      Start date
                      <input type="month" value={experience.startDate} onChange={(e) => updateExperience(experience.id, 'startDate', e.target.value)} />
                    </label>
                    <label className="field" style={{ flex: '1 1 140px' }}>
                      End date
                      <input
                        type="month"
                        value={experience.endDate}
                        disabled={experience.current}
                        onChange={(e) => updateExperience(experience.id, 'endDate', e.target.value)}
                      />
                    </label>
                    <label className="row" style={{ gap: 8, alignItems: 'center', flex: '1 1 160px', fontSize: 13, fontWeight: 600, color: '#374151' }}>
                      <input
                        type="checkbox"
                        checked={experience.current}
                        onChange={(e) => {
                          updateExperience(experience.id, 'current', e.target.checked);
                          if (e.target.checked) updateExperience(experience.id, 'endDate', '');
                        }}
                        style={{ width: 16, height: 16 }}
                      />
                      Current job
                    </label>
                  </div>
                  <label className="field">
                    Description / responsibilities
                    <textarea
                      rows={3}
                      value={experience.description}
                      onChange={(e) => updateExperience(experience.id, 'description', e.target.value)}
                    />
                  </label>
                </div>
              </section>
            ))}
            <button className="btn btn-ghost btn-block" onClick={() => setExperiences((items) => [...items, blankExperience()])}>
              + Add Experience
            </button>
          </div>
        ) : null}

        {step === 3 ? (
          <div className="stack" style={{ gap: 14 }}>
            <label className="field">Degree<input defaultValue="BSc Computer Science" /></label>
            <label className="field">School<input defaultValue="Utrecht University" /></label>
            <label className="field">Graduated<input defaultValue="2021" /></label>
          </div>
        ) : null}

        {step === 4 ? (
          <div>
            <p style={{ margin: '0 0 10px', fontSize: 13, fontWeight: 600, color: '#374151' }}>
              Pick your skills - these drive your match scores
            </p>
            <div className="row" style={{ gap: 8 }}>
              {SKILL_LIBRARY.map((s) => (
                <button key={s} className="pill" aria-pressed={skills.includes(s)} onClick={() => toggleSkill(s)}>
                  {s}
                </button>
              ))}
            </div>
          </div>
        ) : null}

        {step === 5 ? (
          <div className="stack" style={{ gap: 14 }}>
            {PROFILE.languages.map((l) => (
              <label key={l} className="field">Language<input defaultValue={l} /></label>
            ))}
          </div>
        ) : null}

        {step === 6 ? (
          <div className="card" style={{ background: '#f8fafd' }}>
            <div className="row" style={{ gap: 14, alignItems: 'center', marginBottom: 16 }}>
              <span className="avatar" style={{ width: 52, height: 52, fontSize: 17 }}>{PROFILE.initials}</span>
              <div>
                <p style={{ margin: 0, fontFamily: "'Roboto Condensed', sans-serif", fontSize: 20, fontWeight: 700, color: 'var(--navy)' }}>
                  {PROFILE.name}
                </p>
                <p className="muted" style={{ margin: 0, fontSize: 14 }}>{PROFILE.role} - Utrecht</p>
              </div>
            </div>
            <p style={{ margin: '0 0 4px', fontSize: 12, fontWeight: 600, textTransform: 'uppercase', letterSpacing: 0.5, color: '#9ca3af' }}>Experience</p>
            <div className="stack" style={{ gap: 8, marginBottom: 14 }}>
              {experiences.map((experience) => (
                <div key={experience.id}>
                  <p style={{ margin: 0, fontSize: 14, color: '#4a5361' }}>
                    {experience.jobTitle || 'Job title'} - {experience.company || 'Company'}, {experience.startDate || 'Start'}-
                    {experience.current ? 'Present' : experience.endDate || 'End'}
                  </p>
                  {experience.description ? (
                    <p className="muted" style={{ margin: '2px 0 0', fontSize: 13 }}>{experience.description}</p>
                  ) : null}
                </div>
              ))}
            </div>
            <p style={{ margin: '0 0 4px', fontSize: 12, fontWeight: 600, textTransform: 'uppercase', letterSpacing: 0.5, color: '#9ca3af' }}>Education</p>
            <p style={{ margin: '0 0 14px', fontSize: 14, color: '#4a5361' }}>BSc Computer Science - Utrecht University, 2021</p>
            <p style={{ margin: '0 0 6px', fontSize: 12, fontWeight: 600, textTransform: 'uppercase', letterSpacing: 0.5, color: '#9ca3af' }}>Skills</p>
            <div className="row" style={{ gap: 6 }}>
              {skills.map((s) => (
                <span key={s} className="chip chip-blue">{s}</span>
              ))}
            </div>
          </div>
        ) : null}

        <div className="row" style={{ justifyContent: 'space-between', marginTop: 26 }}>
          <button
            className="btn btn-ghost"
            style={{ visibility: step === 1 ? 'hidden' : 'visible' }}
            onClick={() => setStep((s) => Math.max(1, s - 1))}
          >
            Back
          </button>
          <button
            className="btn btn-primary"
            onClick={() => {
              if (step === 6) {
                logIn();
                router.push('/profile');
              } else setStep((s) => s + 1);
            }}
          >
            {step === 6 ? 'Save to Profile' : 'Next'}
          </button>
        </div>
      </div>

      <p className="muted center" style={{ marginTop: 14 }}>Your profile helps JobMatch calculate better matches.</p>
    </section>
  );
}
