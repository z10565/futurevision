const API_BASE = 'https://api.anthropic.com/v1/messages';
const MODEL = 'claude-sonnet-4-6';

function getHeaders() {
  const apiKey = import.meta.env.VITE_ANTHROPIC_API_KEY;
  return {
    'Content-Type': 'application/json',
    'x-api-key': apiKey || '',
    'anthropic-version': '2023-06-01',
    'anthropic-dangerous-direct-browser-access': 'true',
  };
}

async function claudeRequest(system, messages, maxTokens = 1500) {
  try {
    const response = await fetch(API_BASE, {
      method: 'POST',
      headers: getHeaders(),
      body: JSON.stringify({
        model: MODEL,
        max_tokens: maxTokens,
        system,
        messages,
      }),
    });
    if (!response.ok) throw new Error(`API ${response.status}`);
    const data = await response.json();
    return data.content?.[0]?.text || '';
  } catch (err) {
    console.warn('Claude API error:', err.message);
    return null;
  }
}

function safeJSON(text, fallback) {
  try {
    const match = text.match(/\{[\s\S]*\}/);
    if (!match) return fallback;
    return JSON.parse(match[0]);
  } catch {
    return fallback;
  }
}

export async function* streamArchetypeConversation(messages, onScoreUpdate, systemPrompt) {
  const apiKey = import.meta.env.VITE_ANTHROPIC_API_KEY;
  if (!apiKey) {
    yield "I'm ready to help you discover your career archetype. Tell me — what does a perfect workday look like for you? Are you the kind of person who prefers deep focus work, or do you thrive on variety and switching between different challenges?\n\nSCORES:{\"autonomy\":0,\"alignment\":0,\"pay\":0,\"stability\":0,\"variety\":0,\"confidence\":0}";
    return;
  }

  try {
    const response = await fetch(API_BASE, {
      method: 'POST',
      headers: getHeaders(),
      body: JSON.stringify({
        model: MODEL,
        max_tokens: 600,
        stream: true,
        system: systemPrompt,
        messages,
      }),
    });

    if (!response.ok) throw new Error(`API ${response.status}`);

    const reader = response.body.getReader();
    const decoder = new TextDecoder();
    let buffer = '';

    while (true) {
      const { done, value } = await reader.read();
      if (done) break;

      const chunk = decoder.decode(value, { stream: true });
      const lines = chunk.split('\n');

      for (const line of lines) {
        if (line.startsWith('data: ')) {
          const data = line.slice(6).trim();
          if (data === '[DONE]') continue;
          try {
            const parsed = JSON.parse(data);
            if (parsed.type === 'content_block_delta' && parsed.delta?.type === 'text_delta') {
              const text = parsed.delta.text;
              buffer += text;
              yield text;

              const scoreMatch = buffer.match(/SCORES:\{[^}]+\}/);
              if (scoreMatch && onScoreUpdate) {
                try {
                  const scores = JSON.parse(scoreMatch[0].replace('SCORES:', ''));
                  onScoreUpdate(scores);
                } catch {
                  // malformed scores, skip
                }
              }
            }
          } catch {
            // skip
          }
        }
      }
    }
  } catch (err) {
    const fallbacks = [
      "Tell me about a time you disagreed with how something was being done at work or school — and what you did about it.\n\nSCORES:{\"autonomy\":30,\"alignment\":20,\"pay\":20,\"stability\":40,\"variety\":30,\"confidence\":0.1}",
      "If salary wasn't a factor, what kind of work would you still show up for every day?\n\nSCORES:{\"autonomy\":25,\"alignment\":40,\"pay\":10,\"stability\":35,\"variety\":30,\"confidence\":0.15}",
      "What's the last thing you built, made, or figured out that you're genuinely proud of?\n\nSCORES:{\"autonomy\":40,\"alignment\":30,\"pay\":20,\"stability\":30,\"variety\":35,\"confidence\":0.1}",
      "Walk me through how you prefer to work — solo deep focus, collaborating with a team, or something in between?\n\nSCORES:{\"autonomy\":35,\"alignment\":25,\"pay\":20,\"stability\":40,\"variety\":25,\"confidence\":0.1}",
    ];
    const i = Math.floor(Math.random() * fallbacks.length);
    yield fallbacks[i];
  }
}

