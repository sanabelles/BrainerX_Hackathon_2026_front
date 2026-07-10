import { createContext, useContext, useState, useCallback } from 'react';

const NotificationContext = createContext(null);

export function NotificationProvider({ children }) {
  const [popup, setPopup] = useState(null); // { title, message, type }

  const notify = useCallback((title, message, type = 'success') => {
    setPopup({ title, message, type });
  }, []);

  const close = useCallback(() => setPopup(null), []);

  return (
    <NotificationContext.Provider value={{ notify, close }}>
      {children}
      {popup && <Popup {...popup} onClose={close} />}
    </NotificationContext.Provider>
  );
}

export function useNotify() {
  const ctx = useContext(NotificationContext);
  if (!ctx) throw new Error('useNotify must be used within NotificationProvider');
  return ctx.notify;
}

function Popup({ title, message, type, onClose }) {
  return (
    <div
      role="dialog"
      aria-live="polite"
      onClick={onClose}
      style={{
        position: 'fixed', inset: 0, background: 'rgba(36,25,52,0.35)',
        display: 'flex', alignItems: 'center', justifyContent: 'center', zIndex: 999,
      }}
    >
      <div
        onClick={e => e.stopPropagation()}
        className="card"
        style={{ width: 340, textAlign: 'center', animation: 'popupIn .18s ease' }}
      >
        <div style={{
          width: 48, height: 48, borderRadius: '50%', margin: '0 auto 14px',
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          background: type === 'error' ? '#FBE1E3' : 'var(--panel)',
          color: type === 'error' ? 'var(--danger)' : 'var(--teal-deep)',
          fontSize: '1.4rem', fontWeight: 700,
        }}>
          {type === 'error' ? '!' : '✓'}
        </div>
        <h3 style={{ fontSize: '1.05rem', marginBottom: 6 }}>{title}</h3>
        <p style={{ color: 'var(--muted)', fontSize: '0.88rem' }}>{message}</p>
        <button className="btn btn-primary" style={{ marginTop: 18, width: '100%', justifyContent: 'center' }} onClick={onClose}>
          OK
        </button>
      </div>
      <style>{`@keyframes popupIn{from{transform:scale(0.92);opacity:0}to{transform:scale(1);opacity:1}}`}</style>
    </div>
  );
}
