import { useState } from 'react';
import { useLang } from '../context/LanguageContext';

export function About() {
  const { lang, t } = useLang();
  return (
    <section>
      <div className="container">
        <div className="page-head"><h1>{t('about')}</h1></div>
        <div className="card" style={{ maxWidth: 700 }}>
          <p style={{ color: 'var(--muted)', lineHeight: 1.7 }}>
            {lang === 'fr'
              ? "Dunia Parapharm & Cosmetics est une parapharmacie en ligne basée à Constantine, proposant des soins de peau, du maquillage et des produits de parapharmacie sélectionnés, livrés partout en Algérie avec suivi en temps réel et un programme de fidélité."
              : "Dunia Parapharm & Cosmetics is an online parapharmacy based in Constantine, offering curated skincare, makeup and parapharmacy products, delivered across Algeria with live tracking and a loyalty program."}
          </p>
        </div>
      </div>
    </section>
  );
}

export function Contact() {
  const { lang, t } = useLang();
  const [sent, setSent] = useState(false);
  return (
    <section>
      <div className="container">
        <div className="page-head"><h1>{t('contactTitle')}</h1></div>
        <div className="two-col" style={{ gridTemplateColumns: '1fr 1fr', alignItems: 'start' }}>
          <div className="card">
            {sent ? (
              <div className="alert success">{lang === 'fr' ? 'Message envoyé, merci !' : 'Message sent, thank you!'}</div>
            ) : (
              <form onSubmit={e => { e.preventDefault(); setSent(true); }}>
                <div className="form-row"><label>{t('fullName')}</label><input required /></div>
                <div className="form-row"><label>{t('email')}</label><input type="email" required /></div>
                <div className="form-row"><label>Message</label><textarea rows={5} required /></div>
                <button className="btn btn-primary" type="submit">{t('sendMessage')}</button>
              </form>
            )}
          </div>
          <div className="card">
            <p style={{ color: 'var(--muted)', lineHeight: 1.8 }}>
              Constantine, Algérie<br />
              contact@dunia-parapharm.dz<br />
              (0xx) xx xx xx xx
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

export function FAQ() {
  const { lang, t } = useLang();
  const items = lang === 'fr' ? [
    ["Quels sont les délais de livraison ?", "Entre 24h et 72h selon votre wilaya, avec suivi en temps réel."],
    ["Comment fonctionne le paiement facilité ?", "Vous constituez un dossier en ligne lors du paiement ; il est étudié puis vous êtes informé du résultat depuis votre compte."],
    ["Puis-je retourner un produit ?", "Oui, sous 7 jours si le produit est non ouvert, via l'espace 'Historique des commandes'."],
    ["Comment fonctionne le programme fidélité ?", "1 DA dépensé = 1 point. Les points débloquent des paliers et des réductions."],
  ] : [
    ["What are the delivery times?", "Between 24h and 72h depending on your region, with real-time tracking."],
    ["How does the payment plan work?", "You build an application file online at checkout; it's reviewed and you're notified of the result from your account."],
    ["Can I return a product?", "Yes, within 7 days if unopened, via the 'Order history' section."],
    ["How does the loyalty program work?", "1 DA spent = 1 point. Points unlock tiers and discounts."],
  ];
  return (
    <section>
      <div className="container">
        <div className="page-head"><h1>{t('faqTitle')}</h1></div>
        <div className="card" style={{ maxWidth: 760 }}>
          {items.map(([q, a], i) => (
            <div key={i} style={{ padding: '14px 0', borderBottom: i < items.length - 1 ? '1px solid var(--line)' : 'none' }}>
              <div style={{ fontWeight: 600, marginBottom: 6 }}>{q}</div>
              <div style={{ color: 'var(--muted)', fontSize: '0.9rem' }}>{a}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export function Legal() {
  const { t } = useLang();
  return (
    <section>
      <div className="container">
        <div className="page-head"><h1>{t('legalTitle')}</h1></div>
        <div className="card" style={{ maxWidth: 700, color: 'var(--muted)', lineHeight: 1.7 }}>
          <p>Maquette statique — démonstration. Ce contenu légal sera fourni par l'équipe juridique avant la mise en production.</p>
        </div>
      </div>
    </section>
  );
}
