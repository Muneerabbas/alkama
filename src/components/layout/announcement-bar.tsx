import { announcements as fallback } from "@/lib/site";

export function AnnouncementBar({ messages }: { messages?: string[] }) {
  const source = messages && messages.length ? messages : [...fallback];
  const items = [...source, ...source];
  return (
    <div className="overflow-hidden bg-forest text-[hsl(40_30%_92%)]">
      <div className="flex w-max animate-marquee">
        {items.map((text, i) => (
          <span
            key={i}
            className="flex items-center gap-3 whitespace-nowrap px-8 py-2 text-[0.65rem] uppercase tracking-[0.22em]"
          >
            {text}
            <span className="text-gold-soft">·</span>
          </span>
        ))}
      </div>
    </div>
  );
}
