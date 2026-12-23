'use client';

import { useState, useMemo } from 'react';
import { motion } from 'framer-motion';
import { pageVariants } from '@/lib/animations';
import { toast } from 'react-toastify';
import { ClientTable } from './ClientTable';
import { ClientForm } from './ClientForm';
import { EmptyState } from '@/components/feedback/EmptyState';
import { Spinner } from '@/components/feedback/Spinner';
import { useClients } from '../hooks/useClients';
import { useClientMutations } from '../hooks/useClientMutations';
import { toClientFormData } from '../utils';
import type { Client, ClientFormData } from '../types';

export function ClientList() {
  const { clients, loading, error, refetch } = useClients();
  const [showForm, setShowForm] = useState(false);
  const [editingClient, setEditingClient] = useState<Client | null>(null);

  const { handleCreate, handleUpdate, handleDelete, creating, updating, deleting } = useClientMutations(
    () => {
      setShowForm(false);
      setEditingClient(null);
      refetch();
    }
  );

  const handleFormSubmit = async (data: ClientFormData) => {
    if (editingClient) {
      await handleUpdate(editingClient.id, data);
    } else {
      await handleCreate(data);
    }
  };

  const handleEdit = (client: Client) => {
    setEditingClient(client);
    setShowForm(true);
  };

  const handleNew = () => {
    setEditingClient(null);
    setShowForm(true);
  };

  const initialData = useMemo(
    () => (editingClient ? toClientFormData(editingClient) : undefined),
    [editingClient]
  );

  const handleDeleteClick = async (id: number) => {
    await handleDelete(id);
  };

  if (loading) {
    return <Spinner label="Loading clients..." fullPage />;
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
        <div className="flex justify-between items-center mb-8">
          <h1 className="text-2xl font-bold text-gray-900">Clients</h1>
          <button
            onClick={handleNew}
            className="px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 transition-colors"
          >
            New Client
          </button>
        </div>

        {showForm && (
          <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4">
            <div className="bg-white rounded-lg shadow-xl max-w-lg w-full max-h-[90vh] overflow-y-auto">
              <ClientForm
                key={editingClient?.id ?? 'new'}
                initialData={initialData}
                onSubmit={handleFormSubmit}
                loading={creating || updating}
                submitLabel={editingClient ? 'Update Client' : 'Create Client'}
                onCancel={() => {
                  setShowForm(false);
                  setEditingClient(null);
                }}
              />
            </div>
          </div>
        )}

        {clients.length === 0 ? (
          <EmptyState
            title="No clients yet"
            description="Add your first client to get started."
            actionHref="/clients/new"
            actionLabel="Create Client"
          />
        ) : (
          <ClientTable
            clients={clients}
            onDelete={handleDeleteClick}
            onEdit={handleEdit}
          />
        )}
      </motion.div>
    </main>
  );
}