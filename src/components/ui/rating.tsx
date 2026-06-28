import { Star } from "lucide-react";
import { cn } from "@/lib/utils";

export function Rating({
  value,
  count,
  className,
  showCount = true,
}: {
  value: number;
  count?: number;
  className?: string;
  showCount?: boolean;
}) {
  return (
    <div className={cn("flex items-center gap-2", className)}>
      <div className="flex items-center gap-0.5" aria-label={`Rated ${value} out of 5`}>
        {Array.from({ length: 5 }).map((_, i) => (
          <Star
            key={i}
            className={cn(
              "h-3.5 w-3.5",
              i < Math.round(value) ? "fill-gold text-gold" : "text-border",
            )}
            strokeWidth={1.2}
          />
        ))}
      </div>
      {showCount && count !== undefined && (
        <span className="text-xs text-muted">({count})</span>
      )}
    </div>
  );
}
