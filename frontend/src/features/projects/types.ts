export type ProjectStatus = 'planning' | 'active' | 'on_hold' | 'completed';

export interface Project {
  id: number;
  client_id: number;
  name: string;
  description: string | null;
  status: ProjectStatus;
  start_date: string | null;
  end_date: string | null;
  tasks_count?: number;
  created_at?: string;
  updated_at?: string;
  client?: {
    id: number;
    name: string;
  };
}

export interface ProjectFormData {
  client_id: string;
  name: string;
  description: string;
  status: ProjectStatus;
  start_date: string;
  end_date: string;
}

export interface ProjectCreatePayload {
  client_id: number;
  name: string;
  description: string;
  status: ProjectStatus;
  start_date: string | null;
  end_date: string | null;
}

export interface ProjectsResponse {
  data: Project[];
  status?: string;
}

export interface ProjectResponse {
  data: Project;
  status?: string;
  message?: string;
}