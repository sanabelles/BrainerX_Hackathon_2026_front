import { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { useLang } from '../context/LanguageContext';
import { useCart } from '../context/CartContext';
import { useNotify } from '../context/NotificationContext';
import { getProduct, listSimilar } from '../services/productsService';
import ProductCard from '../components/ProductCard';
import { ProductIcon, HeartIcon } from '../components/Icons';

export default function ProductDetail() {
  const { id } = useParams();
  const { lang, t } = useLang();
  const { addToCart, wishlist, toggleWishlist } = useCart();
  const notify = useNotify();
  const [product, setProduct] = useState(null);
  const [similar, setSimilar] = useState([]);
  const [qty, setQty] = useState(1);
  const [added, setAdded] = useState(false);

  useEffect(() => {
    setAdded(false);
    getProduct(id).then(p => {
      setProduct(p);
      listSimilar(p).then(setSimilar);
    });
  }, [id]);

  if (!product) return <div className="container" style={{ padding: '60px 0' }}>{lang === 'fr' ? 'Chargement...' : 'Loading...'}</div>;

  const isWished = wishlist.includes(product.id);
  const name = lang === 'fr' ? product.nameFr : product.nameEn;
  const desc = lang === 'fr' ? product.descFr : product.descEn;

  return (
    <section>
      <div className="container">
        <div className="two-col" style={{ gap: 50, alignItems: 'start' }}>
          <div className="prod-img" style={{ borderRadius: 18, aspectRatio: '1/1', position: 'relative' }}>
            <span className="prod-tag">{product.tag}</span>
            <ProductIcon />
          </div>
          <div>
            <div className="prod-cat">{product.cat}</div>
            <h1 style={{ fontSize: '1.9rem', color: 'var(--purple-deep)', margin: '10px 0' }}>{name}</h1>
            <p style={{ color: 'var(--muted)', marginBottom: 16 }}>{desc}</p>
            <div className="ticket-row"><span>{lang === 'fr' ? 'Marque' : 'Brand'}</span><b>{product.brand}</b></div>
            <div className="ticket-row"><span>{lang === 'fr' ? 'Type de peau' : 'Skin type'}</span><b>{product.skinType}</b></div>
            <div className="ticket-row"><span>{lang === 'fr' ? 'Stock' : 'Stock'}</span><b>{product.stock} {lang === 'fr' ? 'unités' : 'units'}</b></div>

            <div style={{ fontFamily: "'Fraunces',serif", fontSize: '1.8rem', color: 'var(--purple-deep)', margin: '20px 0' }}>
              {product.price.toLocaleString('fr-FR')} DA
            </div>

            <div style={{ display: 'flex', gap: 14, alignItems: 'center', marginBottom: 20 }}>
              <div className="qty-control">
                <button onClick={() => setQty(q => Math.max(1, q - 1))}>−</button>
                <span>{qty}</span>
                <button onClick={() => setQty(q => q + 1)}>+</button>
              </div>
              <button className="btn btn-primary" onClick={() => {
                addToCart(product.id, qty);
                setAdded(true);
                notify(
                  lang === 'fr' ? 'Ajouté au panier' : 'Added to cart',
                  lang === 'fr' ? `${name} a été ajouté à votre panier.` : `${name} was added to your cart.`
                );
              }}>
                {t('addToCart')}
              </button>
              <button className={`wish-btn ${isWished ? 'active' : ''}`} onClick={() => toggleWishlist(product.id)} aria-label="Wishlist">
                <HeartIcon filled={isWished} />
              </button>
            </div>
            {added && <div className="alert success">{lang === 'fr' ? 'Ajouté au panier !' : 'Added to cart!'} <Link to="/panier">{t('cart')} →</Link></div>}
          </div>
        </div>

        {similar.length > 0 && (
          <div style={{ marginTop: 60 }}>
            <div className="section-head"><h2 style={{ fontSize: '1.6rem' }}>{t('similarProducts')}</h2></div>
            <div className="prod-grid">
              {similar.map(p => <ProductCard key={p.id} product={p} />)}
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
