import { useState } from "react";
import { useLocale } from "@/hooks/useLocale";
import { Link, useNavigate } from "react-router-dom";
export default function Register() {
  const locale = useLocale();
  const navigate = useNavigate();
  const [sent, setSent] = useState(false);
  if (sent) return <div className="container-page py-20 text-center"><h1 className="text-3xl font-bold">Account created</h1><button onClick={() => navigate(`/${locale}/dashboard`)} className="mt-4 bg-brand-500 text-white px-6 py-2 rounded-full">Go to dashboard</button></div>;
  return (
    <div className="container-page py-12 max-w-md">
      <h1 className="text-3xl font-bold mb-6">Register</h1>
      <form onSubmit={(e) => { e.preventDefault(); setSent(true); }} className="space-y-4">
        <input required placeholder="First name" className="w-full border border-line rounded-lg px-4 py-2.5" />
        <input required placeholder="Last name" className="w-full border border-line rounded-lg px-4 py-2.5" />
        <input required type="email" placeholder="Email" className="w-full border border-line rounded-lg px-4 py-2.5" />
        <input required type="password" placeholder="Password" className="w-full border border-line rounded-lg px-4 py-2.5" />
        <button type="submit" className="w-full bg-brand-500 text-white py-3 rounded-full font-semibold">Create account</button>
      </form>
      <p className="mt-4 text-sm text-body">Have an account? <Link to={`/${locale}/login`} className="text-brand-600">Sign in</Link></p>
    </div>
  );
}
