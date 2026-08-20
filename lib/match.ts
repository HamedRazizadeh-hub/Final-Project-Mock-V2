import { Distribution, Job, RATINGS } from './jobs';

export type MatchLabel = 'Strong Match' | 'Fair Match' | 'Low Match';

export type Score = {
  have: string[];
  missing: string[];
  match: number;
  label: MatchLabel;
  availableFactors: string[];
  considerations: string[];
  hasSkillData: boolean;
  bg: string;
  fg: string;
  accent: string;
};

/** The whole match model: profile skills vs. the job's required skills. */
export function scoreJob(job: Job, skills: string[]): Score {
  const have = job.req.filter((r) => skills.includes(r));
  const missing = job.req.filter((r) => !skills.includes(r));
  const hasSkillData = job.req.length > 0;
  const match = hasSkillData ? Math.round((have.length / job.req.length) * 100) : 62;
  const label: MatchLabel = match >= 75 ? 'Strong Match' : match >= 50 ? 'Fair Match' : 'Low Match';
  const chrome =
    match >= 75
      ? { bg: '#e4f7e5', fg: '#065f46', accent: '#00a90a' }
      : match >= 50
      ? { bg: '#e8effd', fg: '#22336b', accent: '#3b6fd4' }
      : { bg: '#f3f4f6', fg: '#6b7280', accent: '#c7d2fe' };
  const availableFactors = [
    hasSkillData ? `${have.length} matching ${have.length === 1 ? 'skill' : 'skills'}` : 'Limited skill data available',
    job.city === 'Utrecht' || job.city === 'Amsterdam' ? 'Preferred city' : `${job.city} is outside your top cities`,
    job.workType === 'Hybrid' || job.workType === 'Remote' ? `${job.workType} work preference` : 'On-site role',
    job.experienceYears <= 4 ? 'Your experience meets the requirement' : 'Experience requirement may be higher',
  ];
  const considerations = [
    ...missing.map((skill) => `${skill} is listed as required`),
    !job.salary || job.salary === 'Salary not listed' ? 'Salary information is unavailable' : '',
    !hasSkillData ? 'Skill match is based on limited listing detail' : '',
  ].filter(Boolean);

  return { have, missing, match, label, availableFactors, considerations, hasSkillData, ...chrome };
}

export function ratingFor(jobId: string, myStars?: number) {
  const dist: Distribution = { ...RATINGS[jobId] };
  if (myStars) dist[myStars as 1 | 2 | 3 | 4 | 5] += 1;
  const keys: (1 | 2 | 3 | 4 | 5)[] = [1, 2, 3, 4, 5];
  const total = keys.reduce((t, n) => t + dist[n], 0);
  const avg = keys.reduce((t, n) => t + n * dist[n], 0) / total;
  const bars = [5, 4, 3, 2, 1].map((n) => ({
    stars: n,
    pct: Math.round((dist[n as 1 | 2 | 3 | 4 | 5] / total) * 100),
  }));
  return { avg, total, bars, dist };
}
