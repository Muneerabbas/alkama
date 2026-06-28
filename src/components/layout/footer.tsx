import Link from "next/link";
import { MapPin, Mail, MessageCircle } from "lucide-react";
import { InstagramIcon } from "@/components/ui/icons";
import { footerNav } from "@/lib/navigation";
import { siteConfig } from "@/lib/site";
import { NewsletterForm } from "@/components/features/newsletter-form";

export function Footer() {
  return (
    <footer className="border-t border-border bg-surface-muted/40">
      {/* Newsletter band */}
      <div className="border-b border-border">
        <div className="container-luxe grid gap-8 py-16 md:grid-cols-2 md:items-end md:py-20">
          <div>
            <span className="eyebrow">The Atelier Letter</span>
            <h2 className="mt-4 max-w-md font-serif text-3xl leading-tight md:text-4xl">
              Stories from the valley, and first access to new work.
            </h2>
          </div>
          <div className="md:pb-2">
            <NewsletterForm />
            <p className="mt-4 text-xs text-muted">
              By subscribing you agree to our privacy policy. Unsubscribe anytime.
            </p>
          </div>
        </div>
      </div>

      {/* Link columns */}
      <div className="container-luxe grid gap-12 py-16 md:grid-cols-12">
        <div className="md:col-span-4">
          <span className="font-serif text-2xl uppercase tracking-[0.28em]">{siteConfig.name}</span>
          <p className="mt-5 max-w-xs text-sm leading-relaxed text-muted">
            A house of Kashmiri craft. Every piece is made by hand, signed by its maker, and built
            to be handed down.
          </p>
          <div className="mt-6 space-y-2 text-sm text-muted">
            <p className="flex items-center gap-2">
              <MapPin className="h-4 w-4 text-gold" strokeWidth={1.4} /> {siteConfig.address}
            </p>
            <p className="flex items-center gap-2">
              <Mail className="h-4 w-4 text-gold" strokeWidth={1.4} /> {siteConfig.email}
            </p>
            <p className="flex items-center gap-2">
              <MessageCircle className="h-4 w-4 text-gold" strokeWidth={1.4} /> {siteConfig.whatsapp}
            </p>
          </div>
        </div>

        {footerNav.map((col) => (
          <div key={col.heading} className="md:col-span-2">
            <p className="eyebrow mb-5">{col.heading}</p>
            <ul className="space-y-3">
              {col.links.map((link) => (
                <li key={link.label}>
                  <Link
                    href={link.href}
                    className="link-underline text-sm text-muted transition-colors hover:text-foreground"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        ))}

        <div className="md:col-span-2">
          <p className="eyebrow mb-5">Follow</p>
          <a
            href={siteConfig.social.instagram}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-2 text-sm text-muted transition-colors hover:text-foreground"
          >
            <InstagramIcon className="h-4 w-4" /> Instagram
          </a>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="border-t border-border">
        <div className="container-luxe flex flex-col items-center justify-between gap-3 py-6 text-xs text-muted md:flex-row">
          <p>
            © {new Date().getFullYear()} {siteConfig.legalName}. All rights reserved.
          </p>
          <div className="flex gap-6">
            <Link href="/about" className="hover:text-foreground">
              Privacy
            </Link>
            <Link href="/about" className="hover:text-foreground">
              Terms
            </Link>
            <Link href="/contact" className="hover:text-foreground">
              Client Care
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
