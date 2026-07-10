import { mockDelay } from './api';
import { products as seedProducts } from '../data/products';
import { adminOrders } from '../data/orders';
import { staffUsers as seedStaff } from '../data/users';
import { bundles as seedBundles } from '../data/bundles';
import { categories as seedCategories } from '../data/categories';
import { brands as seedBrands } from '../data/brands';
import { attributeGroups as seedAttributeGroups } from '../data/attributeGroups';
import { auditLogSeed } from '../data/auditLog';
import { getProductById } from '../data/products';

let productSeq = seedProducts.length + 1;
let staffSeq = seedStaff.length + 1;
let bundleSeq = seedBundles.length + 1;
let categorySeq = seedCategories.length + 1;
let brandSeq = seedBrands.length + 1;
let attrGroupSeq = seedAttributeGroups.length + 1;
let attrValueSeq = 1;
let auditSeq = auditLogSeed.length + 1;

const sessionProducts = seedProducts.map(p => ({ images: [], ...p }));
const sessionOrders = [...adminOrders];
const sessionStaff = [...seedStaff];
export const sessionBundles = [...seedBundles];
export const sessionCategories = [...seedCategories];
export const sessionBrands = [...seedBrands];
export const sessionAttributeGroups = seedAttributeGroups.map(g => ({ ...g, values: [...g.values] }));
const sessionAuditLog = [...auditLogSeed];

// ---------------- Audit log ----------------
// The currently logged-in staff member is tracked here (set by AdminAuthContext on
// login/logout) so every mutating action below can be attributed automatically,
// without every page having to thread the actor through each call.
let currentActor = null;
export function setAuditActor(staff) {
  currentActor = staff;
}

function recordAudit(action, targetType, targetLabel, details = '') {
  sessionAuditLog.unshift({
    id: `a${auditSeq++}`,
    at: new Date().toISOString(),
    actorName: currentActor?.name || 'Système',
    actorRole: currentActor?.role || '—',
    action, // 'create' | 'update' | 'delete'
    targetType,
    targetLabel,
    details,
  });
}

// Only the general admin role is granted the 'audit' permission (see rolePermissions
// in data/users.js), so this is additionally guarded at the route/nav level too.
export async function adminListAuditLog() {
  return mockDelay([...sessionAuditLog].sort((a, b) => new Date(b.at) - new Date(a.at)));
}

// ---------------- Dashboard ----------------
export async function getDashboardStats() {
  const pendingOrders = sessionOrders.filter(o => o.status === 'pending').length;
  const lowStock = sessionProducts.filter(p => p.stock < 20).length;
  const revenue = sessionOrders.reduce((sum, o) => sum + o.total, 0);
  const byStatus = sessionOrders.reduce((acc, o) => { acc[o.status] = (acc[o.status] || 0) + 1; return acc; }, {});
  // Last 7 "days" of mock revenue for the trend curve.
  const revenueTrend = [1200, 2100, 1800, 2600, 3100, 2400, revenue % 4000 || 1900];
  return mockDelay({
    revenue, pendingOrders, lowStock,
    totalOrders: sessionOrders.length,
    totalProducts: sessionProducts.length,
    byStatus,
    revenueTrend,
    topProducts: [...sessionProducts].sort((a, b) => a.stock - b.stock).slice(0, 5),
  });
}

// ---------------- Products ----------------
export async function adminListProducts() {
  return mockDelay(sessionProducts);
}

export async function adminUpdateStock(productId, newStock) {
  const p = sessionProducts.find(p => p.id === productId);
  if (p) {
    const oldStock = p.stock;
    p.stock = newStock;
    // A manual stock adjustment counts as a restock/movement event for velocity tracking.
    p.lastRestockedAt = new Date().toISOString();
    if (newStock > oldStock) p.restockCount90d = (p.restockCount90d || 0) + 1;
    recordAudit('update', 'Stock', p.nameFr, `Stock ajusté : ${oldStock} → ${newStock}`);
  }
  return mockDelay(p, 300);
}

export async function adminSaveProduct(product) {
  if (product.id) {
    const idx = sessionProducts.findIndex(p => p.id === product.id);
    if (idx >= 0) {
      sessionProducts[idx] = { ...sessionProducts[idx], ...product };
      recordAudit('update', 'Produit', sessionProducts[idx].nameFr, 'Fiche produit modifiée');
    }
    return mockDelay(sessionProducts[idx], 400);
  }
  const now = new Date().toISOString();
  const newProduct = { addedAt: now, lastRestockedAt: now, restockCount90d: 0, ...product, id: `p${productSeq++}` };
  sessionProducts.unshift(newProduct);
  recordAudit('create', 'Produit', newProduct.nameFr, 'Nouveau produit créé');
  return mockDelay(newProduct, 400);
}

