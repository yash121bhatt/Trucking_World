import { Outlet, useParams, Link, useLocation } from "react-router-dom";
import { useTranslation } from "react-i18next";
import Header from "../components/Header";
import Footer from "../components/Footer";

export default function LocaleLayout() {
  const { locale } = useParams();
  const { i18n } = useTranslation();
  if (locale && i18n.language !== locale) i18n.changeLanguage(locale);
  return (
    <div className="min-h-screen flex flex-col bg-white text-ink">
      <Header />
      <main className="flex-1">
        <Outlet />
      </main>
      <Footer />
    </div>
  );
}
