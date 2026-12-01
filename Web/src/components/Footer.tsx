import { Link, useParams } from "react-router-dom";
import { useTranslation } from "react-i18next";

export default function Footer() {
  const { locale = "en" } = useParams();
  const { t } = useTranslation();
  return (
    <footer className="bg-night text-white/80 mt-16">
      <div className="container-page py-12 grid gap-8 md:grid-cols-4 text-sm">
        <div>
          <div className="font-bold text-white text-lg">WTFC</div>
          <p className="mt-2 text-white/60">{t("footer.tagline", "Women's Trucking Federation of Canada")}</p>
        </div>
        <div>
          <div className="font-semibold text-white mb-3">{t("footer.explore", "Explore")}</div>
          <ul className="space-y-2">
            <li><Link to={`/${locale}/about`} className="hover:text-white">About</Link></li>
            <li><Link to={`/${locale}/events`} className="hover:text-white">Events</Link></li>
            <li><Link to={`/${locale}/careers`} className="hover:text-white">Careers</Link></li>
            <li><Link to={`/${locale}/impact`} className="hover:text-white">Impact</Link></li>
          </ul>
        </div>
        <div>
          <div className="font-semibold text-white mb-3">{t("footer.getInvolved", "Get involved")}</div>
          <ul className="space-y-2">
            <li><Link to={`/${locale}/join`} className="hover:text-white">Join</Link></li>
            <li><Link to={`/${locale}/sponsorship`} className="hover:text-white">Sponsorship</Link></li>
            <li><Link to={`/${locale}/newsletter`} className="hover:text-white">Newsletter</Link></li>
            <li><Link to={`/${locale}/contact`} className="hover:text-white">Contact</Link></li>
          </ul>
        </div>
        <div>
          <div className="font-semibold text-white mb-3">{t("footer.contact", "Contact")}</div>
          <p>inquiries@wtfc.ca</p>
          <p className="mt-2 text-white/60">© {new Date().getFullYear()} WTFC</p>
        </div>
      </div>
    </footer>
  );
}
