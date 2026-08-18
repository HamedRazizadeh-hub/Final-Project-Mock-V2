'use client';

export default function StarRating({
  value,
  onRate,
  size = 19,
}: {
  value: number;
  onRate?: (stars: number) => void;
  size?: number;
}) {
  const stars = [1, 2, 3, 4, 5];
  if (!onRate) {
    return (
      <div style={{ display: 'flex', gap: 2 }}>
        {stars.map((n) => (
          <span key={n} style={{ fontSize: size, lineHeight: 1, color: n <= value ? 'var(--star)' : '#d7dce4' }}>
            {n <= value ? '★' : '☆'}
          </span>
        ))}
      </div>
    );
  }
  return (
    <div style={{ display: 'flex', gap: 4 }}>
      {stars.map((n) => (
        <button
          key={n}
          className={'star-btn' + (n <= value ? ' on' : '')}
          aria-label={`Rate ${n} out of 5`}
          onClick={() => onRate(n)}
        >
          {n <= value ? '★' : '☆'}
        </button>
      ))}
    </div>
  );
}
