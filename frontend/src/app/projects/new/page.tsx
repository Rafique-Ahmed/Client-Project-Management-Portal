"use client";

import { ProjectForm } from '@/features/projects/components/ProjectForm';
import { useProjectMutations } from '@/features/projects/hooks/useProjectMutations';
import { useRouter } from 'next/navigation';

export default function NewProjectPage() {
  const router = useRouter();
  const { handleCreate, creating } = useProjectMutations(() => router.push("/projects"));

  return (
    <main className="min-h-screen bg-gray-50">
      <ProjectForm
        onSubmit={async (data) => {
          await handleCreate({
            ...data,
            client_id: parseInt(data.client_id, 10),
            start_date: data.start_date || null,
            end_date: data.end_date || null,
          });
        }}
        loading={creating}
        submitLabel="Create Project"
        onCancel={() => router.push("/projects")}
      />
    </main>
  );
}