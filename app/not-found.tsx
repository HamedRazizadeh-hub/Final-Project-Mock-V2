import Link from 'next/link';

export default function NotFound() {
  return (
    <section className="wrap center" style={{ padding: '80px 22px' }}>
      <h1>That page does not exist</h1>
      <p className="muted" style={{ margin: '10px 0 22px' }}>The job may have been removed or the link is wrong.</p>
      <Link href="/jobs" className="btn btn-primary">Find jobs</Link>
    </section>
  );
}
