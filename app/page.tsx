'use client';

import Image from 'next/image';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useState } from 'react';
import { useApp } from '@/lib/store';

export default function HomePage() {
  const { loggedIn } = useApp();
  const router = useRouter();
  const [query, setQuery] = useState('');

  return (
    <>
      <section className="hero">
        <div className="wrap hero-split" style={{ paddingTop: 60, paddingBottom: 56 }}>
          <div>
            <p className="eyebrow">What do you want to do today?</p>
            <h1 style={{ fontSize: 48, letterSpacing: '-1.2px', maxWidth: '15ch', marginBottom: 14 }}>
              Find jobs that fit you.
            </h1>
            <p style={{ fontSize: 19, maxWidth: '40ch', margin: '0 0 34px' }}>
              And know which ones are worth your time.
            </p>
            <form
              className="row hero-search"
              onSubmit={(event) => {
                event.preventDefault();
                router.push(query.trim() ? `/jobs?q=${encodeURIComponent(query.trim())}` : '/jobs');
              }}
            >
              <input
                type="search"
                aria-label="Job title, keyword or skill"
                placeholder="Job title, keyword or skill"
                value={query}
                onChange={(event) => setQuery(event.target.value)}
              />
              <button type="submit" className="btn btn-primary btn-lg">
                Search Jobs
              </button>
            </form>
            <div className="row" style={{ gap: 12, alignItems: 'center', marginTop: 12 }}>
              {loggedIn ? (
                <Link href="/resume" className="btn btn-ghost btn-lg">
                  Build My Resume
                </Link>
              ) : (
                <>
                  <Link href="/login" className="btn btn-light btn-lg">
                    Log in
                  </Link>
                  <Link href="/register" className="btn btn-ghost btn-lg">
                    Create account
                  </Link>
                </>
              )}
            </div>
            {!loggedIn ? (
              <p style={{ fontSize: 14, maxWidth: '46ch', margin: '18px 0 0' }}>
                Create an account to save jobs, track applications, and see stronger matches.
              </p>
            ) : null}
          </div>
          <div className="home-hero-art">
            <Image
              src="/hero-home.png"
              alt="A candidate reviewing job cards with match details on a laptop"
              width={1448}
              height={1086}
              priority
              unoptimized
              className="home-hero-image"
            />
          </div>
        </div>
      </section>

      <section className="wrap" style={{ padding: '40px 22px 64px' }}>
        <div className="row" style={{ gap: 16 }}>
          <div className="card card-blue" style={{ flex: '1 1 260px' }}>
            <h2 style={{ fontSize: 19, marginBottom: 6 }}>Fresh listings only</h2>
            <p style={{ margin: 0, color: '#4a5361' }}>Outdated and expired posts are filtered out.</p>
          </div>
          <div className="card card-green" style={{ flex: '1 1 260px' }}>
            <h2 style={{ fontSize: 19, marginBottom: 6 }}>A clear match score</h2>
            <p style={{ margin: 0, color: '#4a5361' }}>See what you have and what you are missing.</p>
          </div>
          <div className="card card-lav" style={{ flex: '1 1 260px' }}>
            <h2 style={{ fontSize: 19, marginBottom: 6 }}>One place to track</h2>
            <p style={{ margin: 0, color: '#4a5361' }}>Save jobs and mark what you applied to.</p>
          </div>
        </div>
      </section>
    </>
  );
}
