// Seed audit log entries, shown only to the "Admin général" role in the back-office.
// Each entry records who did what, on which record, and when.
export const auditLogSeed = [
  { id: 'a1', at: '2026-07-08T09:12:00', actorName: 'Karim Boudiaf', actorRole: 'Admin général', action: 'update', targetType: 'Produit', targetLabel: 'Sérum Vitamine C', details: 'Prix modifié : 1950 DA → 2100 DA' },
  { id: 'a2', at: '2026-07-08T10:41:00', actorName: 'Leila Amrani', actorRole: 'Responsable de stock', action: 'update', targetType: 'Stock', targetLabel: 'Collagène Marin', details: 'Stock ajusté : 8 → 15' },
  { id: 'a3', at: '2026-07-07T15:03:00', actorName: 'Leila Amrani', actorRole: 'Responsable de stock', action: 'create', targetType: 'Groupe d\'attributs', targetLabel: 'Tranche d\'âge', details: "Nouveau groupe de classification créé" },
  { id: 'a4', at: '2026-07-06T11:20:00', actorName: 'Farid Zemmouri', actorRole: 'Gestionnaire commandes', action: 'update', targetType: 'Commande', targetLabel: 'DP-10244', details: 'Statut changé : en attente → en préparation' },
  { id: 'a5', at: '2026-07-05T08:55:00', actorName: 'Karim Boudiaf', actorRole: 'Admin général', action: 'create', targetType: 'Utilisateur', targetLabel: 'Yasmine Touati', details: "Compte créé avec le rôle Responsable des avis" },
  { id: 'a6', at: '2026-07-04T17:30:00', actorName: 'Yasmine Touati', actorRole: 'Responsable des avis', action: 'delete', targetType: 'Avis', targetLabel: 'Avis #212 (spam)', details: 'Avis supprimé pour non-conformité' },
];
