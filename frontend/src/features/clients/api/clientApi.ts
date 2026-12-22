import { apiFetch } from '@/lib/api';
import type { Client, ClientFormData, ClientsResponse, ClientResponse } from '../types';

const BASE_URL = '/clients';

export async function fetchClients(): Promise<Client[]> {
  const response = await apiFetch(`${BASE_URL}`);
  const data: ClientsResponse = await response.json();
  return data.data || [];
}

export async function fetchClient(id: number): Promise<Client | null> {
  const response = await apiFetch(`${BASE_URL}/${id}`);
  const data: ClientResponse = await response.json();
  return data.data || null;
}

export async function createClient(clientData: ClientFormData): Promise<ClientResponse> {
  const response = await apiFetch(`${BASE_URL}`, {
    method: 'POST',
    body: JSON.stringify(clientData),
  });
  return response.json();
}

export async function updateClient(id: number, clientData: Partial<ClientFormData>): Promise<ClientResponse> {
  const response = await apiFetch(`${BASE_URL}/${id}`, {
    method: 'PUT',
    body: JSON.stringify(clientData),
  });
  return response.json();
}

export async function deleteClient(id: number): Promise<{ message: string; status: string }> {
  const response = await apiFetch(`${BASE_URL}/${id}`, {
    method: 'DELETE',
  });
  return response.json();
}