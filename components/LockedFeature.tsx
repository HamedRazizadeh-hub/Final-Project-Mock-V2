'use client';

import Link from 'next/link';
import { ReactNode } from 'react';

export default function LockedFeature({ message, children }: { message: string; children: ReactNode }) {
  return (
    <>
      <div className="locked-content">{children}</div>
      <div className="locked-overlay">
        <div className="center" style={{ background: '#fff', border: '1px solid var(--line)', borderRadius: 10, padding: '20px 22px', boxShadow: '0 10px 25px rgba(19,26,43,0.14)' }}>
          <p style={{ margin: '0 0 12px', fontWeight: 600, color: 'var(--navy)' }}>{message}</p>
          <Link href="/register" className="btn btn-primary">Create account</Link>
        </div>
      </div>
    </>
  );
}
