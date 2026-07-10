import { Link } from 'react-router-dom';
import { useLang } from '../context/LanguageContext';
import { ProductIcon } from './Icons';

// Auto-scrolling horizontal banner of best-seller products for the homepage,
// built with a duplicated track + CSS animation (no extra dependency).
export default function BestSellersMarquee({ products }) {
  const { lang, t } = useLang();
  const track = [...products, ...products]; // duplicate for seamless loop

  return (
    <div className="marquee-wrap">
      <div className="marquee-track">
        {track.map((p, i) => (
          <Link to={`/produit/${p.id}`} className="marquee-item" key={`${p.id}-${i}`}>
            <div className="marquee-thumb"><ProductIcon /></div>
            <div>
              <div className="marquee-name">{lang === 'fr' ? p.nameFr : p.nameEn}</div>
              <div className="marquee-price">{p.price.toLocaleString('fr-FR')} DA</div>
            </div>
          </Link>
        ))}
      </div>
      <style>{`
        .marquee-wrap{ overflow:hidden; background:var(--purple-deep); padding:14px 0; }
        .marquee-track{ display:flex; gap:14px; width:max-content; animation:marquee 28s linear infinite; }
        .marquee-wrap:hover .marquee-track{ animation-play-state:paused; }
        .marquee-item{
          display:flex; align-items:center; gap:10px; background:rgba(255,255,255,0.08);
          border:1px solid rgba(255,255,255,0.14); border-radius:12px; padding:8px 16px 8px 8px; flex-shrink:0;
        }
        .marquee-thumb{
          width:38px; height:38px; border-radius:8px; background:rgba(255,255,255,0.14);
          display:flex; align-items:center; justify-content:center; color:#fff;
        }
        .marquee-thumb svg{ width:18px; height:18px; }
        .marquee-name{ font-size:0.8rem; font-weight:600; color:#fff; white-space:nowrap; }
        .marquee-price{ font-size:0.74rem; color:#D9C6EF; font-family:'JetBrains Mono',monospace; }
        @keyframes marquee{ from{ transform:translateX(0); } to{ transform:translateX(-50%); } }
      `}</style>
    </div>
  );
}
