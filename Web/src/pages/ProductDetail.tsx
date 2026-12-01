import { useParams, Link } from "react-router-dom";
import { products } from "@/data/products";
import { useCart } from "@/store/cart";
import { useLocale } from "@/hooks/useLocale";

export default function ProductDetail() {
  const { slug } = useParams();
  const locale = useLocale();
  const product = products.find((p) => p.slug === slug);
  const add = useCart((s) => s.add);
  if (!product) return <div className="container-page py-12">Product not found.</div>;
  return (
    <div className="container-page py-12 grid gap-8 md:grid-cols-2">
      <img src={product.image} alt={product.name} className="rounded-xl w-full h-80 object-cover" />
      <div>
        <h1 className="text-3xl font-bold mb-2">{product.name}</h1>
        <div className="text-2xl font-bold text-brand-600 mb-4">${product.price.toFixed(2)}</div>
        <p className="text-body mb-6">{product.description}</p>
        <button onClick={() => add({ slug: product.slug, name: product.name, price: product.price })} className="bg-brand-500 text-white px-6 py-3 rounded-full font-semibold">Add to cart</button>
        <Link to={`/${locale}/store`} className="block mt-4 text-brand-600 text-sm">← Back to shop</Link>
      </div>
    </div>
  );
}
