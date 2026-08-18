'use client';

import { useRouter } from 'next/navigation';
import { ReactNode } from 'react';

type Props = { href: string; title: string; text: string; icon: ReactNode; iconBg: string };

export default function PrimaryChoiceCard({ href, title, text, icon, iconBg }: Props) {
  const router = useRouter();
  return (
    <button className="choice" onClick={() => router.push(href)}>
      <span className="choice-icon" style={{ background: iconBg }}>
        {icon}
      </span>
      <span>
        <span className="choice-title" style={{ display: 'block' }}>
          {title}
        </span>
        <span className="muted" style={{ display: 'block', fontSize: 14, marginTop: 2 }}>
          {text}
        </span>
      </span>
    </button>
  );
}
