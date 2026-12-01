import { Link, useParams, useLocation } from "react-router-dom";
import { useTranslation } from "react-i18next";
import { Menu, X, Globe } from "lucide-react";
import { useState } from "react";

const NAV = [
  { key: "home", path: "" },
  { key: "about", path: "about" },
  { key: "events", path: "events" },
  { key: "careers", path: "careers" },
  { key: "impact", path: "impact" },
  { key: "contact", path: "contact" },
];

export default function Header() {
  const { locale = "en" } = useParams();
  const { t, i18n } = useTranslation();
  const [open, setOpen] = useState(false);
  const other = locale === "en" ? "fr" : "en";
  const path = useLocation().pathname.replace(/^\/(en|fr)/, "") || "/";
  return (
    <header className="sticky top-0 z-40 bg-white/90 backdrop-blur border-b border-line">
      <div className="container-page flex items-center justify-between h-16">
        <Link to={`/${locale}`} className="flex items-center gap-2 font-bold text-brand-700">
          <span className="w-8 h-8 rounded-full bg-brand-500 text-white grid place-items-center text-sm">W</span>
          WTFC
        </Link>
        <nav className="hidden md:flex items-center gap-6 text-sm font-medium text-muted">
          {NAV.map((n) => (
            <Link key={n.key} to={`/${locale}/${n.path}`} className="hover:text-brand-600">
              {t(`nav.${n.key}`, n.key)}
            </Link>
          ))}
        </nav>
        <div className="flex items-center gap-3">
          <Link
            to={`/${other}${path}`}
            className="text-sm font-medium text-muted hover:text-brand-600 flex items-center gap-1"
            onClick={() => i18n.changeLanguage(other)}
          >
            <Globe size={16} /> {other.toUpperCase()}
          </Link>
          <Link to={`/${locale}/login`} className="hidden sm:inline text-sm font-medium text-brand-600">
            {t("nav.login", "Login")}
          </Link>
          <button className="md:hidden" onClick={() => setOpen(!open)} aria-label="menu">
            {open ? <X /> : <Menu />}
          </button>
        </div>
      </div>
      {open && (
        <div className="md:hidden border-t border-line bg-white">
          <div className="container-page py-4 flex flex-col gap-3">
            {NAV.map((n) => (
              <Link key={n.key} to={`/${locale}/${n.path}`} onClick={() => setOpen(false)} className="text-sm font-medium">
                {t(`nav.${n.key}`, n.key)}
              </Link>
            ))}
            <Link to={`/${locale}/login`} onClick={() => setOpen(false)}>{t("nav.login", "Login")}</Link>
          </div>
        </div>
      )}
    </header>
  );
}
