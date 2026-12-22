'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import Link from 'next/link';
import InputField from '@/components/ui/InputField';
import { useAuth } from '../hooks/useAuth';
import type { RegisterFormData } from '../types';

export function RegisterForm() {
  const [form, setForm] = useState<RegisterFormData>({
    name: '',
    email: '',
    password: '',
    password_confirmation: '',
  });
  const { handleRegister, loading } = useAuth();

  const handleChange = (field: keyof RegisterFormData, value: string) => {
    setForm((prev) => ({ ...prev, [field]: value }));
  };

  return (
    <main className="min-h-screen flex items-center justify-center bg-gradient-to-br from-gray-50 to-gray-100">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.5 }}
        className="w-full max-w-md mx-auto px-4 sm:px-6 lg:px-8"
      >
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5 }}
          className="bg-white rounded-2xl shadow-2xl p-10 max-w-md w-full"
        >
          <div className="text-center mb-10">
            <div className="w-12 h-12 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <svg className="w-6 h-6 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M18 9v3m0 0v3m0-3h3m-3 0h-3m-2-5a4 4 0 11-8 0 4 4 0 018 0zM3 20a6 6 0 0112 0v1H3v-1z" />
              </svg>
            </div>
            <h1 className="text-3xl font-bold text-gray-900">Create Account</h1>
            <p className="mt-2 text-gray-600">Join us today to manage your projects</p>
          </div>

          <form
            onSubmit={(e) => {
              e.preventDefault();
              void handleRegister(form);
            }}
            className="space-y-6"
          >
            <InputField
              id="name"
              label="Full Name"
              value={form.name}
              onChange={(e) => handleChange('name', e.target.value)}
              required
              placeholder="John Doe"
            />
            <InputField
              id="email"
              label="Email Address"
              type="email"
              value={form.email}
              onChange={(e) => handleChange('email', e.target.value)}
              required
              placeholder="you@example.com"
            />
            <InputField
              id="password"
              label="Password"
              type="password"
              value={form.password}
              onChange={(e) => handleChange('password', e.target.value)}
              required
              placeholder="••••••••"
              showPasswordToggle
            />
            <InputField
              id="password_confirmation"
              label="Confirm Password"
              type="password"
              value={form.password_confirmation}
              onChange={(e) => handleChange('password_confirmation', e.target.value)}
              required
              placeholder="••••••••"
              showPasswordToggle
            />

            <button
              type="submit"
              disabled={loading}
              className="w-full py-4 px-4 bg-green-600 text-white font-bold rounded-xl hover:bg-green-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-green-500 disabled:opacity-50 disabled:cursor-not-allowed transition-all"
            >
              {loading ? 'Creating account...' : 'Create Account'}
            </button>
          </form>

          <div className="mt-8 text-center">
            <p className="text-sm text-gray-600">
              Already have an account?{' '}
              <Link href="/login" className="text-blue-600 hover:text-blue-500 font-medium">
                Sign in
              </Link>
            </p>
          </div>
        </motion.div>
      </motion.div>
    </main>
  );
}