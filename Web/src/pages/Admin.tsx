export default function Admin() {
  return (
    <div className="container-page py-12">
      <h1 className="text-3xl font-bold mb-6">Admin Dashboard</h1>
      <p className="text-body">Admin tools (demo). Manage members, events, products.</p>
      <div className="grid gap-4 sm:grid-cols-3 mt-6">
        {["Members", "Events", "Products"].map((s) => (
          <div key={s} className="rounded-xl border border-line p-5">
            <div className="font-bold">{s}</div>
            <div className="text-sm text-muted">Manage {s.toLowerCase()}</div>
          </div>
        ))}
      </div>
    </div>
  );
}
