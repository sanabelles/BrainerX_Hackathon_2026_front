import { useEffect, useState } from 'react';
import { useLang } from '../context/LanguageContext';
import { useCart } from '../context/CartContext';
import { useNotify } from '../context/NotificationContext';
import { listBundles } from '../services/productsService';
import { getProductById } from '../data/products';
import { ProductIcon } from '../components/Icons';

export default function Bundles() {
  const { lang, t } = useLang();
  const { addToCart } = useCart();
  const notify = useNotify();
  const [bundles, setBundles] = useState([]);

  useEffect(() => { listBundles().then(setBundles); }, []);

  function addBundle(bundle) {
    bundle.productIds.forEach(id => addToCart(id, 1));
    notify(
      lang === 'fr' ? 'Pack ajouté au panier' : 'Pack added to cart',
      lang === 'fr' ? `${bundle.nameFr} a été ajouté à votre panier.` : `${bundle.nameEn} was added to your cart.`
    );
  }

  return (
    <section>
      <div className="container">
        <div className="page-head">
          <span className="eyebrow">{t('bundles')}</span>
          <h1>{t('bundles')}</h1>
        </div>

        <div className="prod-grid">
          {bundles.map(b => {
            const items = b.productIds.map(getProductById);
            return (
              <div className="prod-card" key={b.id}>
                <div className="prod-img" style={{ position: 'relative' }}>
                  <span className="prod-tag">-{Math.round(100 - (b.price / b.originalPrice) * 100)}%</span>
                  <ProductIcon />
                </div>
                <div className="prod-info">
                  <div className="prod-cat">{items.length} {lang === 'fr' ? 'produits' : 'products'}</div>
                  <div className="prod-name">{lang === 'fr' ? b.nameFr : b.nameEn}</div>
                  <ul style={{ fontSize: '0.78rem', color: 'var(--muted)', marginBottom: 10 }}>
                    {items.map(i => <li key={i.id}>• {lang === 'fr' ? i.nameFr : i.nameEn}</li>)}
                  </ul>
                  <div className="prod-bottom">
                    <span className="prod-price">
                      {b.price.toLocaleString('fr-FR')} DA{' '}
                      <span style={{ textDecoration: 'line-through', color: 'var(--muted)', fontWeight: 400 }}>
                        {b.originalPrice.toLocaleString('fr-FR')}
                      </span>
                    </span>
                  </div>
                  <button className="btn btn-primary" style={{ width: '100%', marginTop: 12, justifyContent: 'center' }} onClick={() => addBundle(b)}>
                    {t('addToCart')}
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
