// Computes a stock-velocity insight for a product, so admins can see at a glance
// whether an item has been sitting in stock for a long time without moving
// ("slow mover" / dormant stock) or whether it keeps needing restocking because
// it sells out quickly ("fast mover" / high-demand item).
//
// This uses simple mock signals (last restock date, how many times it was
// restocked in the last 90 days) — in a real backend this would come from
// actual sales/inventory movement history.

const DAY_MS = 24 * 60 * 60 * 1000;

export function daysBetween(fromISO, toDate = new Date()) {
  if (!fromISO) return 0;
  const from = new Date(fromISO);
  return Math.floor((toDate.getTime() - from.getTime()) / DAY_MS);
}

// Thresholds
const SLOW_DAYS_THRESHOLD = 60; // no restock/movement in 60+ days
const SLOW_MIN_STOCK = 10; // and still meaningful stock sitting around
const FAST_RESTOCK_THRESHOLD = 3; // restocked 3+ times in the last 90 days

export function getStockInsight(product, today = new Date()) {
  const lastMovement = product.lastRestockedAt || product.addedAt;
  const daysSinceMovement = daysBetween(lastMovement, today);
  const restockCount90d = product.restockCount90d || 0;

  const isFastMover = restockCount90d >= FAST_RESTOCK_THRESHOLD;
  const isSlowMover = !isFastMover && daysSinceMovement >= SLOW_DAYS_THRESHOLD && product.stock >= SLOW_MIN_STOCK;

  if (isFastMover) {
    return {
      type: 'fast',
      labelFr: 'Écoulement rapide',
      labelEn: 'Fast-moving',
      detailFr: `Réapprovisionné ${restockCount90d} fois ces 90 derniers jours`,
      detailEn: `Restocked ${restockCount90d} times in the last 90 days`,
      daysSinceMovement,
      restockCount90d,
    };
  }
  if (isSlowMover) {
    return {
      type: 'slow',
      labelFr: 'Stock dormant',
      labelEn: 'Slow-moving',
      detailFr: `Aucun mouvement depuis ${daysSinceMovement} jours`,
      detailEn: `No movement for ${daysSinceMovement} days`,
      daysSinceMovement,
      restockCount90d,
    };
  }
  return {
    type: 'normal',
    labelFr: 'Normal',
    labelEn: 'Normal',
    detailFr: '',
    detailEn: '',
    daysSinceMovement,
    restockCount90d,
  };
}

export function getStockInsights(products, today = new Date()) {
  return products.map(p => ({ product: p, insight: getStockInsight(p, today) }));
}
