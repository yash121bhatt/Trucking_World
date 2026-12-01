import { useParams, Link } from "react-router-dom";
import { events } from "@/data/events";
import { pick } from "@/lib/site";
import { useLocale } from "@/hooks/useLocale";

export default function EventDetail() {
  const { slug } = useParams();
  const locale = useLocale();
  const event = events.find((e) => e.slug === slug);
  if (!event) return <div className="container-page py-12">Event not found.</div>;
  return (
    <div>
      <div className="relative h-72 bg-night">
        <img src={event.image} alt={pick(event.title, locale)} className="w-full h-full object-cover opacity-60" />
        <div className="absolute inset-0 scrim-hero" />
        <div className="absolute bottom-0 container-page pb-8 text-white">
          <h1 className="text-4xl font-bold">{pick(event.title, locale)}</h1>
          <p className="mt-2 text-white/80">{event.startDate} · {pick(event.venue, locale)}, {pick(event.city, locale)}</p>
        </div>
      </div>
      <div className="container-page py-12 grid gap-8 md:grid-cols-3">
        <div className="md:col-span-2 space-y-4">
          {event.body.map((b, i) => (
            <p key={i} className="text-body leading-relaxed">{pick(b, locale)}</p>
          ))}
          {event.schedule && (
            <div className="mt-6">
              <h2 className="text-2xl font-bold mb-3">Schedule</h2>
              <ul className="space-y-2">
                {event.schedule.map((s, i) => (
                  <li key={i} className="border-l-2 border-brand-500 pl-4">
                    <div className="font-semibold text-sm">{pick(s.time, locale)}</div>
                    <div className="text-body text-sm">{pick(s.title, locale)}</div>
                  </li>
                ))}
              </ul>
            </div>
          )}
          {event.speakers && (
            <div className="mt-6">
              <h2 className="text-2xl font-bold mb-3">Speakers</h2>
              <ul className="space-y-2">
                {event.speakers.map((s, i) => (
                  <li key={i}>
                    <span className="font-semibold">{pick(s.name, locale)}</span>
                    <span className="text-muted text-sm"> — {pick(s.role, locale)}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>
        <aside className="space-y-4">
          <div className="rounded-xl border border-line p-5 bg-surface">
            <div className="font-semibold mb-2">Location</div>
            <div className="text-sm text-body">{pick(event.address, locale)}</div>
            <div className="text-sm text-body">{pick(event.city, locale)}, {pick(event.province, locale)}</div>
          </div>
          {event.fees && (
            <div className="rounded-xl border border-line p-5">
              <div className="font-semibold mb-2">Fees</div>
              <ul className="space-y-1 text-sm">
                {event.fees.map((f, i) => (
                  <li key={i} className="flex justify-between"><span>{pick(f.label, locale)}</span><span className="font-semibold">{f.amount}</span></li>
                ))}
              </ul>
            </div>
          )}
          {event.registrationOpen && (
            <Link to={`/${locale}/events/${event.slug}/register`} className="block text-center bg-brand-500 text-white px-5 py-3 rounded-full font-semibold">
              Register
            </Link>
          )}
          <Link to={`/${locale}/events`} className="block text-center text-brand-600 text-sm">← Back to events</Link>
        </aside>
      </div>
    </div>
  );
}
