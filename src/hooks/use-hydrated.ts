"use client";

import { useEffect, useState } from "react";

/** Returns true only after client hydration — guards persisted store reads. */
export function useHydrated() {
  const [hydrated, setHydrated] = useState(false);
  useEffect(() => setHydrated(true), []);
  return hydrated;
}
