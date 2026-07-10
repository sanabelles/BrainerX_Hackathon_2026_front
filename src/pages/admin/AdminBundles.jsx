import { useEffect, useState } from 'react';
import { adminListBundles, adminSaveBundle, adminDeleteBundle, adminListProducts } from '../../services/adminService';
import Modal from '../../components/Modal';
import { getProductById } from '../../data/products';

const emptyForm = { nameFr: '', nameEn: '', productIds: [], discountPercent: 10 };

export default function AdminBundles() {
  const [bundles, setBundles] = useState([]);
  const [products, setProducts] = useState([]);
  const [modalOpen, setModalOpen] = useState(false);
  const [form, setForm] = useState(emptyForm);
  const [saving, setSaving] = useState(false);

  function refresh() { adminListBundles().then(setBundles); }
  useEffect(() => { refresh(); adminListProducts().then(setProducts); }, []);

  function openAdd() { setForm(emptyForm); setModalOpen(true); }
  function openEdit(b) {
    const originalPrice = b.originalPrice || 1;
    const discountPercent = Math.round(100 - (b.price / originalPrice) * 100);
    setForm({ id: b.id, nameFr: b.nameFr, nameEn: b.nameEn, productIds: b.productIds, discountPercent });
    setModalOpen(true);
  }

  function toggleProduct(id) {
    setForm(f => ({
      ...f,
      productIds: f.productIds.includes(id) ? f.productIds.filter(p => p !== id) : [...f.productIds, id],
    }));
  }

  async function handleSave(e) {
    e.preventDefault();
    if (form.productIds.length < 2) { alert('Sélectionnez au moins 2 produits.'); return; }
    setSaving(true);
    try {
      await adminSaveBundle({ ...form, discountPercent: Number(form.discountPercent) });
      setModalOpen(false);
      refresh();
    } finally {
      setSaving(false);
    }
  }

  async function handleDelete(id) {
    if (!confirm('Supprimer ce pack ?')) return;
    await adminDeleteBundle(id);
    refresh();
  }

  const originalPrice = form.productIds.reduce((sum, id) => sum + (getProductById(id)?.price || 0), 0);
  const finalPrice = Math.round(originalPrice * (1 - (Number(form.discountPercent) || 0) / 100));

  return (
    <div>
      <div className="admin-topbar" style={{ marginBottom: 12 }}>
        <h2 style={{ fontSize: '1.4rem' }}>Gestion des packs promotionnels</h2>
        <button className="btn btn-primary" onClick={openAdd}>+ Nouveau pack</button>
      </div>
      <div className="table-scroll"><table className="admin-table">
        <thead><tr><th>Pack</th><th>Produits inclus</th><th>Prix</th><th>Prix normal</th><th>Remise</th><th></th></tr></thead>
        <tbody>
          {bundles.map(b => {
            const items = b.productIds.map(getProductById).filter(Boolean);
            const discount = Math.round(100 - (b.price / b.originalPrice) * 100);
            return (
              <tr key={b.id}>
                <td>{b.nameFr}</td>
                <td>{items.map(i => i.nameFr).join(', ')}</td>
                <td>{b.price.toLocaleString('fr-FR')} DA</td>
                <td>{b.originalPrice.toLocaleString('fr-FR')} DA</td>
                <td>-{discount}%</td>
                <td style={{ display: 'flex', gap: 6 }}>
                  <button className="btn btn-ghost" style={{ padding: '4px 12px', fontSize: '0.76rem' }} onClick={() => openEdit(b)}>Modifier</button>
                  <button className="btn btn-danger" style={{ padding: '4px 12px', fontSize: '0.76rem' }} onClick={() => handleDelete(b.id)}>Supprimer</button>
                </td>
              </tr>
            );
          })}
        </tbody>
      </table></div>

      {modalOpen && (
        <Modal title={form.id ? 'Modifier le pack' : 'Nouveau pack promotionnel'} onClose={() => setModalOpen(false)} width={640}>
          <form onSubmit={handleSave}>
            <div className="two-col">
              <div className="form-row">
                <label>Nom du pack (FR)</label>
                <input required value={form.nameFr} onChange={e => setForm(f => ({ ...f, nameFr: e.target.value }))} />
              </div>
              <div className="form-row">
                <label>Nom du pack (EN)</label>
                <input required value={form.nameEn} onChange={e => setForm(f => ({ ...f, nameEn: e.target.value }))} />
              </div>
            </div>

            <div className="form-row">
              <label>Produits inclus (depuis le stock existant)</label>
              <div style={{ maxHeight: 220, overflowY: 'auto', border: '1px solid var(--line)', borderRadius: 10, padding: 8 }}>
                {products.map(p => (
                  <label key={p.id} style={{ display: 'flex', alignItems: 'center', gap: 8, padding: '6px 4px', fontWeight: 400, fontSize: '0.85rem' }}>
                    <input type="checkbox" checked={form.productIds.includes(p.id)} onChange={() => toggleProduct(p.id)} />
                    {p.nameFr} — {p.price.toLocaleString('fr-FR')} DA <span style={{ color: 'var(--muted)' }}>(stock: {p.stock})</span>
                  </label>
                ))}
              </div>
            </div>

            <div className="form-row">
              <label>Remise (%)</label>
              <input required type="number" min="0" max="90" value={form.discountPercent} onChange={e => setForm(f => ({ ...f, discountPercent: e.target.value }))} />
            </div>

            {form.productIds.length > 0 && (
              <div className="alert" style={{ background: 'var(--panel)', color: 'var(--purple)' }}>
                Prix normal : {originalPrice.toLocaleString('fr-FR')} DA → Prix pack : <b>{finalPrice.toLocaleString('fr-FR')} DA</b>
              </div>
            )}

            <button className="btn btn-primary" type="submit" disabled={saving} style={{ width: '100%', justifyContent: 'center' }}>
              {saving ? '...' : 'Enregistrer le pack'}
            </button>
          </form>
        </Modal>
      )}
    </div>
  );
}
