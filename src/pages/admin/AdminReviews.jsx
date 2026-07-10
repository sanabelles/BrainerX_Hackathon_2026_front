import { useEffect, useState } from 'react';
import { adminListReviews, adminModerateReview } from '../../services/reviewsService';
import { StarRating } from '../../components/Reviews';

const statusClass = { pending: 'pending', approved: 'delivered', deleted: 'cancelled' };

export default function AdminReviews() {
  const [reviews, setReviews] = useState([]);
  const [filter, setFilter] = useState('all');

  useEffect(() => { adminListReviews().then(setReviews); }, []);

  async function moderate(id, status) {
    await adminModerateReview(id, status);
    setReviews(prev => prev.map(r => r.id === id ? { ...r, status } : r));
  }

  const visible = filter === 'all' ? reviews : reviews.filter(r => r.status === filter);

  return (
    <div>
      <h2 style={{ fontSize: '1.4rem', marginBottom: 16 }}>Avis clients — Modération</h2>
      <div className="filter-row">
        {['all', 'pending', 'approved', 'deleted'].map(f => (
          <button key={f} className={`chip ${filter === f ? 'active' : ''}`} onClick={() => setFilter(f)}>{f}</button>
        ))}
      </div>
      <div className="table-scroll"><table className="admin-table">
        <thead><tr><th>Auteur</th><th>Note</th><th>Commentaire</th><th>Date</th><th>Statut</th><th>Actions</th></tr></thead>
        <tbody>
          {visible.map(r => (
            <tr key={r.id}>
              <td>{r.author}</td>
              <td><StarRating value={r.rating} readOnly /></td>
              <td style={{ maxWidth: 280 }}>{r.comment}</td>
              <td>{r.date}</td>
              <td><span className={`status-pill ${statusClass[r.status]}`}>{r.status}</span></td>
              <td style={{ display: 'flex', gap: 6, flexWrap: 'wrap' }}>
                {r.status !== 'approved' && <button className="btn btn-primary" style={{ padding: '4px 10px', fontSize: '0.74rem' }} onClick={() => moderate(r.id, 'approved')}>Approuver</button>}
                {r.status !== 'pending' && <button className="btn btn-ghost" style={{ padding: '4px 10px', fontSize: '0.74rem' }} onClick={() => moderate(r.id, 'pending')}>Mettre en attente</button>}
                {r.status !== 'deleted' && <button className="btn btn-danger" style={{ padding: '4px 10px', fontSize: '0.74rem' }} onClick={() => moderate(r.id, 'deleted')}>Supprimer</button>}
              </td>
            </tr>
          ))}
        </tbody>
      </table></div>
    </div>
  );
}
