import { Link } from 'react-router-dom';
import { useLang } from '../context/LanguageContext';
import { LogoFull } from './Icons';

export default function Footer() {
  const { t } = useLang();
  return (
    <footer className="site-footer" id="contact">
      <div className="container">
        <div className="footer-grid">
          <div>
            <div className="footer-logo">
              <LogoFull height={30} style={{ filter: 'brightness(0) invert(1)' }} />
            </div>
            <p>{t('footerAbout')}</p>
            <form className="newsletter-form" onSubmit={(e) => e.preventDefault()}>
              <input type="email" placeholder="votre@email.com" aria-label="Email" />
              <button type="submit">OK</button>
            </form>
          </div>
          <div>
            <h4>{t('footerNav')}</h4>
            <ul>
              <li><Link to="/">{t('navHome')}</Link></li>
              <li><Link to="/boutique">{t('navShop')}</Link></li>
              <li><Link to="/fidelite">{t('navLoyalty')}</Link></li>
              <li><Link to="/suivi">{t('navTrack')}</Link></li>
            </ul>
          </div>
          <div>
            <h4>{t('footerCompany')}</h4>
            <ul>
              <li><Link to="/a-propos">{t('about')}</Link></li>
              <li><Link to="/livreur">{t('deliveryPortal')}</Link></li>
              <li><Link to="/faq">{t('faq')}</Link></li>
              <li><Link to="/mentions-legales">{t('legal')}</Link></li>
            </ul>
          </div>
          <div>
            <h4>{t('footerContact')}</h4>
            <ul>
              <li>Constantine, Algérie</li>
              <li>contact@dunia-parapharm.dz</li>
              <li>(0xx) xx xx xx xx</li>
            </ul>
          </div>
        </div>
        <div className="footer-bottom">
          <span>© 2026 Dunia Parapharm & Cosmetics — {t('rights')}</span>
          <span>Front-end démo — mock data</span>
        </div>
      </div>
    </footer>
  );
}
