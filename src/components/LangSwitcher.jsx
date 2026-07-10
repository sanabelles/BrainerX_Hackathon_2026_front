import { useLang } from '../context/LanguageContext';

export default function LangSwitcher({ dark = false }) {
  const { lang, setLang } = useLang();
  return (
    <div className="lang-toggle" role="group" aria-label="Langue / Language / اللغة" data-dark={dark}>
      <button className={lang === 'fr' ? 'active' : ''} onClick={() => setLang('fr')}>FR</button>
      <button className={lang === 'en' ? 'active' : ''} onClick={() => setLang('en')}>EN</button>
      <button className={lang === 'ar' ? 'active' : ''} onClick={() => setLang('ar')}>ع</button>
    </div>
  );
}
