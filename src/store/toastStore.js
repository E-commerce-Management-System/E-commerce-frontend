import { create } from 'zustand';

let idCounter = 0;

export const useToastStore = create((set) => ({
  toasts: [],
  push: (toast) => {
    const id = ++idCounter;
    set((state) => ({
      toasts: [...state.toasts, { id, variant: 'success', duration: 4000, ...toast }],
    }));
    return id;
  },
  dismiss: (id) =>
    set((state) => ({ toasts: state.toasts.filter((t) => t.id !== id) })),
}));

export const toast = {
  success: (message) => useToastStore.getState().push({ message, variant: 'success' }),
  error: (message) => useToastStore.getState().push({ message, variant: 'error' }),
};