import { useEffect, useState } from 'react';
import { adminListProducts, adminSaveProduct, adminDeleteProduct, adminListCategories, adminListBrands } from '../../services/adminService';
import Modal from '../../components/Modal';
import ImageUploader from '../../components/ImageUploader';

const emptyForm = { nameFr: '', nameEn: '', cat: 'face', brand: '', price: '', stock: '', descFr: '', descEn: '', skinType: '', tag: 'Nouveau', images: [] };

export default function AdminProducts() {
  const [products, setProducts] = useState([]);
  const [categories, setCategories] = useState([]);
  const [brands, setBrands] = useState([]);
  const [modalOpen, setModalOpen] = useState(false);
  const [form, setForm] = useState(emptyForm);
  const [saving, setSaving] = useState(false);

  function refresh() { adminListProducts().then(setProducts); }
  useEffect(() => { refresh(); adminListCategories().then(setCategories); adminListBrands().then(setBrands); }, []);

  function openAdd() { setForm(emptyForm); setModalOpen(true); }
  function openEdit(p) { setForm({ ...emptyForm, ...p }); setModalOpen(true); }

  async function handleSave(e) {
    e.preventDefault();
    setSaving(true);
    try {
      await adminSaveProduct({
        ...form,
        price: Number(form.price),
        stock: Number(form.stock),
      });
      setModalOpen(false);
      refresh();
    } finally {
      setSaving(false);
    }
  }

  async function handleDelete(id) {
    if (!confirm('Supprimer ce produit ?')) return;
    await adminDeleteProduct(id);
    refresh();
  }

  return (
    <div>
      <div className="admin-topbar" style={{ marginBottom: 12 }}>
        <h2 style={{ fontSize: '1.4rem' }}>Gestion des produits</h2>
        <button className="btn btn-primary" onClick={openAdd}>+ Nouveau produit</button>
      </div>
      <div className="table-scroll"><table className="admin-table">
        <thead>
          <tr><th>Produit</th><th>Catégorie</th><th>Marque</th><th>Prix</th><th>Stock</th><th>Photos</th><th></th></tr>
        </thead>
        <tbody>
          {products.map(p => (
            <tr key={p.id}>
              <td>{p.nameFr}</td>
              <td>{p.cat}</td>
              <td>{p.brand}</td>
              <td>{p.price.toLocaleString('fr-FR')} DA</td>
              <td>{p.stock}</td>
              <td>{p.images?.length || 0}</td>
              <td style={{ display: 'flex', gap: 6 }}>
                <button className="btn btn-ghost" style={{ padding: '4px 12px', fontSize: '0.76rem' }} onClick={() => openEdit(p)}>Modifier</button>
                <button className="btn btn-danger" style={{ padding: '4px 12px', fontSize: '0.76rem' }} onClick={() => handleDelete(p.id)}>Supprimer</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table></div>

      {modalOpen && (
        <Modal title={form.id ? 'Modifier le produit' : 'Nouveau produit'} onClose={() => setModalOpen(false)} width={640}>
          <form onSubmit={handleSave}>
            <ImageUploader images={form.images} onChange={imgs => setForm(f => ({ ...f, images: imgs }))} />
            <div className="two-col">
              <div className="form-row">
                <label>Nom (FR)</label>
                <input required value={form.nameFr} onChange={e => setForm(f => ({ ...f, nameFr: e.target.value }))} />
              </div>
              <div className="form-row">
                <label>Nom (EN)</label>
                <input required value={form.nameEn} onChange={e => setForm(f => ({ ...f, nameEn: e.target.value }))} />
              </div>
            </div>
            <div className="two-col">
              <div className="form-row">
                <label>Catégorie</label>
                <select value={form.cat} onChange={e => setForm(f => ({ ...f, cat: e.target.value }))}>
                  {categories.map(c => <option key={c.id} value={c.id}>{c.nameFr}</option>)}
                </select>
              </div>
              <div className="form-row">
                <label>Marque</label>
                <input value={form.brand} onChange={e => setForm(f => ({ ...f, brand: e.target.value }))} list="brand-options" placeholder="Choisir ou saisir une marque" />
                <datalist id="brand-options">
                  {brands.map(b => <option key={b.id} value={b.name} />)}
                </datalist>
              </div>
            </div>
            <div className="two-col">
              <div className="form-row">
                <label>Prix (DA)</label>
                <input required type="number" value={form.price} onChange={e => setForm(f => ({ ...f, price: e.target.value }))} />
              </div>
              <div className="form-row">
                <label>Stock</label>
                <input required type="number" value={form.stock} onChange={e => setForm(f => ({ ...f, stock: e.target.value }))} />
              </div>
            </div>
            <div className="form-row">
              <label>Type de peau</label>
              <input value={form.skinType} onChange={e => setForm(f => ({ ...f, skinType: e.target.value }))} />
            </div>
            <div className="two-col">
              <div className="form-row">
                <label>Description (FR)</label>
                <textarea rows={3} value={form.descFr} onChange={e => setForm(f => ({ ...f, descFr: e.target.value }))} />
              </div>
              <div className="form-row">
                <label>Description (EN)</label>
                <textarea rows={3} value={form.descEn} onChange={e => setForm(f => ({ ...f, descEn: e.target.value }))} />
              </div>
            </div>
            <button className="btn btn-primary" type="submit" disabled={saving} style={{ width: '100%', justifyContent: 'center' }}>
              {saving ? '...' : 'Enregistrer'}
            </button>
          </form>
        </Modal>
      )}
    </div>
  );
}
