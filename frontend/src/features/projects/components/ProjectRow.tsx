'use client';

import { motion } from 'framer-motion';
import { listItem } from '@/lib/animations';
import { cn } from '@/lib/cn';
import { formatProjectStatus, projectStatusColor } from '../utils';
import type { Project } from '../types';

interface ProjectRowProps {
  project: Project;
  onDelete: (id: number) => void;
  onEdit: (project: Project) => void;
}

export function ProjectRow({ project, onDelete, onEdit }: ProjectRowProps) {
  return (
    <motion.tr
      initial={{ opacity: 0, x: -10 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: 10 }}
      variants={listItem}
      className="border-b border-gray-100 hover:bg-gray-50 transition-colors"
    >
      <td className="px-6 py-4 whitespace-nowrap">
        <span className="text-sm font-medium text-gray-900">{project.name}</span>
      </td>
      <td className="px-6 py-4 whitespace-nowrap">
        <span className="text-sm text-gray-500">{project.client?.name || '-'}</span>
      </td>
      <td className="px-6 py-4 whitespace-nowrap">
        <span className={cn('px-2 py-1 text-xs font-medium rounded-full', projectStatusColor(project.status))}>
          {formatProjectStatus(project.status)}
        </span>
      </td>
      <td className="px-6 py-4 whitespace-nowrap text-center">
        <span className="text-sm text-gray-500">{project.tasks_count ?? 0}</span>
      </td>
      <td className="px-6 py-4 whitespace-nowrap text-right">
        <div className="flex items-center justify-end gap-3">
          <button
            onClick={() => onDelete(project.id)}
            className="text-red-600 hover:text-red-800 text-sm font-medium"
          >
            Delete
          </button>
          <button
            onClick={() => onEdit(project)}
            className="text-blue-600 hover:text-blue-700 text-sm font-medium"
          >
            Edit
          </button>
        </div>
      </td>
    </motion.tr>
  );
}