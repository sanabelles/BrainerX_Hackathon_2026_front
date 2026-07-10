import { useEffect, useState } from 'react';
import { adminListOrders, adminUpdateOrderStatus } from '../../services/adminService';

const STATUS_OPTIONS = ['pending', 'processing', 'shipping', 'delivered', 'cancelled'];
const statusClass = { pending: 'pending', processing: 'processing', shipping: 'shipping', delivered: 'delivered', cancelled: 'cancelled' };

export default function AdminOrders() {
  const [orders, setOrders] = useState([]);

  useEffect(() => { adminListOrders().then(setOrders); }, []);

  async function handleStatusChange(id, status) {
    setOrders(prev => prev.map(o => o.id === id ? { ...o, status } : o));
    await adminUpdateOrderStatus(id, status);
  }

  return (
    <div>
      <h2 style={{ fontSize: '1.4rem', marginBottom: 16 }}>Gestion des commandes</h2>
      <div className="table-scroll"><table className="admin-table">
        <thead><tr><th>Commande</th><th>Client</th><th>Date</th><th>Paiement</th><th>Total</th><th>Statut</th></tr></thead>
        <tbody>
          {orders.map(o => (
            <tr key={o.id}>
              <td>#{o.id}</td>
              <td>{o.customer}</td>
              <td>{o.date}</td>
              <td>{o.payment}</td>
              <td>{o.total.toLocaleString('fr-FR')} DA</td>
              <td>
                <select
                  value={o.status}
                  onChange={e => handleStatusChange(o.id, e.target.value)}
                  className={`status-pill ${statusClass[o.status]}`}
                  style={{ border: 'none', cursor: 'pointer' }}
                >
                  {STATUS_OPTIONS.map(s => <option key={s} value={s}>{s}</option>)}
                </select>
              </td>
            </tr>
          ))}
        </tbody>
      </table></div>
    </div>
  );
}
