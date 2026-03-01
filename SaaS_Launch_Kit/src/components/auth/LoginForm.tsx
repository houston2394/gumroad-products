"use client";
import { useState } from 'react';
import { supabase as getSupabase } from '@/lib/supabase';

export function LoginForm() {
  const [email, setEmail] = useState('');
  const [loading, setLoading] = useState(false);

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    const { error } = await getSupabase().auth.signInWithOtp({ email });
    if (error) alert(error.message);
    else alert('Check your email for the login link!');
    setLoading(false);
  };

  return (
    <form onSubmit={handleLogin} className="flex flex-col gap-4 w-full max-w-sm">
      <input
        type="email"
        placeholder="Enter your email"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        className="px-4 py-2 border rounded-md text-black"
        required
      />
      <button 
        type="submit" 
        disabled={loading}
        className="bg-black text-white px-4 py-2 rounded-md hover:bg-zinc-800 disabled:opacity-50"
      >
        {loading ? 'Sending link...' : 'Sign In with Magic Link'}
      </button>
    </form>
  );
}
