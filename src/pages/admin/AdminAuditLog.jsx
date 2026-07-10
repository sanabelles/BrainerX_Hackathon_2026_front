import { useEffect, useState } from 'react';
import { Navigate } from 'react-router-dom';
import { adminListAuditLog } from '../../services/adminService';
import { useAdminAuth } from '../../context/AdminAuthContext';

const ACTION_LABELS = {
  create: { fr: 'Création', color: 'var(--success)' },
  update: { fr: 'Modification', color: '#1D5FA6' },
  delete: { fr: 'Suppression', color: 'var(--danger)' },
};

function formatDate(iso) {
  const d = new Date(iso);
  return d.toLocaleString('fr-FR', { day: '2-digit', month: 'short', year: 'numeric', hour: '2-digit', minute: '2-digit' });
}

export default function AdminAuditLog() {
  const { can } = useAdminAuth();
  const [log, setLog] = useState([]);
  const [actionFilter, setActionFilter] = useState('all');
  const [query, setQuery] = useState('');

  useEffect(() => { adminListAuditLog().then(setLog); }, []);

  if (!can('audit')) return <Navigate to="/admin" replace />;

  const filtered = log.filter(entry => {
    if (actionFilter !== 'all' && entry.action !== actionFilter) return false;
    if (query) {
      const q = query.toLowerCase();
      const haystack = `${entry.actorName} ${entry.actorRole} ${entry.targetType} ${entry.targetLabel} ${entry.details}`.toLowerCase();
      if (!haystack.includes(q)) return false;
    }
    return true;
  });

  return (
    <div>
      <div className="admin-topbar" style={{ marginBottom: 12 }}>
        <h2 style={{ fontSize: '1.4rem' }}>Journal d'audit</h2>
      </div>
      <p style={{ color: 'var(--muted)', fontSize: '0.85rem', marginBottom: 20 }}>
        Historique de toutes les actions effectuées par les administrateurs et le personnel.
        Cette page n'est visible que par le rôle « Admin général ».
      </p>

      <div className="admin-topbar" style={{ marginBottom: 16, gap: 12 }}>
        <input
          placeholder="Rechercher (nom, rôle, élément...)"
          value={query}
          onChange={e => setQuery(e.target.value)}
          style={{ flex: 1, minWidth: 200, border: '1px solid var(--line)', borderRadius: 10, padding: '9px 14px', fontSize: '0.85rem' }}
        />
        <select
          value={actionFilter}
          onChange={e => setActionFilter(e.target.value)}
          style={{ border: '1px solid var(--line)', borderRadius: 10, padding: '9px 14px', fontSize: '0.85rem' }}
        >
          <option value="all">Toutes les actions</option>
          <option value="create">Créations</option>
          <option value="update">Modifications</option>
          <option value="delete">Suppressions</option>
        </select>
      </div>

      <div className="table-scroll">
        <table className="admin-table">
          <thead>
            <tr><th>Date</th><th>Auteur</th><th>Rôle</th><th>Action</th><th>Élément</th><th>Détails</th></tr>
          </thead>
          <tbody>
            {filtered.map(entry => (
              <tr key={entry.id} className="audit-row">
                <td className="audit-time">{formatDate(entry.at)}</td>
                <td className="audit-actor">{entry.actorName}</td>
                <td><span className="badge-role">{entry.actorRole}</span></td>
                <td style={{ color: ACTION_LABELS[entry.action]?.color, fontWeight: 700 }}>
                  {ACTION_LABELS[entry.action]?.fr || entry.action}
                </td>
                <td>{entry.targetType} — {entry.targetLabel}</td>
                <td style={{ color: 'var(--muted)', whiteSpace: 'normal' }}>{entry.details}</td>
              </tr>
            ))}
            {filtered.length === 0 && (
              <tr><td colSpan={6} style={{ textAlign: 'center', color: 'var(--muted)', padding: 24 }}>Aucune entrée trouvée.</td></tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
