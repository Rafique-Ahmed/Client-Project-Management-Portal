export interface Client {
  id: number;
  name: string;
  email: string;
  company: string | null;
  phone: string | null;
  address: string | null;
  projects_count?: number;
  created_at?: string;
  updated_at?: string;
}

export interface ClientFormData {
  name: string;
  email: string;
  company: string;
  phone: string;
  address: string;
}

export interface ClientsResponse {
  data: Client[];
  status: string;
}

export interface ClientResponse {
  data: Client;
  status: string;
  message?: string;
}

// Re-export from schemas for convenience
export type { ClientFormData as ClientFormSchemaData } from './schemas/clientSchemas';
export { validateClientForm, clientValidationRules } from './schemas/clientSchemas';