import { useParams, Link } from "react-router-dom";
import { useState } from "react";
import { useLocale } from "@/hooks/useLocale";
export default function EventRegister() {
  const { slug } = useParams();
  const locale = useLocale();
  const [done, setDone] = useState(false);
  if (done) return <div className="container-page py-20 text-center"><h1 className="text-3xl font-bold">Registered</h1><p className="text-body mt-2">You're registered for {slug}.</p><Link to={`/${locale}/events/${slug}`} className="text-brand-600">← Back</Link></div>;
  return (
    <div className="container-page py-12 max-w-2xl">
      <h1 className="text-3xl font-bold mb-6">Event Registration</h1>
      <form onSubmit={(e) => { e.preventDefault(); setDone(true); }} className="space-y-4">
        <input required placeholder="Full name" className="w-full border border-line rounded-lg px-4 py-2.5" />
        <input required type="email" placeholder="Email" className="w-full border border-line rounded-lg px-4 py-2.5" />
        <select className="w-full border border-line rounded-lg px-4 py-2.5">
          <option>General pass</option>
          <option>VIP pass</option>
        </select>
        <button type="submit" className="bg-brand-500 text-white px-6 py-3 rounded-full font-semibold">Register</button>
      </form>
    </div>
  );
}
