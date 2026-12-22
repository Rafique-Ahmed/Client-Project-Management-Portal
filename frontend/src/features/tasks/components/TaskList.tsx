'use client';

import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { pageVariants } from '@/lib/animations';
import { useProjects } from '@/hooks/useProjects';
import { EmptyState } from '@/components/feedback/EmptyState';
import { Spinner } from '@/components/feedback/Spinner';
import SelectField from '@/components/ui/SelectField';
import { TaskTable } from './TaskTable';
import { useTasks } from '../hooks/useTasks';
import { useTaskMutations } from '../hooks/useTaskMutations';

export function TaskList() {
  const { projects, loading: projectsLoading } = useProjects();
  const [projectId, setProjectId] = useState<number | null>(null);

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
  const { handleDelete, deleting } = useTaskMutations(refetch);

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
          <div className="w-64">
            <SelectField
              id="task-project-filter"
              label="Project"
              value={String(activeProjectId)}
              onChange={(e) => setProjectId(Number(e.target.value))}
              options={projects.map((p) => ({ label: p.name, value: String(p.id) }))}
            />
          </div>
        </motion.div>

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
            />
          )}
        </motion.div>
        {deleting && <span className="sr-only">Deleting task</span>}
      </motion.div>
    </main>
  );
}