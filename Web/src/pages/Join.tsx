import { useState } from "react";
export default function Join() {
  const [type, setType] = useState("individual");
  const [sent, setSent] = useState(false);
  if (sent) return <div className="container-page py-20 text-center"><h1 className="text-3xl font-bold">Welcome to WTFC</h1><p className="text-body mt-2">Your membership request has been received.</p></div>;
  return (
    <div className="container-page py-12 max-w-2xl">
      <h1 className="text-4xl font-bold mb-2">Join WTFC</h1>
      <p className="text-body mb-6">Become a member.</p>
      <div className="flex gap-3 mb-6">
        {["individual", "corporate"].map((t) => (
          <button key={t} onClick={() => setType(t)} className={`px-4 py-2 rounded-full border ${type === t ? "bg-brand-500 text-white border-brand-500" : "border-line"}`}>{t}</button>
        ))}
      </div>
      <form onSubmit={(e) => { e.preventDefault(); setSent(true); }} className="space-y-4">
        <input required placeholder="First name" className="w-full border border-line rounded-lg px-4 py-2.5" />
        <input required placeholder="Last name" className="w-full border border-line rounded-lg px-4 py-2.5" />
        <input required type="email" placeholder="Email" className="w-full border border-line rounded-lg px-4 py-2.5" />
        <input placeholder="Company / Fleet" className="w-full border border-line rounded-lg px-4 py-2.5" />
        <button type="submit" className="bg-brand-500 text-white px-6 py-3 rounded-full font-semibold">Submit</button>
      </form>
    </div>
  );
}
