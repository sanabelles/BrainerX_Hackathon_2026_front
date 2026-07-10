import { Link } from 'react-router-dom';
import { useLang } from '../context/LanguageContext';
import { useCart } from '../context/CartContext';
import { getProductById } from '../data/products';
import ProductCard from '../components/ProductCard';

export default function Wishlist() {
  const { lang, t } = useLang();
  const { wishlist } = useCart();
  const products = wishlist.map(getProductById).filter(Boolean);

  return (
    <section>
      <div className="container">
        <div className="page-head"><h1>{t('wishlist')}</h1></div>
        {products.length === 0 ? (
          <div className="empty-state">
            <p>{lang === 'fr' ? 'Votre liste de souhaits est vide.' : 'Your wishlist is empty.'}</p>
            <Link to="/boutique" className="btn btn-primary" style={{ marginTop: 16 }}>{t('exploreShop')}</Link>
          </div>
        ) : (
          <div className="prod-grid">
            {products.map(p => <ProductCard key={p.id} product={p} />)}
          </div>
        )}
      </div>
    </section>
  );
}
