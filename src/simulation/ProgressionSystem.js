export default class ProgressionSystem {
  constructor(initialXP = {}) {
    this.xp = {
      technical: initialXP.technical || 0,
      communication: initialXP.communication || 0,
      problemSolving: initialXP.problemSolving || 0,
      leadership: initialXP.leadership || 0,
    };
    this.events = [];
  }

  applyXPGain(gains) {
    const before = { ...this.xp };
    for (const [key, value] of Object.entries(gains)) {
      if (key in this.xp && typeof value === 'number') {
        this.xp[key] = Math.min(100, this.xp[key] + value);
      }
    }
    this.events.push({ type: 'xp_gain', gains, timestamp: Date.now() });
    return { before, after: { ...this.xp }, gains };
  }

  getXP() {
    return { ...this.xp };
  }

  getTotalScore() {
    const values = Object.values(this.xp);
    return Math.round(values.reduce((a, b) => a + b, 0) / values.length);
  }

  getDominantSkill() {
    const entries = Object.entries(this.xp);
    entries.sort((a, b) => b[1] - a[1]);
    return entries[0]?.[0] || 'technical';
  }

  getWeakestSkill() {
    const entries = Object.entries(this.xp);
    entries.sort((a, b) => a[1] - b[1]);
    return entries[0]?.[0] || 'leadership';
  }

  evaluatePerformance() {
    const score = this.getTotalScore();
    if (score >= 80) return { grade: 'EXCEPTIONAL', label: 'Top 10% performer' };
    if (score >= 65) return { grade: 'PROFICIENT', label: 'Top 25% performer' };
    if (score >= 50) return { grade: 'DEVELOPING', label: 'Average performer' };
    return { grade: 'FOUNDATIONAL', label: 'Early-stage learner' };
  }
}
