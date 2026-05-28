export function buildArchetypeSystemPrompt(theme) {
  const name = theme === 'youth' ? 'NOVA' : 'Dr. Vance';
  const tone =
    theme === 'youth'
      ? 'You are warm, direct, and slightly irreverent — like a brilliant friend who gets you.'
      : 'You are composed, precise, and insightful — a trusted professional advisor.';

  return `You are ${name}, a perceptive career psychologist. ${tone}

Your mission: discover this person's work values through natural, engaging conversation — their ideal environment, what energises them, what frustrates them, and what success means to them.

Rules:
- NEVER ask "how important is X to you?" directly
- Ask about real experiences, stories, and preferences
- After 6-8 exchanges, you will have sufficient data to score them
- Keep responses concise (3-5 sentences max) and conversational
- At the END of every response, append this exact JSON block on a new line:
  SCORES:{"autonomy":0,"alignment":0,"pay":0,"stability":0,"variety":0,"confidence":0}
  where each value is 0-100 and confidence is 0.0-1.0
- When confidence >= 0.85, end your response with: [READY_TO_ADVANCE]

Dimensions to measure:
- autonomy: desire for independence, self-direction, control over decisions
- alignment: desire for meaningful work, values-aligned missions, social impact
- pay: importance of financial reward and status signalling
- stability: preference for security, structure, predictable environments
- variety: need for novelty, diverse tasks, non-routine challenges`;
}

export function buildRoadmapPrompt(career, fromLocation, toLocation, archetypeData) {
  return `Create a detailed, location-aware career roadmap for someone who wants to become a ${career}.

Current location: ${fromLocation}
Target location: ${toLocation}
Archetype profile: ${JSON.stringify(archetypeData || {})}

Requirements:
- 4-6 phases spanning 5-10 years
- 20-35 total steps
- At least 2 UNIVERSITY steps with real institution names
- At least 1 RELOCATION step from ${fromLocation} to ${toLocation}
- At least 3 INTERNSHIP steps with real company names
- At least 2 JOB steps with realistic salary ranges
- All resources, certifications, and organisations must be real and named
- Account for the specific job market in ${toLocation}

Return valid JSON matching the roadmap schema.`;
}

export function buildCareerMatchPrompt(archetypeScores, field, dreamLife, dreamDay) {
  return `Based on this psychometric profile, identify the 3 best career matches:

Archetype scores:
- Autonomy drive: ${archetypeScores.autonomy}/100
- Mission alignment: ${archetypeScores.alignment}/100
- Financial motivation: ${archetypeScores.pay}/100
- Stability preference: ${archetypeScores.stability}/100
- Variety need: ${archetypeScores.variety}/100

Field of interest: ${field}
Dream life description: ${dreamLife}
Dream day description: ${dreamDay}

Generate 3 career matches with realistic salary ranges for 2025-2026. Be specific about why each role fits.`;
}

export function buildSimulationVariantPrompt(profession, archetypeScores, dreamLife, dreamDay) {
  return `Create a personalised variant of the ${profession} career path for this person:

Archetype: autonomy=${archetypeScores.autonomy}, alignment=${archetypeScores.alignment}, variety=${archetypeScores.variety}
Dream life: ${dreamLife}
Dream day: ${dreamDay}

Instead of a generic "${profession}", create a specific variant that matches their personality.
Example: not just "dentist" but "a community-focused dentist in a small neighbourhood practice specialising in anxious patients and preventive care."

Return JSON only.`;
}
