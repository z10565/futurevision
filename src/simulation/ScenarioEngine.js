import { generateSimulationDay } from '../utils/claudeApi.js';

export default class ScenarioEngine {
  constructor(profession, variant) {
    this.profession = profession;
    this.variant = variant;
    this.currentDay = 1;
    this.scenarios = [];
    this.decisions = {};
  }

  async getNextScenario(xpState) {
    const scenario = await generateSimulationDay(
      this.profession,
      this.variant,
      this.currentDay,
      this.decisions,
      xpState
    );
    this.scenarios.push(scenario);
    return scenario;
  }

  recordDecision(day, choiceIndex, choice) {
    this.decisions[day] = { choiceIndex, label: choice.label, risk: choice.risk };
  }

  advanceDay() {
    this.currentDay += 1;
  }

  isComplete(scenario) {
    return scenario?.isComplete === true || this.currentDay >= 4;
  }

  getHistory() {
    return this.scenarios;
  }

  getDecisions() {
    return this.decisions;
  }
}
