"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { supabase } from "@/lib/supabase";

export default function AdminDashboard() {
  const router = useRouter();
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function checkAdmin() {
      const { data: { user }, error } = await supabase.auth.getUser();

      if (error || !user) {
        router.replace("/admin/login");
        return;
      }

      const { data: admin, error: adminError } = await supabase
        .from("admin_users")
        .select("user_id")
        .eq("user_id", user.id)
        .maybeSingle();

      if (adminError || !admin) {
        await supabase.auth.signOut();
        router.replace("/admin/login");
        return;
      }

      setLoading(false);
    }

    checkAdmin();
  }, [router]);

  async function handleLogout() {
    await supabase.auth.signOut();
    router.replace("/admin/login");
  }

  if (loading) {
    return (
      <main className="flex min-h-screen items-center justify-center bg-[#130F22] text-white">
        Checking admin access...
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-[#130F22] p-8 text-white">
      <h1 className="mb-4 text-3xl font-bold">
        Admin Dashboard
      </h1>

      <p className="mb-6 text-[#D1D5DB]">
        Welcome to your portfolio administration panel.
      </p>

      <button
        onClick={handleLogout}
        className="rounded-lg bg-[#A78BFA] px-6 py-3 font-semibold text-[#130F22]"
      >
        Logout
      </button>
    </main>
  );
}