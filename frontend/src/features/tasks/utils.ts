import type { Task, TaskFormData } from './types';

export function toTaskFormData(task: Task): TaskFormData {
  return {
    project_id: String(task.project_id),
    title: task.title || '',
    description: task.description || '',
    status: task.status,
    due_date: task.due_date || '',
  };
}
export function taskStatusColor(status: string): string {
  switch (status) {
    case 'todo':
      return 'text-gray-600 bg-gray-100';
    case 'in_progress':
      return 'text-blue-600 bg-blue-100';
    case 'completed':
      return 'text-green-600 bg-green-100';
    default:
      return 'text-gray-600 bg-gray-100';
  }
}

export function formatTaskStatus(status: string): string {
  return status.replace(/_/g, ' ').toUpperCase();
}