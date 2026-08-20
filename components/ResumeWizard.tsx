'use client';

import { useRouter } from 'next/navigation';
import { useState } from 'react';
import { SKILL_LIBRARY } from '@/lib/jobs';
import { PROFILE, useApp } from '@/lib/store';

const STEPS = [
  { title: 'Personal details', hint: 'Use the basics from your profile.' },
  { title: 'Work experience', hint: 'Add, edit or remove as many roles as you need.' },
  { title: 'Education', hint: 'Add the education employers should see.' },
  { title: 'Skills', hint: 'Reuse the skills from your Match Profile.' },
  { title: 'Preview', hint: 'Review the resume before exporting.' },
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
  {
    id: 'exp-2',
    jobTitle: 'Junior Developer',
    company: 'Northwind Studio',
    location: 'Amsterdam',
    startDate: '2019-08',
    endDate: '2021-01',
    current: false,
    description: 'Supported client web apps, fixed UI bugs and collaborated with designers on component updates.',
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
  const { skills, toggleSkill } = useApp();
  const [step, setStep] = useState(1);
  const [experiences, setExperiences] = useState<Experience[]>(initialExperiences);
  const current = STEPS[step - 1];

  const updateExperience = <K extends keyof Experience>(id: string, key: K, value: Experience[K]) =>
    setExperiences((items) => items.map((item) => (item.id === id ? { ...item, [key]: value } : item)));

  return (
    <section className="wrap" style={{ maxWidth: 760, padding: '40px 22px 64px' }}>
      <button className="link-btn" onClick={onExit}>Back to resume options</button>

      <div className="card" style={{ borderRadius: 14, padding: 28 }}>
        <p style={{ margin: '0 0 4px', fontSize: 13, fontWeight: 600, color: 'var(--blue)' }}>Step {step} of 5</p>
        <h1 style={{ fontSize: 28, marginBottom: 6 }}>{current.title}</h1>
        <p className="muted" style={{ margin: '0 0 18px' }}>{current.hint}</p>
        <div className="progress" style={{ marginBottom: 24 }}>
          <span style={{ width: `${Math.round((step / 5) * 100)}%` }} />
        </div>

        {step === 1 ? (
          <div className="stack" style={{ gap: 14 }}>
            <label className="field">Full name<input defaultValue={PROFILE.name} /></label>
            <label className="field">Target role<input defaultValue={PROFILE.targetRoles[0]} /></label>
            <label className="field">City<input defaultValue="Utrecht" /></label>
            <label className="field">Optional summary<textarea rows={3} defaultValue={PROFILE.about} /></label>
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
                    <input value={experience.jobTitle} onChange={(event) => updateExperience(experience.id, 'jobTitle', event.target.value)} />
                  </label>
                  <div className="row" style={{ gap: 12 }}>
                    <label className="field" style={{ flex: '1 1 180px' }}>
                      Company
                      <input value={experience.company} onChange={(event) => updateExperience(experience.id, 'company', event.target.value)} />
                    </label>
                    <label className="field" style={{ flex: '1 1 180px' }}>
                      Location
                      <input value={experience.location} onChange={(event) => updateExperience(experience.id, 'location', event.target.value)} />
                    </label>
                  </div>
                  <div className="row" style={{ gap: 12, alignItems: 'end' }}>
                    <label className="field" style={{ flex: '1 1 140px' }}>
                      Start date
                      <input type="month" value={experience.startDate} onChange={(event) => updateExperience(experience.id, 'startDate', event.target.value)} />
                    </label>
                    <label className="field" style={{ flex: '1 1 140px' }}>
                      End date
                      <input
                        type="month"
                        value={experience.endDate}
                        disabled={experience.current}
                        onChange={(event) => updateExperience(experience.id, 'endDate', event.target.value)}
                      />
                    </label>
                    <label className="row" style={{ gap: 8, alignItems: 'center', flex: '1 1 160px', fontSize: 13, fontWeight: 600, color: '#374151' }}>
                      <input
                        type="checkbox"
                        checked={experience.current}
                        onChange={(event) => {
                          updateExperience(experience.id, 'current', event.target.checked);
                          if (event.target.checked) updateExperience(experience.id, 'endDate', '');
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
                      onChange={(event) => updateExperience(experience.id, 'description', event.target.value)}
                    />
                  </label>
                </div>
              </section>
            ))}
            <button className="btn btn-ghost btn-block" onClick={() => setExperiences((items) => [...items, blankExperience()])}>
              Add experience
            </button>
          </div>
        ) : null}

        {step === 3 ? (
          <div className="stack" style={{ gap: 14 }}>
            <label className="field">Degree<input defaultValue="BSc Computer Science" /></label>
            <label className="field">School<input defaultValue="Utrecht University" /></label>
            <label className="field">Graduated<input defaultValue="2021" /></label>
            <label className="field">Optional additional information<textarea rows={3} placeholder="Awards, certificates or projects" /></label>
          </div>
        ) : null}

        {step === 4 ? (
          <div>
            <p style={{ margin: '0 0 10px', fontSize: 13, fontWeight: 600, color: '#374151' }}>
              Pick the skills to include in this resume.
            </p>
            <div className="row" style={{ gap: 8 }}>
              {SKILL_LIBRARY.map((skill) => (
                <button key={skill} className="pill" aria-pressed={skills.includes(skill)} onClick={() => toggleSkill(skill)}>
                  {skill}
                </button>
              ))}
            </div>
          </div>
        ) : null}

        {step === 5 ? (
          <div className="card" style={{ background: '#f8fafd' }}>
            <div className="row" style={{ gap: 14, alignItems: 'center', marginBottom: 16 }}>
              <span className="avatar" style={{ width: 52, height: 52, fontSize: 17 }}>{PROFILE.initials}</span>
              <div>
                <p style={{ margin: 0, fontFamily: "'Roboto Condensed', sans-serif", fontSize: 20, fontWeight: 700, color: 'var(--navy)' }}>
                  {PROFILE.name}
                </p>
                <p className="muted" style={{ margin: 0, fontSize: 14 }}>{PROFILE.targetRoles[0]} - Utrecht</p>
              </div>
            </div>
            <p className="muted" style={{ margin: '0 0 14px', fontSize: 14 }}>{PROFILE.about}</p>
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
              {skills.map((skill) => (
                <span key={skill} className="chip chip-blue">{skill}</span>
              ))}
            </div>
          </div>
        ) : null}

        <div className="row" style={{ justifyContent: 'space-between', marginTop: 26 }}>
          <button
            className="btn btn-ghost"
            style={{ visibility: step === 1 ? 'hidden' : 'visible' }}
            onClick={() => setStep((value) => Math.max(1, value - 1))}
          >
            Back
          </button>
          <div className="row" style={{ gap: 10 }}>
            {step === 5 ? <button className="btn btn-ghost">Export as PDF</button> : null}
            <button
              className="btn btn-primary"
              onClick={() => {
                if (step === 5) router.push('/profile');
                else setStep((value) => value + 1);
              }}
            >
              {step === 5 ? 'Save resume' : 'Next'}
            </button>
          </div>
        </div>
      </div>

      <p className="muted center" style={{ marginTop: 14 }}>
        Resume creation is optional and does not affect searching, matching, saving or tracking jobs.
      </p>
    </section>
  );
}
