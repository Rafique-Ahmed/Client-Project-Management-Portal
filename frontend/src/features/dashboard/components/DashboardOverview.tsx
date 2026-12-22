'use client';

import Link from 'next/link';
import { motion } from 'framer-motion';
import { pageVariants } from '@/lib/animations';
import { useDashboard } from '../hooks/useDashboard';
import { DASHBOARD_QUICK_ACTIONS } from '../types';

export function DashboardOverview() {
  const { user, handleLogout } = useDashboard();

  const stats = [
    { label: 'Clients', value: '5', icon: '👥', color: 'bg-blue-100 text-blue-600' },
    { label: 'Projects', value: '8', icon: '📁', color: 'bg-green-100 text-green-600' },
    { label: 'Tasks', value: '15', icon: '✅', color: 'bg-purple-100 text-purple-600' },
    { label: 'Completed', value: '5', icon: '🎯', color: 'bg-orange-100 text-orange-600' },
  ];

  return (
    <main className="min-h-screen bg-gray-50">
      <motion.div initial="initial" animate="animate" exit="exit" variants={pageVariants}>
        <div className="bg-white border-b border-gray-200 p-6">
          <div className="flex justify-between items-center py-6">
            <div>
              <h1 className="text-2xl font-bold text-gray-900">Dashboard</h1>
              <p className="text-gray-600">
                Welcome back, {user?.name || 'User'}!
              </p>
            </div>
            <div className="flex items-center gap-4">
              <span className="text-sm text-gray-600">{user?.email || ''}</span>
            </div>
          </div>
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          {/* Stats Cards */}
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-10"
          >
            {stats.map((stat, idx) => (
              <div
                key={stat.label}
                className="bg-white rounded-xl border border-gray-200 p-6 shadow-sm hover:shadow-md transition-shadow"
              >
                <div className={`flex items-center gap-3`}>
                  <div className={`w-10 h-10 rounded-lg flex items-center justify-center ${stat.color}`}>
                    {stat.icon}
                  </div>
                  <div className="ml-3">
                    <p className="text-sm font-semibold text-gray-900">{stat.value}</p>
                    <p className="text-xs text-gray-500">{stat.label}</p>
                  </div>
                </div>
              </div>
            ))}
          </motion.div>

          {/* Quick Actions */}
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="mb-8"
          >
            <h2 className="text-lg font-bold text-gray-900 mb-6 flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-blue-600"></span>
              Quick Actions
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {DASHBOARD_QUICK_ACTIONS.map((action) => (
                <Link
                  key={action.href}
                  href={action.href}
                  className="group bg-white rounded-xl border border-gray-200 p-6 hover:shadow-lg transition-all hover:border-blue-200"
                >
                  <div className="w-10 h-10 rounded-lg bg-blue-50 flex items-center justify-center mb-3 text-blue-600 group-hover:bg-blue-100 transition-colors">
                    {action.href === '/clients' ? '👥' : action.href === '/projects' ? '📁' : '✅'}
                  </div>
                  <h3 className="text-lg font-medium text-gray-900 mb-2 group-hover:text-blue-600 transition-colors">
                    {action.title}
                  </h3>
                  <p className="text-sm text-gray-600">{action.description}</p>
                </Link>
              ))}
            </div>
          </motion.div>
        </div>
      </motion.div>
    </main>
  );
}