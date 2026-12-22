export type TaskStatus = 'todo' | 'in_progress' | 'completed';

export interface Task {
  id: number;
  project_id: number;
  title: string;
  description: string | null;
  status: TaskStatus;
  due_date: string | null;
  created_at?: string;
  updated_at?: string;
  project?: {
    id: number;
    name: string;
  };
}

export interface TaskFormData {
  project_id: string;
  title: string;
  description: string;
  status: TaskStatus;
  due_date: string;
}

export interface TaskCreatePayload {
  project_id: number;
  title: string;
  description: string;
  status: TaskStatus;
  due_date: string | null;
}

export interface TasksResponse {
  data: Task[];
  status?: string;
}

export interface TaskResponse {
  data: Task;
  status?: string;
  message?: string;
}