export async function generateCareerMatches(archetypeScores, field, dreamLife, dreamDay) {
  const fallback = {
    archetypeName: 'The Strategic Builder',
    archetypeDescription:
      'You combine analytical thinking with a drive to create lasting impact. You thrive in structured environments where you can build something meaningful over time, balancing innovation with pragmatic execution.',
    topCareers: [
      {
        title: 'Product Manager',
        matchScore: 94,
        whyItFits:
          'Your mix of strategic thinking and alignment values makes you naturally suited to orchestrating cross-functional teams toward a unified product vision.',
        salaryRange: '$95,000 – $160,000',
        autonomyScore: 72,
        stabilityScore: 68,
      },
      {
        title: 'UX Research Lead',
        matchScore: 87,
        whyItFits:
          'Your empathy and systematic approach to problem-solving aligns perfectly with uncovering deep user insights and translating them into product direction.',
        salaryRange: '$80,000 – $130,000',
        autonomyScore: 65,
        stabilityScore: 75,
      },
      {
        title: 'Solutions Architect',
        matchScore: 81,
        whyItFits:
          'Your technical fluency combined with your love of variety and strategic thinking positions you to design scalable systems that solve complex business problems.',
        salaryRange: '$120,000 – $200,000',
        autonomyScore: 60,
        stabilityScore: 80,
      },
    ],
  };

  const system = `You are a career matching AI. Based on psychometric data, recommend career paths. Respond with ONLY valid JSON matching this exact structure: {"archetypeName":"string","archetypeDescription":"string","topCareers":[{"title":"string","matchScore":number,"whyItFits":"string","salaryRange":"string","autonomyScore":number,"stabilityScore":number}]}`;

  const prompt = `Archetype scores: ${JSON.stringify(archetypeScores)}
Field: ${field}
Dream life: ${dreamLife}
Dream day: ${dreamDay}

Generate 3 career matches. Return only JSON.`;

  const text = await claudeRequest(system, [{ role: 'user', content: prompt }], 800);
  if (!text) return fallback;
  return safeJSON(text, fallback);
}

