import { mockDelay } from './api';

const tiers = [
  { key: 'essentiel', min: 0, max: 2000 },
  { key: 'privilege', min: 2000, max: 6000 },
  { key: 'excellence', min: 6000, max: Infinity },
];

export async function getLoyaltyStatus(user) {
  const points = user?.loyaltyPoints ?? 0;
  const tier = tiers.find(t => points >= t.min && points < t.max) ?? tiers[0];
  const nextTier = tiers[tiers.indexOf(tier) + 1];
  return mockDelay({
    points,
    tier: tier.key,
    nextTier: nextTier?.key ?? null,
    pointsToNext: nextTier ? nextTier.min - points : 0,
    history: [
      { date: '2026-07-01', label: 'Commande DP-10245', points: 1890 },
      { date: '2026-06-20', label: 'Commande DP-10198', points: 2870 },
      { date: '2026-06-02', label: 'Commande DP-10122', points: 1450 },
    ],
  });
}
