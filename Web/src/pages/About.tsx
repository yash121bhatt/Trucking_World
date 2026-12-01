import { milestones, board } from "@/data/org";
import { pick } from "@/lib/site";
import { useLocale } from "@/hooks/useLocale";
import { STATS } from "@/data/stats";

export default function About() {
  const locale = useLocale();
  return (
    <div>
      <div className="bg-night text-white py-20">
        <div className="container-page">
          <h1 className="text-4xl font-bold">About WTFC</h1>
          <p className="text-white/70 mt-3 max-w-2xl">Women's Trucking Federation of Canada — diversity that delivers.</p>
        </div>
      </div>
      <div className="container-page py-12">
        <h2 className="text-2xl font-bold mb-4">Milestones</h2>
        <div className="space-y-4 border-l-2 border-brand-500 pl-6">
          {milestones.map((m, i) => (
            <div key={i}>
              <div className="text-brand-600 font-bold">{m.year}</div>
              <div className="font-semibold">{pick(m.title, locale)}</div>
              <div className="text-body text-sm">{pick(m.text, locale)}</div>
            </div>
          ))}
        </div>
        <h2 className="text-2xl font-bold mt-12 mb-4">Board of Directors</h2>
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {board.map((b, i) => (
            <div key={i} className="rounded-xl border border-line p-5">
              <div className="font-bold">{pick(b.name, locale)}</div>
              <div className="text-sm text-brand-600 mb-2">{pick(b.role, locale)}</div>
              <p className="text-sm text-body">{pick(b.bio, locale)}</p>
            </div>
          ))}
        </div>
        <h2 className="text-2xl font-bold mt-12 mb-4">Impact at a glance</h2>
        <div className="grid gap-4 sm:grid-cols-4">
          {STATS.slice(0, 4).map((s) => (
            <div key={s.key} className="text-center">
              <div className="text-3xl font-bold text-brand-600">{s.value}{s.suffix}</div>
              <div className="text-sm text-muted">{s.key}</div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
