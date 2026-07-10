import { useState } from 'react';
import { Link } from 'react-router-dom';
import { useLang } from '../context/LanguageContext';
import { useAuth } from '../context/AuthContext';
import { StarIcon } from './Icons';

export function StarRating({ value, onChange, readOnly = false }) {
  return (
    <div style={{ display: 'flex', gap: 4 }}>
      {[1, 2, 3, 4, 5].map(n => (
        <button
          key={n} type="button" disabled={readOnly}
          onClick={() => onChange?.(n)}
          aria-label={`${n} étoiles`}
          style={{
            background: 'none', border: 'none', cursor: readOnly ? 'default' : 'pointer',
            color: n <= value ? '#E0A526' : 'var(--line)', width: 20, padding: 0,
            transition: 'transform .12s ease',
          }}
          onMouseEnter={e => { if (!readOnly) e.currentTarget.style.transform = 'scale(1.15)'; }}
          onMouseLeave={e => { e.currentTarget.style.transform = 'scale(1)'; }}
        >
          <StarIcon />
        </button>
      ))}
    </div>
  );
}

export function ReviewCard({ review }) {
  return (
    <div className="card review-card" style={{ minWidth: 260, maxWidth: 280, flexShrink: 0 }}>
      <StarRating value={review.rating} readOnly />
      <p style={{ fontSize: '0.88rem', color: 'var(--ink)', margin: '10px 0' }}>&ldquo;{review.comment}&rdquo;</p>
      <div style={{ fontSize: '0.78rem', color: 'var(--muted)', fontWeight: 600 }}>{review.author}</div>
      <div style={{ fontSize: '0.72rem', color: 'var(--muted)' }}>{review.date}</div>
    </div>
  );
}

// Posting a review requires an account — browsing/reading reviews never does.
// When logged in, the author's name & email are taken from the session automatically.
export function ReviewForm({ onSubmit, productOptions = [] }) {
  const { lang, t } = useLang();
  const { user } = useAuth();
  const [rating, setRating] = useState(5);
  const [productId, setProductId] = useState('');
  const [comment, setComment] = useState('');
  const [done, setDone] = useState(false);

  async function handleSubmit(e) {
    e.preventDefault();
    await onSubmit({ author: user.name, authorEmail: user.email, rating, productId: productId || null, comment });
    setDone(true);
    setComment('');
  }

  if (!user) {
    return (
      <div className="card" style={{ textAlign: 'center' }}>
        <p style={{ color: 'var(--muted)', marginBottom: 14 }}>{t('loginToReview')}</p>
        <Link to="/connexion?redirect=/avis" className="btn btn-primary">{t('login')}</Link>
      </div>
    );
  }

  if (done) {
    return (
      <div className="alert success">
        {lang === 'fr'
          ? "Merci pour votre avis ! Il sera visible après validation par notre équipe."
          : lang === 'ar'
          ? "شكرًا على رأيكِ! سيظهر بعد موافقة فريقنا."
          : "Thanks for your review! It will be visible once approved by our team."}
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="card">
      <div className="form-row" style={{ fontSize: '0.85rem', color: 'var(--muted)' }}>
        {lang === 'fr' ? 'Publication en tant que ' : lang === 'ar' ? 'النشر باسم ' : 'Posting as '}<b style={{ color: 'var(--ink)' }}>{user.name}</b>
      </div>
      <div className="form-row">
        <label>{t('yourRating')}</label>
        <StarRating value={rating} onChange={setRating} />
      </div>
      {productOptions.length > 0 && (
        <div className="form-row">
          <label>{t('relatedProduct')}</label>
          <select value={productId} onChange={e => setProductId(e.target.value)}>
            <option value="">{t('generalReview')}</option>
            {productOptions.map(p => (
              <option key={p.id} value={p.id}>{lang === 'fr' ? p.nameFr : p.nameEn}</option>
            ))}
          </select>
        </div>
      )}
      <div className="form-row">
        <label>{t('yourComment')}</label>
        <textarea required rows={4} value={comment} onChange={e => setComment(e.target.value)} />
      </div>
      <button className="btn btn-primary" type="submit">{t('postReview')}</button>
    </form>
  );
}
