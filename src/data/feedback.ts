import type { Feedback } from '../types';

export interface FeedbackMechanism {
  id: string;
  title: string;
  cadence: string;
  description: string;
  questions?: string[];
  methods?: string[];
}

export const FEEDBACK_MECHANISMS: FeedbackMechanism[] = [
  {
    id: 'pulse',
    title: 'Fortnightly pulse surveys',
    cadence: 'Every 2 weeks',
    description:
      'Short five-question survey issued to every stakeholder group, with results reviewed by the Change Manager before the next checkpoint.',
    questions: [
      'How confident are you in the forecasting process? (1–5)',
      'Do you understand how forecast recommendations are used? (1–5)',
      'Does your team have enough involvement in implementation? (1–5)',
      'Are you comfortable raising concerns? (1–5)',
      'What is your biggest concern or suggested improvement? (Open text)',
    ],
  },
  {
    id: 'forums',
    title: 'Weekly planner forums',
    cadence: 'Weekly',
    description:
      'A standing forum to discuss forecast errors, planning difficulties, concerns, suggestions and the status of previous feedback.',
    methods: ['Forecast error review', 'Planning difficulty log', 'Open suggestions', 'Previous feedback follow-up'],
  },
  {
    id: 'shopfloor',
    title: 'Shop-floor feedback',
    cadence: 'Weekly during pilot',
    description:
      'Low-friction channels suited to shift patterns, using Tamil-language materials and supervisor-led conversations.',
    methods: ['Tamil toolbox talks', 'Supervisor discussions', 'Anonymous feedback forms', 'Notice boards'],
  },
  {
    id: 'functional',
    title: 'Functional team reviews',
    cadence: 'Every 2 weeks',
    description:
      'Structured reviews with Sales, Procurement, IT and Finance to test whether the process works for each function.',
    methods: ['Sales planning review', 'Procurement material review', 'IT reliability review', 'Finance benefit review'],
  },
  {
    id: 'supplier',
    title: 'Supplier feedback',
    cadence: 'Monthly',
    description:
      'Procurement-led discussion with the key yarn supplier on demand visibility, lead times, availability and forecast interpretation.',
    methods: ['Formal email', 'Supplier review meeting', 'Written acknowledgement of forecast terms'],
  },
];

export const FEEDBACK_WORKFLOW = [
  { id: 'collect', title: 'Collect feedback', detail: 'Surveys, forums, toolbox talks and functional reviews.' },
  { id: 'record', title: 'Record feedback', detail: 'Logged with stakeholder group, category and date.' },
  { id: 'categorise', title: 'Categorise', detail: 'Technical, operational, communication, trust, workforce or supplier.' },
  { id: 'assess', title: 'Assess impact', detail: 'Rate effect on adoption, operations and timeline.' },
  { id: 'assign', title: 'Assign owner', detail: 'A named owner from the relevant function.' },
  { id: 'decide', title: 'Decide action', detail: 'Accept, defer or reject with a recorded reason.' },
  { id: 'respond', title: 'Communicate response', detail: 'Tell the contributor what will change and when.' },
  { id: 'verify', title: 'Verify resolution', detail: 'Check the issue is resolved and close the loop.' },
];

export const FEEDBACK_CATEGORIES: {
  category: string;
  example: string;
  response: string;
  owner: string;
}[] = [
  {
    category: 'Technical',
    example: 'Forecast data inaccurate',
    response: 'Data-quality review',
    owner: 'IT Lead',
  },
  {
    category: 'Operational',
    example: 'Forecast ignores factory capacity',
    response: 'Review operational constraints',
    owner: 'Plant Change Lead',
  },
  {
    category: 'Communication',
    example: 'Employees do not understand the system',
    response: 'Improve training',
    owner: 'Change Manager',
  },
  {
    category: 'Trust',
    example: 'Planners fear losing control',
    response: 'Co-design and clarify responsibilities',
    owner: 'Change Manager',
  },
  {
    category: 'Workforce',
    example: 'Union concerns about job changes',
    response: 'HR engagement',
    owner: 'HR Lead',
  },
  {
    category: 'Supplier',
    example: 'Forecast mistaken for purchase order',
    response: 'Clarify commitments',
    owner: 'Procurement Lead',
  },
];

