import Link from 'next/link';

export default function NotFound() {
  return (
    <html lang="en">
      <body style={{ fontFamily: 'Inter, sans-serif', background: '#F8F9FA', display: 'flex', alignItems: 'center', justifyContent: 'center', minHeight: '100vh', margin: 0 }}>
        <div style={{ textAlign: 'center', padding: '2rem', maxWidth: '500px' }}>
          <div style={{ width: '80px', height: '80px', borderRadius: '20px', background: '#2E7D32', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 1.5rem' }}>
            <svg width="40" height="40" viewBox="0 0 40 40" fill="none">
              <path d="M20 6C20 6 10 12 10 22C10 27.5 14.5 32 20 32C25.5 32 30 27.5 30 22C30 12 20 6 20 6Z" fill="#4CAF50"/>
              <path d="M20 10V32M15 16L20 10L25 16" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
          </div>
          <h1 style={{ fontSize: '5rem', fontWeight: '800', color: '#2E7D32', margin: '0 0 0.5rem', lineHeight: 1 }}>404</h1>
          <h2 style={{ fontSize: '1.5rem', fontWeight: '700', color: '#212121', marginBottom: '1rem' }}>Page Not Found</h2>
          <p style={{ color: '#666', lineHeight: '1.6', marginBottom: '2rem' }}>
            The page you are looking for does not exist or has been moved. Use the links below to find what you need.
          </p>
          <div style={{ display: 'flex', gap: '0.75rem', justifyContent: 'center', flexWrap: 'wrap' }}>
            <Link
              href="/en"
              style={{ background: '#2E7D32', color: 'white', padding: '0.75rem 1.5rem', borderRadius: '10px', fontWeight: '600', textDecoration: 'none', fontSize: '0.95rem' }}
            >
              Go to Homepage
            </Link>
            <Link
              href="/en/tools"
              style={{ background: 'white', color: '#2E7D32', padding: '0.75rem 1.5rem', borderRadius: '10px', fontWeight: '600', textDecoration: 'none', border: '2px solid #2E7D32', fontSize: '0.95rem' }}
            >
              Browse Tools
            </Link>
          </div>
        </div>
      </body>
    </html>
  );
}
