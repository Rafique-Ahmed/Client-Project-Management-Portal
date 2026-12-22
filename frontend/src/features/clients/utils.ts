import type { Client, ClientFormData } from './types';

export function toClientFormData(client: Client): ClientFormData {
  return {
    name: client.name || '',
    email: client.email || '',
    company: client.company || '',
    phone: client.phone || '',
    address: client.address || '',
  };
}