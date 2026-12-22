'use client';

import { useState, useCallback } from 'react';
import { toast } from 'react-toastify';
import { createTask, deleteTask } from '../api/taskApi';
import type { Task, TaskCreatePayload } from '../types';

export function useTaskMutations(onSuccess?: () => void) {
  const [creating, setCreating] = useState(false);
  const [deleting, setDeleting] = useState(false);

  const handleCreate = useCallback(async (projectId: number, data: TaskCreatePayload): Promise<Task | null> => {
    setCreating(true);
    try {
      const response = await createTask(projectId, data);
      if (response.data) {
        toast.success('Task created successfully!');
        onSuccess?.();
        return response.data;
      }
      throw new Error(response.message || 'Failed to create task');
    } catch (error) {
      toast.error(error instanceof Error ? error.message : 'Failed to create task');
      return null;
    } finally {
      setCreating(false);
    }
  }, [onSuccess]);

  const handleDelete = useCallback(async (projectId: number, id: number): Promise<boolean> => {
    if (!window.confirm('Are you sure you want to delete this task?')) return false;
    setDeleting(true);
    try {
      await deleteTask(projectId, id);
      toast.success('Task deleted successfully!');
      onSuccess?.();
      return true;
    } catch (error) {
      toast.error('Failed to delete task');
      return false;
    } finally {
      setDeleting(false);
    }
  }, [onSuccess]);

  return { handleCreate, handleDelete, creating, deleting };
}