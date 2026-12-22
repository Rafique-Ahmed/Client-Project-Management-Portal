'use client';

import { useState, useEffect, useCallback } from 'react';
import { toast } from 'react-toastify';
import { apiFetch } from '@/lib/api';

export interface SharedClient {
  id: number;
  name: string;
  email: string;
  company: string | null;
  phone: string | null;
  address: string | null;
  projects_count?: number;
}

export function useClients() {
  const [clients, setClients] = useState<SharedClient[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const loadClients = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const res = await apiFetch('/clients');
      const data = await res.json();
      setClients(data.data || []);
    } catch (err) {
      const message = 'Failed to load clients';
      setError(message);
      toast.error(message);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    loadClients();
  }, [loadClients]);

  return { clients, loading, error, refetch: loadClients };
}