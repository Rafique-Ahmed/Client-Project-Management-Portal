import { getList, getItem, postItem, updateItem, deleteItem } from '@/lib/api-client';
import type { Project, ProjectCreatePayload, ProjectFormData, ProjectResponse } from '../types';

const BASE_URL = '/projects';

export async function fetchProjects(): Promise<Project[]> {
  return getList<Project>(BASE_URL);
}

export async function fetchProject(id: number): Promise<Project | null> {
  return getItem<Project>(`${BASE_URL}/${id}`);
}

export async function createProject(data: ProjectCreatePayload): Promise<ProjectResponse> {
  return postItem<Project, ProjectCreatePayload>(BASE_URL, data);
}

export async function updateProject(id: number, data: Partial<ProjectFormData>): Promise<ProjectResponse> {
  return updateItem<Project, Partial<ProjectFormData>>(`${BASE_URL}/${id}`, data);
}

export async function deleteProject(id: number): Promise<{ message?: string }> {
  return deleteItem(`${BASE_URL}/${id}`);
}