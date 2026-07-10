// A lightweight mock delivery map: a stylised route between the Dunia warehouse
// and the client's wilaya, with a marker positioned according to tracking progress.
// Swap the SVG below for a real map SDK (Leaflet, Google Maps, Mapbox) once a
// delivery-partner API with real coordinates is connected.
export default function OrderMap({ progress, wilaya }) {
  const clamped = Math.min(1, Math.max(0, progress));
  const path = "M 30 150 C 100 40, 220 220, 370 60";
  const pointAt = (t) => {
    // Rough cubic bezier point approximation for marker placement.
    const p0 = [30, 150], p1 = [100, 40], p2 = [220, 220], p3 = [370, 60];
    const x = (1 - t) ** 3 * p0[0] + 3 * (1 - t) ** 2 * t * p1[0] + 3 * (1 - t) * t ** 2 * p2[0] + t ** 3 * p3[0];
    const y = (1 - t) ** 3 * p0[1] + 3 * (1 - t) ** 2 * t * p1[1] + 3 * (1 - t) * t ** 2 * p2[1] + t ** 3 * p3[1];
    return [x, y];
  };
  const [mx, my] = pointAt(clamped);

  return (
    <div style={{ background: 'var(--panel)', borderRadius: 16, padding: 16, position: 'relative', overflow: 'hidden' }}>
      <svg viewBox="0 0 400 240" width="100%" height="220">
        <rect x="0" y="0" width="400" height="240" fill="var(--panel)" />
        {[...Array(6)].map((_, i) => (
          <line key={i} x1={i * 70} y1="0" x2={i * 70} y2="240" stroke="var(--line)" strokeWidth="1" />
        ))}
        {[...Array(4)].map((_, i) => (
          <line key={i} x1="0" y1={i * 60} x2="400" y2={i * 60} stroke="var(--line)" strokeWidth="1" />
        ))}
        <path d={path} fill="none" stroke="var(--line)" strokeWidth="4" strokeDasharray="2 8" strokeLinecap="round" />
        <path
          d={path} fill="none" stroke="var(--teal)" strokeWidth="4" strokeLinecap="round"
          strokeDasharray="500" strokeDashoffset={500 - 500 * clamped}
          style={{ transition: 'stroke-dashoffset .5s ease' }}
        />
        <circle cx="30" cy="150" r="7" fill="var(--purple)" />
        <circle cx="370" cy="60" r="7" fill="var(--teal-deep)" />
        <g transform={`translate(${mx},${my})`}>
          <circle r="10" fill="#fff" stroke="var(--purple)" strokeWidth="2.5" />
          <circle r="4" fill="var(--purple)" />
        </g>
      </svg>
      <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.78rem', color: 'var(--muted)', marginTop: 4 }}>
        <span>📦 Entrepôt Dunia — Constantine</span>
        <span>🏠 {wilaya}</span>
      </div>
    </div>
  );
}
