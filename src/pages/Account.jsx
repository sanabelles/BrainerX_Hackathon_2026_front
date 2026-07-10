import { Link, Navigate } from 'react-router-dom';
import { useLang } from '../context/LanguageContext';
import { useAuth } from '../context/AuthContext';

export default function Account() {
  const { lang, t } = useLang();
  const { user, logout } = useAuth();

  if (!user) return <Navigate to="/connexion" replace />;

  return (
    <section>
      <div className="container">
        <div className="page-head"><h1>{t('myAccount')}</h1></div>
        <div className="two-col" style={{ gridTemplateColumns: '1fr 1fr 1fr' }}>
          <div className="card">
            <div className="eyebrow">{lang === 'fr' ? 'Profil' : 'Profile'}</div>
            <p style={{ marginTop: 10, fontWeight: 600 }}>{user.name}</p>
            <p style={{ color: 'var(--muted)', fontSize: '0.85rem' }}>{user.email}</p>
            <button className="btn btn-ghost" style={{ marginTop: 16 }} onClick={logout}>{t('logout')}</button>
          </div>
          <Link to="/mes-commandes" className="card" style={{ display: 'block' }}>
            <div className="eyebrow">{t('orderHistory')}</div>
            <p style={{ marginTop: 10, color: 'var(--muted)' }}>{lang === 'fr' ? 'Voir vos commandes passées' : 'View your past orders'}</p>
          </Link>
          <Link to="/liste-de-souhaits" className="card" style={{ display: 'block' }}>
            <div className="eyebrow">{t('wishlist')}</div>
            <p style={{ marginTop: 10, color: 'var(--muted)' }}>{lang === 'fr' ? 'Vos produits sauvegardés' : 'Your saved products'}</p>
          </Link>
          <Link to="/mes-avis" className="card" style={{ display: 'block' }}>
            <div className="eyebrow">{lang === 'fr' ? 'Mes avis' : 'My reviews'}</div>
            <p style={{ marginTop: 10, color: 'var(--muted)' }}>{lang === 'fr' ? 'Vos avis publiés et en attente' : 'Your published and pending reviews'}</p>
          </Link>
        </div>
      </div>
    </section>
  );
}
