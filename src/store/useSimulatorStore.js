import { create } from 'zustand';

const useSimulatorStore = create((set, get) => ({
  professionId: null,
  professionVariant: null,
  currentDay: 1,
  currentScenario: null,
  scenarioHistory: [],
  decisionsMap: {},
  xp: { technical: 0, communication: 0, problemSolving: 0, leadership: 0 },
  highlightedObjectId: null,
  simulationStatus: 'idle',
  debrief: null,

  initSimulation: (professionId, variant) =>
    set({
      professionId,
      professionVariant: variant,
      currentDay: 1,
      currentScenario: null,
      scenarioHistory: [],
      decisionsMap: {},
      xp: { technical: 0, communication: 0, problemSolving: 0, leadership: 0 },
      highlightedObjectId: null,
      simulationStatus: 'active',
      debrief: null,
    }),

  setCurrentScenario: (scenario) =>
    set((state) => ({
      currentScenario: scenario,
      scenarioHistory: [...state.scenarioHistory, scenario],
    })),

  advanceDay: () => set((state) => ({ currentDay: state.currentDay + 1 })),

  recordDecision: (day, choiceIndex, choiceLabel) =>
    set((state) => ({
      decisionsMap: {
        ...state.decisionsMap,
        [day]: { choiceIndex, choiceLabel },
      },
    })),

  updateXP: (gains) =>
    set((state) => ({
      xp: {
        technical: Math.max(0, Math.min(100, state.xp.technical + (gains.technical || 0))),
        communication: Math.max(0, Math.min(100, state.xp.communication + (gains.communication || 0))),
        problemSolving: Math.max(0, Math.min(100, state.xp.problemSolving + (gains.problemSolving || 0))),
        leadership: Math.max(0, Math.min(100, state.xp.leadership + (gains.leadership || 0))),
      },
    })),

  setHighlight: (objectId) => set({ highlightedObjectId: objectId }),

  setStatus: (simulationStatus) => set({ simulationStatus }),

  completeSimulation: (debrief) => set({ simulationStatus: 'completed', debrief }),

  reset: () =>
    set({
      professionId: null,
      professionVariant: null,
      currentDay: 1,
      currentScenario: null,
      scenarioHistory: [],
      decisionsMap: {},
      xp: { technical: 0, communication: 0, problemSolving: 0, leadership: 0 },
      highlightedObjectId: null,
      simulationStatus: 'idle',
      debrief: null,
    }),
}));

export default useSimulatorStore;
