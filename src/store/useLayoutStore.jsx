import { create } from "zustand";

const useLayoutStore = create((set) => ({
    view : 'grid', 
    setView: (view) => set({ view }),
}));

export default useLayoutStore;