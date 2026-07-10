import { createContext, useContext, useState } from 'react';
import * as authService from '../services/authService';
import { rolePermissions } from '../data/users';
import { setAuditActor } from '../services/adminService';

const AdminAuthContext = createContext(null);

export function AdminAuthProvider({ children }) {
  const [staff, setStaff] = useState(null);
  const [error, setError] = useState(null);

  async function login(email, password) {
    setError(null);
    try {
      const s = await authService.loginAdmin(email, password);
      setStaff(s);
      setAuditActor(s);
      return s;
    } catch (e) {
      setError(e.message);
      throw e;
    }
  }

  function logout() {
    setStaff(null);
    setAuditActor(null);
  }

  function can(page) {
    if (!staff) return false;
    const perms = rolePermissions[staff.role] || [];
    return perms.includes(page);
  }

  const value = { staff, login, logout, error, can };
  return <AdminAuthContext.Provider value={value}>{children}</AdminAuthContext.Provider>;
}

export function useAdminAuth() {
  const ctx = useContext(AdminAuthContext);
  if (!ctx) throw new Error('useAdminAuth must be used within AdminAuthProvider');
  return ctx;
}