export async function adminDeleteProduct(productId) {
  const idx = sessionProducts.findIndex(p => p.id === productId);
  if (idx >= 0) {
    const [removed] = sessionProducts.splice(idx, 1);
    recordAudit('delete', 'Produit', removed.nameFr, 'Produit supprimé');
  }
  return mockDelay({ deleted: true }, 300);
}

// ---------------- Bundles (promotional packs) ----------------
export async function adminListBundles() {
  return mockDelay(sessionBundles);
}

export async function adminSaveBundle({ id, nameFr, nameEn, productIds, discountPercent }) {
  const originalPrice = productIds.reduce((sum, pid) => sum + (getProductById(pid)?.price || 0), 0);
  const price = Math.round(originalPrice * (1 - discountPercent / 100));
  if (id) {
    const idx = sessionBundles.findIndex(b => b.id === id);
    if (idx >= 0) {
      sessionBundles[idx] = { id, nameFr, nameEn, productIds, price, originalPrice };
      recordAudit('update', 'Pack promotionnel', nameFr, 'Pack modifié');
    }
    return mockDelay(sessionBundles[idx], 400);
  }
  const newBundle = { id: `b${bundleSeq++}`, nameFr, nameEn, productIds, price, originalPrice };
  sessionBundles.unshift(newBundle);
  recordAudit('create', 'Pack promotionnel', nameFr, 'Nouveau pack créé');
  return mockDelay(newBundle, 400);
}

export async function adminDeleteBundle(id) {
  const idx = sessionBundles.findIndex(b => b.id === id);
  if (idx >= 0) {
    const [removed] = sessionBundles.splice(idx, 1);
    recordAudit('delete', 'Pack promotionnel', removed.nameFr, 'Pack supprimé');
  }
  return mockDelay({ deleted: true }, 300);
}

// ---------------- Orders ----------------
export async function adminListOrders() {
  return mockDelay(sessionOrders);
}

export async function adminUpdateOrderStatus(orderId, status) {
  const o = sessionOrders.find(o => o.id === orderId);
  if (o) {
    const oldStatus = o.status;
    o.status = status;
    recordAudit('update', 'Commande', o.id, `Statut changé : ${oldStatus} → ${status}`);
  }
  return mockDelay(o, 300);
}

// ---------------- Staff / roles ----------------
export async function adminListStaff() {
  return mockDelay(sessionStaff);
}

export async function adminSaveStaff({ id, name, email, role }) {
  if (id) {
    const idx = sessionStaff.findIndex(s => s.id === id);
    if (idx >= 0) {
      sessionStaff[idx] = { id, name, email, role };
      recordAudit('update', 'Utilisateur', name, `Rôle : ${role}`);
    }
    return mockDelay(sessionStaff[idx], 400);
  }
  const newStaff = { id: `s${staffSeq++}`, name, email, role };
  sessionStaff.push(newStaff);
  recordAudit('create', 'Utilisateur', name, `Compte créé avec le rôle ${role}`);
  return mockDelay(newStaff, 400);
}

export async function adminDeleteStaff(id) {
  const idx = sessionStaff.findIndex(s => s.id === id);
  if (idx >= 0) {
    const [removed] = sessionStaff.splice(idx, 1);
    recordAudit('delete', 'Utilisateur', removed.name, 'Retiré du staff');
  }
  return mockDelay({ deleted: true }, 300);
}

// ---------------- Categories ----------------
export async function adminListCategories() {
  return mockDelay(sessionCategories);
}

export async function adminSaveCategory({ id, nameFr, nameEn }) {
  if (id) {
    const idx = sessionCategories.findIndex(c => c.id === id);
    if (idx >= 0) {
      sessionCategories[idx] = { ...sessionCategories[idx], nameFr, nameEn };
      recordAudit('update', 'Catégorie', nameFr, 'Catégorie modifiée');
    }
    return mockDelay(sessionCategories[idx], 300);
  }
  const slug = nameFr.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/[^a-z0-9]+/g, '-').slice(0, 20) || `cat${categorySeq}`;
  const newCat = { id: `${slug}-${categorySeq++}`, nameFr, nameEn };
  sessionCategories.push(newCat);
  recordAudit('create', 'Catégorie', nameFr, 'Nouvelle catégorie créée');
  return mockDelay(newCat, 300);
}

