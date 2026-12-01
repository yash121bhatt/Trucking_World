import { useLocale } from "@/hooks/useLocale";
export default function Dashboard() {
  const locale = useLocale();
  return (
    <div className="container-page py-12">
      <h1 className="text-3xl font-bold mb-6">Member Dashboard</h1>
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4 mb-8">
        {["Saved Jobs", "Saved Events", "Applications", "Mentorship"].map((s) => (
          <div key={s} className="rounded-xl border border-line p-5">
            <div className="text-2xl font-bold text-brand-600">0</div>
            <div className="text-sm text-muted">{s}</div>
          </div>
        ))}
      </div>
      <p className="text-body">Welcome back. Demo dashboard (local data).</p>
    </div>
  );
}
