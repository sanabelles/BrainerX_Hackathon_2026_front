import { useEffect, useState } from 'react';
import {
  adminListCategories, adminSaveCategory, adminDeleteCategory,
  adminListBrands, adminSaveBrand, adminDeleteBrand,
  adminListAttributeGroups, adminSaveAttributeGroup, adminDeleteAttributeGroup,
  adminSaveAttributeValue, adminDeleteAttributeValue,
} from '../../services/adminService';
import Modal from '../../components/Modal';

export default function AdminCategories() {
  const [categories, setCategories] = useState([]);
  const [brands, setBrands] = useState([]);
  const [attributeGroups, setAttributeGroups] = useState([]);

  const [catModal, setCatModal] = useState(null); // null | {} | {id,...}
  const [brandModal, setBrandModal] = useState(null);
  const [groupModal, setGroupModal] = useState(null); // create/edit a group (e.g. "Skin type")
  const [valuesModal, setValuesModal] = useState(null); // manage values inside a group
  const [valueForm, setValueForm] = useState({ nameFr: '', nameEn: '' });

  const [catForm, setCatForm] = useState({ nameFr: '', nameEn: '' });
  const [brandForm, setBrandForm] = useState({ name: '' });
  const [groupForm, setGroupForm] = useState({ nameFr: '', nameEn: '' });

  function refresh() {
    adminListCategories().then(setCategories);
    adminListBrands().then(setBrands);
    adminListAttributeGroups().then(setAttributeGroups);
  }
  useEffect(refresh, []);

  function openCat(c) { setCatForm(c || { nameFr: '', nameEn: '' }); setCatModal(c || {}); }
  function openBrand(b) { setBrandForm(b || { name: '' }); setBrandModal(b || {}); }
  function openGroup(g) { setGroupForm(g || { nameFr: '', nameEn: '' }); setGroupModal(g || {}); }
  function openValues(g) { setValueForm({ nameFr: '', nameEn: '' }); setValuesModal(g); }

  async function saveCat(e) {
    e.preventDefault();
    await adminSaveCategory(catForm);
    setCatModal(null);
    refresh();
  }
  async function saveBrand(e) {
    e.preventDefault();
    await adminSaveBrand(brandForm);
    setBrandModal(null);
    refresh();
  }
  async function deleteCat(id) {
    if (!confirm('Supprimer cette catégorie ?')) return;
    await adminDeleteCategory(id);
    refresh();
  }
  async function deleteBrand(id) {
    if (!confirm('Supprimer cette marque ?')) return;
    await adminDeleteBrand(id);
    refresh();
  }

  async function saveGroup(e) {
    e.preventDefault();
    await adminSaveAttributeGroup(groupForm);
    setGroupModal(null);
    refresh();
  }
  async function deleteGroup(id) {
    if (!confirm("Supprimer ce groupe de classification et toutes ses valeurs ?")) return;
    await adminDeleteAttributeGroup(id);
    refresh();
  }
  async function addValue(e) {
    e.preventDefault();
    if (!valuesModal) return;
    await adminSaveAttributeValue(valuesModal.id, valueForm);
    setValueForm({ nameFr: '', nameEn: '' });
    const updated = await adminListAttributeGroups();
    setAttributeGroups(updated);
    setValuesModal(updated.find(g => g.id === valuesModal.id) || null);
  }
  async function deleteValue(valueId) {
    if (!valuesModal) return;
    await adminDeleteAttributeValue(valuesModal.id, valueId);
    const updated = await adminListAttributeGroups();
    setAttributeGroups(updated);
    setValuesModal(updated.find(g => g.id === valuesModal.id) || null);
  }

  return (
    <div>
      <h2 style={{ fontSize: '1.4rem', marginBottom: 16 }}>Catégories & marques</h2>
      <p style={{ color: 'var(--muted)', fontSize: '0.85rem', marginBottom: 20 }}>
        Ces catégories et marques sont utilisées comme filtres dans la boutique client et se
        mettent à jour immédiatement.
      </p>

      <div className="two-col" style={{ gridTemplateColumns: '1fr 1fr', alignItems: 'start' }}>
        <div>
          <div className="admin-topbar" style={{ marginBottom: 12 }}>
            <h3 style={{ fontSize: '1.05rem' }}>Catégories</h3>
            <button className="btn btn-primary" onClick={() => openCat(null)}>+ Ajouter</button>
          </div>
          <div className="table-scroll"><table className="admin-table">
            <thead><tr><th>FR</th><th>EN</th><th></th></tr></thead>
            <tbody>
              {categories.map(c => (
                <tr key={c.id}>
                  <td>{c.nameFr}</td>
                  <td>{c.nameEn}</td>
                  <td style={{ display: 'flex', gap: 6 }}>
                    <button className="btn btn-ghost" style={{ padding: '4px 10px', fontSize: '0.74rem' }} onClick={() => openCat(c)}>Modifier</button>
                    <button className="btn btn-danger" style={{ padding: '4px 10px', fontSize: '0.74rem' }} onClick={() => deleteCat(c.id)}>Suppr.</button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table></div>
        </div>

        <div>
          <div className="admin-topbar" style={{ marginBottom: 12 }}>
            <h3 style={{ fontSize: '1.05rem' }}>Marques</h3>
            <button className="btn btn-primary" onClick={() => openBrand(null)}>+ Ajouter</button>
          </div>
          <div className="table-scroll"><table className="admin-table">
            <thead><tr><th>Nom</th><th></th></tr></thead>
            <tbody>
              {brands.map(b => (
                <tr key={b.id}>
                  <td>{b.name}</td>
                  <td style={{ display: 'flex', gap: 6 }}>
                    <button className="btn btn-ghost" style={{ padding: '4px 10px', fontSize: '0.74rem' }} onClick={() => openBrand(b)}>Modifier</button>
                    <button className="btn btn-danger" style={{ padding: '4px 10px', fontSize: '0.74rem' }} onClick={() => deleteBrand(b.id)}>Suppr.</button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table></div>
        </div>
      </div>

      <div style={{ marginTop: 32 }}>
        <div className="admin-topbar" style={{ marginBottom: 6 }}>
          <h3 style={{ fontSize: '1.05rem' }}>Groupes de classification (type de peau, âge...)</h3>
          <button className="btn btn-primary" onClick={() => openGroup(null)}>+ Nouveau groupe</button>
        </div>
        <p style={{ color: 'var(--muted)', fontSize: '0.82rem', marginBottom: 14 }}>
          Créez de nouvelles dimensions de classification (par ex. « Type de peau », « Tranche d'âge »)
          pour affiner les filtres produits. Chaque groupe peut ensuite avoir ses propres valeurs.
        </p>
        <div className="insight-grid" style={{ gridTemplateColumns: 'repeat(auto-fill, minmax(260px, 1fr))' }}>
          {attributeGroups.map(g => (
            <div key={g.id} className="insight-card">
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 10 }}>
                <h4 style={{ marginBottom: 0 }}>{g.nameFr} <span style={{ textTransform: 'none', color: 'var(--muted)', fontWeight: 400 }}>({g.nameEn})</span></h4>
              </div>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6, marginBottom: 12, minHeight: 26 }}>
                {g.values.length === 0 && <span style={{ color: 'var(--muted)', fontSize: '0.78rem' }}>Aucune valeur pour l'instant</span>}
                {g.values.map(v => <span key={v.id} className="chip" style={{ cursor: 'default', padding: '5px 12px', fontSize: '0.74rem' }}>{v.nameFr}</span>)}
              </div>
              <div style={{ display: 'flex', gap: 6 }}>
                <button className="btn btn-ghost" style={{ padding: '4px 10px', fontSize: '0.74rem' }} onClick={() => openValues(g)}>Gérer les valeurs</button>
                <button className="btn btn-ghost" style={{ padding: '4px 10px', fontSize: '0.74rem' }} onClick={() => openGroup(g)}>Modifier</button>
                <button className="btn btn-danger" style={{ padding: '4px 10px', fontSize: '0.74rem' }} onClick={() => deleteGroup(g.id)}>Suppr.</button>
              </div>
            </div>
          ))}
        </div>
      </div>

      {catModal && (
        <Modal title={catForm.id ? 'Modifier la catégorie' : 'Nouvelle catégorie'} onClose={() => setCatModal(null)} width={420}>
          <form onSubmit={saveCat}>
            <div className="form-row">
              <label>Nom (FR)</label>
              <input required value={catForm.nameFr} onChange={e => setCatForm(f => ({ ...f, nameFr: e.target.value }))} />
            </div>
            <div className="form-row">
              <label>Nom (EN)</label>
              <input required value={catForm.nameEn} onChange={e => setCatForm(f => ({ ...f, nameEn: e.target.value }))} />
            </div>
            <button className="btn btn-primary" type="submit" style={{ width: '100%', justifyContent: 'center' }}>Enregistrer</button>
          </form>
        </Modal>
      )}

      {brandModal && (
        <Modal title={brandForm.id ? 'Modifier la marque' : 'Nouvelle marque'} onClose={() => setBrandModal(null)} width={380}>
          <form onSubmit={saveBrand}>
            <div className="form-row">
              <label>Nom de la marque</label>
              <input required placeholder="ex : Nivea, Dove, Dunia Original..." value={brandForm.name} onChange={e => setBrandForm(f => ({ ...f, name: e.target.value }))} />
            </div>
            <button className="btn btn-primary" type="submit" style={{ width: '100%', justifyContent: 'center' }}>Enregistrer</button>
          </form>
        </Modal>
      )}

      {groupModal && (
        <Modal title={groupForm.id ? 'Modifier le groupe' : 'Nouveau groupe de classification'} onClose={() => setGroupModal(null)} width={420}>
          <form onSubmit={saveGroup}>
            <div className="form-row">
              <label>Nom (FR)</label>
              <input required placeholder="ex : Type de peau, Tranche d'âge..." value={groupForm.nameFr} onChange={e => setGroupForm(f => ({ ...f, nameFr: e.target.value }))} />
            </div>
            <div className="form-row">
              <label>Nom (EN)</label>
              <input required placeholder="e.g. Skin type, Age group..." value={groupForm.nameEn} onChange={e => setGroupForm(f => ({ ...f, nameEn: e.target.value }))} />
            </div>
            <button className="btn btn-primary" type="submit" style={{ width: '100%', justifyContent: 'center' }}>Enregistrer</button>
          </form>
        </Modal>
      )}

      {valuesModal && (
        <Modal title={`Valeurs — ${valuesModal.nameFr}`} onClose={() => setValuesModal(null)} width={460}>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 8, marginBottom: 18 }}>
            {valuesModal.values.length === 0 && <p style={{ color: 'var(--muted)', fontSize: '0.85rem' }}>Aucune valeur pour l'instant.</p>}
            {valuesModal.values.map(v => (
              <div key={v.id} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '8px 12px', background: 'var(--panel)', borderRadius: 10 }}>
                <span style={{ fontSize: '0.86rem' }}>{v.nameFr} <span style={{ color: 'var(--muted)' }}>({v.nameEn})</span></span>
                <button className="btn btn-danger" style={{ padding: '3px 10px', fontSize: '0.7rem' }} onClick={() => deleteValue(v.id)}>Suppr.</button>
              </div>
            ))}
          </div>
          <form onSubmit={addValue} style={{ borderTop: '1px dashed var(--line)', paddingTop: 14 }}>
            <div className="form-row">
              <label>Nouvelle valeur (FR)</label>
              <input required value={valueForm.nameFr} onChange={e => setValueForm(f => ({ ...f, nameFr: e.target.value }))} />
            </div>
            <div className="form-row">
              <label>Nouvelle valeur (EN)</label>
              <input required value={valueForm.nameEn} onChange={e => setValueForm(f => ({ ...f, nameEn: e.target.value }))} />
            </div>
            <button className="btn btn-primary" type="submit" style={{ width: '100%', justifyContent: 'center' }}>+ Ajouter la valeur</button>
          </form>
        </Modal>
      )}
    </div>
  );
}
