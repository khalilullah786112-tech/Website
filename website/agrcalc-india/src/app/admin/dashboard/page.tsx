'use client';
import { useState, useEffect, useCallback } from 'react';
import { AdminSidebar } from '../_components/AdminSidebar';

interface Article {
  id: string;
  title: string;
  slug: string;
  status: string;
  publishAt: string | null;
  createdAt: string;
  category: { name: string } | null;
}

interface Stats {
  total: number;
  published: number;
  draft: number;
  scheduled: number;
}

export default function AdminDashboard() {
  const [articles, setArticles] = useState<Article[]>([]);
  const [stats, setStats] = useState<Stats>({ total: 0, published: 0, draft: 0, scheduled: 0 });
  const [loading, setLoading] = useState(true);

  const fetchData = useCallback(async () => {
    setLoading(true);
    try {
      const res = await fetch('/api/admin/articles?page=1');
      if (res.ok) {
        const data = await res.json();
        setArticles(data.articles ?? []);
        const all = data.articles as Article[];
        setStats({
          total: data.total ?? 0,
          published: all.filter(a => a.status === 'published').length,
          draft: all.filter(a => a.status === 'draft').length,
          scheduled: all.filter(a => a.status === 'scheduled').length,
        });
      }
    } catch { /* db not connected */ } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => { fetchData(); }, [fetchData]);

  return (
    <div className="admin-shell">
      <AdminSidebar />
      <div className="admin-main">
        <div className="admin-topbar">
          <span className="admin-topbar-title">📊 Dashboard Overview</span>
          <a href="/admin/articles/new" className="btn btn-primary btn-sm">+ New Article</a>
        </div>
        <div className="admin-content">
          {/* Stats */}
          <div className="stats-grid">
            <div className="stat-card">
              <div className="stat-value">{stats.total}</div>
              <div className="stat-label">Total Articles</div>
            </div>
            <div className="stat-card">
              <div className="stat-value" style={{color:'#065f46'}}>{stats.published}</div>
              <div className="stat-label">Published</div>
            </div>
            <div className="stat-card amber">
              <div className="stat-value" style={{color:'#92400e'}}>{stats.draft}</div>
              <div className="stat-label">Drafts</div>
            </div>
            <div className="stat-card blue">
              <div className="stat-value" style={{color:'#1e40af'}}>{stats.scheduled}</div>
              <div className="stat-label">Scheduled</div>
            </div>
          </div>

          {/* Quick Actions */}
          <div className="stats-grid" style={{marginBottom: 24}}>
            <a href="/admin/articles/new" className="admin-card" style={{display:'flex',gap:12,alignItems:'center',textDecoration:'none',color:'inherit',cursor:'pointer'}}>
              <span style={{fontSize:28}}>✏️</span>
              <div><div style={{fontWeight:600}}>Write Article</div><div style={{fontSize:13,color:'#6b7280'}}>Create new blog post</div></div>
            </a>
            <a href="/admin/media" className="admin-card" style={{display:'flex',gap:12,alignItems:'center',textDecoration:'none',color:'inherit'}}>
              <span style={{fontSize:28}}>🖼️</span>
              <div><div style={{fontWeight:600}}>Upload Media</div><div style={{fontSize:13,color:'#6b7280'}}>Add images to library</div></div>
            </a>
            <a href="/admin/categories" className="admin-card" style={{display:'flex',gap:12,alignItems:'center',textDecoration:'none',color:'inherit'}}>
              <span style={{fontSize:28}}>🏷️</span>
              <div><div style={{fontWeight:600}}>Categories</div><div style={{fontSize:13,color:'#6b7280'}}>Manage article categories</div></div>
            </a>
          </div>

          {/* Recent Articles */}
          <div className="admin-card">
            <div className="admin-card-header">
              <span className="admin-card-title">Recent Articles</span>
              <a href="/admin/articles" className="btn btn-ghost btn-sm">View All</a>
            </div>
            {loading ? (
              <div style={{textAlign:'center', padding: '40px', color: '#6b7280'}}>Loading articles…</div>
            ) : articles.length === 0 ? (
              <div style={{textAlign:'center', padding: '40px', color: '#6b7280'}}>
                <div style={{fontSize:40,marginBottom:12}}>📝</div>
                <p>No articles yet. <a href="/admin/articles/new" style={{color:'#1B4D3E'}}>Create your first article →</a></p>
              </div>
            ) : (
              <div className="admin-table-wrap">
                <table className="admin-table">
                  <thead>
                    <tr>
                      <th>Title</th>
                      <th>Category</th>
                      <th>Status</th>
                      <th>Date</th>
                      <th>Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    {articles.slice(0, 10).map(article => (
                      <tr key={article.id}>
                        <td style={{maxWidth:300}}>
                          <div style={{fontWeight:500,overflow:'hidden',textOverflow:'ellipsis',whiteSpace:'nowrap'}}>{article.title}</div>
                          <div style={{fontSize:12,color:'#9ca3af'}}>{article.slug}</div>
                        </td>
                        <td><span style={{fontSize:13}}>{article.category?.name ?? '—'}</span></td>
                        <td>
                          <span className={`badge ${article.status === 'published' ? 'badge-green' : article.status === 'scheduled' ? 'badge-blue' : 'badge-gray'}`}>
                            {article.status}
                          </span>
                        </td>
                        <td style={{fontSize:13,color:'#6b7280',whiteSpace:'nowrap'}}>
                          {new Date(article.createdAt).toLocaleDateString('en-IN')}
                        </td>
                        <td>
                          <div style={{display:'flex',gap:6}}>
                            <a href={`/admin/articles/${article.id}/edit`} className="btn btn-outline btn-sm">Edit</a>
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
