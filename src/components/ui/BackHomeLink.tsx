import Link from "next/link";

export function BackHomeLink({ className = "" }: { className?: string }) {
  return (
    <Link
      href="/"
      className={`inline-flex items-center gap-1.5 text-sm text-ink-soft transition-colors hover:text-ink ${className}`}
    >
      <span aria-hidden>←</span> Retour à l’accueil
    </Link>
  );
}
