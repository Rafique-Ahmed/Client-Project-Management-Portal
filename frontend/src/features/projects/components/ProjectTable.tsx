'use client';

import { ProjectRow } from './ProjectRow';
import type { Project } from '../types';

interface ProjectTableProps {
  projects: Project[];
  onDelete: (id: number) => void;
  editingClient: Project | null;
  setEditingClient: (project: Project | null) => void;
}

export function ProjectTable({ projects, onDelete, editingClient, setEditingClient }: ProjectTableProps) {
  return (
    <div className="bg-white rounded-lg shadow-sm border border-gray-200 overflow-hidden">
      <table className="w-full text-left">
        <thead>
          <tr className="border-b bg-gray-50">
            <th className="px-6 py-4 font-medium text-gray-900">Project Name</th>
            <th className="px-6 py-4 font-medium text-gray-900">Client</th>
            <th className="px-6 py-4 font-medium text-gray-900">Status</th>
            <th className="px-6 py-4 font-medium text-gray-900">Tasks</th>
            <th className="px-6 py-4 font-medium text-gray-900 text-right">Actions</th>
          </tr>
        </thead>
        <tbody>
          {projects.map((project) => (
            <ProjectRow key={project.id} project={project} onDelete={onDelete} onEdit={setEditingClient} />
          ))}
        </tbody>
      </table>
    </div>
  );
}