import type { TaskFormData } from '../types';

export const TASK_STATUSES = ['todo', 'in_progress', 'completed'] as const;

export function validateTaskForm(data: TaskFormData): Record<string, string> {
  const errors: Record<string, string> = {};
  if (!data.project_id) errors.project_id = 'Project is required';
  if (!data.title || !data.title.trim()) errors.title = 'Title is required';
  else if (data.title.length > 255) errors.title = 'Title must be less than 255 characters';
  return errors;
}