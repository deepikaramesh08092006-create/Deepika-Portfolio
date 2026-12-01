export default function SkillsPage() {
  return (
    <main className="min-h-screen bg-[#120b24] p-8 text-white">
      <h1 className="text-3xl font-bold text-purple-300">
        Skills Management
      </h1>

      <p className="mt-4 text-gray-300">
        Manage your portfolio skills from the admin dashboard.
      </p>

      <a
        href="/admin"
        className="mt-6 inline-block rounded-lg bg-purple-600 px-5 py-3 text-white"
      >
        Back to Admin Dashboard
      </a>
    </main>
  );
}