import { useState } from 'react';

export default function AdminLoyalty() {
  const [rate, setRate] = useState(1);
  const [tiers, setTiers] = useState([
    { name: 'Essentiel', min: 0, max: 2000 },
    { name: 'Privilège', min: 2000, max: 6000 },
    { name: 'Excellence', min: 6000, max: null },
  ]);

  return (
    <div>
      <h2 style={{ fontSize: '1.4rem', marginBottom: 16 }}>Programme de fidélité — Paramétrage</h2>
      <div className="card" style={{ maxWidth: 480, marginBottom: 24 }}>
        <div className="form-row">
          <label>Points par DA dépensé</label>
          <input type="number" step="0.1" value={rate} onChange={e => setRate(e.target.value)} />
        </div>
        <button className="btn btn-primary">Enregistrer</button>
      </div>

      <h3 style={{ marginBottom: 12 }}>Paliers</h3>
      <div className="table-scroll"><table className="admin-table">
        <thead><tr><th>Palier</th><th>Min (pts)</th><th>Max (pts)</th></tr></thead>
        <tbody>
          {tiers.map((t, i) => (
            <tr key={t.name}>
              <td>{t.name}</td>
              <td>
                <input type="number" defaultValue={t.min} style={{ width: 100, padding: '4px 8px', border: '1px solid var(--line)', borderRadius: 6 }} />
              </td>
              <td>{t.max ?? '∞'}</td>
            </tr>
          ))}
        </tbody>
      </table></div>
    </div>
  );
}
