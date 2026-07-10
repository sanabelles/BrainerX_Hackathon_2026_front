import { useEffect, useState } from 'react';
import { useLang } from '../context/LanguageContext';
import { useAuth } from '../context/AuthContext';
import { getLoyaltyStatus } from '../services/loyaltyService';

const tierLabelKey = { essentiel: 'tierEssential', privilege: 'tierPrivilege', excellence: 'tierExcellence' };

export default function Loyalty() {
  const { lang, t } = useLang();
  const { user } = useAuth();
  const [status, setStatus] = useState(null);

  useEffect(() => { getLoyaltyStatus(user).then(setStatus); }, [user]);

  if (!status) return null;

  return (
    <section>
      <div className="container">
        <div className="page-head"><h1>{t('loyaltyPoints')}</h1></div>

        {!user && <div className="alert" style={{ background: 'var(--panel)', color: 'var(--purple)' }}>
          {lang === 'fr' ? 'Connectez-vous pour voir votre solde de points personnel. Voici un aperçu du programme.' : 'Log in to see your personal points balance. Here is a preview of the program.'}
        </div>}

        <div className="two-col" style={{ alignItems: 'start' }}>
          <div className="card">
            <div className="eyebrow">{t('loyaltyPoints')}</div>
            <div style={{ fontFamily: "'Fraunces',serif", fontSize: '2.4rem', color: 'var(--purple-deep)', margin: '10px 0' }}>
              {status.points.toLocaleString('fr-FR')} pts
            </div>
            <div className="status-pill processing">{t(tierLabelKey[status.tier])}</div>
            {status.nextTier && (
              <p style={{ color: 'var(--muted)', marginTop: 14, fontSize: '0.85rem' }}>
                {lang === 'fr'
                  ? `Encore ${status.pointsToNext.toLocaleString('fr-FR')} pts pour atteindre le palier ${t(tierLabelKey[status.nextTier])}.`
                  : `${status.pointsToNext.toLocaleString('fr-FR')} pts left to reach the ${t(tierLabelKey[status.nextTier])} tier.`}
              </p>
            )}
          </div>

          <div className="loyalty-card">
            <div className="eyebrow">{t('yourTiers')}</div>
            <div className="loyalty-tiers">
              <div className="tier"><span>{t('tierEssential')}</span><span className="pts">0 – 2 000 pts</span></div>
              <div className="tier" style={{ background: '#E4D6F2' }}><span>{t('tierPrivilege')}</span><span className="pts">2 000 – 6 000 pts</span></div>
              <div className="tier" style={{ background: 'var(--purple)', color: '#fff' }}><span>{t('tierExcellence')}</span><span className="pts" style={{ color: '#E9DEF6' }}>6 000+ pts</span></div>
            </div>
          </div>
        </div>

        <div className="card" style={{ marginTop: 24 }}>
          <h3 style={{ marginBottom: 12 }}>{t('history')}</h3>
          {status.history.map((h, idx) => (
            <div className="summary-row" key={idx}>
              <span>{h.date} — {h.label}</span>
              <span>+{h.points} pts</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
