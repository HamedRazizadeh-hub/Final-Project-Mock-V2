'use client';

import { Status } from '@/lib/store';

const OPTIONS: Status[] = ['Not applied', 'Applied', 'Rejected'];

export default function ApplicationStatus({ value, onChange }: { value: Status; onChange: (s: Status) => void }) {
  return (
    <label className="muted" style={{ fontSize: 12, whiteSpace: 'nowrap' }}>
      Status
      <select
        className="select select-sm"
        style={{ marginLeft: 6 }}
        value={value}
        onChange={(e) => onChange(e.target.value as Status)}
        aria-label="Application status"
      >
        {OPTIONS.map((o) => (
          <option key={o} value={o}>{o}</option>
        ))}
      </select>
    </label>
  );
}
