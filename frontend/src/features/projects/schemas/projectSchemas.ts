import type { ProjectFormData } from '../types';

export const PROJECT_STATUSES = ['planning', 'active', 'on_hold', 'completed'] as const;

export function validateProjectForm(data: ProjectFormData): Record<string, string> {
  const errors: Record<string, string> = {};

  if (!data.client_id) errors.client_id = 'Client is required';
  if (!data.name || !data.name.trim()) errors.name = 'Project name is required';
  else if (data.name.length > 255) errors.name = 'Name must be less than 255 characters';
  if (data.start_date && data.end_date && data.end_date < data.start_date) {
    errors.end_date = 'End date must be on or after start date';
  }

  return errors;
}