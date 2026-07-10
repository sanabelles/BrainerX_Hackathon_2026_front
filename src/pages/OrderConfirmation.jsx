import { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { useLang } from '../context/LanguageContext';
import { getOrder } from '../services/ordersService';
import { CheckIcon } from '../components/Icons';

export default function OrderConfirmation() {
  const { id } = useParams();
  const { t } = useLang();
  const [order, setOrder] = useState(null);

  useEffect(() => { getOrder(id).then(setOrder).catch(() => setOrder(null)); }, [id]);

  return (
    <section>
      <div className="container">
        <div className="card auth-shell" style={{ textAlign: 'center', padding: 40 }}>
          <div style={{
            width: 56, height: 56, borderRadius: '50%', background: 'var(--panel)', color: 'var(--teal-deep)',
            display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 16px'
          }}>
            <CheckIcon />
          </div>
          <h1 style={{ fontSize: '1.6rem', color: 'var(--purple-deep)', marginBottom: 8 }}>{t('orderConfirmed')}</h1>
          {order ? (
            <>
              <p style={{ color: 'var(--muted)' }}>{t('orderNumber')}: <b>#{order.id}</b></p>
              <p style={{ color: 'var(--muted)', marginTop: 6 }}>{t('total')}: <b>{order.total.toLocaleString('fr-FR')} DA</b></p>
            </>
          ) : <p style={{ color: 'var(--muted)' }}>#{id}</p>}
          <div style={{ display: 'flex', gap: 12, justifyContent: 'center', marginTop: 24 }}>
            <Link to={`/suivi?order=${id}`} className="btn btn-primary">{t('trackOrder')}</Link>
            <Link to="/" className="btn btn-ghost">{t('backHome')}</Link>
          </div>
        </div>
      </div>
    </section>
  );
}
