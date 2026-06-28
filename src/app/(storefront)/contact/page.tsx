import type { Metadata } from "next";
import { MapPin, Mail, MessageCircle, Clock } from "lucide-react";
import { PageHeader } from "@/components/ui/page-header";
import { ContactForm } from "@/components/features/contact-form";
import { Accordion } from "@/components/ui/accordion";
import { siteConfig } from "@/lib/site";

export const metadata: Metadata = {
  title: "Contact — Client Care",
  description:
    "Reach the Alkama atelier by WhatsApp, email or visit our Srinagar showroom. Shipping, returns and FAQ.",
};

const FAQS = [
  {
    title: "What are your shipping times?",
    content:
      "In-stock pieces ship within 2 business days and arrive in 5–9 days with insured, tracked delivery worldwide. Made-to-order pieces include the crafting time noted on each product.",
  },
  {
    title: "What is your returns policy?",
    content:
      "We accept returns and exchanges within 14 days of delivery on unworn pieces in original condition. Made-to-order and personalised pieces are final sale.",
  },
  {
    title: "Do you offer authenticity certificates?",
    content:
      "Yes. Every eligible piece ships with its GI authenticity mark and an artisan signature card naming the maker.",
  },
  {
    title: "Can I commission a bespoke piece?",
    content:
      "We love commissions. Write to us with your idea and timeline, and our atelier will guide you through colours, motifs and crafting time.",
  },
];

export default function ContactPage() {
  return (
    <>
      <PageHeader
        eyebrow="Client Care"
        title="We're here to help"
        description="From sizing to commissions, our atelier is at your service."
        crumbs={[{ name: "Contact", href: "/contact" }]}
      />

      <div className="container-luxe grid gap-16 py-16 md:py-24 lg:grid-cols-[1fr_1.1fr]">
        {/* Details */}
        <div className="space-y-8">
          <ContactRow icon={<MessageCircle />} label="WhatsApp" value={siteConfig.whatsapp} href={`https://wa.me/${siteConfig.whatsapp.replace(/\D/g, "")}`} note="Fastest response, 9am–7pm IST" />
          <ContactRow icon={<Mail />} label="Email" value={siteConfig.email} href={`mailto:${siteConfig.email}`} note="We reply within one business day" />
          <ContactRow icon={<MapPin />} label="Showroom" value={siteConfig.address} note="By appointment" />
          <ContactRow icon={<Clock />} label="Hours" value="Mon–Sat · 9am–7pm IST" note="Closed on public holidays" />
        </div>

        {/* Form */}
        <div>
          <h2 className="font-serif text-2xl">Send us a message</h2>
          <div className="mt-8">
            <ContactForm />
          </div>
        </div>
      </div>

      {/* FAQ */}
      <section id="faq" className="border-t border-border bg-surface-muted/30 py-16 md:py-24">
        <div className="container-luxe mx-auto max-w-3xl">
          <h2 className="text-center font-serif text-3xl md:text-4xl">Frequently asked</h2>
          <div id="shipping" className="mt-10">
            <Accordion items={FAQS} defaultOpen={0} />
          </div>
        </div>
      </section>
    </>
  );
}

function ContactRow({
  icon,
  label,
  value,
  href,
  note,
}: {
  icon: React.ReactNode;
  label: string;
  value: string;
  href?: string;
  note?: string;
}) {
  const inner = (
    <div className="flex items-start gap-4 border-b border-border pb-6">
      <span className="mt-1 grid h-10 w-10 shrink-0 place-items-center rounded-full border border-border text-gold [&_svg]:h-4 [&_svg]:w-4">
        {icon}
      </span>
      <div>
        <p className="eyebrow">{label}</p>
        <p className="mt-1 font-display text-xl">{value}</p>
        {note && <p className="mt-0.5 text-xs text-muted">{note}</p>}
      </div>
    </div>
  );
  return href ? (
    <a href={href} target="_blank" rel="noreferrer" className="block transition-opacity hover:opacity-70">
      {inner}
    </a>
  ) : (
    inner
  );
}
