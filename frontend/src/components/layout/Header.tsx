'use client';

import { useEffect, useState } from 'react';
import { toast } from 'react-toastify';
import { SITE_CONFIG } from '@/config/site';

interface HeaderUser {
  name: string;
  email: string;
}

export function Header() {
  const [user, setUser] = useState<HeaderUser | null>(null);

  useEffect(() => {
    const raw = localStorage.getItem('user');
    if (raw) {
      try {
        setUser(JSON.parse(raw) as HeaderUser);
      } catch {
        localStorage.removeItem('user');
      }
    }
  }, []);

  const handleLogout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    toast.success('Signed out');
    window.location.href = '/login';
  };

  return (
    <header className="bg-white border-b border-gray-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
        <span className="text-lg font-semibold text-gray-900">{SITE_CONFIG.name}</span>
        <div className="flex items-center gap-4">
          {user && <span className="hidden sm:inline text-sm text-gray-600">{user.name}</span>}
          {user && (
            <button
              onClick={handleLogout}
              className="px-3 py-1.5 text-sm font-medium text-red-600 hover:text-red-800 hover:bg-red-50 rounded-md transition-colors"
            >
              Sign Out
            </button>
          )}
        </div>
      </div>
    </header>
  );
}