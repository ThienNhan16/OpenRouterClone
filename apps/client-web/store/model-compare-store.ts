"use client";

import { create } from "zustand";

type CompareStoreState = {
  selected: string[];
  toggle: (slug: string) => void;
  clear: () => void;
};

export const useModelCompareStore = create<CompareStoreState>((set, get) => ({
  selected: [],
  toggle: (slug) => {
    const selected = get().selected;

    if (selected.includes(slug)) {
      set({ selected: selected.filter((item) => item !== slug) });
      return;
    }

    if (selected.length >= 3) {
      set({ selected: [...selected.slice(1), slug] });
      return;
    }

    set({ selected: [...selected, slug] });
  },
  clear: () => set({ selected: [] })
}));
