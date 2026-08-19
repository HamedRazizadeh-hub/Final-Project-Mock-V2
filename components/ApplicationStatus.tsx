'use client';

import { JOB_STATE_LABELS, JOB_STATES, JobState } from '@/lib/store';

export default function ApplicationStatus({ value, onChange }: { value: JobState; onChange: (s: JobState) => void }) {
  return (
    <label className="muted" style={{ fontSize: 12, whiteSpace: 'nowrap' }}>
      Status
      <select
        className="select select-sm"
        style={{ marginLeft: 6 }}
        value={value}
        onChange={(e) => onChange(e.target.value as JobState)}
        aria-label="Application status"
      >
        {JOB_STATES.map((o) => (
          <option key={o} value={o}>{JOB_STATE_LABELS[o]}</option>
        ))}
      </select>
    </label>
  );
}
