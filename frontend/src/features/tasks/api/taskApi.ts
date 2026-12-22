import { getList, getItem, postItem, updateItem, deleteItem } from '@/lib/api-client';
import type { Task, TaskCreatePayload, TaskResponse } from '../types';

export async function fetchTasks(projectId: number): Promise<Task[]> {
  return getList<Task>(`/projects/${projectId}/tasks`);
}

export async function fetchTask(projectId: number, id: number): Promise<Task | null> {
  return getItem<Task>(`/projects/${projectId}/tasks/${id}`);
}

export async function createTask(projectId: number, data: TaskCreatePayload): Promise<TaskResponse> {
  return postItem<Task, TaskCreatePayload>(`/projects/${projectId}/tasks`, data);
}

export async function updateTask(projectId: number, id: number, data: Partial<TaskCreatePayload>): Promise<TaskResponse> {
  return updateItem<Task, Partial<TaskCreatePayload>>(`/projects/${projectId}/tasks/${id}`, data);
}

export async function deleteTask(projectId: number, id: number): Promise<{ message?: string }> {
  return deleteItem(`/projects/${projectId}/tasks/${id}`);
}