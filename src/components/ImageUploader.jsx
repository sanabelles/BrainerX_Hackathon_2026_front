import { useRef } from 'react';

// Lets the admin attach multiple product photos. Since there is no real backend yet,
// files are converted to local object URLs for preview; a real implementation would
// upload each file and store the returned URLs instead.
export default function ImageUploader({ images, onChange }) {
  const inputRef = useRef(null);

  function handleFiles(e) {
    const files = Array.from(e.target.files || []);
    const newImages = files.map(f => ({ url: URL.createObjectURL(f), name: f.name }));
    onChange([...images, ...newImages]);
    e.target.value = '';
  }

  function removeImage(idx) {
    onChange(images.filter((_, i) => i !== idx));
  }

  return (
    <div className="form-row">
      <label>Photos du produit (plusieurs images possibles)</label>
      <div style={{ display: 'flex', gap: 10, overflowX: 'auto', padding: '4px 2px', marginBottom: 10 }}>
        {images.map((img, idx) => (
          <div key={idx} style={{ position: 'relative', flexShrink: 0 }}>
            <img
              src={img.url} alt={img.name}
              style={{ width: 72, height: 72, objectFit: 'cover', borderRadius: 10, border: '1px solid var(--line)' }}
            />
            <button
              type="button" onClick={() => removeImage(idx)} aria-label="Retirer"
              style={{
                position: 'absolute', top: -6, right: -6, width: 20, height: 20, borderRadius: '50%',
                background: 'var(--danger)', color: '#fff', border: 'none', cursor: 'pointer', fontSize: '0.7rem', lineHeight: 1,
              }}
            >×</button>
          </div>
        ))}
        <button
          type="button" onClick={() => inputRef.current?.click()}
          style={{
            width: 72, height: 72, borderRadius: 10, border: '1.5px dashed var(--line)', background: 'var(--panel)',
            color: 'var(--purple)', cursor: 'pointer', flexShrink: 0, fontSize: '1.4rem',
          }}
        >+</button>
      </div>
      <input ref={inputRef} type="file" accept="image/*" multiple onChange={handleFiles} style={{ display: 'none' }} />
    </div>
  );
}
