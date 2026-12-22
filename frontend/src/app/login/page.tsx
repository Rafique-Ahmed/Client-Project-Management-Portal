import type { Metadata } from 'next';
import { LoginForm } from '@/features/auth/components/LoginForm';

export const metadata: Metadata = {
  title: 'Sign In — Client & Project Portal',
  description: 'Sign in to manage your clients and projects.',
};

export default function LoginPage() {
  return <LoginForm />;
}