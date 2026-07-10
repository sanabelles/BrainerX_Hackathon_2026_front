import { useState } from 'react';
import { Navigate, NavLink, Outlet, Link } from 'react-router-dom';
import { useAdminAuth } from '../context/AdminAuthContext';
import { LogoFull } from './Icons';
import LangSwitcher from './LangSwitcher';

const NAV_ITEMS = [
  { page: 'dashboard', path: '/admin', label: 'Tableau de bord', end: true },
  { page: 'products', path: '/admin/produits', label: 'Produits' },
  { page: 'stock', path: '/admin/stocks', label: 'Stocks' },
  { page: 'categories', path: '/admin/categories', label: 'Catégories & marques' },
  { page: 'bundles', path: '/admin/packs', label: 'Packs promotionnels' },
  { page: 'orders', path: '/admin/commandes', label: 'Commandes' },
  { page: 'documents', path: '/admin/documents', label: 'Documents (BC/BL/Factures)' },
  { page: 'loyalty', path: '/admin/fidelite', label: 'Programme fidélité' },
  { page: 'reviews', path: '/admin/avis', label: 'Avis clients' },
  { page: 'users', path: '/admin/utilisateurs', label: 'Utilisateurs & rôles' },
  { page: 'stats', path: '/admin/statistiques', label: 'Statistiques' },
  { page: 'audit', path: '/admin/journal-audit', label: "Journal d'audit" },
  { page: 'settings', path: '/admin/parametres', label: 'Paramètres' },
];

export default function AdminLayout() {
  const { staff, can, logout } = useAdminAuth();
  const [navOpen, setNavOpen] = useState(false);

  if (!staff) return <Navigate to="/admin/connexion" replace />;

  return (
    <div className="admin-shell">
      <div className={`sidebar-overlay ${navOpen ? 'show' : ''}`} onClick={() => setNavOpen(false)} />
      <aside className={`admin-sidebar ${navOpen ? 'open' : ''}`}>
        <div style={{ background: '#fff', borderRadius: 12, padding: '8px 12px', display: 'inline-block' }}>
          <LogoFull height={26} />
        </div>
        <nav className="admin-nav" onClick={() => setNavOpen(false)}>
          {NAV_ITEMS.filter(item => can(item.page)).map(item => (
            <NavLink key={item.page} to={item.path} end={item.end}>{item.label}</NavLink>
          ))}
        </nav>
        <Link to="/" style={{ display: 'block', marginTop: 24, color: '#D9C6EF', fontSize: '0.8rem' }}>← Retour au site</Link>
      </aside>
      <div>
        <div className="admin-main">
          <div className="admin-topbar">
            <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
              <button
                className="sidebar-burger" aria-label="Menu"
                onClick={() => setNavOpen(o => !o)}
              >
                <span style={{ display: 'block', width: 18, height: 2, background: 'var(--ink)', boxShadow: '0 -6px 0 var(--ink), 0 6px 0 var(--ink)' }} />
              </button>
              <div>
                <div style={{ fontWeight: 700 }}>{staff.name}</div>
                <div className="badge-role">{staff.role}</div>
              </div>
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: 16 }}>
              <LangSwitcher />
              <button className="btn btn-ghost" onClick={logout}>Déconnexion</button>
            </div>
          </div>
          <Outlet />
        </div>
      </div>
    </div>
  );
}
