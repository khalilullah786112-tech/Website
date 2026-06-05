'use client';
import { useState, useEffect, useCallback } from 'react';
import { AdminSidebar } from '../_components/AdminSidebar';

interface Article {
  id: string; title: string; slug: string; status: string;
  createdAt: string; category: { name: string } | null;
}

export default function AdminArticles() {
  const [articles, setArticles] = useState<Article[]>([]);
  const [total, setTotal] = useState(0);
  const [page, setPage] = useState(1);
  const [pages, setPages] = useState(1);
  const [statusFilter, setStatusFilter] = useState('');
  const [loading, setLoading] = useState(true);
  const [deleting, setDeleting] = useState<string | null>(null);
  const [msg, setMsg] = useState('');

  const load = useCallback(async () => {
    setLoading(true);
    try {
      const qs = new URLSearchParams({ page: String(page) });
      if (statusFilter) qs.set('status', statusFilter);
      const res = await fetch(`/api/admin/articles?${qs}`);
      if (res.ok) {
        const data = await res.json();
        setArticles(data.articles ?? []);
        setTotal(data.total ?? 0);
        setPages(data.pages ?? 1);
      }
    } catch { /* ignore */ } finally {
      setLoading(false);
    }
  }, [page, statusFilter]);

  useEffect(() => { load(); }, [load]);

  async function handleDelete(id: string, title: string) {
    if (!confirm(`Delete "${title}"? This cannot be undone.`)) return;
    setDeleting(id);
    const res = await fetch(`/api/admin/articles/${id}`, { method: 'DELETE' });
    if (res.ok) { setMsg('Article deleted.'); load(); }
    else setMsg('Delete failed.');
    setDeleting(null);
    setTimeout(() => setMsg(''), 3000);
  }

  return (
    <div className="admin-shell">
      <AdminSidebar />
      <div className="admin-main">
        <div className="admin-topbar">
          <span className="admin-topbar-title">📝 Articles ({total})</span>
          <a href="/admin/articles/new" className="btn btn-primary btn-sm">+ New Article</a>
        </div>
        <div className="admin-content">
          {msg && <div className={`alert ${msg.includes('deleted') ? 'alert-success' : 'alert-error'}`}>{msg}</div>}

          {/* Filters */}
          <div style={{display:'flex', gap:8, marginBottom:16, flexWrap:'wrap'}}>
            {['', 'published', 'draft', 'scheduled'].map(s => (
              <button key={s} onClick={() => { setPage(1); setStatusFilter(s); }}
                className={`btn btn-sm ${statusFilter === s ? 'btn-primary' : 'btn-ghost'}`}>
                {s || 'All'}
              </button>
            ))}
          </div>

          <div className="admin-card">
            {loading ? (
              <div style={{textAlign:'center', padding:'40px', color:'#6b7280'}}>Loading…</div>
            ) : articles.length === 0 ? (
              <div style={{textAlign:'center', padding:'40px', color:'#6b7280'}}>
                <div style={{fontSize:40, marginBottom:12}}>📄</div>
                <p>No articles found. <a href="/admin/articles/new" style={{color:'#1B4D3E'}}>Create one →</a></p>
              </div>
            ) : (
              <>
                <div className="admin-table-wrap">
                  <table className="admin-table">
                    <thead>
                      <tr>
                        <th>Title</th><th>Category</th><th>Status</th><th>Date</th><th>Actions</th>
                      </tr>
                    </thead>
                    <tbody>
                      {articles.map(a => (
                        <tr key={a.id}>
                          <td style={{maxWidth:320}}>
                            <div style={{fontWeight:500,overflow:'hidden',textOverflow:'ellipsis',whiteSpace:'nowrap'}}>{a.title}</div>
                            <div style={{fontSize:12,color:'#9ca3af'}}>/blog/{a.slug}</div>
                          </td>
                          <td style={{fontSize:13}}>{a.category?.name ?? '—'}</td>
                          <td><span className={`badge ${a.status==='published'?'badge-green':a.status==='scheduled'?'badge-blue':'badge-gray'}`}>{a.status}</span></td>
                          <td style={{fontSize:13,color:'#6b7280',whiteSpace:'nowrap'}}>{new Date(a.createdAt).toLocaleDateString('en-IN')}</td>
                          <td>
                            <div style={{display:'flex',gap:6}}>
                              <a href={`/admin/articles/${a.id}/edit`} className="btn btn-outline btn-sm">Edit</a>
                              <button onClick={() => handleDelete(a.id, a.title)} disabled={deleting === a.id}
                                className="btn btn-danger btn-sm">
                                {deleting === a.id ? '…' : 'Delete'}
                              </button>
                            </div>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
                {/* Pagination */}
                {pages > 1 && (
                  <div className="pagination">
                    {Array.from({length: pages}, (_, i) => i + 1).map(p => (
                      <button key={p} onClick={() => setPage(p)} className={`page-btn ${page === p ? 'active' : ''}`}>{p}</button>
                    ))}
                  </div>
                )}
              </>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
