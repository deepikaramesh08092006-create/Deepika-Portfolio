"use client";

import { useEffect, useState } from "react";
import { supabase } from "@/lib/supabase";
import { useRouter } from "next/navigation";

export default function ProfileManagement() {
  const router = useRouter();

  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [message, setMessage] = useState("");

  const [profile, setProfile] = useState({
    name: "",
    title: "",
    tagline: "",
    introduction: "",
    about: "",
    email: "",
    linkedin: "",
    github: "",
  });

  useEffect(() => {
    async function loadProfile() {
      const { data: { user } } = await supabase.auth.getUser();

      if (!user) {
        router.replace("/admin/login");
        return;
      }

      const { data: admin } = await supabase
        .from("admin_users")
        .select("user_id")
        .eq("user_id", user.id)
        .maybeSingle();

      if (!admin) {
        await supabase.auth.signOut();
        router.replace("/admin/login");
        return;
      }

      const { data, error } = await supabase
        .from("profile")
        .select("*")
        .limit(1)
        .maybeSingle();

      if (error) {
        setMessage(error.message);
      } else if (data) {
        setProfile({
          name: data.name ?? "",
          title: data.title ?? "",
          tagline: data.tagline ?? "",
          introduction: data.introduction ?? "",
          about: data.about ?? "",
          email: data.email ?? "",
          linkedin: data.linkedin ?? "",
          github: data.github ?? "",
        });
      }

      setLoading(false);
    }

    loadProfile();
  }, [router]);

  async function handleSave(e: React.FormEvent) {
    e.preventDefault();
    setSaving(true);
    setMessage("");

    const { data: existing } = await supabase
      .from("profile")
      .select("id")
      .limit(1)
      .maybeSingle();

    const result = existing
      ? await supabase
          .from("profile")
          .update(profile)
          .eq("id", existing.id)
      : await supabase.from("profile").insert(profile);

    if (result.error) {
      setMessage(result.error.message);
    } else {
      setMessage("Profile saved successfully!");
    }

    setSaving(false);
  }

  if (loading) {
    return (
      <main className="min-h-screen bg-[#130F22] p-8 text-white">
        Loading profile...
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-[#130F22] p-8 text-white">
      <div className="mx-auto max-w-4xl">
        <button
          onClick={() => router.push("/admin")}
          className="mb-6 text-[#C4B5FD] hover:underline"
        >
          ← Back to Dashboard
        </button>

        <h1 className="mb-2 text-3xl font-bold">
          Profile Management
        </h1>

        <p className="mb-8 text-[#D1D5DB]">
          Manage your portfolio introduction and contact information.
        </p>

        <form onSubmit={handleSave} className="space-y-5">
          {[
            ["name", "Full Name"],
            ["title", "Professional Title"],
            ["tagline", "Hero Tagline"],
            ["email", "Email"],
            ["linkedin", "LinkedIn URL"],
            ["github", "GitHub URL"],
          ].map(([key, label]) => (
            <div key={key}>
              <label className="mb-2 block text-sm text-[#C4B5FD]">
                {label}
              </label>
              <input
                value={profile[key as keyof typeof profile]}
                onChange={(e) =>
                  setProfile({ ...profile, [key]: e.target.value })
                }
                className="w-full rounded-lg border border-[#493765] bg-[#241C3A] p-3 text-white outline-none focus:border-[#A78BFA]"
              />
            </div>
          ))}

          <div>
            <label className="mb-2 block text-sm text-[#C4B5FD]">
              Introduction
            </label>
            <textarea
              rows={6}
              value={profile.introduction}
              onChange={(e) =>
                setProfile({ ...profile, introduction: e.target.value })
              }
              className="w-full rounded-lg border border-[#493765] bg-[#241C3A] p-3 text-white outline-none focus:border-[#A78BFA]"
            />
          </div>

          <div>
            <label className="mb-2 block text-sm text-[#C4B5FD]">
              About Me
            </label>
            <textarea
              rows={6}
              value={profile.about}
              onChange={(e) =>
                setProfile({ ...profile, about: e.target.value })
              }
              className="w-full rounded-lg border border-[#493765] bg-[#241C3A] p-3 text-white outline-none focus:border-[#A78BFA]"
            />
          </div>

          {message && (
            <p className="text-sm text-[#C4B5FD]">{message}</p>
          )}

          <button
            type="submit"
            disabled={saving}
            className="rounded-lg bg-[#A78BFA] px-6 py-3 font-semibold text-[#130F22] hover:bg-[#C4B5FD] disabled:opacity-50"
          >
            {saving ? "Saving..." : "Save Profile"}
          </button>
        </form>
      </div>
    </main>
  );
}