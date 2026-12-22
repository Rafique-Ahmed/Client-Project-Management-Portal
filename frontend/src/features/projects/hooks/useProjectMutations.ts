'use client';

import { useState, useCallback } from 'react';
import { toast } from 'react-toastify';
import { createProject, deleteProject, updateProject } from '../api/projectApi';
import type { Project, ProjectCreatePayload, ProjectFormData } from '../types';

export function useProjectMutations(onSuccess?: () => void) {
  const [creating, setCreating] = useState(false);
  const [deleting, setDeleting] = useState(false);

  const handleCreate = useCallback(async (data: ProjectCreatePayload): Promise<Project | null> => {
    setCreating(true);
    try {
      const response = await createProject(data);
      if (response.data) {
        toast.success('Project created successfully!');
        onSuccess?.();
        return response.data;
      }
      throw new Error(response.message || 'Failed to create project');
    } catch (error) {
      toast.error(error instanceof Error ? error.message : 'Failed to create project');
      return null;
    } finally {
      setCreating(false);
    }
  }, [onSuccess]);

  const handleDelete = useCallback(async (id: number): Promise<boolean> => {
    if (!window.confirm('Are you sure you want to delete this project?')) return false;
    setDeleting(true);
    try {
      await deleteProject(id);
      toast.success('Project deleted successfully');
      onSuccess?.();
      return true;
    } catch (error) {
      toast.error('Failed to delete project');
      return false;
    } finally {
      setDeleting(false);
    }
  }, [onSuccess]);

  const handleUpdate = useCallback(async (id: number, data: Partial<ProjectFormData>): Promise<Project | null> => {
    setCreating(true);
    try {
      const response = await updateProject(id, data);
      if (response.data) {
        toast.success('Project updated successfully!');
        onSuccess?.();
        return response.data;
      }
      throw new Error(response.message || 'Failed to update project');
    } catch (error) {
      toast.error(error instanceof Error ? error.message : 'Failed to update project');
      return null;
    } finally {
      setCreating(false);
    }
  }, [onSuccess]);

  return { handleCreate, handleDelete, handleUpdate, creating, deleting };
}