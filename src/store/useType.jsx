import { create } from "zustand";

export const useType = create((set) => ({
    type: 'all',
    setType: (type) => set({ type }),
}))