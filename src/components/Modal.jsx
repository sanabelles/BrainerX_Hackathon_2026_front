export default function Modal({ title, onClose, children, width = 560 }) {
  return (
    <div
      role="dialog" aria-modal="true" onClick={onClose}
      style={{
        position: 'fixed', inset: 0, background: 'rgba(36,25,52,0.45)',
        display: 'flex', alignItems: 'flex-start', justifyContent: 'center',
        overflowY: 'auto', padding: '40px 20px', zIndex: 998,
      }}
    >
      <div
        onClick={e => e.stopPropagation()}
        className="card"
        style={{ width, maxWidth: '100%', animation: 'modalIn .15s ease' }}
      >
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 18 }}>
          <h3 style={{ fontSize: '1.15rem' }}>{title}</h3>
          <button
            onClick={onClose} aria-label="Fermer"
            style={{ background: 'none', border: 'none', cursor: 'pointer', fontSize: '1.3rem', color: 'var(--muted)', lineHeight: 1 }}
          >×</button>
        </div>
        {children}
      </div>
      <style>{`@keyframes modalIn{from{transform:translateY(-10px);opacity:0}to{transform:translateY(0);opacity:1}}`}</style>
    </div>
  );
}
