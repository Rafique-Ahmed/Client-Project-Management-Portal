export const SITE_CONFIG = {
  name: 'Client & Project Management Portal',
  description: 'Manage clients, projects, and tasks',
  apiBaseUrl: (typeof process !== 'undefined' && process.env.NEXT_PUBLIC_API_BASE_URL)
    ? process.env.NEXT_PUBLIC_API_BASE_URL
    : 'http://127.0.0.1:8000/api',
} as const;

export const NAV_ITEMS = [
  { href: '/dashboard', label: 'Dashboard' },
  { href: '/clients', label: 'Clients' },
  { href: '/projects', label: 'Projects' },
  { href: '/tasks', label: 'Tasks' },
] as const;