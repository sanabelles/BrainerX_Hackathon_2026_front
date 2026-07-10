import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { useLang } from '../context/LanguageContext';
import { listMyOrders } from '../services/ordersService';

const statusClass = { pending: 'pending', processing: 'processing', shipping: 'shipping', delivered: 'delivered', cancelled: 'cancelled' };
const statusLabelFr = { pending: 'En attente', processing: 'En traitement', shipping: 'En livraison', delivered: 'Livrée', cancelled: 'Annulée' };
const statusLabelEn = { pending: 'Pending', processing: 'Processing', shipping: 'Shipping', delivered: 'Delivered', cancelled: 'Cancelled' };

export default function OrderHistory() {
  const { lang, t } = useLang();
  const [orders, setOrders] = useState([]);

  useEffect(() => { listMyOrders().then(setOrders); }, []);

  return (
    <section>
      <div className="container">
        <div className="page-head"><h1>{t('orderHistory')}</h1></div>

        {orders.length === 0 ? (
          <div className="empty-state">{lang === 'fr' ? 'Aucune commande pour le moment.' : 'No orders yet.'}</div>
        ) : (
          <div className="card">
            {orders.map(o => (
              <div className="cart-line" key={o.id}>
                <div style={{ flex: 1 }}>
                  <div style={{ fontWeight: 600 }}>#{o.id}</div>
                  <div style={{ fontSize: '0.8rem', color: 'var(--muted)' }}>{o.date}</div>
                </div>
                <span className={`status-pill ${statusClass[o.status]}`}>
                  {lang === 'fr' ? statusLabelFr[o.status] : statusLabelEn[o.status]}
                </span>
                <div style={{ width: 100, textAlign: 'right', fontWeight: 600 }}>{o.total.toLocaleString('fr-FR')} DA</div>
                <Link to={`/suivi?order=${o.id}`} className="btn btn-ghost" style={{ padding: '6px 14px', fontSize: '0.78rem' }}>
                  {t('trackOrder')}
                </Link>
              </div>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
