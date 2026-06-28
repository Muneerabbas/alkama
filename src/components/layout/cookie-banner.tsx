"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { Button } from "@/components/ui/button";

const KEY = "alkama-cookie-consent";

export function CookieBanner() {
  const [show, setShow] = useState(false);

  useEffect(() => {
    if (!localStorage.getItem(KEY)) {
      const t = setTimeout(() => setShow(true), 1200);
      return () => clearTimeout(t);
    }
  }, []);

  const dismiss = (value: "all" | "essential") => {
    localStorage.setItem(KEY, value);
    setShow(false);
  };

  return (
    <AnimatePresence>
      {show && (
        <motion.div
          initial={{ y: 80, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: 80, opacity: 0 }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          className="fixed bottom-4 left-1/2 z-[90] w-[calc(100%-2rem)] max-w-xl -translate-x-1/2 border border-border bg-surface/95 p-6 shadow-2xl backdrop-blur-xl"
        >
          <p className="font-display text-lg">A note on cookies</p>
          <p className="mt-2 text-sm leading-relaxed text-muted">
            We use cookies to refine your experience and remember your atelier bag. You can choose
            which to allow.
          </p>
          <div className="mt-5 flex flex-wrap gap-3">
            <Button size="sm" onClick={() => dismiss("all")}>
              Accept all
            </Button>
            <Button size="sm" variant="outline" onClick={() => dismiss("essential")}>
              Essential only
            </Button>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
