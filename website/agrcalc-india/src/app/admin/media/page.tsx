'use client';
import { useState, useEffect, useRef, useCallback } from 'react';
import { AdminSidebar } from '../_components/AdminSidebar';

interface ImageItem {
  id: string; filename: string; url: string; altText: string | null;
  folder: string; fileSize: number | null; uploadedAt: string;
}

export default function AdminMedia() {
  const [images, setImages] = useState<ImageItem[]>([]);
  const [folder, setFolder] = useState('');
  const [uploading, setUploading] = useState(false);
  const [loading, setLoading] = useState(true);
  const [msg, setMsg] = useState('');
  const [dragOver, setDragOver] = useState(false);
  const fileRef = useRef<HTMLInputElement>(null);

  const loadImages = useCallback(async () => {
    setLoading(true);
    try {
      const qs = folder ? `?folder=${folder}` : '';
      const res = await fetch(`/api/admin/images${qs}`);
      if (res.ok) {
        const data = await res.json();
        setImages(data.images ?? []);
      }
    } catch { /* ignore */ } finally {
      setLoading(false);
    }
  }, [folder]);

  useEffect(() => { loadImages(); }, [loadImages]);

  async function uploadFile(file: File) {
    if (!file.type.startsWith('image/')) { setMsg('Only image files allowed.'); return; }
    if (file.size > 5 * 1024 * 1024) { setMsg('File too large. Max 5MB.'); return; }
    setUploading(true);
    const fd = new FormData();
    fd.append('file', file);
    fd.append('folder', folder || 'gallery');
    try {
      const res = await fetch('/api/admin/images', { method: 'POST', body: fd });
      if (res.ok) { setMsg('Image uploaded!'); loadImages(); }
      else { const d = await res.json(); setMsg(d.error ?? 'Upload failed.'); }
    } catch { setMsg('Upload failed.'); } finally {
      setUploading(false);
      setTimeout(() => setMsg(''), 3000);
    }
  }

  function handleFiles(files: FileList | null) {
    if (!files?.length) return;
    Array.from(files).forEach(f => uploadFile(f));
  }

  function copyUrl(url: string) {
    navigator.clipboard.writeText(url).then(() => { setMsg('URL copied!'); setTimeout(() => setMsg(''), 2000); });
  }

  return (
    <div className="admin-shell">
      <AdminSidebar />
      <div className="admin-main">
        <div className="admin-topbar">
          <span className="admin-topbar-title">🖼️ Media Library ({images.length})</span>
          <button className="btn btn-primary btn-sm" onClick={() => fileRef.current?.click()}>+ Upload Images</button>
        </div>
        <div className="admin-content">
          {msg && <div className={`alert ${msg.includes('failed') || msg.includes('allowed') || msg.includes('large') ? 'alert-error' : 'alert-success'}`}>{msg}</div>}

          {/* Folder Filter */}
          <div style={{display:'flex', gap:8, marginBottom:16, flexWrap:'wrap'}}>
            {['', 'articles', 'tools', 'states', 'gallery'].map(f => (
              <button key={f} onClick={() => setFolder(f)}
                className={`btn btn-sm ${folder === f ? 'btn-primary' : 'btn-ghost'}`}>
                {f || 'All Folders'}
              </button>
            ))}
          </div>

          {/* Drop Zone */}
          <div
            className={`dropzone ${dragOver ? 'drag-over' : ''}`}
            style={{marginBottom: 24}}
            onClick={() => fileRef.current?.click()}
            onDragOver={e => { e.preventDefault(); setDragOver(true); }}
            onDragLeave={() => setDragOver(false)}
            onDrop={e => { e.preventDefault(); setDragOver(false); handleFiles(e.dataTransfer.files); }}
          >
            <div className="dropzone-icon">{uploading ? '⏳' : '📂'}</div>
            <div style={{fontWeight:500, marginBottom:4}}>{uploading ? 'Uploading…' : 'Drop images here or click to upload'}</div>
            <div style={{fontSize:13, color:'#9ca3af'}}>JPEG, PNG, WebP, GIF • Max 5MB each • Multiple files supported</div>
            <input ref={fileRef} type="file" accept="image/*" multiple style={{display:'none'}}
              onChange={e => handleFiles(e.target.files)} />
          </div>

          {/* Image Grid */}
          <div className="admin-card">
            {loading ? (
              <div style={{textAlign:'center', padding:'40px', color:'#6b7280'}}>Loading images…</div>
            ) : images.length === 0 ? (
              <div style={{textAlign:'center', padding:'40px', color:'#6b7280'}}>
                <div style={{fontSize:40, marginBottom:12}}>🖼️</div>
                <p>No images yet. Upload your first image above.</p>
              </div>
            ) : (
              <div className="image-grid">
                {images.map(img => (
                  <div key={img.id} className="image-thumb" title={img.altText ?? img.filename}>
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img src={img.url} alt={img.altText ?? img.filename} />
                    <div className="image-thumb-overlay">
                      <button type="button" className="btn btn-sm" style={{background:'white',color:'#1a1a2e',padding:'4px 8px'}}
                        onClick={() => copyUrl(img.url)}>Copy URL</button>
                    </div>
                    <div style={{position:'absolute',bottom:0,left:0,right:0,background:'rgba(0,0,0,0.6)',padding:'4px 6px'}}>
                      <div style={{fontSize:11,color:'white',overflow:'hidden',textOverflow:'ellipsis',whiteSpace:'nowrap'}}>{img.filename}</div>
                      {img.fileSize && <div style={{fontSize:10,color:'rgba(255,255,255,0.7)'}}>{Math.round(img.fileSize/1024)}KB</div>}
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
