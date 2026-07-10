import { useEffect, useState } from 'react';
import { useLang } from '../context/LanguageContext';

// Splash screen shown once when the app boots, using the brand's animated
// logo frames. It plays a short language-aware sequence (the script that
// matches the current UI language, then the combined FR/AR mark) before
// fading into the app.
export default function Loader({ onFinish }) {
  const { lang, dir } = useLang();
  const [step, setStep] = useState(0);
  const [fading, setFading] = useState(false);

  const sequence = lang === 'ar'
    ? ['/brand/loader/frame-ar.png', '/brand/loader/frame-both.png']
    : ['/brand/loader/frame-en.png', '/brand/loader/frame-both.png'];

  useEffect(() => {
    const t1 = setTimeout(() => setStep(1), 750);
    const t2 = setTimeout(() => setFading(true), 1550);
    const t3 = setTimeout(() => onFinish?.(), 1950);
    return () => { clearTimeout(t1); clearTimeout(t2); clearTimeout(t3); };
  }, [onFinish]);

  return (
    <div
      dir={dir}
      style={{
        position: 'fixed', inset: 0, zIndex: 2000,
        display: 'flex', alignItems: 'center', justifyContent: 'center',
        background: 'linear-gradient(135deg, var(--purple-deep), var(--purple) 55%, var(--teal-deep))',
        opacity: fading ? 0 : 1, transition: 'opacity .4s ease',
        pointerEvents: fading ? 'none' : 'auto',
      }}
    >
      <div
        style={{
          position: 'absolute', inset: 0, opacity: 0.08, backgroundImage: 'url(/brand/pattern.jpg)',
          backgroundSize: '340px', animation: 'loaderPan 14s linear infinite',
        }}
      />
      <div style={{ position: 'relative', width: 260, height: 110 }}>
        {sequence.map((src, i) => (
          <img
            key={src} src={src} alt="Dunia"
            style={{
              position: 'absolute', inset: 0, width: '100%', height: '100%', objectFit: 'contain',
              opacity: step === i ? 1 : 0, transform: step === i ? 'scale(1)' : 'scale(0.94)',
              transition: 'opacity .45s ease, transform .45s ease',
              filter: 'drop-shadow(0 8px 20px rgba(0,0,0,0.25))',
            }}
          />
        ))}
      </div>
      <style>{`@keyframes loaderPan{ from{ background-position:0 0; } to{ background-position:340px 340px; } }`}</style>
    </div>
  );
}
