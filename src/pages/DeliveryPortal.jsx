import { useEffect, useState } from 'react';
import { useLang } from '../context/LanguageContext';
import { adminListOrders, adminUpdateOrderStatus } from '../services/adminService';

// Minimal "Espace livreur" (delivery courier portal) referenced in the page plan.
// Shows orders in shipping/processing status with a quick status update action.
export default function DeliveryPortal() {
  const { lang } = useLang();
  const [orders, setOrders] = useState([]);

  useEffect(() => { adminListOrders().then(setOrders); }, []);

  async function markDelivered(id) {
    await adminUpdateOrderStatus(id, 'delivered');
    setOrders(prev => prev.map(o => o.id === id ? { ...o, status: 'delivered' } : o));
  }

  const relevant = orders.filter(o => ['processing', 'shipping'].includes(o.status));

  return (
    <section>
      <div className="container">
        <div className="page-head"><h1>{lang === 'fr' ? 'Espace livreur' : 'Delivery portal'}</h1></div>
        <table className="admin-table">
          <thead>
            <tr>
              <th>{lang === 'fr' ? 'Commande' : 'Order'}</th>
              <th>{lang === 'fr' ? 'Client' : 'Customer'}</th>
              <th>Statut</th>
              <th></th>
            </tr>
          </thead>
          <tbody>
            {relevant.map(o => (
              <tr key={o.id}>
                <td>#{o.id}</td>
                <td>{o.customer}</td>
                <td><span className="status-pill shipping">{o.status}</span></td>
                <td><button className="btn btn-primary" style={{ padding: '6px 14px', fontSize: '0.78rem' }} onClick={() => markDelivered(o.id)}>
                  {lang === 'fr' ? 'Marquer livrée' : 'Mark delivered'}
                </button></td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  );
}
