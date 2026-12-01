import { useState } from "react";
import { useLocale } from "@/hooks/useLocale";
import { Link, useNavigate } from "react-router-dom";
export default function Login() {
  const locale = useLocale();
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [pass, setPass] = useState("");
  const [err, setErr] = useState("");
  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email) return setErr("Email is required");
    if (pass.length < 6) return setErr("Password must be at least 6 characters");
    navigate(`/${locale}/dashboard`);
  };
  return (
    <div className="container-page py-12 max-w-md">
      <h1 className="text-3xl font-bold mb-6">Member Login</h1>
      {err && <div className="mb-4 rounded-lg bg-red-50 text-red-700 px-4 py-2 text-sm">{err}</div>}
      <form onSubmit={submit} className="space-y-4">
        <input value={email} onChange={(e) => setEmail(e.target.value)} type="email" placeholder="Email" className="w-full border border-line rounded-lg px-4 py-2.5" />
        <input value={pass} onChange={(e) => setPass(e.target.value)} type="password" placeholder="Password" className="w-full border border-line rounded-lg px-4 py-2.5" />
        <button type="submit" className="w-full bg-brand-500 text-white py-3 rounded-full font-semibold">Sign in</button>
      </form>
      <p className="mt-4 text-sm text-body">No account? <Link to={`/${locale}/register`} className="text-brand-600">Register</Link></p>
    </div>
  );
}
