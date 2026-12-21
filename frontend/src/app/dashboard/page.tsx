"use client";

import { useEffect, useState } from "react";
import { toast } from "react-toastify";
import Link from "next/link";

export default function DashboardPage() {
  const [user, setUser] = useState<any>(null);

  useEffect(() => {
    const token = localStorage.getItem("token");
    if (!token) {
      toast.warning("Please log in");
      window.location.href = "/login";
      return;
    }
    const userStr = localStorage.getItem("user");
    if (userStr) {
      setUser(JSON.parse(userStr));
    }
  }, []);

  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    window.location.href = "/login";
  };

  return (
    <main className="min-h-screen bg-gray-50">
      <div className="bg-white border-b border-gray-200 p-6">
        <div className="flex justify-between items-center py-6">
          <div>
            <h1 className="text-2xl font-bold text-gray-900">Dashboard</h1>
            <p className="text-gray-600">Welcome back, {user?.name || "User"}!</p>
          </div>
          <div className="flex items-center gap-4">
            <span className="text-sm text-gray-600">{user?.email || ""}</span>
            <button onClick={handleLogout} className="px-4 py-2 bg-red-600 text-white rounded-md text-sm font-medium transition-colors">
              Sign Out
            </button>
          </div>
        </div>
      </div>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <h2 className="text-lg font-bold text-gray-900 mb-6">Quick Actions</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <Link href="/clients" className="bg-white p-6 rounded-lg border border-gray-300 hover:bg-gray-50 transition-colors">
            <h3 className="text-lg font-medium text-gray-900 mb-2">Manage Clients</h3>
            <p className="text-sm text-gray-600">View, add, and edit clients</p>
          </Link>
          <Link href="/projects" className="bg-white p-6 rounded-lg border border-gray-300 hover:bg-gray-50 transition-colors">
            <h3 className="text-lg font-medium text-gray-900 mb-2">Manage Projects</h3>
            <p className="text-sm text-gray-600">Create and track projects</p>
          </Link>
          <Link href="/tasks" className="bg-white p-6 rounded-lg border border-gray-300 hover:bg-gray-50 transition-colors">
            <h3 className="text-lg font-medium text-gray-900 mb-2">Manage Tasks</h3>
            <p className="text-sm text-gray-600">Track task progress</p>
          </Link>
        </div>
      </div>
    </main>
  );
}