import { createContext, useContext, useState, useMemo, useEffect } from 'react';
import { dict } from '../i18n';

const LanguageContext = createContext(null);
const RTL_LANGS = ['ar'];

export function LanguageProvider({ children }) {
  const [lang, setLang] = useState('fr');
  const dir = RTL_LANGS.includes(lang) ? 'rtl' : 'ltr';

  useEffect(() => {
    document.documentElement.lang = lang;
    document.documentElement.dir = dir;
  }, [lang, dir]);

  const t = useMemo(() => {
    const table = dict[lang] || dict.fr;
    return (key) => table[key] ?? dict.fr[key] ?? key;
  }, [lang]);

  const value = { lang, setLang, t, dir };
  return <LanguageContext.Provider value={value}>{children}</LanguageContext.Provider>;
}

export function useLang() {
  const ctx = useContext(LanguageContext);
  if (!ctx) throw new Error('useLang must be used within LanguageProvider');
  return ctx;
}
