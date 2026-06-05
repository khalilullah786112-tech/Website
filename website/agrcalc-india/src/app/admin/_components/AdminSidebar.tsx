'use client';
import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';

const navItems = [
  { href: '/admin/dashboard', label: '📊 Dashboard', section: 'Overview' },
  { href: '/admin/articles', label: '📝 Articles', section: 'Content' },
  { href: '/admin/articles/new', label: '✏️ New Article', section: 'Content' },
  { href: '/admin/media', label: '🖼️ Media Library', section: 'Content' },
  { href: '/admin/categories', label: '🏷️ Categories', section: 'Settings' },
];

export function AdminSidebar() {
  const pathname = usePathname();
  const router = useRouter();

  async function handleLogout() {
    await fetch('/api/admin/auth/logout', { method: 'POST' });
    router.push('/admin/login');
    router.refresh();
  }

  let currentSection = '';
  return (
    <aside className="admin-sidebar">
      <Link href="/admin/dashboard" className="admin-sidebar-logo">
        <span>🌾</span> AgrCalcIndia <span>Admin</span>
      </Link>
      <nav className="admin-nav">
        {navItems.map(item => {
          const showSection = item.section !== currentSection;
          currentSection = item.section;
          return (
            <div key={item.href}>
              {showSection && <div className="admin-nav-section">{item.section}</div>}
              <Link
                href={item.href}
                className={pathname === item.href || (pathname.startsWith(item.href) && item.href !== '/admin/dashboard') ? 'active' : ''}
              >
                {item.label}
              </Link>
            </div>
          );
        })}
        <div className="admin-nav-section">Site</div>
        <Link href="/" target="_blank">🌐 View Website</Link>
        <Link href="/en/tools" target="_blank">🔧 View Tools</Link>
      </nav>
      <div className="admin-sidebar-footer">
        <button onClick={handleLogout} className="btn btn-ghost btn-sm" style={{ width: '100%', justifyContent: 'center' }}>
          🚪 Sign Out
        </button>
      </div>
    </aside>
  );
}
