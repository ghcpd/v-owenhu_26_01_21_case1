import { create } from "zustand";
import { Priority } from "@/types";

interface PriorityState {
  priorities: Record<string, Priority>;
  pending: Set<string>;
  setPriority: (id: string, priority: Priority) => void;
}

export const usePriorityStore = create<PriorityState>((set, get) => ({
  priorities: {},
  pending: new Set(),
  setPriority: (id, priority) => {
    // Optimistic UI: flip to desired priority immediately, track pending ids, and resolve after mock latency.
    set((state) => ({
      priorities: { ...state.priorities, [id]: priority },
      pending: new Set(state.pending).add(id)
    }));

    const delay = 450 + Math.random() * 300;
    window.setTimeout(() => {
      const pendingSet = new Set(get().pending);
      pendingSet.delete(id);
      set((state) => ({
        priorities: { ...state.priorities, [id]: priority },
        pending: pendingSet
      }));
    }, delay);
  }
}));