export async function generateRoadmap(career, fromLocation, toLocation, archetypeData) {
  const fallback = {
    career,
    fromLocation,
    toLocation,
    estimatedMonths: 24,
    phases: [
      {
        id: 'phase-1',
        title: 'Core Foundations',
        subtitle: 'Year 01 — Year 02',
        steps: [
          {
            id: 'SR-101',
            type: 'UNIVERSITY',
            title: `Bachelor's in Computer Science (AI Specialisation)`,
            description:
              'Focus on Mathematics, Algorithms, Data Structures and Machine Learning fundamentals. Target GPA 3.5+ for internship eligibility.',
            resource: 'University of Toronto / UC Berkeley / ETH Zurich',
            duration: '4 years',
            cost: '$15,000 – $55,000/yr',
          },
          {
            id: 'SK-102',
            type: 'SKILL',
            title: 'Python & Data Science Fundamentals',
            description:
              'Master NumPy, Pandas, Scikit-learn. Build 3 portfolio projects demonstrating end-to-end ML pipelines.',
            resource: 'fast.ai Practical Deep Learning + Kaggle competitions',
            duration: '6 months',
            cost: 'Free',
          },
          {
            id: 'SK-103',
            type: 'SKILL',
            title: 'Cloud Infrastructure (AWS/GCP)',
            description:
              'Earn AWS Solutions Architect Associate certification. Deploy ML models using SageMaker and Lambda.',
            resource: 'AWS Training & Certification',
            duration: '3 months',
            cost: '$300 exam',
          },
        ],
      },
      {
        id: 'phase-2',
        title: 'Market Entry',
        subtitle: 'Year 03 — Year 04',
        steps: [
          {
            id: 'IN-201',
            type: 'INTERNSHIP',
            title: `ML Engineering Intern — ${fromLocation} Tech Hub`,
            description:
              'Apply to Google, Meta, Stripe, or Shopify summer internships. Focus on production ML systems and A/B testing infrastructure.',
            resource: 'LinkedIn Early Careers / Handshake',
            duration: '12 weeks',
            cost: 'Paid ($35–55/hr)',
          },
          {
            id: 'IN-202',
            type: 'INTERNSHIP',
            title: 'AI Research Intern — Government or Academic Lab',
            description:
              'Secure NSERC USRA or NSF REU funding to co-author a research paper. Critical for PhD pipeline or high-tier research roles.',
            resource: 'NSERC / NSF Research Programs',
            duration: '16 weeks',
            cost: 'Stipend provided',
          },
          {
            id: 'CER-203',
            type: 'REQUIREMENT',
            title: 'Google Professional ML Engineer Certification',
            description:
              'Industry-recognised credential validating your ability to design, build, and productionise ML models at scale.',
            resource: 'Google Cloud Skills Boost',
            duration: '2 months prep',
            cost: '$200 exam',
          },
        ],
      },
      {
        id: 'phase-3',
        title: 'Specialisation',
        subtitle: 'Year 05 — Year 06',
        steps: [
          {
            id: 'UN-301',
            type: 'UNIVERSITY',
            title: "Master's in AI / Machine Learning",
            description:
              'Deepen expertise with a thesis-based program. Publish in NeurIPS, ICML or ICLR. Join a research group aligned with your target industry.',
            resource: 'Carnegie Mellon University MSML / Oxford MSc CS',
            duration: '1.5 – 2 years',
            cost: '$30,000 – $70,000/yr',
          },
          {
            id: 'IN-302',
            type: 'INTERNSHIP',
            title: 'Senior ML Intern — AI Startup or FAANG Research',
            description:
              'Leverage your graduate network to secure a research-track internship. Aim for a return offer or co-op conversion.',
            resource: 'OpenAI / DeepMind / Cohere / Anthropic careers pages',
            duration: '12 weeks',
            cost: 'Paid ($50–80/hr)',
          },
          {
            id: 'RL-303',
            type: 'RELOCATION',
            title: `Relocation Plan: ${fromLocation} → ${toLocation}`,
            description: `Strategic move to ${toLocation} to access the highest concentration of AI talent and opportunities. Research neighbourhoods, housing costs, and visa requirements 6 months in advance. Budget 3 months runway.`,
            resource: 'Numbeo Cost of Living / Expatica Visa Guide',
            duration: '3 months transition',
            cost: '$5,000 – $15,000 relocation',
          },
        ],
      },
      {
        id: 'phase-4',
        title: 'Career Launch',
        subtitle: 'Year 07+',
        steps: [
          {
            id: 'JB-401',
            type: 'JOB',
            title: `${career} — Mid-Level Role`,
            description:
              'Target mid-level positions at companies with strong AI research culture. Negotiate equity as part of your compensation package.',
            resource: 'levels.fyi / Blind / LinkedIn Jobs',
            duration: 'Full-time',
            cost: 'Target: $130,000 – $180,000 + equity',
          },
          {
            id: 'JB-402',
            type: 'JOB',
            title: `Senior ${career} — Leadership Track`,
            description:
              'After 2–3 years, pursue senior roles with team leadership responsibilities. Build a public portfolio via conference talks and open-source contributions.',
            resource: 'NeurIPS / ICML speaking applications',
            duration: 'Full-time',
            cost: 'Target: $180,000 – $280,000 + equity',
          },
        ],
      },
    ],
  };

  const system = `You are a career roadmap architect. Generate a deeply detailed, location-aware career roadmap. Respond with ONLY valid JSON. Include real institution names, real certification names, real salary figures. The JSON must have: {career, fromLocation, toLocation, estimatedMonths, phases: [{id, title, subtitle, steps: [{id, type, title, description, resource, duration, cost}]}]}. Types: SKILL, UNIVERSITY, INTERNSHIP, JOB, RELOCATION, REQUIREMENT. Minimum: 4 phases, 20 steps total, 2 UNIVERSITY steps (real names), 1 RELOCATION step, 3 INTERNSHIP steps, 2 JOB steps.`;

  const archetype = archetypeData || {};
  const prompt = `Career goal: ${career}
Current location: ${fromLocation}
Target location: ${toLocation}

Candidate profile:
- Archetype: ${archetype.archetypeName || 'unknown'}
- Autonomy drive: ${archetype.archetypeScores?.autonomy ?? '?'}/100 — ${archetype.archetypeScores?.autonomy >= 60 ? 'prefers independent work, avoid highly bureaucratic steps' : 'comfortable in structured environments'}
- Mission alignment: ${archetype.archetypeScores?.alignment ?? '?'}/100 — ${archetype.archetypeScores?.alignment >= 60 ? 'prioritise purpose-driven roles and impact-focused organisations' : 'motivated by craft and outcomes over mission'}
- Financial motivation: ${archetype.archetypeScores?.pay ?? '?'}/100 — ${archetype.archetypeScores?.pay >= 60 ? 'include high-compensation milestones and salary negotiation steps' : 'salary is secondary to growth and fulfilment'}
- Stability preference: ${archetype.archetypeScores?.stability ?? '?'}/100 — ${archetype.archetypeScores?.stability >= 60 ? 'favour established companies and clear progression ladders' : 'open to startups, risk, and non-linear paths'}
- Variety need: ${archetype.archetypeScores?.variety ?? '?'}/100 — ${archetype.archetypeScores?.variety >= 60 ? 'include diverse skill steps and cross-functional roles' : 'favour deep specialisation over breadth'}
- Dream life: ${archetype.dreamLife || 'not provided'}
- Dream day: ${archetype.dreamDay || 'not provided'}

Use this profile to personalise the roadmap — choose institutions, companies, and role types that match this person's values and working style. Build a complete, production-level career roadmap. Use real institution names. Return only JSON.`;

  const text = await claudeRequest(system, [{ role: 'user', content: prompt }], 3000);
  if (!text) return fallback;
  const result = safeJSON(text, fallback);
  return result.phases ? result : fallback;
}

