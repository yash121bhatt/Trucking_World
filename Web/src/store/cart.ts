import { create } from "zustand";

type Item = { slug: string; name: string; price: number; qty: number };
type State = {
  items: Item[];
  add: (p: { slug: string; name: string; price: number }) => void;
  remove: (slug: string) => void;
  clear: () => void;
  total: () => number;
};

export const useCart = create<State>((set, get) => ({
  items: [],
  add: (p) => set((s) => {
    const existing = s.items.find((i) => i.slug === p.slug);
    if (existing) return { items: s.items.map((i) => i.slug === p.slug ? { ...i, qty: i.qty + 1 } : i) };
    return { items: [...s.items, { ...p, qty: 1 }] };
  }),
  remove: (slug) => set((s) => ({ items: s.items.filter((i) => i.slug !== slug) })),
  clear: () => set({ items: [] }),
  total: () => get().items.reduce((sum, i) => sum + i.price * i.qty, 0),
}));
