import { useState } from "react";
import { useCart } from "@/store/cart";
import { useLocale } from "@/hooks/useLocale";
export default function Checkout() {
  const locale = useLocale();
  const clear = useCart((s) => s.clear);
  const total = useCart((s) => s.total());
  const [done, setDone] = useState(false);
  if (done) return <div className="container-page py-20 text-center"><h1 className="text-3xl font-bold">Order placed</h1><p className="text-body mt-2">Thank you for your purchase.</p></div>;
  return (
    <div className="container-page py-12 max-w-2xl">
      <h1 className="text-3xl font-bold mb-6">Checkout</h1>
      <p className="text-body mb-4">Total: ${total.toFixed(2)}</p>
      <form onSubmit={(e) => { e.preventDefault(); clear(); setDone(true); }} className="space-y-4">
        <input required placeholder="Full name" className="w-full border border-line rounded-lg px-4 py-2.5" />
        <input required placeholder="Address" className="w-full border border-line rounded-lg px-4 py-2.5" />
        <input required placeholder="Card number" className="w-full border border-line rounded-lg px-4 py-2.5" />
        <button type="submit" className="w-full bg-brand-500 text-white py-3 rounded-full font-semibold">Pay ${total.toFixed(2)}</button>
      </form>
    </div>
  );
}