export async function generateProfessionVariant(profession, archetypeScores, dreamLife, dreamDay) {
  const fallback = {
    variantName: `The Visionary ${profession.replace(/-/g, ' ').replace(/\b\w/g, (c) => c.toUpperCase())}`,
    variantDescription:
      'A forward-thinking practitioner who combines technical excellence with human-centred design, working at the intersection of innovation and impact.',
    emphasizedObjects: ['desk', 'whiteboard', 'computer'],
    npcPersonalities: {
      manager: 'A supportive but demanding mentor who challenges you to think bigger.',
      colleague: 'A collaborative peer who brings a different perspective to every problem.',
    },
    scenarioFocus:
      'High-stakes decision making under pressure with real business consequences.',
  };

  const system = `You are an AI career environment designer. Create a personalised profession variant. Respond with ONLY valid JSON: {variantName, variantDescription, emphasizedObjects: [string], npcPersonalities: {npc_id: string}, scenarioFocus: string}`;

  const prompt = `Profession: ${profession}
Dream life: ${dreamLife}
Dream day: ${dreamDay}
Archetype: ${JSON.stringify(archetypeScores)}

Create a personalised variant of this profession. Return only JSON.`;

  const text = await claudeRequest(system, [{ role: 'user', content: prompt }], 600);
  if (!text) return fallback;
  return safeJSON(text, fallback);
}

