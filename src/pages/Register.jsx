import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useLang } from '../context/LanguageContext';
import { useAuth } from '../context/AuthContext';

export default function Register() {
  const { t } = useLang();
  const { register, error, loading } = useAuth();
  const navigate = useNavigate();
  const [form, setForm] = useState({ name: '', email: '', password: '', confirm: '' });
  const [localError, setLocalError] = useState(null);

  async function handleSubmit(e) {
    e.preventDefault();
    setLocalError(null);
    if (form.password !== form.confirm) {
      setLocalError(t('password') + ' ≠ ' + t('confirmPassword'));
      return;
    }
    try {
      await register(form);
      navigate('/compte');
    } catch { /* error set in context */ }
  }

  return (
    <section>
      <div className="container">
        <div className="auth-shell card">
          <h1 style={{ fontSize: '1.6rem', color: 'var(--purple-deep)', marginBottom: 20 }}>{t('register')}</h1>
          {(error || localError) && <div className="alert error">{localError || error}</div>}
          <form onSubmit={handleSubmit}>
            <div className="form-row">
              <label>{t('fullName')}</label>
              <input required value={form.name} onChange={e => setForm(f => ({ ...f, name: e.target.value }))} />
            </div>
            <div className="form-row">
              <label>{t('email')}</label>
              <input type="email" required value={form.email} onChange={e => setForm(f => ({ ...f, email: e.target.value }))} />
            </div>
            <div className="form-row">
              <label>{t('password')}</label>
              <input type="password" required value={form.password} onChange={e => setForm(f => ({ ...f, password: e.target.value }))} />
            </div>
            <div className="form-row">
              <label>{t('confirmPassword')}</label>
              <input type="password" required value={form.confirm} onChange={e => setForm(f => ({ ...f, confirm: e.target.value }))} />
            </div>
            <button className="btn btn-primary" type="submit" disabled={loading} style={{ width: '100%', justifyContent: 'center' }}>
              {loading ? '...' : t('register')}
            </button>
          </form>
          <div style={{ marginTop: 16, fontSize: '0.85rem', textAlign: 'center' }}>
            {t('haveAccount')} <Link to="/connexion" style={{ color: 'var(--purple)', fontWeight: 600 }}>{t('login')}</Link>
          </div>
        </div>
      </div>
    </section>
  );
}
