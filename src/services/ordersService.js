import { mockDelay, mockFail } from './api';
import { mockOrders, trackingStepsTemplate } from '../data/orders';

let sequence = 10246;
const sessionOrders = [...mockOrders];

// Rate limiting: keep an in-memory log of order creation timestamps per phone number.
// Real backend equivalent: a DB query counting orders for this client in the last 30 min.
const orderAttemptsByPhone = new Map();
const MAX_ORDERS = 3;
const WINDOW_MS = 30 * 60 * 1000;

function checkRateLimit(phone) {
  const now = Date.now();
  const attempts = (orderAttemptsByPhone.get(phone) || []).filter(t => now - t < WINDOW_MS);
  if (attempts.length >= MAX_ORDERS) {
    const oldestExpiresInMin = Math.ceil((WINDOW_MS - (now - attempts[0])) / 60000);
    throw new Error(
      `Limite atteinte : maximum ${MAX_ORDERS} commandes par 30 minutes. Réessayez dans ${oldestExpiresInMin} min. / ` +
      `Rate limit reached: max ${MAX_ORDERS} orders per 30 minutes. Try again in ${oldestExpiresInMin} min.`
    );
  }
  attempts.push(now);
  orderAttemptsByPhone.set(phone, attempts);
}

export async function listMyOrders() {
  return mockDelay(sessionOrders);
}

export async function getOrder(id) {
  const order = sessionOrders.find(o => o.id === id);
  if (!order) return mockFail("Commande introuvable / Order not found");
  return mockDelay(order);
}

export async function getTracking(id) {
  const order = sessionOrders.find(o => o.id === id);
  if (!order) return mockFail("Commande introuvable / Order not found");
  return mockDelay({
    orderId: order.id,
    status: order.status,
    steps: trackingStepsTemplate,
    currentStepIndex: order.currentStepIndex,
    wilaya: order.address?.wilaya || 'Alger',
  });
}

// Simulates POST /orders. Payment is always cash-on-delivery (COD) per business rule.
// Address requires: firstName, lastName, phone, wilaya, address.
export async function createOrder({ items, total, address }) {
  try {
    checkRateLimit(address.phone);
  } catch (e) {
    return mockFail(e.message, 200);
  }
  const id = `DP-${sequence++}`;
  const order = {
    id, date: new Date().toISOString().slice(0, 10),
    status: 'pending', total, items, address, paymentMethod: 'cod',
    currentStepIndex: 0,
  };
  sessionOrders.unshift(order);
  return mockDelay(order, 600);
}
