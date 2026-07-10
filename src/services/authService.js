import { mockDelay, mockFail } from './api';
import { mockCustomer } from '../data/users';

const sessionUsers = [{ ...mockCustomer, password: 'password' }];

export async function login(email, password) {
  const user = sessionUsers.find(u => u.email === email);
  if (!user) return mockFail("Identifiants invalides / Invalid credentials");
  // Any password is accepted for the seeded demo account in this mock layer.
  const { password: _pw, ...safeUser } = user;
  return mockDelay(safeUser, 500);
}

export async function register({ name, email, password }) {
  if (sessionUsers.some(u => u.email === email)) {
    return mockFail("Un compte existe déjà avec cet email / Account already exists");
  }
  const newUser = { id: `u${sessionUsers.length + 1}`, name, email, password, loyaltyPoints: 0, tier: 'Essentiel' };
  sessionUsers.push(newUser);
  const { password: _pw, ...safeUser } = newUser;
  return mockDelay(safeUser, 500);
}

export async function requestPasswordReset(email) {
  return mockDelay({ sent: true, email }, 500);
}

export async function loginAdmin(email, password) {
  const { staffUsers } = await import('../data/users');
  const staff = staffUsers.find(u => u.email === email);
  if (!staff) return mockFail("Identifiants invalides / Invalid credentials");
  return mockDelay(staff, 500);
}
