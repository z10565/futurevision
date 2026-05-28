import { getNpcResponse } from '../utils/claudeApi.js';

export default class PersonaEngine {
  constructor(npcs, variant) {
    this.npcs = npcs;
    this.variant = variant;
    this.conversationHistory = {};
  }

  getNpc(npcId) {
    return this.npcs.find((n) => n.id === npcId) || this.npcs[0];
  }

  async getResponse(npcId, scenario, userMessage) {
    const npc = this.getNpc(npcId);
    if (!npc) return { text: "I'll get back to you on that.", emotion: 'neutral' };

    const history = this.conversationHistory[npcId] || [];
    const npcContext = `${npc.name} (${npc.label}): ${
      this.variant?.npcPersonalities?.[npcId] || npc.personality
    }`;

    const response = await getNpcResponse(npcContext, scenario, userMessage, history);

    this.conversationHistory[npcId] = [
      ...history,
      { role: 'user', content: userMessage },
      { role: 'assistant', content: response.text },
    ].slice(-8);

    return response;
  }

  clearHistory(npcId) {
    if (npcId) {
      this.conversationHistory[npcId] = [];
    } else {
      this.conversationHistory = {};
    }
  }
}
