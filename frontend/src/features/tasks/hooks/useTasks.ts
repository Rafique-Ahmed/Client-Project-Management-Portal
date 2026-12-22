'use client';

import { useState, useEffect, useCallback } from 'react';
import { toast } from 'react-toastify';
import { fetchTasks } from '../api/taskApi';
import type { Task } from '../types';

export function useTasks(projectId: number | null) {
  const [tasks, setTasks] = useState<Task[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const loadTasks = useCallback(async () => {
    if (projectId === null) {
      setTasks([]);
      setLoading(false);
      return;
    }
    setLoading(true);
    setError(null);
    try {
      setTasks(await fetchTasks(projectId));
    } catch (err) {
      const message = 'Failed to load tasks';
      setError(message);
      toast.error(message);
    } finally {
      setLoading(false);
    }
  }, [projectId]);

  useEffect(() => {
    loadTasks();
  }, [loadTasks]);

  return { tasks, loading, error, refetch: loadTasks };
}