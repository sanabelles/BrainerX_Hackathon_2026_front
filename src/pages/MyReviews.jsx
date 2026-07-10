import { useEffect, useState } from 'react';
import { Navigate } from 'react-router-dom';
import { useLang } from '../context/LanguageContext';
import { useAuth } from '../context/AuthContext';
import { listReviewsByAuthorEmail } from '../services/reviewsService';
import { StarRating } from '../components/Reviews';

const statusLabelFr = { pending: 'En attente de validation', approved: 'Publié', deleted: 'Supprimé' };
const statusLabelEn = { pending: 'Pending review', approved: 'Published', deleted: 'Deleted' };
const statusClass = { pending: 'pending', approved: 'delivered', deleted: 'cancelled' };

export default function MyReviews() {
  const { lang, t } = useLang();
  const { user } = useAuth();
  const [reviews, setReviews] = useState([]);

  useEffect(() => { if (user) listReviewsByAuthorEmail(user.email).then(setReviews); }, [user]);

  if (!user) return <Navigate to="/connexion" replace />;

  return (
    <section>
      <div className="container">
        <div className="page-head"><h1>{lang === 'fr' ? 'Mes avis' : 'My reviews'}</h1></div>

        {reviews.length === 0 ? (
          <div className="empty-state">{lang === 'fr' ? "Vous n'avez pas encore laissé d'avis." : "You haven't left any reviews yet."}</div>
        ) : (
          <div className="card">
            {reviews.map(r => (
              <div className="cart-line" key={r.id} style={{ alignItems: 'flex-start' }}>
                <div style={{ flex: 1 }}>
                  <StarRating value={r.rating} readOnly />
                  <p style={{ margin: '6px 0', fontSize: '0.88rem' }}>{r.comment}</p>
                  <div style={{ fontSize: '0.76rem', color: 'var(--muted)' }}>{r.date}</div>
                </div>
                <span className={`status-pill ${statusClass[r.status]}`}>
                  {lang === 'fr' ? statusLabelFr[r.status] : statusLabelEn[r.status]}
                </span>
              </div>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
