'use client';

import { useState, useEffect, useCallback } from 'react';
import { toast } from 'react-toastify';
import { getList } from '@/lib/api-client';

export interface SharedProject {
  id: number;
  name: string;
  client_id?: number;
}

export function useProjects<T extends SharedProject = SharedProject>() {
  const [projects, setProjects] = useState<T[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const loadProjects = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      setProjects(await getList<T>('/projects'));
    } catch (err) {
      const message = 'Failed to load projects';
      setError(message);
      toast.error(message);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    loadProjects();
  }, [loadProjects]);

  return { projects, loading, error, refetch: loadProjects };
}