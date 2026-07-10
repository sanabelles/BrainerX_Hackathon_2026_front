import { useEffect, useState } from 'react';
import { adminListStaff, adminSaveStaff, adminDeleteStaff } from '../../services/adminService';
import { rolePermissions } from '../../data/users';
import Modal from '../../components/Modal';

const ROLES = Object.keys(rolePermissions);
const emptyForm = { name: '', email: '', role: ROLES[0] };

export default function AdminUsers() {
  const [staff, setStaff] = useState([]);
  const [modalOpen, setModalOpen] = useState(false);
  const [form, setForm] = useState(emptyForm);
  const [saving, setSaving] = useState(false);

  function refresh() { adminListStaff().then(setStaff); }
  useEffect(refresh, []);

  function openAdd() { setForm(emptyForm); setModalOpen(true); }
  function openEdit(s) { setForm(s); setModalOpen(true); }

  async function handleSave(e) {
    e.preventDefault();
    setSaving(true);
    try {
      await adminSaveStaff(form);
      setModalOpen(false);
      refresh();
    } finally {
      setSaving(false);
    }
  }

  async function handleDelete(id) {
    if (!confirm('Retirer ce membre du staff ?')) return;
    await adminDeleteStaff(id);
    refresh();
  }

  return (
    <div>
      <div className="admin-topbar" style={{ marginBottom: 12 }}>
        <h2 style={{ fontSize: '1.4rem' }}>Utilisateurs & rôles</h2>
        <button className="btn btn-primary" onClick={openAdd}>+ Inviter un membre</button>
      </div>
      <div className="table-scroll"><table className="admin-table">
        <thead><tr><th>Nom</th><th>Email</th><th>Rôle</th><th></th></tr></thead>
        <tbody>
          {staff.map(s => (
            <tr key={s.id}>
              <td>{s.name}</td>
              <td>{s.email}</td>
              <td><span className="badge-role">{s.role}</span></td>
              <td style={{ display: 'flex', gap: 6 }}>
                <button className="btn btn-ghost" style={{ padding: '4px 12px', fontSize: '0.76rem' }} onClick={() => openEdit(s)}>Modifier</button>
                <button className="btn btn-danger" style={{ padding: '4px 12px', fontSize: '0.76rem' }} onClick={() => handleDelete(s.id)}>Retirer</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table></div>

      {modalOpen && (
        <Modal title={form.id ? 'Modifier le membre' : 'Inviter un membre du staff'} onClose={() => setModalOpen(false)} width={460}>
          <form onSubmit={handleSave}>
            <div className="form-row">
              <label>Nom complet</label>
              <input required value={form.name} onChange={e => setForm(f => ({ ...f, name: e.target.value }))} />
            </div>
            <div className="form-row">
              <label>Email</label>
              <input required type="email" value={form.email} onChange={e => setForm(f => ({ ...f, email: e.target.value }))} />
            </div>
            <div className="form-row">
              <label>Rôle</label>
              <select value={form.role} onChange={e => setForm(f => ({ ...f, role: e.target.value }))}>
                {ROLES.map(r => <option key={r} value={r}>{r}</option>)}
              </select>
              {form.role === 'Admin général' && (
                <p style={{ fontSize: '0.76rem', color: 'var(--muted)', marginTop: 6 }}>
                  Ce rôle a un accès complet au back-office, y compris la gestion des autres administrateurs.
                </p>
              )}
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
