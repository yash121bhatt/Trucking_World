import { useParams, Link } from "react-router-dom";
import { jobs } from "@/data/jobs";
import { pick } from "@/lib/site";
import { useLocale } from "@/hooks/useLocale";

export default function CareerDetail() {
  const { slug } = useParams();
  const locale = useLocale();
  const job = jobs.find((j) => j.slug === slug);
  if (!job) return <div className="container-page py-12">Job not found.</div>;
  return (
    <div className="container-page py-12 max-w-4xl">
      <Link to={`/${locale}/careers`} className="text-brand-600 text-sm">← Back to careers</Link>
      <h1 className="text-4xl font-bold mt-4 mb-1">{pick(job.title, locale)}</h1>
      <p className="text-body mb-6">{pick(job.company, locale)} · {pick(job.location, locale)} · {job.employmentType}</p>
      <h2 className="text-2xl font-bold mb-2">Overview</h2>
      <p className="text-body mb-6">{pick(job.overview, locale)}</p>
      <h2 className="text-2xl font-bold mb-2">Responsibilities</h2>
      <ul className="list-disc pl-6 text-body mb-6 space-y-1">
        {job.responsibilities.map((r, i) => <li key={i}>{pick(r, locale)}</li>)}
      </ul>
      <h2 className="text-2xl font-bold mb-2">Requirements</h2>
      <ul className="list-disc pl-6 text-body mb-6 space-y-1">
        {job.requirements.map((r, i) => <li key={i}>{pick(r, locale)}</li>)}
      </ul>
      <h2 className="text-2xl font-bold mb-2">Benefits</h2>
      <ul className="list-disc pl-6 text-body mb-6 space-y-1">
        {job.benefits.map((r, i) => <li key={i}>{pick(r, locale)}</li>)}
      </ul>
      <Link to={`/${locale}/careers/${job.slug}/apply`} className="inline-block bg-brand-500 text-white px-6 py-3 rounded-full font-semibold">
        Apply now
      </Link>
    </div>
  );
}