export async function generateSimulationDay(profession, variant, day, previousDecisions, xpState) {
  const scenarioTemplates = [
    {
      dayTitle: 'Day 1: First Morning',
      openingScene:
        'You arrive at your workspace. The air hums with quiet energy. Your manager flags you down immediately — there is a situation that needs your attention before the morning standup.',
      npcOpener: "Welcome aboard. I need your take on something sensitive before the rest of the team arrives. How do you handle pressure?",
      choices: [
        { label: 'Dive straight in — ask for all available context', risk: 'BOLD', xpGain: { technical: 15, communication: 5 } },
        { label: 'Set expectations first — ask for 30 minutes to orient', risk: 'SAFE', xpGain: { technical: 5, communication: 15 } },
        { label: 'Propose a structured diagnostic approach', risk: 'CREATIVE', xpGain: { problemSolving: 20, leadership: 5 } },
      ],
      consequence: 'Your decision shapes how your team perceives your working style from day one.',
      xpGained: { technical: 10, communication: 10 },
      objectHighlight: 'desk',
      npcEmotion: 'curious',
      isComplete: false,
    },
    {
      dayTitle: 'Day 2: The Crisis',
      openingScene:
        'A critical system failure has been reported. The client is watching the dashboards in real-time. Your manager turns to you.',
      npcOpener: "The metrics are off by 40%. Investors are in the next room. I need a decision in 90 seconds.",
      choices: [
        { label: 'Roll back to the last stable version immediately', risk: 'SAFE', xpGain: { technical: 20, leadership: 5 } },
        { label: 'Patch the live system while communicating transparently', risk: 'BOLD', xpGain: { technical: 15, communication: 15 } },
        { label: 'Redirect attention with a planned feature demo while the team fixes the issue', risk: 'CREATIVE', xpGain: { communication: 20, leadership: 10 } },
      ],
      consequence: 'How you handle a crisis defines your reputation more than how you handle success.',
      xpGained: { technical: 15, problemSolving: 10 },
      objectHighlight: 'server',
      npcEmotion: 'stressed',
      isComplete: false,
    },
    {
      dayTitle: 'Day 3: The Recognition',
      openingScene:
        "Your work from yesterday has been noticed. You're pulled into a meeting with senior leadership who wants to understand your thinking.",
      npcOpener: "Walk us through how you made that call yesterday. We want to understand your decision framework.",
      choices: [
        { label: 'Present a structured retrospective with data', risk: 'SAFE', xpGain: { communication: 20, leadership: 10 } },
        { label: 'Be candid about the uncertainty and what you learned', risk: 'BOLD', xpGain: { communication: 15, leadership: 15 } },
        { label: 'Use the moment to propose a process improvement', risk: 'CREATIVE', xpGain: { leadership: 25, problemSolving: 10 } },
      ],
      consequence: 'Leadership is watching how you articulate your thinking under scrutiny.',
      xpGained: { communication: 15, leadership: 10 },
      objectHighlight: 'whiteboard',
      npcEmotion: 'impressed',
      isComplete: true,
    },
  ];

  const fallback = scenarioTemplates[Math.min(day - 1, scenarioTemplates.length - 1)];

  const system = `You are a career simulation engine for a ${profession} role. Generate one realistic workplace scenario for Day ${day}.

CRITICAL RULES:
- Make the scenario SPECIFIC to ${profession} — real tasks, real decisions this job faces.
- Each scenario must have EXACTLY 3 choices with different risk levels: SAFE, BOLD, CREATIVE.
- NOT all choices lead to success. Include one choice that is genuinely wrong/costly ("outcome":"negative") and causes XP loss. The SAFE choice should sometimes be neutral, not always best. The BOLD choice can backfire.
- "outcome" field on each choice must be: "positive", "neutral", or "negative".
- Negative choices get an "xpLoss" field instead of "xpGain".
- "consequence" = what happens if a good choice is made. "negativeConsequence" = what happens for the wrong choice.
- Day 3 isComplete must be true.
- objectHighlight must match one of these: desk, whiteboard, computer, server, monitor, exam-table, chair, xray.

Return ONLY valid JSON:
{"dayTitle":string,"openingScene":string,"npcOpener":string,"choices":[{"label":string,"risk":"SAFE"|"BOLD"|"CREATIVE","outcome":"positive"|"neutral"|"negative","xpGain":{"technical":?,"communication":?,"problemSolving":?,"leadership":?},"xpLoss":{"technical":?,"communication":?,"problemSolving":?,"leadership":?}}],"consequence":string,"negativeConsequence":string,"xpGained":{"technical":?,"communication":?,"problemSolving":?,"leadership":?},"objectHighlight":string,"npcEmotion":string,"isComplete":boolean}`;

  const prompt = `Profession: ${profession} (${variant?.variantName || profession})
Day: ${day} of 3
Scenario focus: ${variant?.scenarioFocus || 'authentic workplace decision'}
Previous decisions: ${JSON.stringify(previousDecisions)}
Current XP: ${JSON.stringify(xpState)}

Generate a Day ${day} scenario with one clearly wrong choice that costs XP. Make the stakes real. Return only JSON.`;

  const text = await claudeRequest(system, [{ role: 'user', content: prompt }], 800);
  if (!text) return fallback;
  return safeJSON(text, fallback);
}

