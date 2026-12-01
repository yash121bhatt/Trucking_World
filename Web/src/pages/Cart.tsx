import { useMemo } from "react";
import { useCart } from "@/store/cart";
import { Link, useNavigate } from "react-router-dom";
import { useLocale } from "@/hooks/useLocale";

export default function Cart() {
  const locale = useLocale();
  const navigate = useNavigate();
  const items = useCart((s) => s.items);
  const remove = useCart((s) => s.remove);
  const clear = useCart((s) => s.clear);
  const total = useMemo(() => items.reduce((sum, i) => sum + i.price * i.qty, 0), [items]);
  return (
    <div className="container-page py-12">
      <h1 className="text-3xl font-bold mb-6">Cart</h1>
      {items.length === 0 ? (
        <p className="text-body">Your cart is empty. <Link to={`/${locale}/store`} className="text-brand-600">Shop now</Link></p>
      ) : (
        <>
          <ul className="space-y-3 mb-6">
            {items.map((i) => (
              <li key={i.slug} className="flex items-center justify-between border border-line rounded-lg p-4">
                <span>{i.name} × {i.qty}</span>
                <span className="flex items-center gap-4">
                  <span className="font-semibold">${(i.price * i.qty).toFixed(2)}</span>
                  <button onClick={() => remove(i.slug)} className="text-red-600 text-sm">Remove</button>
                </span>
              </li>
            ))}
          </ul>
          <div className="text-xl font-bold mb-4">Total: ${total.toFixed(2)}</div>
          <div className="flex gap-3">
            <button onClick={() => navigate(`/${locale}/checkout`)} className="bg-brand-500 text-white px-6 py-3 rounded-full font-semibold">Checkout</button>
            <button onClick={clear} className="border border-line px-6 py-3 rounded-full">Clear</button>
          </div>
        </>
      )}
    </div>
  );
}
