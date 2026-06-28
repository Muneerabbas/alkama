import Link from "next/link";
import { Button } from "@/components/ui/button";

export default function NotFound() {
  return (
    <div className="container-luxe flex min-h-[70vh] flex-col items-center justify-center py-24 text-center">
      <span className="eyebrow">Error 404</span>
      <h1 className="mt-5 font-serif text-5xl md:text-7xl">Lost in the valley</h1>
      <p className="mt-5 max-w-md text-muted">
        The page you&apos;re looking for has wandered off. Let us guide you back to the atelier.
      </p>
      <div className="mt-9 flex flex-col gap-3 sm:flex-row">
        <Button asChild>
          <Link href="/">Return home</Link>
        </Button>
        <Button asChild variant="outline">
          <Link href="/shop">Browse the collection</Link>
        </Button>
      </div>
    </div>
  );
}
