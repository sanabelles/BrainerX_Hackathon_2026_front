import { useEffect, useState } from 'react';
import { adminListProducts, adminUpdateStock } from '../../services/adminService';
import { getStockInsight } from '../../utils/stockInsights';

export default function AdminStock() {
  const [products, setProducts] = useState([]);

  useEffect(() => { adminListProducts().then(setProducts); }, []);

  async function handleChange(id, value) {
    const stock = Math.max(0, Number(value) || 0);
    setProducts(prev => prev.map(p => p.id === id ? { ...p, stock } : p));
    await adminUpdateStock(id, stock);
    adminListProducts().then(setProducts);
  }

  const fastMovers = products.filter(p => getStockInsight(p).type === 'fast');
  const slowMovers = products.filter(p => getStockInsight(p).type === 'slow');

  return (
    <div>
      <h2 style={{ fontSize: '1.4rem', marginBottom: 16 }}>Gestion des stocks</h2>

      <div className="insight-grid">
        <div className="insight-card">
          <h4>Écoulement rapide — se réapprovisionne souvent</h4>
          {fastMovers.length === 0 && <p style={{ color: 'var(--muted)', fontSize: '0.82rem' }}>Aucun produit dans ce cas actuellement.</p>}
          {fastMovers.map(p => {
            const insight = getStockInsight(p);
            return (
              <div key={p.id} className="insight-row">
                <span>{p.nameFr}</span>
                <span className="badge-soft fast" title={insight.detailFr}>{insight.labelFr}</span>
              </div>
            );
          })}
        </div>
        <div className="insight-card">
          <h4>Stock dormant — ne se vend plus depuis longtemps</h4>
          {slowMovers.length === 0 && <p style={{ color: 'var(--muted)', fontSize: '0.82rem' }}>Aucun produit dans ce cas actuellement.</p>}
          {slowMovers.map(p => {
            const insight = getStockInsight(p);
            return (
              <div key={p.id} className="insight-row">
                <span>{p.nameFr}</span>
                <span className="badge-soft slow" title={insight.detailFr}>{insight.labelFr}</span>
              </div>
            );
          })}
        </div>
      </div>

      <div className="table-scroll"><table className="admin-table">
        <thead><tr><th>Produit</th><th>Stock actuel</th><th>Alerte rupture</th><th>Tendance</th><th>Ajuster</th></tr></thead>
        <tbody>
          {products.map(p => {
            const insight = getStockInsight(p);
            return (
              <tr key={p.id}>
                <td>{p.nameFr}</td>
                <td style={{ fontWeight: 600 }}>{p.stock}</td>
                <td>{p.stock < 20 ? <span className="status-pill cancelled">Rupture proche</span> : <span className="status-pill delivered">OK</span>}</td>
                <td>
                  {insight.type === 'normal'
                    ? <span className="badge-soft ok">Normal</span>
                    : <span className={`badge-soft ${insight.type}`} title={insight.detailFr}>{insight.labelFr}</span>}
                </td>
                <td>
                  <input
                    type="number" min="0" defaultValue={p.stock}
                    style={{ width: 90, padding: '6px 10px', border: '1px solid var(--line)', borderRadius: 8 }}
                    onBlur={e => handleChange(p.id, e.target.value)}
                  />
                </td>
              </tr>
            );
          })}
        </tbody>
      </table></div>
    </div>
  );
}
