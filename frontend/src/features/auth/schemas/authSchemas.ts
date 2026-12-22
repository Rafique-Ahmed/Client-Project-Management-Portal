import type { LoginFormData, RegisterFormData } from '../types';

export function validateLogin(data: LoginFormData): Record<string, string> {
  const errors: Record<string, string> = {};
  if (!data.email.trim()) errors.email = 'Email is required';
  if (!data.password) errors.password = 'Password is required';
  return errors;
}

export function validateRegister(data: RegisterFormData): Record<string, string> {
  const errors = validateLogin({ email: data.email, password: data.password });
  if (!data.name.trim()) errors.name = 'Name is required';
  if (data.password !== data.password_confirmation) errors.password_confirmation = 'Passwords do not match';
  return errors;
}