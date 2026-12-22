'use client';

import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { pageVariants } from '@/lib/animations';
import { ProjectTable } from './ProjectTable';
import { useProjects } from '@/hooks/useProjects';
import type { Project, ProjectFormData } from '../types';
import { EmptyState } from '@/components/feedback/EmptyState';
import { Spinner } from '@/components/feedback/Spinner';
import { useProjectMutations } from '../hooks/useProjectMutations';
import { ProjectForm } from './ProjectForm';

export function ProjectList() {
  const { projects, loading, refetch } = useProjects<Project>();
  const { handleDelete, handleUpdate, creating, deleting } = useProjectMutations(refetch);
  const [editingProject, setEditingProject] = useState<Project | null>(null);

  if (loading) {
    return <Spinner label="Loading projects..." fullPage />;
  }

  return (
    <main className="min-h-screen bg-gray-50">
      <motion.div
        initial="initial"
        animate="animate"
        exit="exit"
        variants={pageVariants}
        className="max-w-7xl mx-auto py-6 sm:px-6 lg:px-8"
      >
        <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="mb-8">
          <h1 className="text-2xl font-bold text-gray-900">Projects</h1>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
        >
          {projects.length === 0 ? (
            <EmptyState
              title="No projects yet"
              description="Create your first project to get started."
              actionHref="/projects/new"
              actionLabel="Create Project"
            />
          ) : (
            <ProjectTable projects={projects} onDelete={(id) => { void handleDelete(id); }} editingClient={editingProject} setEditingClient={setEditingProject} />
          )}
        </motion.div>
        {deleting && <span className="sr-only">Deleting project</span>}
        {editingProject && (
          <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4">
            <div className="bg-white rounded-lg shadow-xl max-w-lg w-full max-h-[90vh] overflow-y-auto">
              <ProjectForm
                initialData={editingProject ? {
                  client_id: String(editingProject.client_id),
                  name: editingProject.name,
                  description: editingProject.description || '',
                  status: editingProject.status,
                  start_date: editingProject.start_date || '',
                  end_date: editingProject.end_date || '',
                } : undefined}
                onSubmit={async (data: ProjectFormData) => {
                  if (editingProject) {
                        await handleUpdate(editingProject.id, {
                      client_id: data.client_id,
                      name: data.name,
                      description: data.description,
                      status: data.status,
                      start_date: data.start_date || '',
                      end_date: data.end_date || '',
                    });
                    refetch();
                  }
                  setEditingProject(null);
                }}
                loading={creating}
                submitLabel={editingProject ? 'Update Project' : 'Create Project'}
                onCancel={() => { setEditingProject(null); }}
              />
            </div>
          </div>
        )}
      </motion.div>
    </main>
  );
}