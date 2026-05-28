export const PROFESSION_OBJECTS = {
  'ux-designer': {
    label: 'UX Designer Studio',
    floor: '#FFF8F0',
    objects: [
      { id: 'desk',      type: 'desk',       label: 'Design Desk',    w: 120, h: 80,  color: '#E7A977', interactive: true,  task: 'Review wireframes for the onboarding flow' },
      { id: 'whiteboard',type: 'whiteboard', label: 'Whiteboard',     w: 140, h: 90,  color: '#abd28c', interactive: true,  task: 'Map user journey for checkout redesign' },
      { id: 'computer',  type: 'computer',   label: 'Figma Station',  w: 100, h: 70,  color: '#3F826D', interactive: true,  task: 'Prototype high-fidelity component library' },
      { id: 'shelf',     type: 'shelf',      label: 'Research Vault', w: 60,  h: 120, color: '#F05A7E', interactive: false, task: null },
      { id: 'table',     type: 'table',      label: 'Crit Table',     w: 160, h: 80,  color: '#fff8f7', interactive: true,  task: 'Present design critique to stakeholders' },
      { id: 'plant',     type: 'plant',      label: 'Inspiration',    w: 40,  h: 60,  color: '#45672e', interactive: false, task: null },
    ],
    npcs: [
      { id: 'pm',     label: 'PM',     name: 'Alex Chen',    color: '#3F826D', personality: 'Driven product manager always pushing for faster delivery' },
      { id: 'dev',    label: 'DEV',    name: 'Sam Rivera',   color: '#271719', personality: 'Senior developer who questions every design decision' },
      { id: 'intern', label: 'INT',    name: 'Jordan Lee',   color: '#E7A977', personality: 'Enthusiastic intern eager to contribute' },
    ],
  },
  'software-engineer': {
    label: 'Engineering Hub',
    floor: '#F0F8FF',
    objects: [
      { id: 'server',    type: 'server',     label: 'Server Rack',    w: 80,  h: 140, color: '#3F826D', interactive: true,  task: 'Debug memory leak in production service' },
      { id: 'desk',      type: 'desk',       label: 'Code Station',   w: 120, h: 80,  color: '#271719', interactive: true,  task: 'Review pull request: new authentication layer' },
      { id: 'monitor',   type: 'monitor',    label: 'Monitoring Wall',w: 160, h: 100, color: '#abd28c', interactive: true,  task: 'Investigate API latency spike' },
      { id: 'whiteboard',type: 'whiteboard', label: 'Architecture',   w: 140, h: 90,  color: '#E7A977', interactive: true,  task: 'Design microservices migration plan' },
      { id: 'couch',     type: 'couch',      label: 'Collab Zone',    w: 120, h: 60,  color: '#F05A7E', interactive: false, task: null },
    ],
    npcs: [
      { id: 'tech-lead', label: 'TL',  name: 'Morgan Liu',  color: '#271719', personality: 'Experienced tech lead with high standards' },
      { id: 'sre',       label: 'SRE', name: 'Casey Walsh', color: '#3F826D', personality: 'SRE focused on system reliability and incident prevention' },
      { id: 'intern',    label: 'INT', name: 'Riley Park',  color: '#abd28c', personality: 'Junior engineer who asks great questions' },
    ],
  },
  'doctor': {
    label: 'Medical Practice',
    floor: '#F8FFFE',
    objects: [
      { id: 'exam-table', type: 'table',     label: 'Exam Table',     w: 100, h: 60,  color: '#FFFFFF', interactive: true,  task: 'Assess patient presenting with complex symptoms' },
      { id: 'desk',       type: 'desk',      label: 'Consult Desk',   w: 120, h: 80,  color: '#3F826D', interactive: true,  task: 'Review test results and draft treatment plan' },
      { id: 'equipment',  type: 'machine',   label: 'Diagnostic Bay', w: 140, h: 100, color: '#abd28c', interactive: true,  task: 'Interpret imaging scan' },
      { id: 'records',    type: 'shelf',     label: 'Patient Records', w: 60,  h: 120, color: '#E7A977', interactive: false, task: null },
      { id: 'whiteboard', type: 'whiteboard',label: 'Case Board',     w: 120, h: 80,  color: '#F05A7E', interactive: true,  task: 'Review complex case with colleagues' },
    ],
    npcs: [
      { id: 'nurse',     label: 'RN',  name: 'Maria Santos', color: '#3F826D', personality: 'Experienced registered nurse who knows every patient' },
      { id: 'specialist',label: 'SPEC',name: 'Dr. Ahmed',    color: '#271719', personality: 'Specialist consultant you can call for second opinions' },
      { id: 'patient',   label: 'PAT', name: 'Patient',      color: '#E7A977', personality: 'Anxious patient who needs clear, compassionate communication' },
    ],
  },
  'dentist': {
    label: 'Dental Clinic',
    floor: '#FAFEFF',
    objects: [
      { id: 'chair',     type: 'chair',      label: 'Dental Chair',   w: 100, h: 140, color: '#abd28c', interactive: true,  task: 'Perform routine examination and cleaning' },
      { id: 'desk',      type: 'desk',       label: 'Consult Desk',   w: 120, h: 80,  color: '#3F826D', interactive: true,  task: 'Discuss treatment plan with anxious patient' },
      { id: 'xray',      type: 'machine',    label: 'X-Ray Station',  w: 100, h: 80,  color: '#E7A977', interactive: true,  task: 'Interpret dental X-rays for new patient' },
      { id: 'supplies',  type: 'shelf',      label: 'Supply Cabinet', w: 60,  h: 120, color: '#F05A7E', interactive: false, task: null },
    ],
    npcs: [
      { id: 'hygienist', label: 'HYG', name: 'Taylor Kim',  color: '#3F826D', personality: 'Dental hygienist who builds strong patient relationships' },
      { id: 'assistant', label: 'DA',  name: 'Chris Patel', color: '#abd28c', personality: 'Dental assistant who keeps procedures running smoothly' },
    ],
  },
  'architect': {
    label: 'Architecture Studio',
    floor: '#FDFAF0',
    objects: [
      { id: 'drafting',  type: 'desk',       label: 'Drafting Table', w: 140, h: 100, color: '#E7A977', interactive: true,  task: 'Finalise structural drawings for city approval' },
      { id: 'model',     type: 'table',      label: 'Model Bay',      w: 160, h: 100, color: '#abd28c', interactive: true,  task: 'Present scale model to clients' },
      { id: 'computer',  type: 'computer',   label: 'CAD Station',    w: 100, h: 70,  color: '#3F826D', interactive: true,  task: 'Render 3D visualisation for pitch deck' },
      { id: 'library',   type: 'shelf',      label: 'Materials Lib',  w: 60,  h: 140, color: '#F05A7E', interactive: false, task: null },
      { id: 'whiteboard',type: 'whiteboard', label: 'Concept Wall',   w: 140, h: 90,  color: '#271719', interactive: true,  task: 'Sketch concept alternatives for new project' },
    ],
    npcs: [
      { id: 'partner',   label: 'PTR', name: 'Elena Vasquez', color: '#271719', personality: 'Senior partner who mentors but expects excellence' },
      { id: 'engineer',  label: 'ENG', name: 'Ravi Kumar',    color: '#3F826D', personality: 'Structural engineer who challenges design feasibility' },
      { id: 'client',    label: 'CLI', name: 'Mr. Harrison',  color: '#E7A977', personality: 'Client with strong opinions and changing requirements' },
    ],
  },
  'data-scientist': {
    label: 'Data Science Lab',
    floor: '#F0F4FF',
    objects: [
      { id: 'workstation',type: 'computer',  label: 'ML Workstation', w: 120, h: 80,  color: '#3F826D', interactive: true,  task: 'Train and evaluate classification model' },
      { id: 'dashboard',  type: 'monitor',   label: 'Analytics Wall', w: 160, h: 100, color: '#abd28c', interactive: true,  task: 'Present findings to business stakeholders' },
      { id: 'server',     type: 'server',    label: 'GPU Cluster',    w: 80,  h: 140, color: '#271719', interactive: true,  task: 'Optimise distributed training pipeline' },
      { id: 'whiteboard', type: 'whiteboard',label: 'Hypothesis Board',w: 140, h: 90, color: '#E7A977', interactive: true,  task: 'Design A/B testing framework' },
      { id: 'desk',       type: 'desk',      label: 'Research Desk',  w: 120, h: 80,  color: '#F05A7E', interactive: false, task: null },
    ],
    npcs: [
      { id: 'ds-lead',   label: 'DSL', name: 'Dr. Kim',    color: '#3F826D', personality: 'Data science lead who values rigorous statistical thinking' },
      { id: 'analyst',   label: 'ANA', name: 'Priya Shah', color: '#abd28c', personality: 'Business analyst translating data into strategy' },
      { id: 'ml-eng',    label: 'MLE', name: 'Finn O\'Brien', color: '#271719', personality: 'ML engineer focused on production deployment' },
    ],
  },
  'marketing-manager': {
    label: 'Marketing Command Centre',
    floor: '#FFF5F8',
    objects: [
      { id: 'desk',      type: 'desk',       label: 'Campaign Desk',  w: 120, h: 80,  color: '#F05A7E', interactive: true,  task: 'Review Q4 campaign performance metrics' },
      { id: 'screens',   type: 'monitor',    label: 'Analytics Board',w: 160, h: 100, color: '#abd28c', interactive: true,  task: 'Analyse attribution model for paid channels' },
      { id: 'brainstorm',type: 'whiteboard', label: 'Content Studio', w: 140, h: 90,  color: '#E7A977', interactive: true,  task: 'Ideate brand campaign for product launch' },
      { id: 'table',     type: 'table',      label: 'War Room',       w: 160, h: 80,  color: '#3F826D', interactive: true,  task: 'Present go-to-market strategy to CEO' },
    ],
    npcs: [
      { id: 'cmo',       label: 'CMO', name: 'Diana Fox',    color: '#F05A7E', personality: 'Ambitious CMO expecting data-driven results' },
      { id: 'copywriter',label: 'CPY', name: 'Marco Rossi', color: '#E7A977', personality: 'Creative copywriter who resists over-automation' },
      { id: 'analyst',   label: 'ANA', name: 'Sophie Grant', color: '#abd28c', personality: 'Performance analyst who lives in dashboards' },
    ],
  },
  'lawyer': {
    label: 'Law Chambers',
    floor: '#FAF7F0',
    objects: [
      { id: 'desk',      type: 'desk',       label: 'Counsel Desk',   w: 140, h: 90,  color: '#271719', interactive: true,  task: 'Draft motion for summary judgment' },
      { id: 'library',   type: 'shelf',      label: 'Legal Library',  w: 60,  h: 160, color: '#E7A977', interactive: true,  task: 'Research precedents for contract dispute' },
      { id: 'table',     type: 'table',      label: 'Conference Room',w: 180, h: 90,  color: '#3F826D', interactive: true,  task: 'Conduct deposition with opposing counsel' },
      { id: 'files',     type: 'cabinet',    label: 'Case Files',     w: 80,  h: 120, color: '#abd28c', interactive: false, task: null },
    ],
    npcs: [
      { id: 'partner',   label: 'PTR', name: 'Ms. Adler',    color: '#271719', personality: 'Senior partner with 20 years of litigation experience' },
      { id: 'paralegal', label: 'PRL', name: 'Tom Nguyen',   color: '#3F826D', personality: 'Meticulous paralegal who never misses a detail' },
      { id: 'client',    label: 'CLI', name: 'Client',       color: '#E7A977', personality: 'High-stakes client under significant legal pressure' },
    ],
  },
};

export function getProfessionObjects(professionId) {
  return PROFESSION_OBJECTS[professionId] || PROFESSION_OBJECTS['software-engineer'];
}

export const PROFESSION_LIST = Object.keys(PROFESSION_OBJECTS).map((id) => ({
  id,
  label: PROFESSION_OBJECTS[id].label,
}));
