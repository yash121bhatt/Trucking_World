import { useParams, Link } from "react-router-dom";
import { useLocale } from "@/hooks/useLocale";
import { useState } from "react";

export default function CareerApply() {
  const { slug } = useParams();
  const locale = useLocale();
  const [submitted, setSubmitted] = useState(false);
  if (submitted) {
    return (
      <div className="container-page py-20 text-center">
        <h1 className="text-3xl font-bold mb-2">Application sent</h1>
        <p className="text-body mb-6">Thank you for applying. We'll be in touch.</p>
        <Link to={`/${locale}/careers`} className="text-brand-600">← Back to careers</Link>
      </div>
    );
  }
  return (
    <div className="container-page py-12 max-w-2xl">
      <h1 className="text-3xl font-bold mb-6">Apply</h1>
      <form onSubmit={(e) => { e.preventDefault(); setSubmitted(true); }} className="space-y-4">
        <input required placeholder="Full name" className="w-full border border-line rounded-lg px-4 py-2.5" />
        <input required type="email" placeholder="Email" className="w-full border border-line rounded-lg px-4 py-2.5" />
        <textarea placeholder="Cover letter" className="w-full border border-line rounded-lg px-4 py-2.5 h-32" />
        <button type="submit" className="bg-brand-500 text-white px-6 py-3 rounded-full font-semibold">Submit application</button>
      </form>
    </div>
  );
}
