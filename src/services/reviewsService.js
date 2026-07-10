import { mockDelay } from './api';
import { initialReviews } from '../data/reviews';

let sequence = 6;
const sessionReviews = [...initialReviews];

export async function listApprovedReviews() {
  return mockDelay(sessionReviews.filter(r => r.status === 'approved'));
}

export async function listReviewsByAuthorEmail(email) {
  // In this mock, reviews are matched by author name stored at submission time
  // against the email's local-part; a real backend would key reviews by user id.
  return mockDelay(sessionReviews.filter(r => r.authorEmail === email));
}

export async function submitReview({ author, authorEmail, rating, productId, comment }) {
  const review = {
    id: `r${sequence++}`,
    author, authorEmail, rating, productId: productId || null, comment,
    date: new Date().toISOString().slice(0, 10),
    status: 'pending',
  };
  sessionReviews.unshift(review);
  return mockDelay(review, 400);
}

// --- Admin moderation (role: Responsable des avis / Admin général) ---
export async function adminListReviews() {
  return mockDelay(sessionReviews);
}

export async function adminModerateReview(id, status) {
  const r = sessionReviews.find(r => r.id === id);
  if (r) r.status = status; // 'approved' | 'pending' | 'deleted'
  return mockDelay(r, 300);
}
