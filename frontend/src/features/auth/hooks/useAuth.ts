'use client';

import { useState, useEffect, useCallback } from 'react';
import { toast } from 'react-toastify';
import { login, register } from '../api/authApi';
import type { AuthResponse, LoginFormData, RegisterFormData, User } from '../types';

function storeSession(response: AuthResponse): boolean {
  if (!response.token) return false;
  localStorage.setItem('token', response.token);
  localStorage.setItem('user', JSON.stringify(response.user));
  return true;
}

export function useAuth() {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    const userStr = localStorage.getItem('user');
    if (userStr) {
      try {
        setUser(JSON.parse(userStr) as User);
      } catch {
        localStorage.removeItem('user');
      }
    }
  }, []);

  const handleLogin = useCallback(async (data: LoginFormData): Promise<boolean> => {
    setLoading(true);
    try {
      const response = await login(data);
      if (storeSession(response)) {
        setUser(response.user);
        toast.success('Login successful!');
        window.location.href = '/dashboard';
        return true;
      }
      toast.error(response.message || 'Invalid credentials');
      return false;
    } catch (error) {
      toast.error('Login failed. Please try again.');
      return false;
    } finally {
      setLoading(false);
    }
  }, []);

  const handleRegister = useCallback(async (data: RegisterFormData): Promise<boolean> => {
    setLoading(true);
    try {
      const response = await register(data);
      if (storeSession(response)) {
        setUser(response.user);
        toast.success('Registration successful!');
        window.location.href = '/dashboard';
        return true;
      }
      toast.error(response.message || 'Registration failed');
      return false;
    } catch (error) {
      toast.error('Registration failed. Please try again.');
      return false;
    } finally {
      setLoading(false);
    }
  }, []);

  const handleLogout = useCallback(() => {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    setUser(null);
    window.location.href = '/login';
  }, []);

  return { user, loading, handleLogin, handleRegister, handleLogout };
}