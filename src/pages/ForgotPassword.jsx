import { useState } from 'react';
import { useLang } from '../context/LanguageContext';
import { requestPasswordReset } from '../services/authService';

export default function ForgotPassword() {
  const { lang, t } = useLang();
  const [email, setEmail] = useState('');
  const [sent, setSent] = useState(false);

  async function handleSubmit(e) {
    e.preventDefault();
    await requestPasswordReset(email);
    setSent(true);
  }

  return (
    <section>
      <div className="container">
        <div className="auth-shell card">
          <h1 style={{ fontSize: '1.6rem', color: 'var(--purple-deep)', marginBottom: 20 }}>{t('forgotPassword')}</h1>
          {sent ? (
            <div className="alert success">
              {lang === 'fr' ? `Un lien de réinitialisation a été envoyé à ${email} (simulation).` : `A reset link was sent to ${email} (simulated).`}
            </div>
          ) : (
            <form onSubmit={handleSubmit}>
              <div className="form-row">
                <label>{t('email')}</label>
                <input type="email" required value={email} onChange={e => setEmail(e.target.value)} />
              </div>
              <button className="btn btn-primary" type="submit" style={{ width: '100%', justifyContent: 'center' }}>
                {lang === 'fr' ? 'Envoyer le lien' : 'Send reset link'}
              </button>
            </form>
          )}
        </div>
      </div>
    </section>
  );
}
