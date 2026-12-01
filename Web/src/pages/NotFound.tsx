import { Link } from "react-router-dom";
import { useLocale } from "@/hooks/useLocale";
export default function NotFound() {
  const locale = useLocale();
  return (
    <div className="container-page py-20 text-center">
      <h1 className="text-5xl font-bold mb-2">404</h1>
      <p className="text-body mb-6">Page not found.</p>
      <Link to={`/${locale}`} className="text-brand-600">← Home</Link>
    </div>
  );
}
