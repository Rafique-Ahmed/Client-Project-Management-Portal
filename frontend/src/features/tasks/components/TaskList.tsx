'use client';

import { useEffect, useMemo, useState } from 'react';
import { motion } from 'framer-motion';
import { pageVariants } from '@/lib/animations';
import { useProjects } from '@/hooks/useProjects';
import { EmptyState } from '@/components/feedback/EmptyState';
import { Spinner } from '@/components/feedback/Spinner';
import SelectField from '@/components/ui/SelectField';
import { TaskTable } from './TaskTable';
import { TaskForm } from './TaskForm';
import { useTasks } from '../hooks/useTasks';
import { useTaskMutations } from '../hooks/useTaskMutations';
import { toTaskFormData } from '../utils';
import type { Task, TaskFormData } from '../types';

export function TaskList() {
  const { projects, loading: projectsLoading } = useProjects();
  const [projectId, setProjectId] = useState<number | null>(null);
  const [showForm, setShowForm] = useState(false);
  const [editingTask, setEditingTask] = useState<Task | null>(null);

  useEffect(() => {
    if (projectId === null && projects.length > 0) {
      const params = new URLSearchParams(window.location.search);
      const requested = Number(params.get('project'));
      const initial = projects.some((p) => p.id === requested) ? requested : projects[0].id;
      setProjectId(initial);
    }
  }, [projectId, projects]);

  const activeProjectId = projectId ?? projects[0]?.id ?? null;
  const { tasks, loading, refetch } = useTasks(activeProjectId);

  const { handleCreate, handleUpdate, handleDelete, creating, updating, deleting } = useTaskMutations(
    () => {
      setShowForm(false);
      setEditingTask(null);
      refetch();
    }
  );

  const handleFormSubmit = async (data: TaskFormData) => {
    if (editingTask) {
      await handleUpdate(editingTask.project_id, editingTask.id, data);
    } else {
      await handleCreate(parseInt(data.project_id, 10), {
        project_id: parseInt(data.project_id, 10),
        title: data.title,
        description: data.description,
        status: data.status,
        due_date: data.due_date || null,
      });
    }
  };

  const handleEdit = (task: Task) => {
    setEditingTask(task);
    setShowForm(true);
  };

  const handleNew = () => {
    setEditingTask(null);
    setShowForm(true);
  };

  const initialData = useMemo(
    () => (editingTask ? toTaskFormData(editingTask) : undefined),
    [editingTask]
  );

  const handleDeleteClick = async (id: number) => {
    if (activeProjectId !== null) {
      await handleDelete(activeProjectId, id);
    }
  };

  if (projectsLoading || (projects.length > 0 && activeProjectId === null)) {
    return <Spinner label="Loading projects..." fullPage />;
  }

  if (projects.length === 0) {
    return (
      <main className="max-w-7xl mx-auto py-6 sm:px-6 lg:px-8">
        <EmptyState
          title="No projects yet"
          description="Create a project before adding tasks."
          actionHref="/projects/new"
          actionLabel="Create Project"
        />
      </main>
    );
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
        <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="mb-8 flex flex-wrap items-end justify-between gap-4">
          <h1 className="text-2xl font-bold text-gray-900">Tasks</h1>
          <div className="flex items-center gap-4">
            <button
              onClick={handleNew}
              className="px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 transition-colors"
            >
              New Task
            </button>
            <div className="w-64">
              <SelectField
                id="task-project-filter"
                label="Project"
                value={String(activeProjectId)}
                onChange={(e) => setProjectId(Number(e.target.value))}
                options={projects.map((p) => ({ label: p.name, value: String(p.id) }))}
              />
            </div>
          </div>
        </motion.div>

        {showForm && (
          <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4">
            <div className="bg-white rounded-lg shadow-xl max-w-lg w-full max-h-[90vh] overflow-y-auto">
              <TaskForm
                key={editingTask?.id ?? 'new'}
                initialData={initialData}
                onSubmit={handleFormSubmit}
                loading={creating || updating}
                submitLabel={editingTask ? 'Update Task' : 'Create Task'}
                onCancel={() => {
                  setShowForm(false);
                  setEditingTask(null);
                }}
              />
            </div>
          </div>
        )}

        <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}>
          {loading ? (
            <Spinner label="Loading tasks..." />
          ) : tasks.length === 0 ? (
            <EmptyState
              title="No tasks for this project"
              description="Add a task to start tracking progress."
              actionHref={`/tasks/new?project=${activeProjectId}`}
              actionLabel="Create Task"
            />
          ) : (
            <TaskTable
              tasks={tasks}
              onDelete={(id) => { if (activeProjectId !== null) void handleDelete(activeProjectId, id); }}
              onEdit={handleEdit}
            />
          )}
        </motion.div>
        {deleting && <span className="sr-only">Deleting task</span>}
      </motion.div>
    </main>
  );
}