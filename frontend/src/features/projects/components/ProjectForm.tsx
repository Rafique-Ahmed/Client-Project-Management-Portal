'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import { toast } from 'react-toastify';
import { useRouter } from 'next/navigation';
import InputField from '@/components/ui/InputField';
import SelectField from '@/components/ui/SelectField';
import TextareaField from '@/components/ui/TextareaField';
import { useClients } from '@/hooks/useClients';
import { createProject } from '../api/projectApi';
import { PROJECT_STATUSES } from '../schemas/projectSchemas';
import type { ProjectFormData } from '../types';

interface ProjectFormProps {
  initialData?: Partial<ProjectFormData>;
  onSubmit: (data: ProjectFormData) => Promise<void>;
  loading?: boolean;
  submitLabel?: string;
  onCancel?: () => void;
}

export function ProjectForm({ initialData, onSubmit, loading = false, submitLabel = 'Save', onCancel }: ProjectFormProps) {
  const [editingProject, setEditingProject] = useState(initialData || null);
  const [formData, setFormData] = useState<ProjectFormData>({
    client_id: initialData?.client_id || '',
    name: initialData?.name || '',
    description: initialData?.description || '',
    status: initialData?.status || 'planning',
    start_date: initialData?.start_date || '',
    end_date: initialData?.end_date || '',
  });
  const { clients, loading: clientsLoading } = useClients();
  const [submitting, setSubmitting] = useState(false);
  const router = useRouter();

  const handleChange = (field: keyof ProjectFormData, value: string) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitting(true);

    try {
      const response = await createProject({
        ...formData,
        client_id: parseInt(formData.client_id, 10),
        start_date: formData.start_date || null,
        end_date: formData.end_date || null,
      });
      if (response.data) {
        toast.success('Project created successfully!');
        await onSubmit(formData);
        router.push('/projects');
      } else {
        toast.error(response.message || 'Failed to create project');
      }
    } catch (error) {
      toast.error('Failed to create project. Please try again.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="max-w-lg mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <motion.div initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} className="bg-white rounded-lg shadow-lg p-8">
        <div className="text-center mb-8">
          <h1 className="text-3xl font-bold text-gray-900">{editingProject ? 'Edit Project' : 'Create Project'}</h1>
          <p className="text-gray-600">{editingProject ? 'Edit project details' : 'Add a new project to your management system'}</p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="space-y-2">
            <label className="block text-sm font-medium text-gray-700">Client *</label>
            <SelectField
              id="client_id"
              label=""
              value={formData.client_id}
              onChange={(e) => handleChange('client_id', e.target.value)}
              options={clients.map((c) => ({ label: c.name, value: String(c.id) }))}
              required
            />
          </div>

          <div className="space-y-2">
            <label className="block text-sm font-medium text-gray-700">Project Name *</label>
            <InputField
              id="name"
              label=""
              value={formData.name}
              onChange={(e) => handleChange('name', e.target.value)}
              required
              placeholder="Enter project name"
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
              placeholder="Enter project description"
            />
          </div>

          <div className="space-y-2">
            <label className="block text-sm font-medium text-gray-700">Status</label>
            <SelectField
              id="status"
              label=""
              value={formData.status}
              onChange={(e) => handleChange('status', e.target.value)}
              options={PROJECT_STATUSES.map((s) => ({ label: s.replace(/_/g, ' '), value: s }))}
            />
          </div>

          <div className="space-y-2">
            <label className="block text-sm font-medium text-gray-700">Start Date</label>
            <input
              type="date"
              value={formData.start_date}
              onChange={(e) => handleChange('start_date', e.target.value)}
              className="w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none"
            />
          </div>

          <div className="space-y-2">
            <label className="block text-sm font-medium text-gray-700">End Date</label>
            <input
              type="date"
              value={formData.end_date}
              onChange={(e) => handleChange('end_date', e.target.value)}
              className="w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none"
            />
          </div>

          <div className="pt-4">
            <button
              type="submit"
              disabled={submitting || clientsLoading}
              className="w-full py-3 px-4 bg-blue-600 text-white font-medium rounded-md hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 disabled:opacity-50 disabled:cursor-not-allowed transition-all"
            >
              {submitting ? 'Saving...' : submitLabel}
            </button>
          </div>

          <div className="mt-4 text-center">
            <a href="/projects" className="text-sm text-gray-600 hover:text-blue-600 hover:underline">
              ← Back to Projects List
            </a>
          </div>
        </form>
      </motion.div>
    </motion.div>
  );
}