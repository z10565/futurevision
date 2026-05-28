import { create } from 'zustand';

const useQuizStore = create((set, get) => ({
  mode: null,
  phase: 1,
  messages: [],
  archetypeScores: { autonomy: 0, alignment: 0, pay: 0, stability: 0, variety: 0 },
  archetypeConfidence: 0,
  archetypeName: null,
  dreamLife: '',
  dreamDay: '',
  selectedField: null,
  careerMatches: null,

  setMode: (mode) => set({ mode }),

  setPhase: (phase) => set({ phase }),

  addMessage: (role, content) =>
    set((state) => ({
      messages: [...state.messages, { role, content, id: Date.now() }],
    })),

  updateArchetypeScores: (scores) =>
    set({
      archetypeScores: {
        autonomy: scores.autonomy ?? get().archetypeScores.autonomy,
        alignment: scores.alignment ?? get().archetypeScores.alignment,
        pay: scores.pay ?? get().archetypeScores.pay,
        stability: scores.stability ?? get().archetypeScores.stability,
        variety: scores.variety ?? get().archetypeScores.variety,
      },
      archetypeConfidence: scores.confidence ?? get().archetypeConfidence,
    }),

  setArchetypeName: (name) => set({ archetypeName: name }),

  setDreamLife: (dreamLife) => set({ dreamLife }),

  setDreamDay: (dreamDay) => set({ dreamDay }),

  setField: (selectedField) => set({ selectedField }),

  setCareerMatches: (careerMatches) => set({ careerMatches }),

  reset: () =>
    set({
      mode: null,
      phase: 1,
      messages: [],
      archetypeScores: { autonomy: 0, alignment: 0, pay: 0, stability: 0, variety: 0 },
      archetypeConfidence: 0,
      archetypeName: null,
      dreamLife: '',
      dreamDay: '',
      selectedField: null,
      careerMatches: null,
    }),
}));

export default useQuizStore;
