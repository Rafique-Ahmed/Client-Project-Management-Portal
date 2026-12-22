export interface DashboardUser {
  id: number;
  name: string;
  email: string;
}

export interface QuickAction {
  href: string;
  title: string;
  description: string;
}

export const DASHBOARD_QUICK_ACTIONS: QuickAction[] = [
  { href: '/clients', title: 'Manage Clients', description: 'View, add, and edit clients' },
  { href: '/projects', title: 'Manage Projects', description: 'Create and track projects' },
  { href: '/tasks', title: 'Manage Tasks', description: 'Track task progress' },
];