import { create } from "zustand";

type Mode = "intro" | "free" | "follow";

type State = {
  loading: boolean;
  progress: number;
  skipped: boolean;
  entered: boolean;
  mode: Mode;
  selectedZone: string | null;
  quality: "high" | "low";
  trafficEnabled: boolean;
  setLoading: (v: boolean) => void;
  setProgress: (n: number) => void;
  skip: () => void;
  enter: () => void;
  reset: () => void;
  setMode: (m: Mode) => void;
  selectZone: (z: string | null) => void;
  setQuality: (q: "high" | "low") => void;
  setTrafficEnabled: (v: boolean) => void;
};

export const useExperience = create<State>((set) => ({
  loading: true,
  progress: 0,
  skipped: false,
  entered: false,
  mode: "intro",
  selectedZone: null,
  quality: typeof window !== "undefined" && window.innerWidth < 768 ? "low" : "high",
  trafficEnabled: true,
  setLoading: (v) => set({ loading: v }),
  setProgress: (n) => set({ progress: Math.min(100, Math.max(0, n)) }),
  skip: () => set({ skipped: true, loading: false, entered: true, mode: "free" }),
  enter: () => set({ entered: true, loading: false, mode: "free" }),
  reset: () => set({ loading: true, progress: 0, skipped: false, entered: false, mode: "intro", selectedZone: null }),
  setMode: (m) => set({ mode: m }),
  selectZone: (z) => set({ selectedZone: z }),
  setQuality: (q) => set({ quality: q }),
  setTrafficEnabled: (v) => set({ trafficEnabled: v }),
}));
