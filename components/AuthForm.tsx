'use client';

import Image from 'next/image';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { PROFILE, useApp } from '@/lib/store';

export default function AuthForm({ mode }: { mode: 'login' | 'register' }) {
  const router = useRouter();
  const { logIn } = useApp();
  const isRegister = mode === 'register';

  return (
    <section className="wrap row" style={{ gap: 44, alignItems: 'center', padding: '48px 22px 72px' }}>
      <div style={{ flex: '1 1 340px', maxWidth: 420, minWidth: 0 }}>
        <Image src="/logo.png" alt="JobMatch" width={44} height={44} style={{ marginBottom: 14 }} />
        <h1 style={{ fontSize: 32, marginBottom: 8 }}>{isRegister ? 'Create your account' : 'Welcome back'}</h1>
        <p className="muted" style={{ margin: '0 0 26px', fontSize: 16 }}>
          {isRegister
            ? 'See your match on every job and save the ones you like.'
            : 'Log in to see your matches and saved jobs.'}
        </p>

        <form
          className="stack"
          style={{ gap: 13 }}
          onSubmit={(e) => {
            e.preventDefault();
            logIn();
            router.push('/jobs');
          }}
        >
          {isRegister ? <label className="field">Full name<input defaultValue={PROFILE.name} /></label> : null}
          <label className="field">Email<input type="email" defaultValue={PROFILE.email} /></label>
          <label className="field">Password<input type="password" defaultValue="password" /></label>
          {isRegister ? <label className="field">Confirm password<input type="password" defaultValue="password" /></label> : null}
          <button type="submit" className="btn btn-primary btn-lg btn-block">
            {isRegister ? 'Create account' : 'Log in'}
          </button>
        </form>

        <Link href={isRegister ? '/login' : '/register'} className="link-btn" style={{ display: 'inline-block', marginTop: 6 }}>
          {isRegister ? 'Already have an account? Log in' : 'No account yet? Create one'}
        </Link>
      </div>

      <div className="card-navy" style={{ flex: '1 1 340px', minWidth: 0, borderRadius: 16, padding: 30, display: 'grid', gap: 14 }}>
        <p style={{ margin: 0, fontFamily: "'Roboto Condensed', sans-serif", fontSize: 24, fontWeight: 700, lineHeight: 1.2 }}>
          Every job, with your match on it.
        </p>
        <div style={{ background: '#fff', borderRadius: 12, padding: 16, display: 'flex', gap: 14, alignItems: 'center', flexWrap: 'wrap' }}>
          <span className="ring" style={{ width: 58, height: 58, flex: '0 0 58px', background: 'conic-gradient(var(--green) 0 88%, #e8eef2 88% 100%)' }}>
            <span style={{ width: 44, height: 44, fontSize: 15 }}>88%</span>
          </span>
          <span style={{ flex: '1 1 140px' }}>
            <span style={{ display: 'block', fontWeight: 600, color: 'var(--navy)' }}>Your best match today</span>
            <span className="muted" style={{ display: 'block', fontSize: 13 }}>Frontend Engineer · Utrecht</span>
          </span>
        </div>
        <div style={{ background: '#fff', borderRadius: 12, padding: 14, display: 'flex', gap: 8, flexWrap: 'wrap' }}>
          <span className="chip chip-blue">React</span>
          <span className="chip chip-blue">TypeScript</span>
          <span className="chip chip-have">Remote</span>
          <span className="chip" style={{ background: 'var(--lav)', color: 'var(--navy-2)' }}>Utrecht</span>
        </div>
      </div>
    </section>
  );
}
