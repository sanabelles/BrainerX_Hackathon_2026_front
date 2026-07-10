// Site-wide reviews. status: 'pending' | 'approved' | 'deleted'
// productId is optional — a review can be general (about Dunia) or tied to a product.
export const initialReviews = [
  { id: 'r1', author: 'Sarah B.', rating: 5, productId: 'p9', comment: "Livraison rapide et le sérum est excellent, ma peau est beaucoup plus hydratée.", date: '2026-06-22', status: 'approved' },
  { id: 'r2', author: 'Yacine M.', rating: 4, productId: null, comment: "Très bon site, le suivi de commande en temps réel est vraiment pratique.", date: '2026-06-18', status: 'approved' },
  { id: 'r3', author: 'Amina K.', rating: 5, productId: 'p1', comment: "Ma crème de jour préférée, je recommande à 100%.", date: '2026-06-10', status: 'approved' },
  { id: 'r4', author: 'Riad H.', rating: 3, productId: 'p4', comment: "Bon produit mais le flacon est un peu petit pour le prix.", date: '2026-05-30', status: 'pending' },
  { id: 'r5', author: 'Nadia C.', rating: 5, productId: null, comment: "Programme fidélité au top, j'ai déjà atteint le palier Privilège !", date: '2026-05-20', status: 'approved' },
];
