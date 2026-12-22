import { apiFetch } from './api';

export interface ApiListResponse<T> {
  data: T[];
  status?: string;
}

export interface ApiItemResponse<T> {
  data: T;
  status?: string;
  message?: string;
}

export async function getList<T>(path: string): Promise<T[]> {
  const response = await apiFetch(path);
  const body: ApiListResponse<T> = await response.json();
  return body.data || [];
}

export async function getItem<T>(path: string): Promise<T | null> {
  const response = await apiFetch(path);
  const body: ApiItemResponse<T> = await response.json();
  return body.data || null;
}

export async function postItem<T, B = unknown>(path: string, payload: B): Promise<ApiItemResponse<T>> {
  const response = await apiFetch(path, {
    method: 'POST',
    body: JSON.stringify(payload),
  });
  return response.json();
}

export async function updateItem<T, B = unknown>(path: string, payload: B): Promise<ApiItemResponse<T>> {
  const response = await apiFetch(path, {
    method: 'PUT',
    body: JSON.stringify(payload),
  });
  return response.json();
}

export async function deleteItem(path: string): Promise<{ message?: string; status?: string }> {
  const response = await apiFetch(path, { method: 'DELETE' });
  return response.json();
}