import Image from "next/image";
import { InstagramIcon } from "@/components/ui/icons";
import { SectionHeading } from "@/components/ui/section-heading";
import { Reveal } from "@/components/ui/reveal";
import { img } from "@/lib/images";
import { siteConfig } from "@/lib/site";

export function InstagramGallery() {
  const tiles = Array.from({ length: 6 }).map((_, i) => img(`insta-${i}`, 600, 600));
  return (
    <section className="border-t border-border py-24 md:py-32">
      <div className="container-luxe">
        <SectionHeading
          eyebrow="@alkama.atelier"
          title="From the valley to your feed"
          align="center"
        />
        <div className="mt-12 grid grid-cols-2 gap-2 sm:grid-cols-3 lg:grid-cols-6">
          {tiles.map((src, i) => (
            <Reveal key={i} delay={i % 6}>
              <a
                href={siteConfig.social.instagram}
                target="_blank"
                rel="noreferrer"
                className="group relative block aspect-square overflow-hidden bg-surface-muted"
              >
                <Image
                  src={src}
                  alt="Instagram post"
                  fill
                  sizes="(max-width: 640px) 50vw, 16vw"
                  className="object-cover transition-transform duration-700 group-hover:scale-110"
                />
                <div className="absolute inset-0 grid place-items-center bg-black/40 opacity-0 transition-opacity duration-300 group-hover:opacity-100">
                  <InstagramIcon className="h-6 w-6 text-white" />
                </div>
              </a>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
