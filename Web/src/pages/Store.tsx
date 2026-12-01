import { Link } from "react-router-dom";
import { products } from "@/data/products";
import { useLocale } from "@/hooks/useLocale";

export default function Store() {
  const locale = useLocale();
  return (
    <div className="container-page py-12">
      <h1 className="text-4xl font-bold mb-2">WTFC Shop</h1>
      <p className="text-body mb-8">Official merchandise.</p>
      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {products.map((p) => (
          <Link key={p.slug} to={`/${locale}/store/${p.slug}`} className="rounded-xl border border-line overflow-hidden card-hover">
            <img src={p.image} alt={p.name} className="h-44 w-full object-cover" />
            <div className="p-4">
              <div className="font-bold">{p.name}</div>
              <div className="text-brand-600 font-semibold">${p.price.toFixed(2)}</div>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}
