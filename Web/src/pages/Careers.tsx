import { Link } from "react-router-dom";
import { jobs } from "@/data/jobs";
import { pick } from "@/lib/site";
import { useLocale } from "@/hooks/useLocale";

export default function Careers() {
  const locale = useLocale();
  return (
    <div className="container-page py-12">
      <h1 className="text-4xl font-bold mb-2">Career Board</h1>
      <p className="text-body mb-8">Opportunities across the Canadian trucking industry.</p>
      <div className="grid gap-6 md:grid-cols-2">
        {jobs.map((j) => (
          <Link key={j.slug} to={`/${locale}/careers/${j.slug}`} className="rounded-xl border border-line p-6 card-hover bg-white">
            <div className="text-xs text-brand-600 font-semibold mb-1">{pick(j.company, locale)} · {pick(j.location, locale)}</div>
            <h3 className="text-xl font-bold mb-2">{pick(j.title, locale)}</h3>
            <p className="text-sm text-body line-clamp-2">{pick(j.overview, locale)}</p>
            <div className="mt-3 text-xs text-muted">{j.employmentType} · {j.posted}</div>
          </Link>
        ))}
      </div>
    </div>
  );
}