export const YOU_SAID_WE_DID = [
  {
    youSaid: 'Repeated forecast errors made the pilot hard to trust.',
    weDid: 'Opened a data-quality investigation and paused the affected product family until the pattern was explained.',
    category: 'Technical',
  },
  {
    youSaid: 'Planners were not confident about how the model would be used.',
    weDid: 'Added two extra planner workshops and printed the override procedure for every planning desk.',
    category: 'Communication',
  },
  {
    youSaid: 'Responsibilities between planning, sales and procurement were unclear.',
    weDid: 'Revised the process documentation and published a one-page decision-rights summary.',
    category: 'Trust',
  },
  {
    youSaid: 'The supplier thought the forecast was a purchase order.',
    weDid: 'Issued a clearer provisional forecast disclaimer and added a Procurement-led clarification call.',
    category: 'Supplier',
  },
  {
    youSaid: 'Shop-floor staff were worried the system would change their roles.',
    weDid: 'Commissioned an HR-led role-impact assessment and briefed supervisors in Tamil before the pilot.',
    category: 'Workforce',
  },
];

export const SAMPLE_FEEDBACK: Feedback[] = [
  {
    id: 'fb-demo-1',
    stakeholderId: 'production-planners',
    category: 'Trust',
    description:
      'Planners believe the override procedure is informal and worry that using their own judgement will be recorded as non-compliance.',
    impact:
      'Planners may follow the forecast against their own judgement or quietly work around the process, undermining adoption.',
    requiredAction:
      'Publish the authorised override procedure, confirm who signs off exceptions and record it in the decision-rights summary.',
    owner: 'Change Manager',
    status: 'In Progress',
    createdAt: '2026-10-05',
    updatedAt: '2026-10-09',
    isDemo: true,
  },
  {
    id: 'fb-demo-2',
    stakeholderId: 'it',
    category: 'Technical',
    description:
      'Two product families show missing historical demand because of a mapping gap in the source extract.',
    impact:
      'Forecast accuracy for those families is unreliable and planners lose confidence in the whole view.',
    requiredAction: 'Complete a data-quality review and correct the product mapping before Week 6.',
    owner: 'IT Lead',
    status: 'Open',
    createdAt: '2026-10-06',
    updatedAt: '2026-10-06',
    isDemo: true,
  },
  {
    id: 'fb-demo-3',
    stakeholderId: 'yarn-supplier',
    category: 'Supplier',
    description:
      'Supplier asked whether a shared forecast quantity should be reserved as a commitment for the next month.',
    impact: 'Excess material preparation and possible commercial disagreement if the volume changes.',
    requiredAction:
      'Re-issue the forecast with a provisional watermark and confirm that only purchase orders are binding.',
    owner: 'Procurement Lead',
    status: 'Resolved',
    createdAt: '2026-09-28',
    updatedAt: '2026-10-07',
    isDemo: true,
  },
  {
    id: 'fb-demo-4',
    stakeholderId: 'production-planners',
    category: 'Operational',
    description:
      'The forecast does not account for a planned maintenance shutdown on Line 3 during Week 8.',
    impact: 'Material and capacity plans would overstate achievable output.',
    requiredAction: 'Add planned downtime to the operational constraint review and reflect it in capacity planning.',
    owner: 'Plant Change Lead',
    status: 'Open',
    createdAt: '2026-10-05',
    updatedAt: '2026-10-05',
    isDemo: true,
  },
  {
    id: 'fb-demo-5',
    stakeholderId: 'sales',
    category: 'Communication',
    description:
      'Sales asked for a one-page explanation of how forecast values differ from confirmed customer orders.',
    impact: 'Risk of over-committing to customers when discussing capacity.',
    requiredAction: 'Produce a one-page job aid and walk through it at the next sales planning meeting.',
    owner: 'Change Manager',
    status: 'Resolved',
    createdAt: '2026-09-22',
    updatedAt: '2026-10-01',
    isDemo: true,
  },
];
