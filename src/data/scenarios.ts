export interface EscalationLevel {
  level: string;
  title: string;
  owner: string;
  responsibilities: string[];
  triggers: string;
  responseTime: string;
}

export const ESCALATION_LEVELS: EscalationLevel[] = [
  {
    level: 'Level 1',
    title: 'Operational Owner',
    owner: 'Planning Lead / Plant Change Lead',
    responsibilities: [
      'Identify and record the issue in the feedback log',
      'Provide immediate operational support',
      'Clarify basic concerns about process or use',
      'Apply approved manual or override procedures where needed',
    ],
    triggers: 'A single-team issue with no material impact outside the shift.',
    responseTime: 'Same working day',
  },
  {
    level: 'Level 2',
    title: 'Project Manager / Change Manager',
    owner: 'Project Manager and Change Manager',
    responsibilities: [
      'Review unresolved issues and assess impact',
      'Coordinate across departments',
      'Assign corrective actions with owners and dates',
      'Decide whether the issue needs steering committee attention',
    ],
    triggers: 'Cross-functional impact, repeated issues or confirmed sentiment decline.',
    responseTime: 'Within 2 business days',
  },
  {
    level: 'Level 3',
    title: 'Project Steering Committee',
    owner: 'Project Sponsor and functional heads',
    responsibilities: [
      'Handle high-impact project risks',
      'Decide scope changes and resource conflicts',
      'Resolve major implementation issues',
      'Authorise changes to commitments, timeline or approach',
    ],
    triggers: 'High-impact risk, scope decision, resource conflict or unresolved workforce concern.',
    responseTime: 'At the next scheduled committee, or within 5 business days for critical issues',
  },
];

export interface SpecialistRoute {
  concern: string;
  route: string;
  owner: string;
}

export const SPECIALIST_ESCALATIONS: SpecialistRoute[] = [
  {
    concern: 'Workforce concerns',
    route: 'HR and authorised employee or union representatives',
    owner: 'HR Lead',
  },
  { concern: 'Technical issues', route: 'IT Lead', owner: 'IT Lead' },
  { concern: 'Supplier disputes', route: 'Procurement Head', owner: 'Procurement Head' },
  { concern: 'Financial concerns', route: 'Finance Lead', owner: 'Finance Lead' },
];

export interface EscalationScenario {
  id: string;
  number: number;
  title: string;
  summary: string;
  situation: string;
  impact: string[];
  response: string[];
  escalation: string[];
  owners: string[];
  principles: string[];
  checklist: string[];
}

export const ESCALATION_SCENARIOS: EscalationScenario[] = [
  {
    id: 'scenario-forecast-error',
    number: 1,
    title: 'Forecast Error During the First Month',
    summary: 'Forecast diverges from actual demand and planners start losing confidence.',
    situation:
      'During the first month of the pilot, the forecast differs significantly from actual demand and planners start losing confidence.',
    impact: [
      'Production disruption',
      'Procurement uncertainty',
      'Loss of trust',
      'Manual corrections',
    ],
    response: [
      'Acknowledge the error openly and without defensiveness.',
      'Record the affected forecast period.',
      'Identify affected products and planning decisions.',
      'Use authorised manual planning or override procedures.',
      'Investigate data quality and unusual demand patterns.',
      'Inform planners, plant heads and procurement owners.',
      'Validate corrective actions before normal use resumes.',
      'Document lessons learned and update the risk log.',
    ],
    escalation: ['Operational Owner', 'Project Manager', 'Steering Committee when necessary'],
    owners: ['Planning Lead', 'IT Lead', 'Project Manager'],
    principles: [
      'Acknowledge the error before defending the model',
      'Protect production continuity first',
      'Explain what changed and what will change next',
    ],
    checklist: [
      'Affected period recorded',
      'Override applied and logged',
      'Root cause identified or investigation owner named',
      'Planners and procurement informed',
      'Lessons learned documented',
    ],
  },
  {
    id: 'scenario-union-concern',
    number: 2,
    title: 'Union Concern About Job Changes',
    summary: 'Employees or representatives believe the system may reduce jobs or change responsibilities.',
    situation:
      'Employees or union representatives raise concerns that the forecasting system may reduce jobs or change responsibilities.',
    impact: [
      'Resistance',
      'Low adoption',
      'Employee distrust',
      'Implementation delays',
      'Workforce relations issues',
    ],
    response: [
      'Acknowledge concerns respectfully.',
      'Involve HR and the Project Manager.',
      'Arrange discussions with authorised representatives.',
      'Explain the system and human decision responsibilities.',
      'Conduct an appropriate role and workforce impact assessment.',
      'Share verified information and correct rumours.',
      'Record unresolved concerns with an owner.',
      'Follow up on agreed actions and report back.',
    ],
    escalation: ['Supervisor', 'HR and Change Manager', 'Steering Committee'],
    owners: ['HR Lead', 'Change Manager', 'Project Manager'],
    principles: [
      'Do not promise that no roles will change unless officially authorised',
      'Listen before explaining',
      'Use verified information only',
      'Keep representatives informed at the same time as employees',
    ],
    checklist: [
      'Concern logged and acknowledged',
      'HR and Change Manager engaged',
      'Representative meeting scheduled',
      'Role impact assessment commissioned or declined with reason',
      'Follow-up date agreed and communicated',
    ],
  },
  {
    id: 'scenario-supplier',
    number: 3,
    title: 'Yarn Supplier Misunderstands Forecast Information',
    summary: 'The supplier treats shared forecast data as a confirmed purchase commitment.',
    situation: 'The supplier interprets shared forecast data as a confirmed purchase commitment.',
    impact: [
      'Excess material preparation',
      'Commercial disagreement',
      'Supplier frustration',
      'Procurement confusion',
    ],
    response: [
      'Contact the supplier through Procurement.',
      'Explain that forecasts are indicative.',
      'Clarify that approved purchase orders represent confirmed commitments.',
      'Review information-sharing procedures.',
      'Label future forecasts as provisional.',
      'Agree a process for communicating changes.',
      'Monitor whether misunderstandings recur.',
    ],
    escalation: ['Procurement Owner', 'Procurement Head', 'Project Manager / Steering Committee when necessary'],
    owners: ['Procurement Lead', 'Procurement Head'],
    principles: [
      'Never imply a commitment the company has not approved',
      'Correct the misunderstanding in writing',
      'Keep supplier communication Procurement-led',
    ],
    checklist: [
      'Supplier contacted by Procurement',
      'Written clarification issued',
      'Future forecasts labelled provisional',
      'Change-notification process agreed',
      'Recurrence monitored at the next supplier review',
    ],
  },
];

export const ESCALATION_PRINCIPLES = [
  'Escalate on impact, not on seniority.',
  'Record the issue before escalating it.',
  'One named owner per escalation at every level.',
  'Tell the affected stakeholder what happens next and when.',
  'Do not bypass HR on workforce matters or Procurement on supplier commitments.',
  'Close the loop back to the original contributor when the issue is resolved.',
];
