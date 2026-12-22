"use client";

import { use, useState, useEffect } from 'react';
import { ClientForm } from "@/features/clients/components/ClientForm";
import { useClientMutations } from "@/features/clients/hooks/useClientMutations";
import { useClients } from "@/features/clients/hooks/useClients";
import { toClientFormData } from "@/features/clients/utils";
import type { Client, ClientFormData } from "@/features/clients/types";
import { useRouter } from "next/navigation";

export default function ClientEditPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = use(params);
  const router = useRouter();
  const { clients, loading } = useClients();
  const [editingClient, setEditingClient] = useState<Client | null>(null);
  const [loadingClient, setLoadingClient] = useState(true);

  useEffect(() => {
    const client = clients.find((c) => c.id === parseInt(id, 10));
    if (client) {
      setEditingClient(client);
      setLoadingClient(false);
    } else if (clients.length > 0) {
      router.push("/clients");
    }
  }, [clients, id, router]);

  const { handleUpdate, updating } = useClientMutations(() => router.push("/clients"));

  const handleSubmit = async (data: ClientFormData) => {
    if (editingClient) {
      await handleUpdate(editingClient.id, data);
    }
  };

  if (loading || loadingClient) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50">
        <p className="text-lg text-gray-600">Loading client...</p>
      </div>
    );
  }

  return (
    <main className="min-h-screen bg-gray-50">
      <ClientForm
        initialData={editingClient ? toClientFormData(editingClient) : undefined}
        onSubmit={handleSubmit}
        loading={updating}
        submitLabel="Update Client"
        onCancel={() => router.push("/clients")}
      />
    </main>
  );
}