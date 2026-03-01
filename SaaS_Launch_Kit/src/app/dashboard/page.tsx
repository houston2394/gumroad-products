"use client";
import { useEffect, useState } from 'react';
import { supabase as getSupabase } from '@/lib/supabase';

export default function DashboardPage() {
  const [user, setUser] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const getUser = async () => {
      const { data: { user } } = await getSupabase().auth.getUser();
      if (!user) {
        window.location.href = '/login';
        return;
      }
      setUser(user);
      setLoading(false);
    };
    getUser();
  }, []);

  if (loading) {
    return (
      <main className="flex min-h-screen items-center justify-center bg-zinc-50">
        <p className="text-zinc-500">Loading...</p>
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-zinc-50 p-8">
      <div className="max-w-5xl mx-auto">
        <div className="flex items-center justify-between mb-8">
          <h1 className="text-3xl font-bold text-zinc-900">Dashboard</h1>
          <button
            onClick={async () => {
              await getSupabase().auth.signOut();
              window.location.href = '/';
            }}
            className="text-sm text-zinc-500 hover:text-zinc-900 transition-colors"
          >
            Sign Out
          </button>
        </div>

        <div className="bg-white rounded-2xl border border-zinc-200 p-6 mb-6">
          <h2 className="text-lg font-semibold text-zinc-900 mb-2">Welcome back</h2>
          <p className="text-zinc-500">{user?.email}</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="bg-white rounded-2xl border border-zinc-200 p-6">
            <p className="text-sm text-zinc-500">Total Revenue</p>
            <p className="text-3xl font-bold text-zinc-900 mt-1">$0.00</p>
          </div>
          <div className="bg-white rounded-2xl border border-zinc-200 p-6">
            <p className="text-sm text-zinc-500">Active Users</p>
            <p className="text-3xl font-bold text-zinc-900 mt-1">0</p>
          </div>
          <div className="bg-white rounded-2xl border border-zinc-200 p-6">
            <p className="text-sm text-zinc-500">Conversion Rate</p>
            <p className="text-3xl font-bold text-zinc-900 mt-1">0%</p>
          </div>
        </div>
      </div>
    </main>
  );
}
