import { Link, useParams } from "react-router-dom";
import { useTranslation } from "react-i18next";
import { events, type Event } from "@/data/events";
import { pick } from "@/lib/site";
import { useLocale } from "@/hooks/useLocale";

export default function Events() {
  const locale = useLocale();
  const { t } = useTranslation();
  const now = new Date();
  const upcoming = events.filter((e) => new Date(e.startDate) >= now);
  const past = events.filter((e) => new Date(e.startDate) < now);
  const list = upcoming.length ? upcoming : events;
  return (
    <div className="container-page py-12">
      <h1 className="text-4xl font-bold mb-2">{t("eventsPage.title", "Events")}</h1>
      <p className="text-body mb-8">{t("eventsPage.subtitle", "WTFC events across Canada")}</p>
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {list.map((e) => (
          <Link key={e.slug} to={`/${locale}/events/${e.slug}`} className="rounded-xl overflow-hidden border border-line card-hover bg-white">
            <img src={e.image} alt={pick(e.title, locale)} className="h-44 w-full object-cover" />
            <div className="p-5">
              <div className="text-xs text-brand-600 font-semibold mb-1">{pick(e.city, locale)}, {pick(e.province, locale)}</div>
              <h3 className="font-bold text-lg mb-2">{pick(e.title, locale)}</h3>
              <p className="text-sm text-body line-clamp-2">{pick(e.excerpt, locale)}</p>
              <div className="mt-3 text-xs text-muted">{e.startDate}</div>
            </div>
          </Link>
        ))}
      </div>
      {past.length > 0 && upcoming.length > 0 && (
        <div className="mt-12">
          <h2 className="text-2xl font-bold mb-4">Past events</h2>
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {past.map((e) => (
              <Link key={e.slug} to={`/${locale}/events/${e.slug}`} className="rounded-xl overflow-hidden border border-line bg-surface opacity-80">
                <img src={e.image} alt={pick(e.title, locale)} className="h-32 w-full object-cover" />
                <div className="p-4">
                  <h3 className="font-semibold">{pick(e.title, locale)}</h3>
                  <div className="text-xs text-muted mt-1">{e.startDate}</div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
