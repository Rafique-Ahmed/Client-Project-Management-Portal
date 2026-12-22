'use client';

import { useState, useEffect } from 'react';
import { toast } from 'react-toastify';
import type { DashboardUser } from '../types';

export function useDashboard() {
  const [user, setUser] = useState<DashboardUser | null>(null);

  useEffect(() => {
    const token = localStorage.getItem('token');
    if (!token) {
      toast.warning('Please log in');
      window.location.href = '/login';
      return;
    }
    const userStr = localStorage.getItem('user');
    if (userStr) {
      try {
        setUser(JSON.parse(userStr) as DashboardUser);
      } catch {
        localStorage.removeItem('user');
      }
    }
  }, []);

  const handleLogout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    window.location.href = '/login';
  };

  return { user, handleLogout };
}