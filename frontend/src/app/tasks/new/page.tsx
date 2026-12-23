'use client';

import { useRouter } from 'next/navigation';
import { TaskForm } from '@/features/tasks/components/TaskForm';
import { useTaskMutations } from '@/features/tasks/hooks/useTaskMutations';

export default function NewTaskPage() {
  const router = useRouter();
  const { handleCreate, creating } = useTaskMutations(() => router.push('/tasks'));

  return (
    <main className="min-h-screen bg-gray-50">
      <TaskForm
        onSubmit={async (data) => {
          await handleCreate(parseInt(data.project_id, 10), {
            project_id: parseInt(data.project_id, 10),
            title: data.title,
            description: data.description,
            status: data.status,
            due_date: data.due_date || null,
          });
        }}
        loading={creating}
        submitLabel="Create Task"
        onCancel={() => router.push('/tasks')}
      />
    </main>
  );
}