'use client';

import { motion } from 'framer-motion';

interface SpinnerProps {
  label?: string;
  fullPage?: boolean;
}

export function Spinner({ label = 'Loading...', fullPage = false }: SpinnerProps) {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className={`flex flex-col items-center justify-center gap-3 ${fullPage ? 'min-h-screen bg-gray-50' : 'py-12'}`}
      role="status"
      aria-live="polite"
    >
      <div className="h-8 w-8 animate-spin rounded-full border-4 border-gray-200 border-t-blue-600" />
      <p className="text-sm text-gray-600">{label}</p>
    </motion.div>
  );
}