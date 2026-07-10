import { useEffect, useState } from 'react';
import { adminListOrders } from '../../services/adminService';
import { getProductById } from '../../data/products';
import Modal from '../../components/Modal';
import { downloadOrderPDF, downloadOrdersCSV, downloadOrdersExcel } from '../../utils/documents';

const DOC_LABELS = { bc: 'Bon de commande', bl: 'Bon de livraison', facture: 'Facture' };

export default function AdminDocuments() {
  const [orders, setOrders] = useState([]);
  const [preview, setPreview] = useState(null); // { order, type }

  useEffect(() => { adminListOrders().then(setOrders); }, []);

  const items = preview ? (preview.order.items || []).map(l => ({ ...l, product: getProductById(l.productId) })).filter(l => l.product) : [];

  return (
    <div>
      <div className="admin-topbar" style={{ marginBottom: 12 }}>
        <h2 style={{ fontSize: '1.4rem' }}>Documents commerciaux</h2>
        <div style={{ display: 'flex', gap: 8 }}>
          <button className="btn btn-ghost" onClick={() => downloadOrdersCSV(orders)}>Exporter tout (CSV)</button>
          <button className="btn btn-ghost" onClick={() => downloadOrdersExcel(orders)}>Exporter tout (Excel)</button>
        </div>
      </div>
      <p style={{ color: 'var(--muted)', marginBottom: 16, fontSize: '0.85rem' }}>
        Génération des bons de commande (BC), bons de livraison (BL) et factures. Cliquez sur un document pour
        l'aperçu, puis téléchargez le PDF.
      </p>
      <div className="table-scroll"><table className="admin-table">
        <thead><tr><th>Commande</th><th>Client</th><th>Total</th><th>BC</th><th>BL</th><th>Facture</th></tr></thead>
        <tbody>
          {orders.map(o => (
            <tr key={o.id}>
              <td>#{o.id}</td>
              <td>{o.customer}</td>
              <td>{o.total.toLocaleString('fr-FR')} DA</td>
              <td><button className="btn btn-ghost" style={{ padding: '4px 12px', fontSize: '0.76rem' }} onClick={() => setPreview({ order: o, type: 'bc' })}>Voir</button></td>
              <td><button className="btn btn-ghost" style={{ padding: '4px 12px', fontSize: '0.76rem' }} onClick={() => setPreview({ order: o, type: 'bl' })}>Voir</button></td>
              <td><button className="btn btn-ghost" style={{ padding: '4px 12px', fontSize: '0.76rem' }} onClick={() => setPreview({ order: o, type: 'facture' })}>Voir</button></td>
            </tr>
          ))}
        </tbody>
      </table></div>

      {preview && (
        <Modal title={`${DOC_LABELS[preview.type]} — #${preview.order.id}`} onClose={() => setPreview(null)} width={520}>
          <div style={{ border: '1px solid var(--line)', borderRadius: 12, padding: 20, background: '#fff' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 16 }}>
              <div>
                <div style={{ fontFamily: "'Fraunces',serif", fontWeight: 600, color: 'var(--purple-deep)' }}>Dunia Parapharm & Cosmétiques</div>
                <div style={{ fontSize: '0.75rem', color: 'var(--muted)' }}>Constantine, Algérie</div>
              </div>
              <div style={{ textAlign: 'right' }}>
                <div className="eyebrow">{DOC_LABELS[preview.type]}</div>
                <div style={{ fontSize: '0.8rem', color: 'var(--muted)' }}>{preview.order.date}</div>
              </div>
            </div>
            <div style={{ fontSize: '0.85rem', marginBottom: 12 }}><b>Client :</b> {preview.order.customer}</div>
            <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: '0.82rem', marginBottom: 12 }}>
              <thead>
                <tr style={{ borderBottom: '1px solid var(--line)' }}>
                  <th style={{ textAlign: 'left', padding: '6px 0' }}>Produit</th>
                  <th style={{ textAlign: 'center' }}>Qté</th>
                  <th style={{ textAlign: 'right' }}>Prix</th>
                </tr>
              </thead>
              <tbody>
                {items.length > 0 ? items.map(l => (
                  <tr key={l.productId} style={{ borderBottom: '1px solid var(--line)' }}>
                    <td style={{ padding: '6px 0' }}>{l.product.nameFr}</td>
                    <td style={{ textAlign: 'center' }}>{l.qty}</td>
                    <td style={{ textAlign: 'right' }}>{(l.product.price * l.qty).toLocaleString('fr-FR')} DA</td>
                  </tr>
                )) : (
                  <tr><td colSpan={3} style={{ padding: '10px 0', color: 'var(--muted)' }}>Détail des articles non disponible pour cette commande.</td></tr>
                )}
              </tbody>
            </table>
            <div style={{ textAlign: 'right', fontWeight: 700 }}>Total : {preview.order.total.toLocaleString('fr-FR')} DA</div>
            {preview.type === 'facture' && <div style={{ marginTop: 8, fontSize: '0.78rem', color: 'var(--muted)' }}>Paiement à la livraison (COD)</div>}
          </div>
          <button
            className="btn btn-primary" style={{ width: '100%', justifyContent: 'center', marginTop: 16 }}
            onClick={() => downloadOrderPDF(preview.order, preview.type, items)}
          >
            Télécharger le PDF
          </button>
        </Modal>
      )}
    </div>
  );
}
