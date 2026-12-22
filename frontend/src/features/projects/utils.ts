export function projectStatusColor(status: string): string {
  switch (status) {
    case 'planning':
      return 'text-yellow-600 bg-yellow-100';
    case 'active':
      return 'text-green-600 bg-green-100';
    case 'on_hold':
      return 'text-orange-600 bg-orange-100';
    case 'completed':
      return 'text-blue-600 bg-blue-100';
    default:
      return 'text-gray-600 bg-gray-100';
  }
}

export function formatProjectStatus(status: string): string {
  return status.replace(/_/g, ' ').toUpperCase();
}