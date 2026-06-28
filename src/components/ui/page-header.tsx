import Image from "next/image";
import { Breadcrumbs, type Crumb } from "@/components/ui/breadcrumbs";
import { Reveal } from "@/components/ui/reveal";

export function PageHeader({
  eyebrow,
  title,
  description,
  image,
  crumbs,
}: {
  eyebrow?: string;
  title: string;
  description?: string;
  image?: string;
  crumbs?: Crumb[];
}) {
  if (image) {
    return (
      <header className="relative flex min-h-[44vh] items-end overflow-hidden">
        <Image src={image} alt={title} fill priority sizes="100vw" className="object-cover" />
        <div className="absolute inset-0 bg-gradient-to-t from-black/65 via-black/30 to-black/20" />
        <div className="container-luxe relative pb-12 pt-32 text-[hsl(40_30%_94%)]">
          {crumbs && (
            <div className="mb-5 [&_*]:!text-white/70 [&_a:hover]:!text-white">
              <Breadcrumbs items={crumbs} />
            </div>
          )}
          {eyebrow && <span className="eyebrow text-gold-soft">{eyebrow}</span>}
          <h1 className="mt-3 max-w-3xl font-serif text-4xl leading-[1.05] text-balance md:text-6xl">
            {title}
          </h1>
          {description && <p className="mt-4 max-w-xl text-white/80">{description}</p>}
        </div>
      </header>
    );
  }

  return (
    <header className="border-b border-border">
      <div className="container-luxe py-12 md:py-16">
        {crumbs && (
          <div className="mb-6">
            <Breadcrumbs items={crumbs} />
          </div>
        )}
        <Reveal>
          {eyebrow && <span className="eyebrow">{eyebrow}</span>}
          <h1 className="mt-3 max-w-3xl font-serif text-4xl leading-[1.05] text-balance md:text-6xl">
            {title}
          </h1>
          {description && <p className="mt-4 max-w-xl text-muted">{description}</p>}
        </Reveal>
      </div>
    </header>
  );
}
