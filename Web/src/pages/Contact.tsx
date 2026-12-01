import { useState } from "react";
export default function Contact() {
  const [sent, setSent] = useState(false);
  return (
    <div className="container-page py-12 max-w-2xl">
      <h1 className="text-4xl font-bold mb-2">Contact</h1>
      <p className="text-body mb-8">Get in touch with WTFC.</p>
      {sent ? (
        <div className="rounded-xl bg-brand-50 p-6 text-brand-700">Thanks! We'll reply soon.</div>
      ) : (
        <form onSubmit={(e) => { e.preventDefault(); setSent(true); }} className="space-y-4">
          <div className="grid sm:grid-cols-2 gap-4">
            <input required placeholder="First name" className="border border-line rounded-lg px-4 py-2.5" />
            <input required placeholder="Last name" className="border border-line rounded-lg px-4 py-2.5" />
          </div>
          <input required type="email" placeholder="Email" className="w-full border border-line rounded-lg px-4 py-2.5" />
          <input placeholder="Subject" className="w-full border border-line rounded-lg px-4 py-2.5" />
          <textarea required placeholder="Message" className="w-full border border-line rounded-lg px-4 py-2.5 h-32" />
          <button type="submit" className="bg-brand-500 text-white px-6 py-3 rounded-full font-semibold">Send</button>
        </form>
      )}
    </div>
  );
}
