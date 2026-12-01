"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { supabase } from "@/lib/supabase";

export default function AdminLogin() {
  const router = useRouter();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");

  async function handleLogin(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setLoading(true);
    setMessage("");

    const { error } = await supabase.auth.signInWithPassword({
      email,
      password,
    });

    if (error) {
      setMessage(error.message);
      setLoading(false);
      return;
    }

    router.replace("/admin");
    router.refresh();
  }

  return (
    <main className="flex min-h-screen items-center justify-center bg-[#130F22] p-6 text-white">
      <form
        onSubmit={handleLogin}
        className="w-full max-w-md rounded-2xl border border-[#493765] bg-[#241C3A] p-8"
      >
        <h1 className="mb-2 text-3xl font-bold text-[#C4B5FD]">
          Admin Login
        </h1>

        <p className="mb-6 text-gray-400">
          Sign in to manage your portfolio.
        </p>

        <label className="mb-2 block text-sm text-[#C4B5FD]">
          Email
        </label>

        <input
          type="email"
          required
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          className="mb-5 w-full rounded-lg border border-[#493765] bg-[#130F22] p-3 text-white"
        />

        <label className="mb-2 block text-sm text-[#C4B5FD]">
          Password
        </label>

        <input
          type="password"
          required
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          className="mb-5 w-full rounded-lg border border-[#493765] bg-[#130F22] p-3 text-white"
        />

        {message && (
          <p className="mb-4 text-sm text-red-300">{message}</p>
        )}

        <button
          type="submit"
          disabled={loading}
          className="w-full rounded-lg bg-[#A78BFA] px-6 py-3 font-semibold text-[#130F22] disabled:opacity-50"
        >
          {loading ? "Signing in..." : "Login"}
        </button>
      </form>
    </main>
  );
}