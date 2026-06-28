import type { Metadata } from "next";
import { Logo } from "@/components/ui/logo";
import Link from "next/link";
import { ChevronLeft } from "lucide-react";
import { CheckoutView } from "@/components/features/checkout/checkout-view";

export const metadata: Metadata = {
  title: "Checkout",
  description: "Secure guest checkout.",
  robots: { index: false, follow: false },
};

export default function CheckoutPage() {
  return (
    <div className="min-h-dvh">
      <div className="border-b border-border">
        <div className="container-luxe flex items-center justify-between py-6">
          <Link href="/" className="flex items-center gap-2 text-xs uppercase tracking-[0.18em] text-muted hover:text-foreground">
            <ChevronLeft className="h-4 w-4" /> Continue shopping
          </Link>
          <Logo />
          <span className="hidden text-xs uppercase tracking-[0.18em] text-muted sm:block">
            Secure Checkout
          </span>
        </div>
      </div>
      <CheckoutView />
    </div>
  );
}
