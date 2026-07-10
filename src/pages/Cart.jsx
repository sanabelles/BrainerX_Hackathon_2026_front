import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useLang } from '../context/LanguageContext';
import { useCart } from '../context/CartContext';
import { getProductById } from '../data/products';
import { ProductIcon } from '../components/Icons';

const DELIVERY_FEE = 400;

export default function Cart() {
  const { lang, t } = useLang();
  const { lines, updateQty, removeFromCart, promoCode, setPromoCode } = useCart();
  const [promoInput, setPromoInput] = useState('');
  const navigate = useNavigate();

  const items = lines.map(l => ({ ...l, product: getProductById(l.productId) })).filter(l => l.product);
  const subtotal = items.reduce((sum, l) => sum + l.product.price * l.qty, 0);
  const discount = promoCode ? Math.round(subtotal * 0.1) : 0;
  const total = subtotal - discount + (items.length > 0 ? DELIVERY_FEE : 0);

  function applyPromo() {
    if (promoInput.trim().length > 0) setPromoCode(promoInput.trim().toUpperCase());
  }

  return (
    <section>
      <div className="container">
        <div className="page-head"><h1>{t('yourCart')}</h1></div>

        {items.length === 0 ? (
          <div className="empty-state">
            <p>{t('emptyCart')}</p>
            <Link to="/boutique" className="btn btn-primary" style={{ marginTop: 16 }}>{t('exploreShop')}</Link>
          </div>
        ) : (
          <div className="two-col" style={{ alignItems: 'start', gridTemplateColumns: '1.6fr 1fr' }}>
            <div className="card">
              {items.map(({ product, qty }) => (
                <div className="cart-line" key={product.id}>
                  <div className="thumb"><ProductIcon /></div>
                  <div style={{ flex: 1 }}>
                    <div style={{ fontWeight: 600 }}>{lang === 'fr' ? product.nameFr : product.nameEn}</div>
                    <div className="prod-price">{product.price.toLocaleString('fr-FR')} DA</div>
                  </div>
                  <div className="qty-control">
                    <button onClick={() => updateQty(product.id, qty - 1)}>−</button>
                    <span>{qty}</span>
                    <button onClick={() => updateQty(product.id, qty + 1)}>+</button>
                  </div>
                  <button className="btn btn-ghost" style={{ padding: '6px 14px', fontSize: '0.78rem' }} onClick={() => removeFromCart(product.id)}>
                    {t('remove')}
                  </button>
                </div>
              ))}
            </div>

            <div className="card">
              <div className="form-row">
                <label>{t('promoCode')}</label>
                <div style={{ display: 'flex', gap: 8 }}>
                  <input value={promoInput} onChange={e => setPromoInput(e.target.value)} placeholder="WELCOME10" />
                  <button className="btn btn-ghost" onClick={applyPromo}>{t('apply')}</button>
                </div>
                {promoCode && <div className="alert success" style={{ marginTop: 10 }}>{promoCode} {lang === 'fr' ? 'appliqué (-10%)' : 'applied (-10%)'}</div>}
              </div>
              <div className="summary-row"><span>{t('subtotal')}</span><span>{subtotal.toLocaleString('fr-FR')} DA</span></div>
              {discount > 0 && <div className="summary-row"><span>{lang === 'fr' ? 'Réduction' : 'Discount'}</span><span>-{discount.toLocaleString('fr-FR')} DA</span></div>}
              <div className="summary-row"><span>{t('delivery')}</span><span>{DELIVERY_FEE.toLocaleString('fr-FR')} DA</span></div>
              <div className="summary-row total"><span>{t('total')}</span><span>{total.toLocaleString('fr-FR')} DA</span></div>
              <button className="btn btn-primary" style={{ width: '100%', justifyContent: 'center', marginTop: 16 }} onClick={() => navigate('/paiement')}>
                {t('proceedCheckout')}
              </button>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
