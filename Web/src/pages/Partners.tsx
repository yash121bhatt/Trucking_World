import { partners, corporateMembers } from "@/data/partners";
import { pick } from "@/lib/site";
import { useLocale } from "@/hooks/useLocale";

export default function Partners() {
  const locale = useLocale();
  return (
    <div className="container-page py-12">
      <h1 className="text-4xl font-bold mb-2">Corporate Partners</h1>
      <p className="text-body mb-8">Organizations supporting WTFC.</p>
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {partners.map((p, i) => (
          <div key={i} className="rounded-xl border border-line p-5">
            <div className="font-bold">{pick(p.title, locale)}</div>
            <div className="text-sm text-body mt-1">{pick(p.description ?? { en: "", fr: "" }, locale)}</div>
          </div>
        ))}
      </div>
      <h2 className="text-2xl font-bold mt-12 mb-4">Corporate members</h2>
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {corporateMembers.map((c, i) => (
          <div key={i} className="rounded-xl border border-line p-4 text-center">
            <div className="font-semibold">{pick(c, locale)}</div>
          </div>
        ))}
      </div>
    </div>
  );
}
