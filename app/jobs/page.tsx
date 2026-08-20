'use client';

import { useEffect, useMemo, useState } from 'react';
import FilterPanel, { EMPTY_FILTERS, Filters } from '@/components/FilterPanel';
import JobCard from '@/components/JobCard';
import { JOBS } from '@/lib/jobs';
import { scoreJob } from '@/lib/match';
import { useApp } from '@/lib/store';

function searchableText(job: (typeof JOBS)[number]) {
  return [
    job.field,
    job.title,
    job.company,
    job.city,
    job.workType,
    job.employmentType,
    job.level,
    job.source,
    job.about,
    ...job.req,
    ...job.requirements,
  ]
    .join(' ')
    .toLowerCase();
}

export default function JobsPage() {
  const { skills } = useApp();
  const [filters, setFilters] = useState<Filters>(EMPTY_FILTERS);

  useEffect(() => {
    const q = new URLSearchParams(window.location.search).get('q');
    if (q) setFilters((current) => ({ ...current, query: q }));
  }, []);

  const results = useMemo(() => {
    const q = filters.query.trim().toLowerCase();
    const maxDays = filters.posted === 'Last 24 hours' ? 1 : filters.posted === 'Last 7 days' ? 7 : 999;
    const list = JOBS.filter((j) => {
      if (q && !searchableText(j).includes(q)) return false;
      if (filters.city !== 'All cities' && j.city !== filters.city) return false;
      if (filters.workType.length && !filters.workType.includes(j.workType)) return false;
      if (filters.employmentType !== 'Any type' && j.employmentType !== filters.employmentType) return false;
      if (filters.level !== 'All levels' && j.level !== filters.level) return false;
      if (j.days > maxDays) return false;
      return true;
    });
    return filters.sort === 'Best match'
      ? [...list].sort((a, b) => scoreJob(b, skills).match - scoreJob(a, skills).match)
      : [...list].sort((a, b) => a.days - b.days);
  }, [filters, skills]);

  const tokens: { label: string; clear: () => void }[] = [];
  if (filters.query.trim()) tokens.push({ label: `"${filters.query.trim()}"`, clear: () => setFilters({ ...filters, query: '' }) });
  if (filters.city !== 'All cities') tokens.push({ label: filters.city, clear: () => setFilters({ ...filters, city: 'All cities' }) });
  filters.workType.forEach((w) =>
    tokens.push({ label: w, clear: () => setFilters({ ...filters, workType: filters.workType.filter((x) => x !== w) }) })
  );
  if (filters.employmentType !== 'Any type') tokens.push({ label: filters.employmentType, clear: () => setFilters({ ...filters, employmentType: 'Any type' }) });
  if (filters.level !== 'All levels') tokens.push({ label: filters.level, clear: () => setFilters({ ...filters, level: 'All levels' }) });
  if (filters.posted !== 'Any time') tokens.push({ label: filters.posted, clear: () => setFilters({ ...filters, posted: 'Any time' }) });

  return (
    <>
      <section className="hero">
        <div className="wrap hero-split">
          <div style={{ flex: '1 1 420px' }}>
            <h1>What kind of job are you looking for?</h1>
            <p style={{ margin: '10px 0 22px', fontSize: 16 }}>Search by role, skill or keyword, then refine your results.</p>
            <div className="row" style={{ gap: 10, maxWidth: 580 }}>
              <input
                type="search"
                aria-label="Job title, keyword or skill"
                placeholder="Job title, keyword or skill"
                value={filters.query}
                onChange={(e) => setFilters({ ...filters, query: e.target.value })}
                style={{ flex: '1 1 240px', height: 48, padding: '0 16px', border: 'none', borderRadius: 8, fontSize: 15 }}
              />
              <button className="btn btn-primary btn-lg" style={{ height: 48 }}>Search</button>
            </div>
          </div>
        </div>
      </section>

      <section className="wrap split" style={{ padding: '24px 22px 64px' }}>
        <FilterPanel filters={filters} onChange={setFilters} activeCount={tokens.length} />

        <div className="split-main">
          <div className="row" style={{ justifyContent: 'space-between', alignItems: 'baseline', marginBottom: 12 }}>
            <h2 style={{ fontSize: 19 }}>Which job looks right for you?</h2>
            <span className="muted" style={{ fontSize: 14 }}>
              {results.length} {results.length === 1 ? 'job' : 'jobs'} - sorted by {filters.sort}
            </span>
          </div>

          {tokens.length > 0 ? (
            <div className="row" style={{ gap: 8, alignItems: 'center', marginBottom: 14 }}>
              {tokens.map((t) => (
                <button key={t.label} className="pill" style={{ background: 'var(--lav)', borderColor: 'var(--lav-border)', color: 'var(--navy-2)' }} onClick={t.clear}>
                  {t.label} x
                </button>
              ))}
              <button className="link-btn" onClick={() => setFilters(EMPTY_FILTERS)}>Clear all</button>
            </div>
          ) : null}

          <div className="stack" style={{ gap: 12 }}>
            {results.map((job) => (
              <JobCard key={job.id} job={job} />
            ))}
            {results.length === 0 ? (
              <div className="dashed center">
                <p style={{ margin: '0 0 6px', fontFamily: "'Roboto Condensed', sans-serif", fontSize: 20, fontWeight: 700, color: 'var(--navy)' }}>
                  No jobs match these filters
                </p>
                <p className="muted" style={{ margin: '0 0 18px' }}>Try a different city, work type or date range.</p>
                <button className="btn btn-primary" onClick={() => setFilters(EMPTY_FILTERS)}>Clear filters</button>
              </div>
            ) : null}
          </div>
        </div>
      </section>
    </>
  );
}
