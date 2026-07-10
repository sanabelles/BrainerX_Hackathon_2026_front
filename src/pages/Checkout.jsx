import { useState } from 'react';
import { Navigate, useNavigate } from 'react-router-dom';
import { useLang } from '../context/LanguageContext';
import { useCart } from '../context/CartContext';
import { useAuth } from '../context/AuthContext';
import { useNotify } from '../context/NotificationContext';
import { getProductById } from '../data/products';
import { createOrder } from '../services/ordersService';
import { wilayas } from '../data/wilayas';

const DELIVERY_FEE = 400;

export default function Checkout() {
  const { lang, t } = useLang();
  const { lines, promoCode, clearCart } = useCart();
  const { user } = useAuth();
  const notify = useNotify();
  const navigate = useNavigate();

  const [nameParts] = useState(() => {
    const [firstName = '', ...rest] = (user?.name || '').split(' ');
    return { firstName, lastName: rest.join(' ') };
  });
  const [address, setAddress] = useState({
    firstName: nameParts.firstName, lastName: nameParts.lastName,
    phone: '', wilaya: wilayas[15].name, address: '',
  });
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState(null);

  // Guests can browse freely, but checking out requires an account.
  if (!user) return <Navigate to="/connexion?redirect=/paiement" replace />;

  const items = lines.map(l => ({ ...l, product: getProductById(l.productId) })).filter(l => l.product);
  const subtotal = items.reduce((sum, l) => sum + l.product.price * l.qty, 0);
  const discount = promoCode ? Math.round(subtotal * 0.1) : 0;
  const total = subtotal - discount + DELIVERY_FEE;

  async function handleSubmit(e) {
    e.preventDefault();
    if (items.length === 0) return;
    setError(null);
    setSubmitting(true);
    try {
      const order = await createOrder({
        items: items.map(l => ({ productId: l.product.id, qty: l.qty })),
        total,
        address,
      });
      clearCart();
      notify(
        lang === 'fr' ? 'Commande confirmée' : lang === 'ar' ? 'تم تأكيد الطلب' : 'Order confirmed',
        lang === 'fr' ? `Votre commande #${order.id} a bien été enregistrée. Paiement à la livraison.`
          : lang === 'ar' ? `تم تسجيل طلبكِ رقم #${order.id}. الدفع عند الاستلام.`
          : `Your order #${order.id} has been placed. Payment on delivery.`
      );
      navigate(`/confirmation/${order.id}`);
    } catch (err) {
      setError(err.message);
    } finally {
      setSubmitting(false);
    }
  }

  if (items.length === 0) {
    return <div className="container empty-state">{t('emptyCart')}</div>;
  }

  return (
    <section>
      <div className="container">
        <div className="page-head"><h1>{t('checkout')}</h1></div>
        {error && <div className="alert error">{error}</div>}

        <form onSubmit={handleSubmit} className="two-col" style={{ alignItems: 'start', gridTemplateColumns: '1.5fr 1fr' }}>
          <div className="card">
            <h3 style={{ marginBottom: 16 }}>{t('deliveryAddress')}</h3>
            <div className="two-col">
              <div className="form-row">
                <label>{t('firstName')}</label>
                <input required value={address.firstName} onChange={e => setAddress(a => ({ ...a, firstName: e.target.value }))} />
              </div>
              <div className="form-row">
                <label>{t('lastName')}</label>
                <input required value={address.lastName} onChange={e => setAddress(a => ({ ...a, lastName: e.target.value }))} />
              </div>
            </div>
            <div className="two-col">
              <div className="form-row">
                <label>{t('phone')}</label>
                <input required value={address.phone} onChange={e => setAddress(a => ({ ...a, phone: e.target.value }))} placeholder="05XX XX XX XX" />
              </div>
              <div className="form-row">
                <label>{t('wilaya')}</label>
                <select required value={address.wilaya} onChange={e => setAddress(a => ({ ...a, wilaya: e.target.value }))}>
                  {wilayas.map(w => <option key={w.code} value={w.name}>{w.code} — {w.name}</option>)}
                </select>
              </div>
            </div>
            <div className="form-row">
              <label>{t('streetAddress')}</label>
              <input required value={address.address} onChange={e => setAddress(a => ({ ...a, address: e.target.value }))} />
            </div>

            <h3 style={{ margin: '20px 0 10px' }}>{t('paymentMethod')}</h3>
            <div className="alert" style={{ background: 'var(--panel)', color: 'var(--purple)' }}>
              {t('payCOD')} — {lang === 'fr' ? 'seul mode de paiement disponible actuellement.' : lang === 'ar' ? 'طريقة الدفع الوحيدة المتاحة حاليًا.' : 'the only payment method currently available.'}
            </div>
          </div>

          <div className="card">
            <h3 style={{ marginBottom: 12 }}>{t('yourCart')}</h3>
            {items.map(({ product, qty }) => (
              <div className="summary-row" key={product.id}>
                <span>{qty}× {lang === 'fr' ? product.nameFr : product.nameEn}</span>
                <span>{(product.price * qty).toLocaleString('fr-FR')} DA</span>
              </div>
            ))}
            <div className="summary-row"><span>{t('subtotal')}</span><span>{subtotal.toLocaleString('fr-FR')} DA</span></div>
            {discount > 0 && <div className="summary-row"><span>{lang === 'fr' ? 'Réduction' : lang === 'ar' ? 'خصم' : 'Discount'}</span><span>-{discount.toLocaleString('fr-FR')} DA</span></div>}
            <div className="summary-row"><span>{t('delivery')}</span><span>{DELIVERY_FEE.toLocaleString('fr-FR')} DA</span></div>
            <div className="summary-row total"><span>{t('total')}</span><span>{total.toLocaleString('fr-FR')} DA</span></div>
            <button className="btn btn-primary" type="submit" disabled={submitting} style={{ width: '100%', justifyContent: 'center', marginTop: 16 }}>
              {submitting ? '...' : t('placeOrder')}
            </button>
          </div>
        </form>
      </div>
    </section>
  );
}
