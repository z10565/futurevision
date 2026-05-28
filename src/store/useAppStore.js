import { create } from 'zustand';

const useAppStore = create((set) => ({
  isLoading: false,
  loadingMessage: '',
  toasts: [],

  setLoading: (isLoading, message = '') => set({ isLoading, loadingMessage: message }),

  addToast: (message, type = 'info') => {
    const id = Date.now();
    set((state) => ({ toasts: [...state.toasts, { id, message, type }] }));
    setTimeout(() => {
      set((state) => ({ toasts: state.toasts.filter((t) => t.id !== id) }));
    }, 3500);
  },

  removeToast: (id) => set((state) => ({ toasts: state.toasts.filter((t) => t.id !== id) })),
}));

export default useAppStore;
