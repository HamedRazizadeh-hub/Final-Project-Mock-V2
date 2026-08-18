import Image from 'next/image';
import PrimaryChoiceCard from '@/components/PrimaryChoiceCard';

export default function HomePage() {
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
            <div className="stack" style={{ gap: 12, maxWidth: 470 }}>
              <PrimaryChoiceCard
                href="/jobs"
                title="Find a Job"
                text="Discover relevant jobs and see how well they match you."
                iconBg="var(--blue-tint)"
                icon={<span style={{ fontSize: 20, color: 'var(--blue)' }}>⌕</span>}
              />
              <PrimaryChoiceCard
                href="/resume"
                title="Build My Resume"
                text="Create or upload your resume and improve your profile."
                iconBg="var(--green-tint)"
                icon={<span style={{ fontSize: 20, color: 'var(--green)' }}>▤</span>}
              />
            </div>
          </div>
          <div style={{ display: 'grid', placeItems: 'center' }}>
            <Image
              src="/hero.png"
              alt="A candidate reviewing job cards with match details on a laptop"
              width={1040}
              height={564}
              priority
              style={{ width: '100%', maxWidth: 540, borderRadius: 14, boxShadow: '0 20px 44px rgba(0,0,0,0.24)' }}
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
