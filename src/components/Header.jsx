import { Link, NavLink } from 'react-router-dom';
import { useLang } from '../context/LanguageContext';
import { useCart } from '../context/CartContext';
import LangSwitcher from './LangSwitcher';
import { LogoFull, UserIcon, HeartIcon, CartIcon, BurgerIcon } from './Icons';

export default function Header() {
  const { t } = useLang();
  const { cartCount } = useCart();

  return (
    <header className="site-header">
      <div className="topbar">
        <div className="container">
          <span>{t('tagline')}</span>
          <LangSwitcher dark />
        </div>
      </div>

      <nav className="mainnav container">
        <Link to="/" className="logo">
          <LogoFull height={38} />
        </Link>

        <ul className="navlinks">
          <li><NavLink to="/">{t('navHome')}</NavLink></li>
          <li><NavLink to="/boutique">{t('navShop')}</NavLink></li>
          <li><NavLink to="/packs">{t('navBundles')}</NavLink></li>
          <li><NavLink to="/fidelite">{t('navLoyalty')}</NavLink></li>
          <li><NavLink to="/suivi">{t('navTrack')}</NavLink></li>
          <li><NavLink to="/avis">{t('navReviews')}</NavLink></li>
          <li><NavLink to="/contact">{t('navContact')}</NavLink></li>
        </ul>

        <div className="navactions">
          <Link to="/compte" className="icon-btn" aria-label="Compte"><UserIcon /></Link>
          <Link to="/liste-de-souhaits" className="icon-btn" aria-label="Wishlist"><HeartIcon /></Link>
          <Link to="/panier" className="icon-btn" aria-label="Panier">
            <CartIcon />
            <span className="cart-count">{cartCount}</span>
          </Link>
          <Link to="/boutique" className="btn btn-primary">{t('explore')}</Link>
          <button className="burger" aria-label="Menu"><BurgerIcon /></button>
        </div>
      </nav>
    </header>
  );
}
