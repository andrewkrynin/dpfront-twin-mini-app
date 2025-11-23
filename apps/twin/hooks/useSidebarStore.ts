import { create } from 'zustand';
import { persist } from 'zustand/middleware';

interface SidebarState {
  isOpen: boolean;
  setIsOpen: (isOpen: boolean) => void;
  toggle: () => void;
}

export const useSidebarStore = create<SidebarState>()(
  persist(
    (set, get) => ({
      isOpen: true, // Start with sidebar open by default
      setIsOpen: (isOpen: boolean) => set({ isOpen }),
      toggle: () => set(state => ({ isOpen: !state.isOpen })),
    }),
    {
      name: 'twin-sidebar-storage',
      partialize: state => ({ isOpen: state.isOpen }),
    }
  )
);
