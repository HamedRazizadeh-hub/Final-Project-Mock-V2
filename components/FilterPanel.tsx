'use client';

import { useState } from 'react';
import { EmploymentType, Level, WorkType } from '@/lib/jobs';

export type Filters = {
  query: string;
  city: string;
  workType: WorkType[];
  employmentType: EmploymentType | 'Any type';
  level: Level | 'All levels';
  posted: 'Any time' | 'Last 24 hours' | 'Last 7 days';
  sort: 'Best match' | 'Newest';
};

export const EMPTY_FILTERS: Filters = {
  query: '',
  city: 'All cities',
  workType: [],
  employmentType: 'Any type',
  level: 'All levels',
  posted: 'Any time',
  sort: 'Best match',
};

const CITIES = ['All cities', 'Amsterdam', 'Utrecht', 'Rotterdam', 'Eindhoven', 'Den Haag', 'Groningen', 'Tilburg', 'Maastricht'];
const WORK_TYPES: WorkType[] = ['Remote', 'Hybrid', 'On-site'];
const EMPLOYMENT_TYPES: (EmploymentType | 'Any type')[] = ['Any type', 'Full-time', 'Part-time', 'Contract'];
const LEVELS: (Level | 'All levels')[] = ['All levels', 'Junior', 'Mid', 'Senior'];

export default function FilterPanel({
  filters,
  onChange,
  activeCount,
}: {
  filters: Filters;
  onChange: (next: Filters) => void;
  activeCount: number;
}) {
  const [open, setOpen] = useState(false);
  const set = <K extends keyof Filters>(key: K, value: Filters[K]) => onChange({ ...filters, [key]: value });

  return (
    <aside className="card split-side">
      <div className="row" style={{ justifyContent: 'space-between', alignItems: 'center', marginBottom: 14 }}>
        <h2>Filters</h2>
        <span className="chip chip-blue" style={{ fontSize: 12, fontWeight: 600 }}>
          {activeCount === 0 ? 'None active' : `${activeCount} active`}
        </span>
      </div>

      <label className="field" style={{ marginBottom: 16 }}>
        City
        <select value={filters.city} onChange={(e) => set('city', e.target.value)}>
          {CITIES.map((c) => (
            <option key={c} value={c}>{c}</option>
          ))}
        </select>
      </label>

      <p style={{ margin: '0 0 8px', fontSize: 12, fontWeight: 600, color: '#374151' }}>Work type</p>
      <div className="row" style={{ gap: 6, marginBottom: 16 }}>
        {WORK_TYPES.map((w) => (
          <button
            key={w}
            className="pill"
            aria-pressed={filters.workType.includes(w)}
            onClick={() =>
              set('workType', filters.workType.includes(w) ? filters.workType.filter((x) => x !== w) : [...filters.workType, w])
            }
          >
            {w}
          </button>
        ))}
      </div>

      {open ? (
        <div style={{ borderTop: '1px solid #eef2f7', paddingTop: 14, display: 'grid', gap: 14 }}>
          <label className="field">
            Employment type
            <select value={filters.employmentType} onChange={(e) => set('employmentType', e.target.value as Filters['employmentType'])}>
              {EMPLOYMENT_TYPES.map((type) => (
                <option key={type} value={type}>{type}</option>
              ))}
            </select>
          </label>
          <label className="field">
            Experience level
            <select value={filters.level} onChange={(e) => set('level', e.target.value as Filters['level'])}>
              {LEVELS.map((l) => (
                <option key={l} value={l}>{l}</option>
              ))}
            </select>
          </label>
          <label className="field">
            Date posted
            <select value={filters.posted} onChange={(e) => set('posted', e.target.value as Filters['posted'])}>
              {['Any time', 'Last 24 hours', 'Last 7 days'].map((p) => (
                <option key={p} value={p}>{p}</option>
              ))}
            </select>
          </label>
          <label className="field">
            Sort
            <select value={filters.sort} onChange={(e) => set('sort', e.target.value as Filters['sort'])}>
              {['Best match', 'Newest'].map((p) => (
                <option key={p} value={p}>{p}</option>
              ))}
            </select>
          </label>
        </div>
      ) : null}

      <button className="btn btn-ghost btn-block" style={{ marginTop: 14 }} onClick={() => setOpen(!open)}>
        {open ? 'Fewer filters' : 'More filters'}
      </button>
    </aside>
  );
}
