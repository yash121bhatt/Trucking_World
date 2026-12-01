import { useState } from "react";
export default function Sponsorship() {
  const [sent, setSent] = useState(false);
  const tiers = [
    { name: "Bronze", price: "$2,500", perks: ["Logo on website", "Event mention"] },
    { name: "Silver", price: "$5,000", perks: ["All Bronze", "Booth at events", "Newsletter feature"] },
    { name: "Gold", price: "$10,000", perks: ["All Silver", "Keynote intro", "Social media shoutout"] },
    { name: "Platinum", price: "$25,000", perks: ["All Gold", "Title sponsor", "Custom activation"] },
  ];
  if (sent) return <div className="container-page py-20 text-center"><h1 className="text-3xl font-bold">Request received</h1><p className="text-body mt-2">Our partnerships team will contact you.</p></div>;
  return (
    <div className="container-page py-12">
      <h1 className="text-4xl font-bold mb-2">Sponsorship</h1>
      <p className="text-body mb-8">Partner with WTFC.</p>
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4 mb-10">
        {tiers.map((t) => (
          <div key={t.name} className="rounded-xl border border-line p-6">
            <h3 className="text-xl font-bold">{t.name}</h3>
            <div className="text-2xl font-bold text-brand-600 my-2">{t.price}</div>
            <ul className="text-sm text-body space-y-1">{t.perks.map((p) => <li key={p}>• {p}</li>)}</ul>
          </div>
        ))}
      </div>
      <form onSubmit={(e) => { e.preventDefault(); setSent(true); }} className="max-w-2xl space-y-4">
        <input required placeholder="Company" className="w-full border border-line rounded-lg px-4 py-2.5" />
        <input required placeholder="Contact name" className="w-full border border-line rounded-lg px-4 py-2.5" />
        <input required type="email" placeholder="Email" className="w-full border border-line rounded-lg px-4 py-2.5" />
        <button type="submit" className="bg-brand-500 text-white px-6 py-3 rounded-full font-semibold">Request info</button>
      </form>
    </div>
  );
}
