"use client";

import { useRouter } from "next/navigation";
import { ClientForm } from "@/features/clients/components/ClientForm";
import { useClientMutations } from "@/features/clients/hooks/useClientMutations";

export default function NewClientPage() {
  const router = useRouter();
  const { handleCreate, creating } = useClientMutations(() => router.push("/clients"));

  return (
    <main className="min-h-screen bg-gray-50">
      <ClientForm
        onSubmit={async (data) => { await handleCreate(data); }}
        loading={creating}
        submitLabel="Create Client"
        onCancel={() => router.push("/clients")}
      />
    </main>
  );
}