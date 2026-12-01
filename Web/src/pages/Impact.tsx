import { STATS } from "@/data/stats";
import { pick } from "@/lib/site";

export default function Impact() {
  return (
    <div className="container-page py-12">
      <h1 className="text-4xl font-bold mb-2">Impact</h1>
      <p className="text-body mb-8">Our outcomes and transparency.</p>
      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {STATS.map((s) => (
          <div key={s.key} className="rounded-xl border border-line p-6 text-center">
            <div className="text-4xl font-bold text-brand-600">{s.value}{s.suffix}</div>
            <div className="text-sm text-muted mt-2">{s.key}</div>
          </div>
        ))}
      </div>
    </div>
  );
}
