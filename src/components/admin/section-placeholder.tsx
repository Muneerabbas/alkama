import Link from "next/link";
import { Hammer, ArrowLeft } from "lucide-react";

/**
 * Stand-in for admin sections whose models + APIs exist but whose full UI is
 * scheduled for the next build increment. Shows a live count so the page is
 * grounded in real data rather than empty.
 */
export function SectionPlaceholder({
  title,
  description,
  count,
  countLabel,
}: {
  title: string;
  description: string;
  count?: number;
  countLabel?: string;
}) {
  return (
    <div className="space-y-6">
      <h1 className="font-serif text-3xl">{title}</h1>
      <div className="grid place-items-center gap-4 rounded-lg border border-dashed border-border bg-surface px-6 py-20 text-center">
        <span className="grid h-12 w-12 place-items-center rounded-full bg-surface-muted text-gold">
          <Hammer className="h-6 w-6" strokeWidth={1.4} />
        </span>
        <div>
          <p className="font-serif text-xl">{title} management is on the way</p>
          <p className="mx-auto mt-2 max-w-md text-sm text-muted">{description}</p>
        </div>
        {count !== undefined && (
          <p className="mt-2 text-sm">
            <span className="font-serif text-2xl">{count}</span>{" "}
            <span className="text-muted">{countLabel}</span>
          </p>
        )}
        <Link
          href="/admin"
          className="mt-2 flex items-center gap-2 text-xs uppercase tracking-widest text-muted hover:text-foreground"
        >
          <ArrowLeft className="h-4 w-4" /> Back to dashboard
        </Link>
      </div>
    </div>
  );
}
