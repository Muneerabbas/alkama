import Link from "next/link";
import { ChevronRight } from "lucide-react";
import { JsonLd } from "@/components/seo/json-ld";
import { breadcrumbJsonLd } from "@/lib/seo";

export interface Crumb {
  name: string;
  href: string;
}

export function Breadcrumbs({ items }: { items: Crumb[] }) {
  const all: Crumb[] = [{ name: "Home", href: "/" }, ...items];
  return (
    <nav aria-label="Breadcrumb" className="flex flex-wrap items-center gap-1.5 text-xs text-muted">
      <JsonLd data={breadcrumbJsonLd(all.map((c) => ({ name: c.name, url: c.href })))} />
      {all.map((c, i) => {
        const last = i === all.length - 1;
        return (
          <span key={c.href} className="flex items-center gap-1.5">
            {last ? (
              <span className="text-foreground">{c.name}</span>
            ) : (
              <Link href={c.href} className="transition-colors hover:text-foreground">
                {c.name}
              </Link>
            )}
            {!last && <ChevronRight className="h-3 w-3" />}
          </span>
        );
      })}
    </nav>
  );
}
