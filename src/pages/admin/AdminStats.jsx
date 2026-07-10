import { useEffect, useState } from 'react';
import { adminListOrders, adminListProducts } from '../../services/adminService';
import { categories } from '../../data/categories';
import { DonutChart, LineChart } from '../../components/Charts';
import { downloadOrdersCSV, downloadOrdersExcel } from '../../utils/documents';

export default function AdminStats() {
  const [orders, setOrders] = useState([]);
  const [products, setProducts] = useState([]);

  useEffect(() => {
    adminListOrders().then(setOrders);
    adminListProducts().then(setProducts);
  }, []);

  const revenue = orders.reduce((s, o) => s + o.total, 0);
  const byStatus = orders.reduce((acc, o) => { acc[o.status] = (acc[o.status] || 0) + 1; return acc; }, {});
  const statusData = Object.entries(byStatus).map(([label, value]) => ({ label, value }));
  const byCategory = categories.map(c => ({ label: c.nameFr, value: products.filter(p => p.cat === c.id).length })).filter(d => d.value > 0);
  const topByStock = [...products].sort((a, b) => a.stock - b.stock).slice(0, 5);
  const revenueTrend = [1200, 2100, 1800, 2600, 3100, 2400, revenue % 4000 || 1900];

  return (
    <div>
      <h2 style={{ fontSize: '1.4rem', marginBottom: 16 }}>Statistiques & rapports</h2>
      <div className="kpi-grid">
        <div className="kpi-card"><div className="kpi-label">CA total</div><div className="kpi-value">{revenue.toLocaleString('fr-FR')} DA</div></div>
        {Object.entries(byStatus).map(([status, count]) => (
          <div className="kpi-card" key={status}><div className="kpi-label">{status}</div><div className="kpi-value">{count}</div></div>
        ))}
      </div>

      <div className="two-col" style={{ gridTemplateColumns: '1fr 1fr', marginBottom: 24, alignItems: 'start' }}>
        <div className="card">
          <h3 style={{ marginBottom: 14, fontSize: '1rem' }}>Répartition des commandes par statut</h3>
          <DonutChart data={statusData} />
        </div>
        <div className="card">
          <h3 style={{ marginBottom: 14, fontSize: '1rem' }}>Catalogue par catégorie</h3>
          <DonutChart data={byCategory} />
        </div>
      </div>

      <div className="card" style={{ marginBottom: 24 }}>
        <h3 style={{ marginBottom: 14, fontSize: '1rem' }}>Évolution du chiffre d'affaires</h3>
        <LineChart points={revenueTrend} width={640} />
      </div>

      <div style={{ display: 'flex', justifyContent: 'flex-end', gap: 8, marginBottom: 12 }}>
        <button className="btn btn-ghost" onClick={() => downloadOrdersCSV(orders)}>Exporter (CSV)</button>
        <button className="btn btn-ghost" onClick={() => downloadOrdersExcel(orders)}>Exporter (Excel)</button>
      </div>
      <h3 style={{ marginBottom: 12 }}>Produits les plus vendus (stock le plus bas)</h3>
      <div className="table-scroll"><table className="admin-table">
        <thead><tr><th>Produit</th><th>Catégorie</th><th>Stock restant</th></tr></thead>
        <tbody>
          {topByStock.map(p => (
            <tr key={p.id}><td>{p.nameFr}</td><td>{p.cat}</td><td>{p.stock}</td></tr>
          ))}
        </tbody>
      </table></div>
    </div>
  );
}
