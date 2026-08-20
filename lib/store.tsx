'use client';

import { createContext, useContext, useEffect, useMemo, useState, ReactNode } from 'react';
import { BASE_SKILLS } from './jobs';

export type JobState = 'SAVED' | 'APPLIED' | 'REJECTED' | 'ACCEPTED' | 'DECLINED';

export const JOB_STATES: JobState[] = ['SAVED', 'APPLIED', 'REJECTED', 'ACCEPTED', 'DECLINED'];

export const JOB_STATE_LABELS: Record<JobState, string> = {
  SAVED: 'Saved',
  APPLIED: 'Applied',
  REJECTED: 'Rejected',
  ACCEPTED: 'Accepted',
  DECLINED: 'Declined',
};

type State = {
  loggedIn: boolean;
  skills: string[];
  saved: Record<string, JobState>;
  ratings: Record<string, number>;
  photo: string | null;
};

type Api = State & {
  hydrated: boolean;
  logIn: () => void;
  logOut: () => void;
  toggleSave: (id: string) => void;
  setStatus: (id: string, status: JobState) => void;
  addSkill: (skill: string) => void;
  removeSkill: (skill: string) => void;
  toggleSkill: (skill: string) => void;
  rate: (id: string, stars: number) => void;
  setPhoto: (dataUrl: string | null) => void;
  isSaved: (id: string) => boolean;
  strength: number;
};

const KEY = 'jobmatch.state.v1';

const initial: State = {
  loggedIn: false,
  skills: BASE_SKILLS,
  saved: { j2: 'APPLIED' },
  ratings: {},
  photo: null,
};

function normalizeJobState(value: unknown): JobState {
  if (typeof value === 'string' && JOB_STATES.includes(value as JobState)) return value as JobState;
  if (value === 'Applied') return 'APPLIED';
  if (value === 'Rejected') return 'REJECTED';
  return 'SAVED';
}

function normalizeState(next: State): State {
  return {
    ...next,
    saved: Object.fromEntries(Object.entries(next.saved ?? {}).map(([id, status]) => [id, normalizeJobState(status)])),
  };
}

const Ctx = createContext<Api | null>(null);

export function AppProvider({ children }: { children: ReactNode }) {
  const [state, setState] = useState<State>(initial);
  const [hydrated, setHydrated] = useState(false);

  useEffect(() => {
    try {
      const raw = window.localStorage.getItem(KEY);
      if (raw) setState((s) => normalizeState({ ...s, ...JSON.parse(raw) }));
    } catch {
      /* ignore */
    } finally {
      setHydrated(true);
    }
  }, []);

  useEffect(() => {
    if (!hydrated) return;
    try {
      window.localStorage.setItem(KEY, JSON.stringify(state));
    } catch {
      /* ignore */
    }
  }, [hydrated, state]);

  const api = useMemo<Api>(() => {
    const patch = (p: Partial<State>) => setState((s) => ({ ...s, ...p }));
    return {
      ...state,
      hydrated,
      logIn: () => patch({ loggedIn: true }),
      logOut: () => patch({ loggedIn: false }),
      toggleSave: (id) =>
        setState((s) => {
          const saved = { ...s.saved };
          if (saved[id]) delete saved[id];
          else saved[id] = 'SAVED';
          return { ...s, saved };
        }),
      setStatus: (id, status) => setState((s) => ({ ...s, saved: { ...s.saved, [id]: status } })),
      addSkill: (skill) =>
        setState((s) => (s.skills.includes(skill) ? s : { ...s, skills: [...s.skills, skill] })),
      removeSkill: (skill) => setState((s) => ({ ...s, skills: s.skills.filter((k) => k !== skill) })),
      toggleSkill: (skill) =>
        setState((s) => ({
          ...s,
          skills: s.skills.includes(skill) ? s.skills.filter((k) => k !== skill) : [...s.skills, skill],
        })),
      rate: (id, stars) => setState((s) => ({ ...s, ratings: { ...s.ratings, [id]: stars } })),
      setPhoto: (photo) => patch({ photo }),
      isSaved: (id) => Boolean(state.saved[id]),
      strength: Math.min(100, 40 + state.skills.length * 8),
    };
  }, [hydrated, state]);

  return <Ctx.Provider value={api}>{children}</Ctx.Provider>;
}

export function useApp() {
  const ctx = useContext(Ctx);
  if (!ctx) throw new Error('useApp must be used inside <AppProvider>');
  return ctx;
}

export const PROFILE = {
  name: 'Hamed Razizadeh',
  firstName: 'Hamed',
  initials: 'HR',
  email: 'Hamed.Razizadeh@gmail.com',
  role: 'Frontend Developer',
  city: 'Utrecht, Netherlands',
  about:
    'Frontend developer with four years building product interfaces in React. Looking for a hybrid senior role in or around Utrecht.',
  targetRoles: ['Frontend Developer', 'React Developer', 'UI Developer'],
  preferredCities: ['Utrecht', 'Amsterdam', 'Rotterdam'],
  preferred: ['Hybrid', 'Remote'],
  employment: ['Full-time', 'Contract'],
  experienceYears: 4,
  salary: 'EUR 58k minimum',
  visa: 'No visa sponsorship needed',
};
