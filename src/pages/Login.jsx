import { useState } from 'react';
import { Link, useNavigate, useSearchParams } from 'react-router-dom';
import { useLang } from '../context/LanguageContext';
import { useAuth } from '../context/AuthContext';

export default function Login() {
  const { lang, t } = useLang();
  const { login, error, loading } = useAuth();
  const navigate = useNavigate();
  const [params] = useSearchParams();
  const [email, setEmail] = useState('sarah@example.com');
  const [password, setPassword] = useState('');

  async function handleSubmit(e) {
    e.preventDefault();
    try {
      await login(email, password);
      navigate(params.get('redirect') || '/compte');
    } catch { /* error already set in context */ }
  }

  return (
    <section>
      <div className="container">
        <div className="auth-shell card">
          <h1 style={{ fontSize: '1.6rem', color: 'var(--purple-deep)', marginBottom: 20 }}>{t('login')}</h1>
          {error && <div className="alert error">{error}</div>}
          <form onSubmit={handleSubmit}>
            <div className="form-row">
              <label>{t('email')}</label>
              <input type="email" required value={email} onChange={e => setEmail(e.target.value)} />
            </div>
            <div className="form-row">
              <label>{t('password')}</label>
              <input type="password" required value={password} onChange={e => setPassword(e.target.value)} />
            </div>
            <button className="btn btn-primary" type="submit" disabled={loading} style={{ width: '100%', justifyContent: 'center' }}>
              {loading ? '...' : t('login')}
            </button>
          </form>
          <div style={{ marginTop: 16, fontSize: '0.85rem', display: 'flex', justifyContent: 'space-between' }}>
            <Link to="/mot-de-passe-oublie" style={{ color: 'var(--teal-deep)' }}>{t('forgotPassword')}</Link>
            <span>{t('noAccount')} <Link to="/inscription" style={{ color: 'var(--purple)', fontWeight: 600 }}>{t('register')}</Link></span>
          </div>
          <p style={{ marginTop: 16, fontSize: '0.75rem', color: 'var(--muted)' }}>
            {lang === 'fr' ? 'Démo : sarah@example.com avec n\'importe quel mot de passe.' : lang === 'ar' ? 'تجربة: sarah@example.com بأي كلمة مرور.' : 'Demo: sarah@example.com with any password.'}
          </p>
        </div>
      </div>
    </section>
  );
}
