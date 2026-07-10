// Mock customer + staff accounts. In dev, any password works for these seeded emails,
// or register a new account which is kept in memory for the session.
export const mockCustomer = {
  id: 'u1', name: 'Sarah Benali', email: 'sarah@example.com',
  loyaltyPoints: 3450, tier: 'Privilège',
};

export const staffUsers = [
  { id: 's1', name: 'Karim Boudiaf', email: 'admin@dunia.dz', role: 'Admin général' },
  { id: 's2', name: 'Leila Amrani', email: 'stock@dunia.dz', role: 'Responsable de stock' },
  { id: 's3', name: 'Farid Zemmouri', email: 'commandes@dunia.dz', role: 'Gestionnaire commandes' },
  { id: 's4', name: 'Nassim Belaid', email: 'compta@dunia.dz', role: 'Comptabilité' },
  { id: 's5', name: 'Yasmine Touati', email: 'avis@dunia.dz', role: 'Responsable des avis' },
];

export const rolePermissions = {
  'Admin général': ['dashboard', 'products', 'stock', 'categories', 'bundles', 'orders', 'documents', 'loyalty', 'users', 'stats', 'settings', 'reviews', 'audit'],
  'Responsable de stock': ['dashboard', 'products', 'stock', 'categories', 'bundles'],
  'Gestionnaire commandes': ['dashboard', 'orders', 'documents'],
  'Comptabilité': ['dashboard', 'documents', 'stats'],
  'Responsable des avis': ['dashboard', 'reviews'],
  'Marketing': ['dashboard', 'bundles', 'loyalty'],
};
