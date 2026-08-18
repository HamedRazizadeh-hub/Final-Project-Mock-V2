'use client';

import Image from 'next/image';
import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import { PROFILE, useApp } from '@/lib/store';

const BASE_LINKS = [
  { href: '/', label: 'Home' },
  { href: '/jobs', label: 'Find Jobs' },
  { href: '/saved', label: 'Saved' },
  { href: '/profile', label: 'Profile' },
];

const RESUME_LINK = { href: '/resume', label: 'Resume' };

export default function Navbar() {
  const path = usePathname();
  const router = useRouter();
  const { loggedIn, logOut, photo } = useApp();
  const links = loggedIn
    ? [BASE_LINKS[0], BASE_LINKS[1], RESUME_LINK, BASE_LINKS[2], BASE_LINKS[3]]
    : BASE_LINKS;

  return (
    <header className="nav">
      <div className="wrap nav-inner">
        <Link href="/" className="brand">
          <Image src="/logo.png" alt="JobMatch" width={32} height={32} />
          JobMatch
        </Link>

        <nav className="nav-links">
          {links.map((l) => (
            <Link
              key={l.href}
              href={l.href}
              className="nav-link"
              aria-current={path === l.href ? 'page' : undefined}
            >
              {l.label}
            </Link>
          ))}
        </nav>

        {loggedIn ? (
          <div className="row" style={{ gap: 10, flex: '0 0 auto', alignItems: 'center' }}>
            <Link
              href="/profile"
              className="btn btn-ghost"
              style={{ padding: '4px 12px 4px 4px', gap: 9, background: '#f7f9fd' }}
            >
              <span className="avatar" style={{ width: 32, height: 32, fontSize: 13 }}>
                {photo ? <img src={photo} alt="" width={32} height={32} style={{ objectFit: 'cover' }} /> : PROFILE.initials}
              </span>
              <span style={{ color: 'var(--ink)', fontWeight: 500 }}>{PROFILE.firstName}</span>
            </Link>
            <button
              className="btn btn-ghost"
              onClick={() => {
                logOut();
                router.push('/');
              }}
            >
              Log out
            </button>
          </div>
        ) : (
          <div className="row" style={{ gap: 8, flex: '0 0 auto', alignItems: 'center' }}>
            <Link href="/login" style={{ color: 'var(--navy)', fontWeight: 600, fontSize: 14, padding: '8px 6px' }}>
              Log in
            </Link>
            <Link href="/register" className="btn btn-primary">
              Create account
            </Link>
          </div>
        )}
      </div>
    </header>
  );
}
