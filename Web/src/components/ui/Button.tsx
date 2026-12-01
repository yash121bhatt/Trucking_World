import { Link } from "react-router-dom";
import { cn } from "@/lib/utils";

type Variant = "primary" | "secondary" | "onDark" | "ghost";
const variants: Record<Variant, string> = {
  primary: "bg-brand-500 text-white hover:bg-brand-600",
  secondary: "bg-white text-ink border border-line hover:border-brand-400",
  onDark: "bg-white/10 text-white border border-white/30 hover:bg-white/20",
  ghost: "text-brand-600 hover:underline",
};

export function Button({ className, variant = "primary", ...props }: React.ButtonHTMLAttributes<HTMLButtonElement> & { variant?: Variant }) {
  return <button className={cn("inline-flex items-center justify-center gap-2 rounded-full px-5 py-2.5 text-sm font-semibold transition", variants[variant], className)} {...props} />;
}

export function ButtonLink({ to, href, className, variant = "primary", children, ...props }: { to?: string; href?: string; className?: string; variant?: Variant; children: React.ReactNode } & React.AnchorHTMLAttributes<HTMLAnchorElement>) {
  const cls = cn("inline-flex items-center justify-center gap-2 rounded-full px-5 py-2.5 text-sm font-semibold transition", variants[variant], className);
  if (to) return <Link to={to} className={cls} {...props}>{children}</Link>;
  return <a href={href} className={cls} {...props}>{children}</a>;
}
export { cn };
