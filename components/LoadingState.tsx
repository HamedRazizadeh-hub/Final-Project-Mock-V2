export default function LoadingState({ label, sub }: { label: string; sub?: string }) {
  return (
    <div className="center" style={{ padding: '34px 0' }}>
      <div className="spinner" />
      <p style={{ margin: '20px 0 4px', fontFamily: "'Roboto Condensed', sans-serif", fontSize: 20, fontWeight: 700, color: 'var(--navy)' }}>
        {label}
      </p>
      {sub ? <p className="muted" style={{ margin: 0, fontSize: 14 }}>{sub}</p> : null}
    </div>
  );
}
