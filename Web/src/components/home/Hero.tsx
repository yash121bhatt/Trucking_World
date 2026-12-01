import { useState, useEffect } from "react";
import { useParams } from "react-router-dom";
import { useTranslation } from "react-i18next";
import { ArrowUpRight, MapPin } from "lucide-react";
import { ButtonLink } from "../ui/Button";

const SLIDES = [
  { src: "/images/hero-a-truck.jpg", alt: "The WTFC branded tractor unit" },
  { src: "/images/hero-f-vests.jpg", alt: "WTFC members in high-visibility vests" },
  { src: "/images/hero-c-yard.jpg", alt: "Drivers and technicians at the yard" },
  { src: "/images/hero-b-members.jpg", alt: "WTFC members beside the trucks" },
  { src: "/images/hero-d-gathering.jpg", alt: "WTFC members at a gathering" },
  { src: "/images/hero-e-career-fair.jpg", alt: "WTFC members at a career fair" },
];

export default function Hero() {
  const { locale = "en" } = useParams();
  const { t } = useTranslation();
  const [selected, setSelected] = useState(0);
  useEffect(() => {
    const id = setInterval(() => setSelected((s) => (s + 1) % SLIDES.length), 6000);
    return () => clearInterval(id);
  }, []);
  return (
    <section className="relative isolate overflow-hidden bg-night min-h-[42rem]">
      {SLIDES.map((s, i) => (
        <img
          key={s.src}
          src={s.src}
          alt={i === selected ? s.alt : ""}
          className={`absolute inset-0 w-full h-full object-cover transition-opacity duration-700 ${i === selected ? "opacity-100" : "opacity-0"}`}
        />
      ))}
      <div className="scrim-hero absolute inset-0" aria-hidden="true" />
      <div className="scrim-bottom absolute inset-0" aria-hidden="true" />
      <div className="relative container-page flex flex-col justify-center min-h-[42rem] py-24">
        <div className="max-w-3xl">
          <p className="mb-5 inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.16em] text-white/90 backdrop-blur-sm">
            <span className="w-1.5 h-1.5 rounded-full bg-brand-400" aria-hidden="true" />
            {t("hero.eyebrow")}
          </p>
          <h1 className="text-4xl font-extrabold leading-[1.08] text-white sm:text-5xl lg:text-6xl">
            {t("hero.title")}
          </h1>
          <p className="mt-5 text-lg font-medium text-brand-100 sm:text-xl">{t("hero.subtitle")}</p>
          <p className="mt-4 max-w-2xl text-sm leading-relaxed text-white/75 sm:text-base">{t("hero.body")}</p>
          <div className="mt-8 flex flex-wrap items-center gap-3">
            <ButtonLink to={`/${locale}/join`} variant="primary">
              {t("cta.primary")} <ArrowUpRight className="w-4 h-4" />
            </ButtonLink>
            <ButtonLink to={`/${locale}/contact`} variant="onDark">
              <MapPin className="w-4 h-4" /> {t("cta.secondary")}
            </ButtonLink>
          </div>
        </div>
      </div>
      <div className="absolute inset-x-0 bottom-8 container-page">
        <div className="flex items-center gap-2.5">
          {SLIDES.map((_, i) => (
            <button key={i} onClick={() => setSelected(i)} aria-label={`Slide ${i + 1}`} className={`h-1.5 rounded-full transition-all duration-300 ${i === selected ? "w-9 bg-brand-400" : "w-1.5 bg-white/40 hover:bg-white/70"}`} />
          ))}
        </div>
      </div>
    </section>
  );
}
