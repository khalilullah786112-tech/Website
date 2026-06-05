'use client';
import { useState, useEffect, useRef } from 'react';
import { useRouter } from 'next/navigation';
import { AdminSidebar } from '../../_components/AdminSidebar';

interface Category { id: string; name: string; }
interface FaqItem { question: string; answer: string; }

interface ArticleFormProps {
  articleId?: string;
}

export function ArticleForm({ articleId }: ArticleFormProps) {
  const router = useRouter();
  const isEdit = !!articleId;

  const [title, setTitle] = useState('');
  const [slug, setSlug] = useState('');
  const [content, setContent] = useState('');
  const [excerpt, setExcerpt] = useState('');
  const [categoryId, setCategoryId] = useState('');
  const [tagInput, setTagInput] = useState('');
  const [status, setStatus] = useState('draft');
  const [publishAt, setPublishAt] = useState('');
  const [metaTitle, setMetaTitle] = useState('');
  const [metaDesc, setMetaDesc] = useState('');
  const [focusKeyword, setFocusKeyword] = useState('');
  const [faqs, setFaqs] = useState<FaqItem[]>([]);
  const [categories, setCategories] = useState<Category[]>([]);
  const [featuredImage, setFeaturedImage] = useState('');
  const [imageAlt, setImageAlt] = useState('');
  const [uploading, setUploading] = useState(false);
  const [saving, setSaving] = useState(false);
  const [msg, setMsg] = useState('');
  const [msgType, setMsgType] = useState<'success'|'error'>('success');
  const fileRef = useRef<HTMLInputElement>(null);

  // Auto-generate slug from title
  function genSlug(t: string) {
    return t.toLowerCase().trim().replace(/\s+/g, '-').replace(/[^a-z0-9-]/g, '').replace(/-+/g, '-');
  }

  useEffect(() => {
    if (!isEdit) setSlug(genSlug(title));
  }, [title, isEdit]);

  // Load categories
  useEffect(() => {
    fetch('/api/admin/categories').then(r => r.json()).then(d => setCategories(d.categories ?? [])).catch(() => {});
  }, []);

  // Load article if editing
  useEffect(() => {
    if (!articleId) return;
    fetch(`/api/admin/articles/${articleId}`).then(r => r.json()).then(d => {
      const a = d.article;
      if (!a) return;
      setTitle(a.title ?? '');
      setSlug(a.slug ?? '');
      setContent(a.content ?? '');
      setExcerpt(a.excerpt ?? '');
      setCategoryId(a.categoryId ?? '');
      setStatus(a.status ?? 'draft');
      setPublishAt(a.publishAt ? a.publishAt.substring(0, 16) : '');
      setMetaTitle(a.metaTitle ?? '');
      setMetaDesc(a.metaDesc ?? '');
      setFocusKeyword(a.focusKeyword ?? '');
      setFeaturedImage(a.featuredImage ?? '');
      setImageAlt(a.imageAlt ?? '');
      setFaqs(a.faqs?.map((f: FaqItem) => ({ question: f.question, answer: f.answer })) ?? []);
      setTagInput(a.tags?.map((t: { tag: { name: string } }) => t.tag.name).join(', ') ?? '');
    }).catch(() => {});
  }, [articleId]);

  async function handleImageUpload(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    if (!file) return;
    setUploading(true);
    const fd = new FormData();
    fd.append('file', file);
    fd.append('folder', 'articles');
    fd.append('altText', imageAlt || title);
    try {
      const res = await fetch('/api/admin/images', { method: 'POST', body: fd });
      const data = await res.json();
      if (data.image) setFeaturedImage(data.image.url);
    } catch { /* ignore */ } finally {
      setUploading(false);
    }
  }

  function addFaq() { setFaqs(f => [...f, { question: '', answer: '' }]); }
  function removeFaq(i: number) { setFaqs(f => f.filter((_, idx) => idx !== i)); }
  function updateFaq(i: number, field: 'question' | 'answer', val: string) {
    setFaqs(f => f.map((item, idx) => idx === i ? { ...item, [field]: val } : item));
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setSaving(true);
    setMsg('');

    const tags = tagInput.split(',').map(t => t.trim()).filter(Boolean);
    const body = {
      title, slug, content, excerpt, categoryId: categoryId || undefined,
      status, publishAt: publishAt || undefined,
      metaTitle: metaTitle || undefined, metaDesc: metaDesc || undefined,
      focusKeyword: focusKeyword || undefined,
      featuredImage: featuredImage || undefined, imageAlt: imageAlt || undefined,
      tags, faqs: faqs.filter(f => f.question && f.answer),
    };

    try {
      const url = isEdit ? `/api/admin/articles/${articleId}` : '/api/admin/articles';
      const method = isEdit ? 'PUT' : 'POST';
      const res = await fetch(url, { method, headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(body) });
      if (res.ok) {
        setMsg(isEdit ? 'Article updated successfully!' : 'Article created successfully!');
        setMsgType('success');
        if (!isEdit) {
          const data = await res.json();
          router.push(`/admin/articles/${data.article.id}/edit`);
        }
      } else {
        const data = await res.json();
        setMsg(data.error?.message ?? 'Failed to save article.');
        setMsgType('error');
      }
    } catch {
      setMsg('Save failed. Please try again.'); setMsgType('error');
    } finally {
      setSaving(false);
      setTimeout(() => setMsg(''), 5000);
    }
  }

  return (
    <div className="admin-shell">
      <AdminSidebar />
      <div className="admin-main">
        <div className="admin-topbar">
          <span className="admin-topbar-title">{isEdit ? '✏️ Edit Article' : '✏️ New Article'}</span>
          <div style={{display:'flex',gap:8}}>
            <a href="/admin/articles" className="btn btn-ghost btn-sm">← Articles</a>
          </div>
        </div>
        <div className="admin-content">
          {msg && <div className={`alert alert-${msgType}`}>{msg}</div>}

          <form onSubmit={handleSubmit} className="admin-form">
            {/* Title + Slug */}
            <div className="admin-card">
              <div className="admin-card-header"><span className="admin-card-title">Article Details</span></div>
              <div className="admin-form">
                <div className="form-group">
                  <label className="form-label">Title *</label>
                  <input type="text" className="form-input" value={title} onChange={e => setTitle(e.target.value)}
                    placeholder="Enter article title…" required maxLength={300} />
                  <div className={`char-count ${title.length > 250 ? 'warn' : ''}`}>{title.length}/300</div>
                </div>
                <div className="form-row">
                  <div className="form-group">
                    <label className="form-label">URL Slug</label>
                    <input type="text" className="form-input" value={slug} onChange={e => setSlug(e.target.value)}
                      placeholder="auto-generated-from-title" />
                    <div className="form-help">URL: /en/blog/{slug || 'your-slug'}</div>
                  </div>
                  <div className="form-group">
                    <label className="form-label">Category</label>
                    <select className="form-select" value={categoryId} onChange={e => setCategoryId(e.target.value)}>
                      <option value="">Select category…</option>
                      {categories.map(c => <option key={c.id} value={c.id}>{c.name}</option>)}
                    </select>
                  </div>
                </div>
                <div className="form-group">
                  <label className="form-label">Tags (comma separated)</label>
                  <input type="text" className="form-input" value={tagInput} onChange={e => setTagInput(e.target.value)}
                    placeholder="wheat, irrigation, fertilizer, UP farmers" />
                </div>
                <div className="form-group">
                  <label className="form-label">Excerpt</label>
                  <textarea className="form-textarea" value={excerpt} onChange={e => setExcerpt(e.target.value)}
                    placeholder="Brief summary of the article (shown in blog listing)…" rows={2} maxLength={500} />
                  <div className={`char-count ${excerpt.length > 400 ? 'warn' : ''}`}>{excerpt.length}/500</div>
                </div>
              </div>
            </div>

            {/* Content */}
            <div className="admin-card">
              <div className="admin-card-header"><span className="admin-card-title">Content</span></div>
              <div className="rich-editor-wrap">
                <div className="rich-editor-toolbar">
                  {['H2','H3','Bold','Italic','UL','OL','Quote','Link','Code'].map(cmd => (
                    <button key={cmd} type="button" className="toolbar-btn"
                      onClick={() => {
                        const map: Record<string, string> = {
                          H2: '## ', H3: '### ', Bold: '**', Italic: '_',
                          UL: '- ', OL: '1. ', Quote: '> ', Code: '`',
                        };
                        if (cmd === 'Link') setContent(c => c + '[Link text](https://)');
                        else setContent(c => c + (map[cmd] ?? ''));
                      }}
                    >{cmd}</button>
                  ))}
                </div>
                <textarea className="form-textarea rich-editor-content" value={content}
                  onChange={e => setContent(e.target.value)}
                  placeholder="Write your article content here (Markdown supported)…"
                  style={{minHeight:400, border:'none', borderRadius:0, padding:'16px'}}
                  required />
              </div>
              <div className="form-help" style={{marginTop:8}}>
                Word count: ~{content.split(/\s+/).filter(Boolean).length} words •
                Est. read time: ~{Math.max(1, Math.ceil(content.split(/\s+/).filter(Boolean).length / 200))} min
              </div>
            </div>

            {/* Featured Image */}
            <div className="admin-card">
              <div className="admin-card-header"><span className="admin-card-title">Featured Image</span></div>
              <div className="admin-form">
                {featuredImage ? (
                  <div style={{display:'flex',gap:16,alignItems:'flex-start',flexWrap:'wrap'}}>
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img src={featuredImage} alt={imageAlt || 'Featured'} style={{width:200,height:120,objectFit:'cover',borderRadius:8,border:'1px solid #e5e7eb'}} />
                    <div style={{flex:1,minWidth:200}} className="admin-form">
                      <div className="form-group">
                        <label className="form-label">Image URL</label>
                        <input type="text" className="form-input" value={featuredImage} onChange={e => setFeaturedImage(e.target.value)} />
                      </div>
                      <div className="form-group">
                        <label className="form-label">Alt Text</label>
                        <input type="text" className="form-input" value={imageAlt} onChange={e => setImageAlt(e.target.value)} placeholder="Describe the image…" />
                      </div>
                      <button type="button" className="btn btn-ghost btn-sm" onClick={() => setFeaturedImage('')}>Remove</button>
                    </div>
                  </div>
                ) : (
                  <div className="dropzone" onClick={() => fileRef.current?.click()}>
                    <div className="dropzone-icon">📷</div>
                    <div style={{fontWeight:500,marginBottom:4}}>{uploading ? 'Uploading…' : 'Click to upload featured image'}</div>
                    <div style={{fontSize:13,color:'#9ca3af'}}>JPEG, PNG, WebP • Max 5MB</div>
                    <input ref={fileRef} type="file" accept="image/*" style={{display:'none'}} onChange={handleImageUpload} />
                  </div>
                )}
              </div>
            </div>

            {/* FAQ Builder */}
            <div className="admin-card">
              <div className="admin-card-header">
                <span className="admin-card-title">FAQ Section ({faqs.length} questions)</span>
                <button type="button" className="btn btn-outline btn-sm" onClick={addFaq}>+ Add FAQ</button>
              </div>
              {faqs.length === 0 ? (
                <div style={{textAlign:'center',padding:'24px',color:'#9ca3af',fontSize:14}}>
                  No FAQs added yet. FAQs improve SEO with FAQ Schema markup.
                </div>
              ) : (
                <div style={{display:'flex',flexDirection:'column',gap:12}}>
                  {faqs.map((faq, i) => (
                    <div key={i} className="faq-item">
                      <div className="faq-item-header">
                        <span style={{fontSize:13,fontWeight:600,color:'#1B4D3E'}}>FAQ #{i + 1}</span>
                        <button type="button" className="btn btn-ghost btn-sm" style={{color:'#ef4444'}} onClick={() => removeFaq(i)}>Remove</button>
                      </div>
                      <div className="admin-form" style={{gap:10}}>
                        <div className="form-group">
                          <input type="text" className="form-input" value={faq.question}
                            onChange={e => updateFaq(i, 'question', e.target.value)}
                            placeholder="Question e.g. How to convert acre to bigha?" />
                        </div>
                        <div className="form-group">
                          <textarea className="form-textarea" value={faq.answer}
                            onChange={e => updateFaq(i, 'answer', e.target.value)}
                            placeholder="Answer…" rows={3} />
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>

            {/* SEO Fields */}
            <div className="admin-card">
              <div className="admin-card-header"><span className="admin-card-title">🔍 SEO Settings</span></div>
              <div className="admin-form">
                <div className="form-group">
                  <label className="form-label">Focus Keyword</label>
                  <input type="text" className="form-input" value={focusKeyword} onChange={e => setFocusKeyword(e.target.value)}
                    placeholder="Main keyword this article targets…" />
                </div>
                <div className="form-group">
                  <label className="form-label">Meta Title ({metaTitle.length}/70 chars)</label>
                  <input type="text" className="form-input" value={metaTitle} onChange={e => setMetaTitle(e.target.value)}
                    placeholder={title || 'Auto-filled from title if empty'} maxLength={70} />
                  <div className={`char-count ${metaTitle.length > 60 ? 'warn' : ''} ${metaTitle.length > 70 ? 'over' : ''}`}>
                    {metaTitle.length}/70 {metaTitle.length > 60 ? '— getting long' : ''}
                  </div>
                </div>
                <div className="form-group">
                  <label className="form-label">Meta Description ({metaDesc.length}/160 chars)</label>
                  <textarea className="form-textarea" value={metaDesc} onChange={e => setMetaDesc(e.target.value)}
                    placeholder={excerpt || 'Compelling description for search results…'} maxLength={160} rows={3} />
                  <div className={`char-count ${metaDesc.length > 140 ? 'warn' : ''} ${metaDesc.length > 160 ? 'over' : ''}`}>
                    {metaDesc.length}/160 {metaDesc.length > 140 ? '— getting long' : ''}
                  </div>
                </div>
              </div>
            </div>

            {/* Publishing */}
            <div className="admin-card">
              <div className="admin-card-header"><span className="admin-card-title">📅 Publishing</span></div>
              <div className="form-row">
                <div className="form-group">
                  <label className="form-label">Status</label>
                  <select className="form-select" value={status} onChange={e => setStatus(e.target.value)}>
                    <option value="draft">📝 Draft</option>
                    <option value="published">✅ Published</option>
                    <option value="scheduled">⏰ Scheduled</option>
                  </select>
                </div>
                {status === 'scheduled' && (
                  <div className="form-group">
                    <label className="form-label">Publish At</label>
                    <input type="datetime-local" className="form-input" value={publishAt} onChange={e => setPublishAt(e.target.value)} />
                  </div>
                )}
              </div>
            </div>

            {/* Actions */}
            <div style={{display:'flex',gap:12,justifyContent:'flex-end',flexWrap:'wrap'}}>
              <a href="/admin/articles" className="btn btn-ghost">Cancel</a>
              <button type="submit" className="btn btn-primary" disabled={saving} style={{minWidth:160,justifyContent:'center'}}>
                {saving ? 'Saving…' : isEdit ? '💾 Update Article' : '🚀 Create Article'}
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}
