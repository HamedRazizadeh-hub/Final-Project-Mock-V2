import Image from 'next/image';

export default function Footer() {
  return (
    <footer className="footer">
      <div className="wrap">
        <p style={{ margin: 0, display: 'flex', alignItems: 'center', gap: 9 }}>
          <Image src="/logo.png" alt="" width={22} height={22} />
          JobMatch — prototype
        </p>
        <p style={{ margin: 0 }}>Find jobs that fit you — and know which ones are worth your time.</p>
      </div>
    </footer>
  );
}
