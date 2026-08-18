import { ReactNode } from 'react';

export default function EmptyState({ title, text, children }: { title: string; text: string; children?: ReactNode }) {
  return (
    <div className="dashed center" style={{ maxWidth: 520, margin: '0 auto' }}>
      <p style={{ margin: '0 0 8px', fontFamily: "'Roboto Condensed', sans-serif", fontSize: 22, fontWeight: 700, color: 'var(--navy)' }}>
        {title}
      </p>
      <p className="muted" style={{ margin: '0 0 20px' }}>{text}</p>
      <div className="row" style={{ justifyContent: 'center', gap: 10 }}>{children}</div>
    </div>
  );
}
