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