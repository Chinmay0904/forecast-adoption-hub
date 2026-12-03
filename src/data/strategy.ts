export interface PrioritisationCategory {
  id: string;
  category: string;
  stakeholders: string[];
  strategy: string;
  rationale: string;
  stance: 'Manage closely' | 'Keep satisfied and involved' | 'Keep informed and consult' | 'Maintain relationship';
}

export const PRIORITISATION_MATRIX: PrioritisationCategory[] = [
  {
    id: 'manage-closely',
    category: 'High influence / high interest',
    stakeholders: ['Plant Heads', 'Production Planners', 'Procurement'],
    strategy: 'Manage closely',
    rationale:
      'These groups decide whether the forecast is used in daily operations. They carry implementation risk, feel the workload impact first and can block or quietly bypass the process. Engagement is weekly, participative and focused on decision rights.',
    stance: 'Manage closely',
  },
  {
    id: 'keep-satisfied',
    category: 'High influence / moderate interest',
    stakeholders: ['Board', 'Finance', 'IT'],
    strategy: 'Keep satisfied and involved',
    rationale:
      'They control funding, cost validation or technical feasibility but are not involved day to day. They need concise, evidence-based updates at a predictable cadence and a clear escalation path when decisions exceed the project team.',
    stance: 'Keep satisfied and involved',
  },
  {
    id: 'keep-informed',
    category: 'Moderate influence / high interest',
    stakeholders: ['Sales'],
    strategy: 'Keep informed and consult',
    rationale:
      'Sales supplies demand context and customer commitments, and is affected by planning decisions, but does not own implementation. Engagement focuses on input quality, clear forecast-versus-order boundaries and advocacy.',
    stance: 'Keep informed and consult',
  },
  {
    id: 'external',
    category: 'External stakeholder',
    stakeholders: ['Key Yarn Supplier'],
    strategy: 'Maintain relationship and share relevant information',
    rationale:
      'The supplier is an important external dependency with limited influence over internal decisions. Communication is controlled, Procurement-led and explicit that forecast information is indicative rather than binding.',
    stance: 'Maintain relationship',
  },
];

export interface CommunicationMatrixRow {
  stakeholderId: string;
  stakeholder: string;
  keyMessage: string;
  channel: string;
  frequency: string;
  owner: string;
}

export const COMMUNICATION_MATRIX: CommunicationMatrixRow[] = [
  {
    stakeholderId: 'board',
    stakeholder: 'Board',
    keyMessage: 'Business value, risks and progress',
    channel: 'Executive review',
    frequency: 'Monthly',
    owner: 'Project Sponsor',
  },
  {
    stakeholderId: 'plant-heads',
    stakeholder: 'Plant Heads',
    keyMessage: 'Operational impact and production alignment',
    channel: 'Plant review',
    frequency: 'Weekly',
    owner: 'Plant Change Lead',
  },
  {
    stakeholderId: 'production-planners',
    stakeholder: 'Production Planners',
    keyMessage: 'Forecast supports planners; human judgement remains important',
    channel: 'Planner forums and workshops',
    frequency: 'Weekly',
    owner: 'Change Manager',
  },
  {
    stakeholderId: 'sales',
    stakeholder: 'Sales',
    keyMessage: 'Forecast improves visibility but does not replace confirmed orders',
    channel: 'Sales planning meeting',
    frequency: 'Every 2 weeks',
    owner: 'Sales Lead',
  },
  {
    stakeholderId: 'procurement',
    stakeholder: 'Procurement',
    keyMessage: 'Forecast supports material planning, not automatic purchasing commitments',
    channel: 'Procurement review',
    frequency: 'Weekly',
    owner: 'Procurement Lead',
  },
  {
    stakeholderId: 'it',
    stakeholder: 'IT',
    keyMessage: 'Data quality, integration and reliability',
    channel: 'Technical meeting',
    frequency: 'Weekly',
    owner: 'IT Lead',
  },
  {
    stakeholderId: 'finance',
    stakeholder: 'Finance',
    keyMessage: 'Costs, savings assumptions and benefits',
    channel: 'Financial review',
    frequency: 'Monthly',
    owner: 'Finance Lead',
  },
  {
    stakeholderId: 'yarn-supplier',
    stakeholder: 'Yarn Supplier',
    keyMessage: 'Forecasts provide indicative visibility, not binding commitments',
    channel: 'Formal email and supplier review',
    frequency: 'Monthly',
    owner: 'Procurement Lead',
  },
];

export interface CommunicationStyle {
  audience: string;
  approach: string;
  principles: string[];
  tone: string;
}

export const COMMUNICATION_STYLES: CommunicationStyle[] = [
  {
    audience: 'Executives',
    approach: 'Concise, business-focused and data-driven, with explicit risk and return framing.',
    principles: [
      'Lead with the decision required',
      'Quantify assumptions and label uncertainty',
      'State risks, mitigations and escalation options',
      'Keep to one page plus an appendix',
    ],
    tone: 'Measured, factual',
  },
  {
    audience: 'Operational Teams',
    approach: 'Practical and process-focused, centred on daily responsibilities and what changes on the shift.',
    principles: [
      'Use real planning examples',
      'Explain what stays the same',
      'Show the override route step by step',
      'Respect the pressure of daily targets',
    ],
    tone: 'Direct, supportive',
  },
  {
    audience: 'Technical Teams',
    approach: 'Detailed and focused on data quality, integration, dependencies and reliability.',
    principles: [
      'Share schemas, thresholds and test windows',
      'Name owners and acceptance criteria',
      'Log issues with severity and target dates',
      'Separate model accuracy from platform reliability',
    ],
    tone: 'Precise, technical',
  },
  {
    audience: 'Shop-floor Staff',
    approach: 'Simple language, visual communication, practical explanations and Tamil-language material.',
    principles: [
      'Avoid forecasting jargon',
      'Explain through everyday work impact',
      'Use visual notice-board summaries',
      'Route questions to supervisors and the project team',
    ],
    tone: 'Plain, respectful',
  },
];

export const ENGAGEMENT_PRIORITIES = [
  {
    id: 'ep-planners',
    title: 'Build trust with production planners',
    detail:
      'Restore planner confidence through co-design, documented decision rights and visible action on forum feedback.',
    stakeholderId: 'production-planners',
  },
  {
    id: 'ep-plant',
    title: 'Secure plant leadership support',
    detail:
      'Make Plant Heads co-owners of the pilot so capacity constraints and accountability are designed in, not argued later.',
    stakeholderId: 'plant-heads',
  },
  {
    id: 'ep-commercial',
    title: 'Align sales and procurement expectations',
    detail:
      'Separate demand visibility from confirmed orders and purchasing commitments across both commercial teams.',
    stakeholderId: 'sales',
  },
  {
    id: 'ep-rights',
    title: 'Establish clear decision rights',
    detail:
      'Publish who forecasts, who overrides, who approves the schedule and what evidence is required.',
    stakeholderId: 'production-planners',
  },
  {
    id: 'ep-supplier',
    title: 'Maintain supplier transparency',
    detail:
      'Keep yarn forecasts clearly provisional and route every commitment through the approved purchase order process.',
    stakeholderId: 'yarn-supplier',
  },
  {
    id: 'ep-benefits',
    title: 'Demonstrate measurable business benefits',
    detail:
      'Agree benefit measures with Finance and report them without turning targets into claimed achievements.',
    stakeholderId: 'finance',
  },
];
