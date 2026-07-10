import { useState } from 'react';

export default function AdminSettings() {
  const [languages, setLanguages] = useState({ fr: true, en: true });
  const [deliveryFee, setDeliveryFee] = useState(400);

  return (
    <div>
      <h2 style={{ fontSize: '1.4rem', marginBottom: 16 }}>Paramètres généraux</h2>
      <div className="card" style={{ maxWidth: 480 }}>
        <div className="form-row">
          <label>Langues actives</label>
          <div style={{ display: 'flex', gap: 16 }}>
            <label style={{ fontWeight: 400, display: 'flex', gap: 6, alignItems: 'center' }}>
              <input type="checkbox" checked={languages.fr} onChange={e => setLanguages(l => ({ ...l, fr: e.target.checked }))} /> Français
            </label>
            <label style={{ fontWeight: 400, display: 'flex', gap: 6, alignItems: 'center' }}>
              <input type="checkbox" checked={languages.en} onChange={e => setLanguages(l => ({ ...l, en: e.target.checked }))} /> English
            </label>
          </div>
        </div>
        <div className="form-row">
          <label>Frais de livraison par défaut (DA)</label>
          <input type="number" value={deliveryFee} onChange={e => setDeliveryFee(e.target.value)} />
        </div>
        <button className="btn btn-primary">Enregistrer</button>
      </div>
    </div>
  );
}
