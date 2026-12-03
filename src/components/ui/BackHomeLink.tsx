import { ArrowLeft } from "lucide-react";
import Link from "next/link";

export function BackHomeLink({ className = "" }: { className?: string }) {
  return (
    <Link
      href="/"
      className={`inline-flex items-center gap-1.5 text-sm text-ink-soft transition-colors hover:text-ink ${className}`}
    >
      <ArrowLeft aria-hidden className="size-4" strokeWidth={1.75} /> Retour à l’accueil
    </Link>
  );
}
