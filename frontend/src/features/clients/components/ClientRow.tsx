'use client';

import { motion } from 'framer-motion';
import { listItem } from '@/lib/animations';
import type { Client } from '../types';

interface ClientRowProps {
  client: Client;
  onDelete: (id: number) => void;
  editingClient?: Client | null;
  setEditingClient: (client: Client | null) => void;
}

export function ClientRow({ client, onDelete, editingClient, setEditingClient }: ClientRowProps) {
  return (
    <motion.tr
      key={client.id}
      initial={{ opacity: 0, x: -10 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: 10 }}
      variants={listItem}
      className="border-b border-gray-100 hover:bg-gray-50 transition-colors"
    >
      <td className="px-6 py-4 whitespace-nowrap">
        <span className="text-sm font-bold text-gray-900">{client.name}</span>
      </td>
      <td className="px-6 py-4 whitespace-nowrap">
        <span className="text-sm text-gray-600">{client.email}</span>
      </td>
      <td className="px-6 py-4 whitespace-nowrap">
        <span className="text-sm text-gray-600">{client.company || '-'}</span>
      </td>
      <td className="px-6 py-4 whitespace-nowrap">
        <span className="text-sm text-gray-600">{client.phone || '-'}</span>
      </td>
      <td className="px-6 py-4 whitespace-nowrap text-right">
        <div className="flex items-center justify-end gap-3">
          <button
            onClick={() => onDelete(client.id)}
            className="text-red-600 hover:text-red-800 text-sm font-medium"
          >
            Delete
          </button>
          <button
            onClick={() => setEditingClient(client)}
            className="text-blue-600 hover:text-blue-700 text-sm font-medium"
          >
            Edit
          </button>
        </div>
      </td>
    </motion.tr>
  );
}