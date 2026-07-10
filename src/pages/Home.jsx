import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { useLang } from '../context/LanguageContext';
import { listProducts, listCategories } from '../services/productsService';
import { listApprovedReviews } from '../services/reviewsService';
import { products as allProducts } from '../data/products';
import ProductCard from '../components/ProductCard';
import BestSellersMarquee from '../components/BestSellersMarquee';
import { ReviewCard } from '../components/Reviews';
import { CategoryIcons, CheckIcon, CardIcon, StarIcon, LogoIcon } from '../components/Icons';

const swooshIcon = <svg viewBox="0 0 100 100" fill="currentColor"><path d="M28 38 L55 30 C72 30 79 43 79 53 C79 67 67 76 52 76 C42 76 33 70 30 61 L42 57 C44 62 47 65 52 65 C60 65 65 60 65 53 C65 46 60 41 52 41 L40 44 L40 57 L28 61 Z"/></svg>;

function SwooshDivider() {
  return (
    <div className="swoosh-divider">
      <div className="rule"></div>{swooshIcon}<div className="rule"></div>
    </div>
  );
}

export default function Home() {
  const { lang, t } = useLang();
  const [categories, setCategories] = useState([]);
  const [products, setProducts] = useState([]);
  const [filter, setFilter] = useState('all');
  const [reviews, setReviews] = useState([]);

  const bestSellers = allProducts.filter(p => p.tag === 'Best-seller');

  useEffect(() => { listCategories().then(setCategories); }, []);
  useEffect(() => { listProducts({ category: filter }).then(setProducts); }, [filter]);
  useEffect(() => { listApprovedReviews().then(setReviews); }, []);

  return (
    <>
      <section className="hero">
        <div className="container hero-grid">
          <div>
            <span className="eyebrow">{t('heroEyebrow')}</span>
            <h1>
              {lang === 'fr'
                ? <>Votre routine beauté, <em>livrée</em> avec soin.</>
                : lang === 'ar'
                ? <>روتينكِ الجمالي، <em>يُوصَل</em> بعناية.</>
                : <>Your beauty routine, <em>delivered</em> with care.</>}
            </h1>
            <p className="lead">{t('heroLead')}</p>
            <div className="hero-ctas">
              <Link to="/boutique" className="btn btn-primary">{t('exploreShop')}</Link>
              <Link to="/suivi" className="btn btn-ghost">{t('trackMyOrder')}</Link>
            </div>
            <div className="trust-row">
              <div className="trust-item"><CheckIcon /><span>{t('trustTracked')}</span></div>
              <div className="trust-item"><CardIcon /><span>{t('trustPayment')}</span></div>
              <div className="trust-item"><StarIcon /><span>{t('trustLoyalty')}</span></div>
            </div>
          </div>

          <div className="ticket">
            <div className="ticket-head">
              <LogoIcon size={64} />
              <span className="ticket-badge">Best-seller</span>
            </div>
            <div className="ticket-name">{lang === 'fr' ? 'Sérum Hydratant Acide Hyaluronique' : lang === 'ar' ? 'سيروم مرطب بحمض الهيالورونيك' : 'Hyaluronic Acid Hydrating Serum'}</div>
            <div className="ticket-desc">{lang === 'fr' ? '30ml — peaux sèches et déshydratées' : lang === 'ar' ? '30 مل — للبشرة الجافة والمتجففة' : '30ml — dry & dehydrated skin'}</div>
            <div className="ticket-perf"></div>
            <div className="ticket-row"><span>{t('orderNumber')}</span><b>#DP-10245</b></div>
            <div className="ticket-row"><span>{lang === 'fr' ? 'Statut' : lang === 'ar' ? 'الحالة' : 'Status'}</span><b style={{ color: 'var(--teal-deep)' }}>{lang === 'fr' ? 'En livraison' : lang === 'ar' ? 'قيد التوصيل' : 'Out for delivery'}</b></div>
            <div className="ticket-price">
              <div className="amount">1 890<span> DA</span></div>
              <Link to="/produit/p9" className="btn btn-primary" style={{ padding: '9px 18px', fontSize: '0.8rem' }}>{t('addToCart')}</Link>
            </div>
          </div>
        </div>
      </section>

      <BestSellersMarquee products={bestSellers} />

      <SwooshDivider />

      <section id="boutique">
        <div className="container">
          <div className="section-head">
            <span className="eyebrow">{t('categoriesEyebrow')}</span>
            <h2>{t('categoriesTitle')}</h2>
            <p>{t('categoriesLead')}</p>
          </div>
          <div className="cat-grid">
            {categories.map(c => {
              const Icon = CategoryIcons[c.id];
              return (
                <div className="cat-card" key={c.id} onClick={() => setFilter(c.id)} role="button" tabIndex={0}>
                  <div className="cat-icon">{Icon && <Icon />}</div>
                  <span>{lang === 'fr' ? c.nameFr : c.nameEn}</span>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      <section className="section-alt">
        <div className="container">
          <div className="section-head">
            <span className="eyebrow">{t('selectionEyebrow')}</span>
            <h2>{t('selectionTitle')}</h2>
          </div>
          <div className="filter-row">
            <button className={`chip ${filter === 'all' ? 'active' : ''}`} onClick={() => setFilter('all')}>{t('all')}</button>
            {categories.map(c => (
              <button key={c.id} className={`chip ${filter === c.id ? 'active' : ''}`} onClick={() => setFilter(c.id)}>
                {lang === 'fr' ? c.nameFr : c.nameEn}
              </button>
            ))}
          </div>
          <div className="prod-grid">
            {products.map(p => <ProductCard key={p.id} product={p} />)}
          </div>
        </div>
      </section>

      <SwooshDivider />

      <section>
        <div className="container">
          <div className="section-head">
            <span className="eyebrow">{t('howEyebrow')}</span>
            <h2>{t('howTitle')}</h2>
          </div>
          <div className="steps">
            <div className="step-card"><div className="step-mark">01</div><h3>{t('step1t')}</h3><p>{t('step1d')}</p></div>
            <div className="step-card"><div className="step-mark">02</div><h3>{t('step2t')}</h3><p>{t('step2d')}</p></div>
            <div className="step-card"><div className="step-mark">03</div><h3>{t('step3t')}</h3><p>{t('step3d')}</p></div>
            <div className="step-card"><div className="step-mark">04</div><h3>{t('step4t')}</h3><p>{t('step4d')}</p></div>
          </div>
        </div>
      </section>

      <section style={{ paddingTop: 0 }}>
        <div className="container">
          <div className="banner">
            <div>
              <h2>{t('bannerTitle')}</h2>
              <p>{t('bannerText')}</p>
            </div>
            <Link to="/avis" className="btn btn-primary">{t('bannerCta')}</Link>
          </div>
        </div>
      </section>

      {reviews.length > 0 && (
        <section>
          <div className="container">
            <div className="section-head" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', maxWidth: 'none' }}>
              <div>
                <span className="eyebrow">{t('navReviews')}</span>
                <h2>{lang === 'fr' ? 'Ce que nos clientes en pensent' : lang === 'ar' ? 'ماذا تقول زبوناتنا' : 'What our customers say'}</h2>
              </div>
              <Link to="/avis" className="btn btn-ghost">{t('writeReview')}</Link>
            </div>
            <div style={{ display: 'flex', gap: 18, overflowX: 'auto', paddingBottom: 8 }}>
              {reviews.map(r => <ReviewCard key={r.id} review={r} />)}
            </div>
          </div>
        </section>
      )}

      <section id="fidelite" className="section-alt">
        <div className="container loyalty-grid">
          <div>
            <span className="eyebrow">{t('loyaltyEyebrow')}</span>
            <h2>{t('loyaltyTitle')}</h2>
            <p style={{ color: 'var(--muted)', marginTop: 10 }}>{t('loyaltyText')}</p>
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
      </section>
    </>
  );
}
