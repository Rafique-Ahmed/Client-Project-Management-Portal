'use client';

import { useState, useCallback } from 'react';
import { toast } from 'react-toastify';
import { createClient, updateClient, deleteClient } from '../api/clientApi';
import type { Client, ClientFormData } from '../types';

export function useClientMutations(
  onSuccess?: () => void,
  clients?: Client[],
  setClients?: React.Dispatch<React.SetStateAction<Client[]>>
) {
  const [creating, setCreating] = useState(false);
  const [updating, setUpdating] = useState(false);
  const [deleting, setDeleting] = useState(false);

  const handleCreate = useCallback(
    async (clientData: ClientFormData): Promise<Client | null> => {
      setCreating(true);
      try {
        const response = await createClient(clientData);
        if (response.data) {
          toast.success('Client created successfully!');
          onSuccess?.();
          return response.data;
        }
        throw new Error(response.message || 'Failed to create client');
      } catch (error) {
        const message = error instanceof Error ? error.message : 'Failed to create client';
        toast.error(message);
        return null;
      } finally {
        setCreating(false);
      }
    },
    [onSuccess]
  );

  const handleUpdate = useCallback(
    async (id: number, clientData: Partial<ClientFormData>): Promise<Client | null> => {
      setUpdating(true);
      try {
        const response = await updateClient(id, clientData);
        if (response.data) {
          toast.success('Client updated successfully!');
          onSuccess?.();
          return response.data;
        }
        throw new Error(response.message || 'Failed to update client');
      } catch (error) {
        const message = error instanceof Error ? error.message : 'Failed to update client';
        toast.error(message);
        return null;
      } finally {
        setUpdating(false);
      }
    },
    [onSuccess]
  );

  const handleDelete = useCallback(
    async (id: number): Promise<boolean> => {
      if (!window.confirm('Are you sure you want to delete this client?')) return false;

      setDeleting(true);
      try {
        await deleteClient(id);
        toast.success('Client deleted successfully!');
        if (setClients && clients) {
          setClients(clients.filter((c) => c.id !== id));
        }
        onSuccess?.();
        return true;
      } catch (error) {
        toast.error('Failed to delete client');
        return false;
      } finally {
        setDeleting(false);
      }
    },
    [clients, setClients, onSuccess]
  );

  return { handleCreate, handleUpdate, handleDelete, creating, updating, deleting };
}