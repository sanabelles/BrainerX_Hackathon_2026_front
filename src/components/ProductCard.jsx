import { Link } from 'react-router-dom';
import { useLang } from '../context/LanguageContext';
import { useCart } from '../context/CartContext';
import { useNotify } from '../context/NotificationContext';
import { HeartIcon, ProductIcon, PlusIcon } from './Icons';

export default function ProductCard({ product }) {
  const { lang, t } = useLang();
  const { addToCart, wishlist, toggleWishlist } = useCart();
  const notify = useNotify();
  const isWished = wishlist.includes(product.id);
  const name = lang === 'fr' ? product.nameFr : product.nameEn;

  function handleAdd() {
    addToCart(product.id, 1);
    notify(
      lang === 'fr' ? 'Ajouté au panier' : 'Added to cart',
      lang === 'fr' ? `${name} a été ajouté à votre panier.` : `${name} was added to your cart.`
    );
  }

  return (
    <div className="prod-card">
      <Link to={`/produit/${product.id}`} className="prod-img" style={{ position: 'relative' }}>
        <span className="prod-tag">{product.tag}</span>
        <button
          className={`wish-btn ${isWished ? 'active' : ''}`}
          aria-label="Wishlist"
          onClick={(e) => { e.preventDefault(); toggleWishlist(product.id); }}
        >
          <HeartIcon filled={isWished} />
        </button>
        <ProductIcon />
      </Link>
      <div className="prod-info">
        <div className="prod-cat">{product.cat}</div>
        <Link to={`/produit/${product.id}`}><div className="prod-name">{name}</div></Link>
        <div className="prod-bottom">
          <span className="prod-price">{product.price.toLocaleString('fr-FR')} DA</span>
          <button className="add-btn" aria-label={t('addToCart')} onClick={handleAdd}>
            <PlusIcon />
          </button>
        </div>
      </div>
    </div>
  );
}
