"use client";

import { useEffect, useState } from "react";
import { useTheme } from "next-themes";
import { Moon, Sun } from "lucide-react";

export function ThemeToggle({ className }: { className?: string }) {
  const { resolvedTheme, setTheme } = useTheme();
  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);

  const isDark = resolvedTheme === "dark";

  return (
    <button
      type="button"
      aria-label="Toggle colour theme"
      onClick={() => setTheme(isDark ? "light" : "dark")}
      className={`grid h-11 w-11 place-items-center text-foreground/70 transition-colors hover:text-foreground ${className ?? ""}`}
    >
      {mounted && isDark ? (
        <Sun className="h-[18px] w-[18px]" strokeWidth={1.4} />
      ) : (
        <Moon className="h-[18px] w-[18px]" strokeWidth={1.4} />
      )}
    </button>
  );
}
