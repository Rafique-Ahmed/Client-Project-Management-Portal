'use client';

import { TaskRow } from './TaskRow';
import type { Task } from '../types';

interface TaskTableProps {
  tasks: Task[];
  onDelete: (id: number) => void;
  onEdit: (task: Task) => void;
}

export function TaskTable({ tasks, onDelete, onEdit }: TaskTableProps) {
  return (
    <div className="bg-white rounded-lg shadow-sm border border-gray-200 overflow-hidden">
      <table className="w-full text-left">
        <thead>
          <tr className="border-b bg-gray-50">
            <th className="px-6 py-4 font-medium text-gray-900">Title</th>
            <th className="px-6 py-4 font-medium text-gray-900">Project</th>
            <th className="px-6 py-4 font-medium text-gray-900">Status</th>
            <th className="px-6 py-4 font-medium text-gray-900">Due Date</th>
            <th className="px-6 py-4 font-medium text-gray-900 text-right">Actions</th>
          </tr>
        </thead>
        <tbody>
          {tasks.map((task) => (
            <TaskRow key={task.id} task={task} onDelete={onDelete} onEdit={onEdit} />
          ))}
        </tbody>
      </table>
    </div>
  );
}