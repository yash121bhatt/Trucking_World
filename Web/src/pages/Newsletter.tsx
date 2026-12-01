import { useState } from "react";
export default function Newsletter() {
  const [sent, setSent] = useState(false);
  return (
    <div className="container-page py-12 max-w-xl">
      <h1 className="text-4xl font-bold mb-2">Newsletter</h1>
      <p className="text-body mb-6">Stay connected with WTFC updates.</p>
      {sent ? <div className="rounded-xl bg-brand-50 p-6 text-brand-700">Subscribed!</div> : (
        <form onSubmit={(e) => { e.preventDefault(); setSent(true); }} className="flex gap-3">
          <input required type="email" placeholder="Email" className="flex-1 border border-line rounded-full px-4 py-2.5" />
          <button type="submit" className="bg-brand-500 text-white px-6 py-2.5 rounded-full font-semibold">Subscribe</button>
        </form>
      )}
    </div>
  );
}
