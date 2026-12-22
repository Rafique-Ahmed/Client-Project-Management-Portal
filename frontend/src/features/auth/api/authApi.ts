import { postItem } from '@/lib/api-client';
import { apiFetch } from '@/lib/api';
import type { AuthResponse, LoginFormData, RegisterFormData } from '../types';

export async function login(data: LoginFormData): Promise<AuthResponse> {
  const response = await apiFetch('/login', {
    method: 'POST',
    body: JSON.stringify(data),
  });
  return response.json();
}

export async function register(data: RegisterFormData): Promise<AuthResponse> {
  const response = await apiFetch('/register', {
    method: 'POST',
    body: JSON.stringify(data),
  });
  return response.json();
}

export async function logout(): Promise<{ message?: string }> {
  const response = await postItem<{ message: string }>('/logout', {});
  return response;
}