export async function adminDeleteCategory(id) {
  const idx = sessionCategories.findIndex(c => c.id === id);
  if (idx >= 0) {
    const [removed] = sessionCategories.splice(idx, 1);
    recordAudit('delete', 'Catégorie', removed.nameFr, 'Catégorie supprimée');
  }
  return mockDelay({ deleted: true }, 300);
}

// ---------------- Brands ----------------
export async function adminListBrands() {
  return mockDelay(sessionBrands);
}

export async function adminSaveBrand({ id, name }) {
  if (id) {
    const idx = sessionBrands.findIndex(b => b.id === id);
    if (idx >= 0) {
      sessionBrands[idx] = { id, name };
      recordAudit('update', 'Marque', name, 'Marque modifiée');
    }
    return mockDelay(sessionBrands[idx], 300);
  }
  const newBrand = { id: `br${brandSeq++}`, name };
  sessionBrands.push(newBrand);
  recordAudit('create', 'Marque', name, 'Nouvelle marque créée');
  return mockDelay(newBrand, 300);
}

export async function adminDeleteBrand(id) {
  const idx = sessionBrands.findIndex(b => b.id === id);
  if (idx >= 0) {
    const [removed] = sessionBrands.splice(idx, 1);
    recordAudit('delete', 'Marque', removed.name, 'Marque supprimée');
  }
  return mockDelay({ deleted: true }, 300);
}

// ---------------- Attribute groups (Skin type, Age group, and any new
// classification dimension a responsible admin wants to add) ----------------
export async function adminListAttributeGroups() {
  return mockDelay(sessionAttributeGroups);
}

export async function adminSaveAttributeGroup({ id, nameFr, nameEn }) {
  if (id) {
    const idx = sessionAttributeGroups.findIndex(g => g.id === id);
    if (idx >= 0) {
      sessionAttributeGroups[idx] = { ...sessionAttributeGroups[idx], nameFr, nameEn };
      recordAudit('update', "Groupe d'attributs", nameFr, 'Groupe modifié');
    }
    return mockDelay(sessionAttributeGroups[idx], 300);
  }
  const slug = nameFr.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/[^a-z0-9]+/g, '-').slice(0, 24) || `groupe${attrGroupSeq}`;
  const newGroup = { id: `${slug}-${attrGroupSeq++}`, nameFr, nameEn, values: [] };
  sessionAttributeGroups.push(newGroup);
  recordAudit('create', "Groupe d'attributs", nameFr, 'Nouveau groupe de classification créé (ex: type de peau, âge...)');
  return mockDelay(newGroup, 300);
}

export async function adminDeleteAttributeGroup(id) {
  const idx = sessionAttributeGroups.findIndex(g => g.id === id);
  if (idx >= 0) {
    const [removed] = sessionAttributeGroups.splice(idx, 1);
    recordAudit('delete', "Groupe d'attributs", removed.nameFr, 'Groupe supprimé');
  }
  return mockDelay({ deleted: true }, 300);
}

export async function adminSaveAttributeValue(groupId, { id, nameFr, nameEn }) {
  const group = sessionAttributeGroups.find(g => g.id === groupId);
  if (!group) return mockDelay(null, 200);
  if (id) {
    const idx = group.values.findIndex(v => v.id === id);
    if (idx >= 0) group.values[idx] = { ...group.values[idx], nameFr, nameEn };
    recordAudit('update', "Valeur d'attribut", `${group.nameFr} — ${nameFr}`, 'Valeur modifiée');
    return mockDelay(group.values[idx], 250);
  }
  const valueSlug = nameFr.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/[^a-z0-9]+/g, '-').slice(0, 24) || `val${attrValueSeq}`;
  const newValue = { id: `${valueSlug}-${attrValueSeq++}`, nameFr, nameEn };
  group.values.push(newValue);
  recordAudit('create', "Valeur d'attribut", `${group.nameFr} — ${nameFr}`, 'Nouvelle valeur ajoutée');
  return mockDelay(newValue, 250);
}

export async function adminDeleteAttributeValue(groupId, valueId) {
  const group = sessionAttributeGroups.find(g => g.id === groupId);
  if (group) {
    const idx = group.values.findIndex(v => v.id === valueId);
    if (idx >= 0) {
      const [removed] = group.values.splice(idx, 1);
      recordAudit('delete', "Valeur d'attribut", `${group.nameFr} — ${removed.nameFr}`, 'Valeur supprimée');
    }
  }
  return mockDelay({ deleted: true }, 250);
}
