import { create } from 'zustand';

const useChatStore = create((set) => ({
  history: [],
  isTyping: false,

  addMessage: (role, content) =>
    set((state) => ({
      history: [...state.history, { role, content, id: Date.now() }],
    })),

  setTyping: (isTyping) => set({ isTyping }),

  clearHistory: () => set({ history: [], isTyping: false }),
}));

export default useChatStore;
