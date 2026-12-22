'use client';

import { motion } from 'framer-motion';
import { listItem } from '@/lib/animations';
import { ClientRow } from './ClientRow';
import type { Client } from '../types';

interface ClientTableProps {
  clients: Client[];
  onDelete: (id: number) => void;
  editingClient: Client | null;
  setEditingClient: (client: Client | null) => void;
}

export function ClientTable({ clients, onDelete, editingClient, setEditingClient }: ClientTableProps) {
  return (
    <div className="bg-white rounded-lg shadow-sm border border-gray-200 overflow-hidden">
      <table className="w-full text-left">
        <thead>
          <tr className="border-b bg-gray-50">
            <th className="px-6 py-4 font-medium text-gray-900">Name</th>
            <th className="px-6 py-4 font-medium text-gray-900">Email</th>
            <th className="px-6 py-4 font-medium text-gray-900">Company</th>
            <th className="px-6 py-4 font-medium text-gray-900">Phone</th>
            <th className="px-6 py-4 font-medium text-gray-900 text-right">Actions</th>
          </tr>
        </thead>
        <tbody>
          {clients.map((client) => (
            <ClientRow
              key={client.id}
              client={client}
              onDelete={onDelete}
              editingClient={editingClient}
              setEditingClient={setEditingClient}
            />
          ))}
        </tbody>
      </table>
    </div>
  );
}