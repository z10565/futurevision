export function extractScoresFromResponse(text) {
  if (!text) return null;
  const match = text.match(/SCORES:\s*(\{[^}]+\})/);
  if (!match) return null;
  try {
    const raw = JSON.parse(match[1]);
    return {
      autonomy: clamp(raw.autonomy ?? 0),
      alignment: clamp(raw.alignment ?? 0),
      pay: clamp(raw.pay ?? 0),
      stability: clamp(raw.stability ?? 0),
      variety: clamp(raw.variety ?? 0),
      confidence: clampFloat(raw.confidence ?? 0),
    };
  } catch {
    return null;
  }
}

export function mergeScores(existing, incoming, weight = 0.3) {
  const dims = ['autonomy', 'alignment', 'pay', 'stability', 'variety'];
  const merged = { ...existing };
  for (const dim of dims) {
    if (typeof incoming[dim] === 'number') {
      merged[dim] = Math.round(
        existing[dim] * (1 - weight) + incoming[dim] * weight
      );
    }
  }
  if (typeof incoming.confidence === 'number') {
    merged.confidence = clampFloat(
      (existing.confidence || 0) * (1 - weight) + incoming.confidence * weight
    );
  }
  return merged;
}

export function getArchetypeName(scores) {
  const { autonomy, alignment, pay, stability, variety } = scores;

  if (autonomy >= 70 && alignment >= 60) return 'The Autonomous Creator';
  if (alignment >= 75 && pay <= 50)       return 'The Aligned Servant';
  if (pay >= 70 && stability >= 60)       return 'The Strategic Builder';
  if (stability >= 75 && variety <= 40)   return 'The Stable Guardian';
  if (variety >= 70 && autonomy >= 55)    return 'The Dynamic Catalyst';
  if (alignment >= 65 && stability >= 65) return 'The Principled Expert';
  if (autonomy >= 75 && pay >= 65)        return 'The Entrepreneurial Risk-Taker';
  return 'The Collaborative Connector';
}

export function getArchetypeDescription(name) {
  const descriptions = {
    'The Autonomous Creator':
      'You need freedom to build things your way. You\'re at your best when you own the outcome from concept to execution, with minimal bureaucratic interference.',
    'The Aligned Servant':
      'Purpose over paycheck. You do your best work when the mission matters and the impact is real. Money is fuel, not the destination.',
    'The Strategic Builder':
      'You think in systems and outcomes. You want to build things that last — and get fairly rewarded for doing it well.',
    'The Stable Guardian':
      'You value consistency, mastery, and dependable environments. You build expertise over time and are the person others rely on when things get uncertain.',
    'The Dynamic Catalyst':
      'Routine is your nemesis. You generate energy through change, new challenges, and the thrill of varied projects. Boredom is the only real failure.',
    'The Principled Expert':
      'You combine deep expertise with a strong ethical compass. You want to be trusted for your knowledge and respected for your integrity.',
    'The Entrepreneurial Risk-Taker':
      'You\'re wired to build from scratch, take calculated risks, and be rewarded generously for the upside. The corporate ladder feels too slow.',
    'The Collaborative Connector':
      'Your superpower is people. You thrive in environments where success is a team sport and the culture reflects your values.',
  };
  return descriptions[name] || descriptions['The Collaborative Connector'];
}

export function isReadyToAdvance(text) {
  return text.includes('[READY_TO_ADVANCE]');
}

function clamp(val) {
  return Math.max(0, Math.min(100, Number(val) || 0));
}

function clampFloat(val) {
  return Math.max(0, Math.min(1, Number(val) || 0));
}
