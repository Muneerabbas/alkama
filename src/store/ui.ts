"use client";

import { create } from "zustand";

type Drawer = "cart" | "wishlist" | "search" | "menu" | null;

interface UIState {
  drawer: Drawer;
  open: (drawer: Exclude<Drawer, null>) => void;
  close: () => void;
  recentlyViewed: string[];
  addRecentlyViewed: (slug: string) => void;
}

export const useUI = create<UIState>((set) => ({
  drawer: null,
  open: (drawer) => set({ drawer }),
  close: () => set({ drawer: null }),
  recentlyViewed: [],
  addRecentlyViewed: (slug) =>
    set((state) => ({
      recentlyViewed: [slug, ...state.recentlyViewed.filter((s) => s !== slug)].slice(0, 8),
    })),
}));
