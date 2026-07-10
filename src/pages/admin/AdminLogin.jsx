import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAdminAuth } from '../../context/AdminAuthContext';
import { LogoFull } from '../../components/Icons';

export default function AdminLogin() {
  const { login, error } = useAdminAuth();
  const navigate = useNavigate();
  const [email, setEmail] = useState('admin@dunia.dz');
  const [password, setPassword] = useState('');

  async function handleSubmit(e) {
    e.preventDefault();
    try {
      await login(email, password);
      navigate('/admin');
    } catch { /* error set in context */ }
  }

  return (
    <div style={{ minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center', background: 'var(--panel)' }}>
      <div className="card" style={{ width: 380 }}>
        <div style={{ marginBottom: 20 }}>
          <LogoFull height={34} />
          <span className="logo-tag" style={{ display: 'block', marginTop: 6 }}>Back-office</span>
        </div>
        {error && <div className="alert error">{error}</div>}
        <form onSubmit={handleSubmit}>
          <div className="form-row">
            <label>Email</label>
            <input type="email" required value={email} onChange={e => setEmail(e.target.value)} />
          </div>
          <div className="form-row">
            <label>Mot de passe</label>
            <input type="password" required value={password} onChange={e => setPassword(e.target.value)} />
          </div>
          <button className="btn btn-primary" type="submit" style={{ width: '100%', justifyContent: 'center' }}>
            Connexion
          </button>
        </form>
        <p style={{ marginTop: 16, fontSize: '0.75rem', color: 'var(--muted)' }}>
          Démo : admin@dunia.dz, stock@dunia.dz, commandes@dunia.dz, compta@dunia.dz, avis@dunia.dz (n'importe quel mot de passe).
        </p>
      </div>
    </div>
  );
}
