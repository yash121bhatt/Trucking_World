import { useExperience } from "@/store/experience";
import { lazy, Suspense } from "react";
const Experience = lazy(() => import("@/experience3d/Experience"));
import Hero from "@/components/home/Hero";
import { Link, useParams } from "react-router-dom";
import { useTranslation } from "react-i18next";

export default function Home() {
  const { entered, skipped } = useExperience();
  const { locale = "en" } = useParams();
  const { t } = useTranslation();

  if (!entered && !skipped) {
    return <Suspense fallback={<div className="fixed inset-0 bg-night" />}><Experience /></Suspense>;
  }

  return (
    <div>
      <Hero />
      <section className="container-page py-16">
        <h2 className="text-3xl font-bold mb-4">{t("quickLinks.title", "Quick links")}</h2>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {[
            { key: "events", to: "events", img: "/images/events-1.jpg" },
            { key: "careers", to: "careers", img: "/images/hero-e-career-fair.jpg" },
            { key: "impact", to: "impact", img: "/images/group.jpg" },
            { key: "join", to: "join", img: "/images/hero-b-members.jpg" },
          ].map((c) => (
            <Link key={c.key} to={`/${locale}/${c.to}`} className="group rounded-xl overflow-hidden border border-line card-hover">
              <img src={c.img} alt={c.key} className="h-40 w-full object-cover" />
              <div className="p-4 font-semibold group-hover:text-brand-600">{t(`nav.${c.key}`, c.key)}</div>
            </Link>
          ))}
        </div>
      </section>
      <section className="band-surface py-16">
        <div className="container-page grid gap-8 md:grid-cols-3">
          <div>
            <h3 className="text-2xl font-bold mb-2">{t("mission.title", "Our mission")}</h3>
            <p className="text-body">{t("mission.body", "Empowering women in trucking across Canada.")}</p>
          </div>
          <div>
            <h3 className="text-2xl font-bold mb-2">{t("offer.title", "What we offer")}</h3>
            <p className="text-body">{t("offer.body", "Mentorship, careers, events and community.")}</p>
          </div>
          <div>
            <h3 className="text-2xl font-bold mb-2">{t("cta.title", "Join us")}</h3>
            <Link to={`/${locale}/join`} className="inline-block mt-2 bg-brand-500 text-white px-5 py-2.5 rounded-full font-semibold">
              {t("cta.primary", "Join")}
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
