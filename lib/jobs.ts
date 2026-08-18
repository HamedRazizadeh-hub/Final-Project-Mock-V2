export type WorkType = 'Remote' | 'Hybrid' | 'On-site';
export type Level = 'Junior' | 'Mid' | 'Senior';

export type Job = {
  id: string;
  title: string;
  company: string;
  city: string;
  workType: WorkType;
  posted: string;
  days: number;
  source: string;
  level: Level;
  logoInitials: string;
  logoBg: string;
  logoFg: string;
  req: string[];
  about: string;
  requirements: string[];
};

export type Distribution = Record<1 | 2 | 3 | 4 | 5, number>;

export const JOBS: Job[] = [
  {
    id: 'j1', title: 'Senior Frontend Developer', company: 'Mollie', city: 'Amsterdam',
    workType: 'Hybrid', posted: '2 days ago', days: 2, source: 'Company site', level: 'Senior',
    logoInitials: 'MO', logoBg: '#e8effd', logoFg: '#22336b',
    req: ['React', 'TypeScript', 'CSS', 'Testing'],
    about: 'Join a small product team building the payments dashboard used by thousands of merchants. You will own features end to end, from design review to release.',
    requirements: ['4+ years with React in production', 'Comfortable with TypeScript', 'Care about accessibility and performance', 'Working level English'],
  },
  {
    id: 'j2', title: 'Frontend Engineer', company: 'Adyen', city: 'Utrecht',
    workType: 'Remote', posted: '5 days ago', days: 5, source: 'LinkedIn', level: 'Mid',
    logoInitials: 'AD', logoBg: '#e4f7e5', logoFg: '#065f46',
    req: ['React', 'JavaScript', 'CSS'],
    about: 'Build internal tools for risk analysts. Fully remote within the EU with one onsite week per quarter.',
    requirements: ['3+ years frontend experience', 'Strong CSS fundamentals', 'Some experience with data-heavy UI'],
  },
  {
    id: 'j3', title: 'React Native Developer', company: 'Picnic', city: 'Amsterdam',
    workType: 'On-site', posted: '1 week ago', days: 7, source: 'Indeed', level: 'Mid',
    logoInitials: 'PN', logoBg: '#fef3c7', logoFg: '#92400e',
    req: ['React Native', 'TypeScript', 'Testing'],
    about: 'Own the customer app used for weekly grocery orders. On-site team in Amsterdam with a strong mobile culture.',
    requirements: ['Experience shipping a mobile app', 'TypeScript', 'Comfort with automated tests'],
  },
  {
    id: 'j4', title: 'Full-stack Developer', company: 'Bunq', city: 'Rotterdam',
    workType: 'Hybrid', posted: '3 days ago', days: 3, source: 'Company site', level: 'Senior',
    logoInitials: 'BQ', logoBg: '#eef2ff', logoFg: '#22336b',
    req: ['Node.js', 'React', 'PostgreSQL', 'Docker'],
    about: 'Work across API and interface for the business banking product. Backend-heavy role with a frontend component.',
    requirements: ['Strong Node.js and SQL', 'Experience with containerised deployments', '5+ years total experience'],
  },
  {
    id: 'j5', title: 'UI Developer', company: 'WeTransfer', city: 'Amsterdam',
    workType: 'Remote', posted: '6 days ago', days: 6, source: 'LinkedIn', level: 'Mid',
    logoInitials: 'WT', logoBg: '#e8effd', logoFg: '#22336b',
    req: ['CSS', 'React', 'Design systems'],
    about: 'Translate design system decisions into production components used across three products.',
    requirements: ['Excellent CSS', 'Component library experience', 'Close collaboration with designers'],
  },
  {
    id: 'j6', title: 'Junior Frontend Developer', company: 'Coolblue', city: 'Utrecht',
    workType: 'On-site', posted: 'Today', days: 0, source: 'Company site', level: 'Junior',
    logoInitials: 'CB', logoBg: '#e4f7e5', logoFg: '#065f46',
    req: ['JavaScript', 'CSS', 'HTML'],
    about: 'Start your career on the webshop team with structured mentoring for the first six months.',
    requirements: ['Basic JavaScript and CSS', 'Willing to learn Vue', 'Dutch or English'],
  },
];

/** Seeded star distributions — the user's own star is added on top at runtime. */
export const RATINGS: Record<string, Distribution> = {
  j1: { 5: 74, 4: 38, 3: 11, 2: 4, 1: 2 },
  j2: { 5: 96, 4: 41, 3: 9, 2: 3, 1: 1 },
  j3: { 5: 22, 4: 31, 3: 18, 2: 9, 1: 6 },
  j4: { 5: 14, 4: 19, 3: 22, 2: 16, 1: 11 },
  j5: { 5: 48, 4: 36, 3: 12, 2: 5, 1: 2 },
  j6: { 5: 31, 4: 44, 3: 20, 2: 7, 1: 3 },
};

export const SKILL_LIBRARY = [
  'React', 'TypeScript', 'CSS', 'JavaScript', 'HTML', 'Git', 'Next.js',
  'Testing', 'Node.js', 'PostgreSQL', 'Docker', 'React Native', 'Design systems', 'GraphQL',
];

export const BASE_SKILLS = ['React', 'CSS', 'JavaScript', 'HTML', 'Git'];

export const getJob = (id: string) => JOBS.find((j) => j.id === id);
