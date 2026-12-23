'use client';

import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import InputField from '@/components/ui/InputField';
import SelectField from '@/components/ui/SelectField';
import TextareaField from '@/components/ui/TextareaField';
import { useProjects } from '@/hooks/useProjects';
import { TASK_STATUSES } from '../schemas/taskSchemas';
import type { TaskFormData } from '../types';

interface TaskFormProps {
  initialData?: Partial<TaskFormData>;
  onSubmit: (data: TaskFormData) => Promise<void>;
  loading?: boolean;
  submitLabel?: string;
  onCancel?: () => void;
}

export function TaskForm({
  initialData,
  onSubmit,
  loading = false,
  submitLabel = 'Save',
  onCancel,
}: TaskFormProps) {
  const [formData, setFormData] = useState<TaskFormData>({
    project_id: initialData?.project_id || '',
    title: initialData?.title || '',
    description: initialData?.description || '',
    status: initialData?.status || 'todo',
    due_date: initialData?.due_date || '',
  });
  const { projects, loading: loadingProjects } = useProjects();
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    if (initialData) {
      setFormData({
        project_id: initialData.project_id || '',
        title: initialData.title || '',
        description: initialData.description || '',
        status: initialData.status || 'todo',
        due_date: initialData.due_date || '',
      });
    }
  }, [initialData]);

  useEffect(() => {
    if (!initialData?.project_id && projects.length > 0 && formData.project_id === '') {
      const params = new URLSearchParams(window.location.search);
      const requested = Number(params.get('project'));
      const initial = projects.some((p) => p.id === requested) ? requested : projects[0].id;
      setFormData((prev) => ({ ...prev, project_id: String(initial) }));
    }
  }, [projects, formData.project_id, initialData?.project_id]);

  const handleChange = (field: keyof TaskFormData, value: string) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitting(true);
    try {
      await onSubmit(formData);
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="max-w-lg mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <motion.div initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} className="bg-white rounded-lg shadow-lg p-8">
        <div className="text-center mb-8">
          <h1 className="text-3xl font-bold text-gray-900">{initialData ? 'Edit Task' : 'Create Task'}</h1>
          <p className="text-gray-600">{initialData ? 'Update task details' : 'Add a new task'}</p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="space-y-2">
            <label className="block text-sm font-medium text-gray-700">Project *</label>
            <SelectField
              id="project_id"
              label=""
              value={formData.project_id}
              onChange={(e) => handleChange('project_id', e.target.value)}
              options={projects.map((p) => ({ label: p.name, value: String(p.id) }))}
              required
            />
          </div>

          <div className="space-y-2">
            <label className="block text-sm font-medium text-gray-700">Title *</label>
            <InputField
              id="title"
              label=""
              value={formData.title}
              onChange={(e) => handleChange('title', e.target.value)}
              required
              placeholder="Enter task title"
            />
          </div>

          <div className="space-y-2">
            <label className="block text-sm font-medium text-gray-700">Description</label>
            <TextareaField
              id="description"
              label=""
              value={formData.description}
              onChange={(e) => handleChange('description', e.target.value)}
              rows={3}
              placeholder="Task description"
            />
          </div>

          <div className="space-y-2">
            <label className="block text-sm font-medium text-gray-700">Status</label>
            <SelectField
              id="status"
              label=""
              value={formData.status}
              onChange={(e) => handleChange('status', e.target.value)}
              options={TASK_STATUSES.map((s) => ({ label: s.replace(/_/g, ' '), value: s }))}
            />
          </div>

          <div className="space-y-2">
            <label className="block text-sm font-medium text-gray-700">Due Date</label>
            <input
              type="date"
              value={formData.due_date}
              onChange={(e) => handleChange('due_date', e.target.value)}
              className="w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none"
            />
          </div>

          <div className="pt-4">
            <button
              type="submit"
              disabled={submitting || loading || loadingProjects}
              className="w-full py-3 px-4 bg-blue-600 text-white font-medium rounded-md hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 disabled:opacity-50 disabled:cursor-not-allowed transition-all"
            >
              {submitting || loading ? 'Saving...' : submitLabel}
            </button>
          </div>

          {onCancel && (
            <div className="mt-4 text-center">
              <button
                type="button"
                onClick={onCancel}
                className="text-sm text-gray-600 hover:text-blue-600 hover:underline"
              >
                ← Cancel
              </button>
            </div>
          )}
        </form>
      </motion.div>
    </motion.div>
  );
}