'use client';

import { JOB_STATE_LABELS, JOB_STATES, JobState } from '@/lib/store';

type SummaryFilter = JobState | 'ALL';

export default function JobStatusSummary({
  counts,
  total,
  active,
  onSelect,
}: {
  counts: Record<JobState, number>;
  total: number;
  active: SummaryFilter;
  onSelect: (status: SummaryFilter) => void;
}) {
  const rows: { key: SummaryFilter; label: string; count: number }[] = [
    { key: 'ALL', label: 'Total', count: total },
    ...JOB_STATES.map((state) => ({ key: state, label: JOB_STATE_LABELS[state], count: counts[state] })),
  ];

  return (
    <aside className="card saved-summary">
      <h2 style={{ marginBottom: 14 }}>Job Overview</h2>
      <div className="stack" style={{ gap: 6 }}>
        {rows.map((row) => (
          <button
            key={row.key}
            className="summary-row"
            type="button"
            aria-pressed={active === row.key}
            onClick={() => onSelect(row.key)}
          >
            <span>{row.label}</span>
            <strong>{row.count}</strong>
          </button>
        ))}
      </div>
    </aside>
  );
}
