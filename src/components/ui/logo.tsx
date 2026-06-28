import Link from "next/link";
import { cn } from "@/lib/utils";
import { siteConfig } from "@/lib/site";

export function Logo({ className }: { className?: string }) {
  return (
    <Link
      href="/"
      aria-label={`${siteConfig.name} home`}
      className={cn("group inline-flex flex-col items-center leading-none", className)}
    >
      <span className="font-serif text-2xl tracking-[0.28em] uppercase">
        {siteConfig.name}
      </span>
      <span className="mt-1 text-[0.5rem] uppercase tracking-[0.42em] text-muted">
        Kashmir Atelier
      </span>
    </Link>
  );
}
