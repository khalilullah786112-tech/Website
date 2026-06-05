'use client';
import { useState, useEffect, useCallback } from 'react';
import { AdminSidebar } from '../_components/AdminSidebar';

interface Category { id: string; name: string; slug: string; description: string | null; }

export default function AdminCategories() {
  const [categories, setCategories] = useState<Category[]>([]);
  const [name, setName] = useState('');
  const [description, setDescription] = useState('');
  const [saving, setSaving] = useState(false);
  const [msg, setMsg] = useState('');

  const load = useCallback(async () => {
    const res = await fetch('/api/admin/categories');
    if (res.ok) { const d = await res.json(); setCategories(d.categories ?? []); }
  }, []);

  useEffect(() => { load(); }, [load]);

  async function handleAdd(e: React.FormEvent) {
    e.preventDefault();
    setSaving(true);
    const res = await fetch('/api/admin/categories', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ name, description }),
    });
    if (res.ok) { setMsg('Category added!'); setName(''); setDescription(''); load(); }
    else { const d = await res.json(); setMsg(d.error ?? 'Failed.'); }
    setSaving(false);
    setTimeout(() => setMsg(''), 3000);
  }

  return (
    <div className="admin-shell">
      <AdminSidebar />
      <div className="admin-main">
        <div className="admin-topbar">
          <span className="admin-topbar-title">🏷️ Categories</span>
        </div>
        <div className="admin-content">
          {msg && <div className={`alert ${msg.includes('added') ? 'alert-success' : 'alert-error'}`}>{msg}</div>}

          <div style={{display:'grid', gridTemplateColumns:'1fr 1fr', gap:24, alignItems:'start'}}>
            {/* Add Form */}
            <div className="admin-card">
              <div className="admin-card-header"><span className="admin-card-title">Add New Category</span></div>
              <form onSubmit={handleAdd} className="admin-form">
                <div className="form-group">
                  <label className="form-label">Category Name *</label>
                  <input type="text" className="form-input" value={name} onChange={e => setName(e.target.value)}
                    placeholder="e.g. Crop Guides" required />
                </div>
                <div className="form-group">
                  <label className="form-label">Description</label>
                  <textarea className="form-textarea" value={description} onChange={e => setDescription(e.target.value)}
                    placeholder="Brief description…" rows={3} />
                </div>
                <button type="submit" className="btn btn-primary" disabled={saving}>{saving ? 'Adding…' : '+ Add Category'}</button>
              </form>
            </div>

            {/* Category List */}
            <div className="admin-card">
              <div className="admin-card-header"><span className="admin-card-title">All Categories ({categories.length})</span></div>
              {categories.length === 0 ? (
                <div style={{textAlign:'center', padding:'24px', color:'#9ca3af', fontSize:14}}>No categories yet.</div>
              ) : (
                <div className="admin-table-wrap">
                  <table className="admin-table">
                    <thead><tr><th>Name</th><th>Slug</th><th>Description</th></tr></thead>
                    <tbody>
                      {categories.map(c => (
                        <tr key={c.id}>
                          <td style={{fontWeight:500}}>{c.name}</td>
                          <td style={{fontSize:13,color:'#6b7280'}}>{c.slug}</td>
                          <td style={{fontSize:13,color:'#9ca3af',maxWidth:200,overflow:'hidden',textOverflow:'ellipsis',whiteSpace:'nowrap'}}>{c.description ?? '—'}</td>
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
    </div>
  );
}
