import { mockDelay, mockFail } from './api';
import { products, getProductById, getSimilarProducts } from '../data/products';

export async function listProducts({ category, brand, search, sort } = {}) {
  let result = [...products];
  if (category && category !== 'all') result = result.filter(p => p.cat === category);
  if (brand && brand !== 'all') result = result.filter(p => p.brand === brand);
  if (search) {
    const q = search.toLowerCase();
    result = result.filter(p =>
      p.nameFr.toLowerCase().includes(q) || p.nameEn.toLowerCase().includes(q)
    );
  }
  if (sort === 'price_asc') result.sort((a, b) => a.price - b.price);
  if (sort === 'price_desc') result.sort((a, b) => b.price - a.price);
  return mockDelay(result);
}

export async function getProduct(id) {
  const product = getProductById(id);
  if (!product) return mockFail('Produit introuvable');
  return mockDelay(product);
}

export async function listSimilar(product) {
  return mockDelay(getSimilarProducts(product));
}

// Categories & brands are managed from the admin back-office (Catégories & marques); the
// client shop reads the same in-memory store so new entries appear immediately as filters.
export async function listCategories() {
  const { sessionCategories } = await import('./adminService');
  return mockDelay(sessionCategories);
}

export async function listBrands() {
  const { sessionBrands } = await import('./adminService');
  return mockDelay(sessionBrands);
}

export async function listBundles() {
  const { sessionBundles } = await import('./adminService');
  return mockDelay(sessionBundles);
}