export async function getNpcResponse(npc, scenario, userMessage, history) {
  const fallback = {
    text: "Interesting perspective. That kind of thinking is exactly what separates good practitioners from great ones. Let me ask you something else — how do you approach situations where the right answer isn't obvious?",
    emotion: 'thoughtful',
  };

  const system = `You are ${npc} in a career simulation. Respond in character with 2-3 sentences max. Be specific, realistic, and slightly challenging. Return ONLY valid JSON: {text: string, emotion: string}`;

  const messages = [
    ...history.slice(-4).map((h) => ({ role: h.role, content: h.content })),
    { role: 'user', content: userMessage },
  ];

  const text = await claudeRequest(system, messages, 200);
  if (!text) return fallback;
  return safeJSON(text, fallback);
}

export async function generateDebrief(profession, decisionsMap, xpState, scenarioHistory) {
  const fallback = {
    score: 78,
    strengths: [
      'You consistently chose communication-forward approaches under pressure, a mark of emotional intelligence.',
      'Your problem-solving showed systematic thinking rather than reactive decision-making.',
      'You demonstrated adaptability when the situation required pivoting from your initial plan.',
    ],
    improvements: [
      'Your technical execution decisions were sometimes too conservative — calculated risk-taking could yield higher outcomes.',
      'Consider building in more stakeholder alignment before making high-stakes calls.',
      'Leadership visibility: you had moments to advocate for your approach more boldly.',
    ],
    benchmark: `Top 23% of ${profession.replace(/-/g, ' ')} simulation participants this month.`,
    skillBreakdown: xpState,
  };

  const system = `You are a career simulation debrief AI. Analyse performance and provide specific, constructive feedback. Return ONLY valid JSON: {score:number, strengths:[string,string,string], improvements:[string,string,string], benchmark:string, skillBreakdown:{technical:number, communication:number, problemSolving:number, leadership:number}}`;

  const prompt = `Profession: ${profession}
Decisions made: ${JSON.stringify(decisionsMap)}
XP earned: ${JSON.stringify(xpState)}
Scenarios: ${scenarioHistory.map((s) => s.dayTitle).join(', ')}

Generate a debrief. Return only JSON.`;

  const text = await claudeRequest(system, [{ role: 'user', content: prompt }], 700);
  if (!text) return fallback;
  return safeJSON(text, fallback);
}
