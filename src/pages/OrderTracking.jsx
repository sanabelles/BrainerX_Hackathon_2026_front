import { useEffect, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { useLang } from '../context/LanguageContext';
import { getTracking } from '../services/ordersService';
import OrderMap from '../components/OrderMap';

export default function OrderTracking() {
  const { lang, t } = useLang();
  const [params] = useSearchParams();
  const [orderId, setOrderId] = useState(params.get('order') || '');
  const [tracking, setTracking] = useState(null);
  const [error, setError] = useState(null);
  const [loading, setLoading] = useState(false);

  async function search(id) {
    if (!id) return;
    setLoading(true); setError(null);
    try {
      const data = await getTracking(id);
      setTracking(data);
    } catch (e) {
      setError(e.message);
      setTracking(null);
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => { if (params.get('order')) search(params.get('order')); }, []); // eslint-disable-line

  return (
    <section>
      <div className="container">
        <div className="page-head"><h1>{t('orderTracking')}</h1></div>

        <div className="card" style={{ maxWidth: 480, marginBottom: 30 }}>
          <div className="form-row">
            <label>{t('enterOrderNumber')}</label>
            <div style={{ display: 'flex', gap: 8 }}>
              <input value={orderId} onChange={e => setOrderId(e.target.value)} placeholder="DP-10245" />
              <button className="btn btn-primary" onClick={() => search(orderId)} disabled={loading}>{t('search')}</button>
            </div>
          </div>
        </div>

        {error && <div className="alert error" style={{ maxWidth: 480 }}>{error}</div>}

        {tracking && (
          <div className="card" style={{ maxWidth: 620 }}>
            <div className="ticket-row"><span>{t('orderNumber')}</span><b>#{tracking.orderId}</b></div>

            <div style={{ margin: '16px 0' }}>
              <OrderMap
                progress={tracking.currentStepIndex / (tracking.steps.length - 1)}
                wilaya={tracking.wilaya}
              />
            </div>

            <div className="track-steps">
              {tracking.steps.map((step, idx) => (
                <div key={step.key} className={`track-step ${idx <= tracking.currentStepIndex ? 'done' : ''}`}>
                  <div className="track-dot"></div>
                  <div>
                    <div style={{ fontWeight: 600, fontSize: '0.9rem' }}>{lang === 'fr' ? step.labelFr : step.labelEn}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
