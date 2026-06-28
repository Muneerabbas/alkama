"use client";

import { useState } from "react";
import Link from "next/link";
import { ChevronDown } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { Drawer } from "@/components/ui/drawer";
import { ThemeToggle } from "@/components/ui/theme-toggle";
import { mainNav } from "@/lib/navigation";
import { useUI } from "@/store/ui";

export function MobileNav() {
  const drawer = useUI((s) => s.drawer);
  const close = useUI((s) => s.close);
  const [expanded, setExpanded] = useState<string | null>(null);

  return (
    <Drawer open={drawer === "menu"} onClose={close} side="left" title="Menu">
      <nav className="flex-1 overflow-y-auto px-2 py-4">
        {mainNav.map((item) => {
          const hasChildren = !!item.columns;
          const isOpen = expanded === item.label;
          return (
            <div key={item.label} className="border-b border-border/60">
              <div className="flex items-center justify-between">
                <Link
                  href={item.href}
                  onClick={close}
                  className="flex-1 px-4 py-4 font-display text-2xl"
                >
                  {item.label}
                </Link>
                {hasChildren && (
                  <button
                    type="button"
                    aria-label={`Expand ${item.label}`}
                    onClick={() => setExpanded(isOpen ? null : item.label)}
                    className="grid h-12 w-12 place-items-center"
                  >
                    <ChevronDown
                      className={`h-5 w-5 transition-transform ${isOpen ? "rotate-180" : ""}`}
                      strokeWidth={1.4}
                    />
                  </button>
                )}
              </div>
              <AnimatePresence>
                {hasChildren && isOpen && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: "auto", opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                    className="overflow-hidden bg-surface-muted/50"
                  >
                    <div className="space-y-1 px-6 py-3">
                      {item.columns!.flatMap((col) => col.links).map((link) => (
                        <Link
                          key={link.label + link.href}
                          href={link.href}
                          onClick={close}
                          className="block py-2 text-sm text-muted hover:text-foreground"
                        >
                          {link.label}
                        </Link>
                      ))}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          );
        })}
      </nav>
      <div className="flex items-center justify-between border-t border-border px-6 py-4">
        <span className="text-xs uppercase tracking-widest text-muted">Theme</span>
        <ThemeToggle />
      </div>
    </Drawer>
  );
}
