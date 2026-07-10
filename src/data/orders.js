// Mock order history, seeded per user email, plus a shared tracking timeline template.
export const trackingStepsTemplate = [
  { key: 'confirmed', labelFr: 'Commande confirmée', labelEn: 'Order confirmed' },
  { key: 'preparing', labelFr: 'Préparation en cours', labelEn: 'Preparing order' },
  { key: 'shipped', labelFr: 'Expédiée', labelEn: 'Shipped' },
  { key: 'out_for_delivery', labelFr: 'En livraison', labelEn: 'Out for delivery' },
  { key: 'delivered', labelFr: 'Livrée', labelEn: 'Delivered' },
];

export const mockOrders = [
  {
    id: 'DP-10245', date: '2026-07-01', status: 'shipping', total: 1890,
    items: [{ productId: 'p9', qty: 1 }],
    currentStepIndex: 3,
    address: { firstName: 'Sarah', lastName: 'Benali', phone: '0555 12 34 56', wilaya: 'Constantine', address: 'Cité Boussouf' },
  },
  {
    id: 'DP-10198', date: '2026-06-20', status: 'delivered', total: 2870,
    items: [{ productId: 'p1', qty: 1 }, { productId: 'p6', qty: 2 }],
    currentStepIndex: 4,
    address: { firstName: 'Sarah', lastName: 'Benali', phone: '0555 12 34 56', wilaya: 'Constantine', address: 'Cité Boussouf' },
  },
  {
    id: 'DP-10122', date: '2026-06-02', status: 'delivered', total: 1450,
    items: [{ productId: 'p4', qty: 1 }],
    currentStepIndex: 4,
    address: { firstName: 'Sarah', lastName: 'Benali', phone: '0555 12 34 56', wilaya: 'Alger', address: 'Rue Didouche Mourad' },
  },
];

// For the admin back-office order list (broader, across customers).
export const adminOrders = [
  { id: 'DP-10245', customer: 'Sarah Benali', date: '2026-07-01', status: 'shipping', total: 1890, payment: 'cod', items: [{ productId: 'p9', qty: 1 }] },
  { id: 'DP-10244', customer: 'Yacine Meziane', date: '2026-07-01', status: 'pending', total: 3200, payment: 'cod', items: [{ productId: 'p9', qty: 1 }, { productId: 'p1', qty: 1 }, { productId: 'p6', qty: 1 }] },
  { id: 'DP-10243', customer: 'Amina Kaci', date: '2026-06-30', status: 'processing', total: 980, payment: 'cod', items: [{ productId: 'p6', qty: 1 }] },
  { id: 'DP-10198', customer: 'Sarah Benali', date: '2026-06-20', status: 'delivered', total: 2870, payment: 'cod', items: [{ productId: 'p1', qty: 1 }, { productId: 'p6', qty: 2 }] },
  { id: 'DP-10122', customer: 'Riad Haddad', date: '2026-06-02', status: 'delivered', total: 1450, payment: 'cod', items: [{ productId: 'p4', qty: 1 }] },
  { id: 'DP-10099', customer: 'Nadia Cherif', date: '2026-05-28', status: 'cancelled', total: 1690, payment: 'cod', items: [{ productId: 'p3', qty: 1 }] },
];
