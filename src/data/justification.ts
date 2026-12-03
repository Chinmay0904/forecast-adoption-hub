export interface PrioritisationCriterion {
  id: string;
  title: string;
  description: string;
  icon: string;
}

export const PRIORITISATION_CRITERIA: PrioritisationCriterion[] = [
  {
    id: 'influence',
    title: 'Influence over decisions',
    description:
      'Can the group approve, stop, fund or reshape the implementation? High influence groups need predictable access and clear decision rights.',
    icon: 'scale',
  },
  {
    id: 'interest',
    title: 'Interest in implementation',
    description:
      'How closely does the group follow the detail and how directly does the change affect their daily work?',
    icon: 'eye',
  },
  {
    id: 'adoption',
    title: 'Ability to affect adoption',
    description:
      'Can the group make the forecast part of normal work, or quietly work around it?',
    icon: 'users',
  },
  {
    id: 'resistance',
    title: 'Current resistance',
    description:
      'Observable opposition, concern or low confidence raises priority regardless of hierarchy.',
    icon: 'alert',
  },
  {
    id: 'cost',
    title: 'Impact of non-engagement',
    description:
      'What breaks if this group is not engaged: production continuity, spend, compliance, trust or schedule?',
    icon: 'trending-down',
  },
  {
    id: 'dependency',
    title: 'Dependency on other groups',
    description:
      'Does the group supply inputs or decisions that others rely on, creating a chain of delays if unmanaged?',
    icon: 'link',
  },
];

export interface StakeholderJustification {
  stakeholderId: string;
  stakeholder: string;
  priority: 'High' | 'Medium';
  headline: string;
  rationale: string;
  drivers: string[];
}

export const STAKEHOLDER_JUSTIFICATIONS: StakeholderJustification[] = [
  {
    stakeholderId: 'production-planners',
    stakeholder: 'Production Planners',
    priority: 'High',
    headline: 'High priority — daily users with active resistance',
    rationale:
      'They directly use the forecasting process and have shown resistance because they fear losing control of planning decisions. Without their trust, the model becomes a report that nobody acts on.',
    drivers: ['Direct daily use', 'Active resistance', 'Holds practical constraint knowledge', 'Override authority'],
  },
  {
    stakeholderId: 'plant-heads',
    stakeholder: 'Plant Heads',
    priority: 'High',
    headline: 'High priority — operational implementation owners',
    rationale:
      'They influence operational implementation and production coordination, allocate planner time and are accountable for output when the forecast is wrong.',
    drivers: ['Control shop-floor execution', 'Approve schedule changes', 'Accountable for disruption'],
  },
  {
    stakeholderId: 'procurement',
    stakeholder: 'Procurement',
    priority: 'High',
    headline: 'High priority — forecasts become material and supplier decisions',
    rationale:
      'Forecasts affect material requirements and supplier coordination. Misinterpretation creates either excess yarn inventory or shortages, both with direct cost consequences.',
    drivers: ['Spend authority', 'Supplier relationship owner', 'Inventory impact'],
  },
  {
    stakeholderId: 'board',
    stakeholder: 'Board',
    priority: 'High',
    headline: 'High priority — sponsorship and funding',
    rationale:
      'Provides sponsorship, strategic direction and major decision support. Without Board backing, cross-functional conflicts have no final arbiter and the programme loses legitimacy.',
    drivers: ['Funding approval', 'Risk appetite', 'Final escalation point'],
  },
  {
    stakeholderId: 'sales',
    stakeholder: 'Sales',
    priority: 'Medium',
    headline: 'Medium priority — demand input and advocacy',
    rationale:
      'Contributes customer demand information and market changes. Important for forecast quality and adoption advocacy, but does not control implementation.',
    drivers: ['Demand intelligence', 'Customer commitments', 'Potential champion'],
  },
  {
    stakeholderId: 'it',
    stakeholder: 'IT',
    priority: 'Medium',
    headline: 'Medium priority — technical feasibility',
    rationale:
      'Supports data quality, reliability and integration. Critical to delivery, but engaged through a well-defined technical workstream rather than a broad change campaign.',
    drivers: ['Data quality', 'Integration', 'Platform reliability'],
  },
  {
    stakeholderId: 'finance',
    stakeholder: 'Finance',
    priority: 'Medium',
    headline: 'Medium priority — benefit validation',
    rationale:
      'Validates project costs, benefits and financial assumptions. Needed before expansion, but not involved in daily adoption decisions.',
    drivers: ['Cost validation', 'Benefit measurement', 'Working capital impact'],
  },
  {
    stakeholderId: 'yarn-supplier',
    stakeholder: 'Yarn Supplier',
    priority: 'Medium',
    headline: 'Medium priority — controlled external dependency',
    rationale:
      'Provides an important external supply relationship and needs controlled information sharing. Limited influence internally, but capable of commercial disagreement if forecasts are misread.',
    drivers: ['Supply continuity', 'Lead times', 'Commitment clarity'],
  },
];

export interface ConflictRow {
  conflict: string;
  expectations: string;
  resolution: string;
  owner: string;
}

export const CONFLICT_MATRIX: ConflictRow[] = [
  {
    conflict: 'Forecast accuracy vs planner experience',
    expectations: 'Model forecasts vs practical knowledge',
    resolution: 'Human review and authorised overrides',
    owner: 'Planning Lead',
  },
  {
    conflict: 'Production stability vs demand changes',
    expectations: 'Stable production vs sales flexibility',
    resolution: 'Cross-functional reviews',
    owner: 'Project Manager',
  },
  {
    conflict: 'Inventory efficiency vs availability',
    expectations: 'Lower inventory vs adequate stock',
    resolution: 'Risk-based material planning',
    owner: 'Procurement Lead',
  },
  {
    conflict: 'Forecast visibility vs supplier commitments',
    expectations: 'Dependable supplier information',
    resolution: 'Forecast and purchase order distinction',
    owner: 'Procurement Head',
  },
  {
    conflict: 'Business benefits vs costs',
    expectations: 'Measurable returns vs resources',
    resolution: 'Phased implementation',
    owner: 'Finance Lead',
  },
  {
    conflict: 'Automation vs workforce concerns',
    expectations: 'Efficiency vs job security',
    resolution: 'Transparent HR engagement',
    owner: 'HR Lead',
  },
];

export const GOVERNANCE_PRINCIPLES = [
  {
    title: 'Transparency in model performance',
    detail: 'Share accuracy, error patterns and known limitations openly, including when the forecast was wrong.',
  },
  {
    title: 'Human accountability',
    detail: 'A named person remains accountable for every planning decision; the model advises, people decide.',
  },
  {
    title: 'Clear distinction between forecasts and commitments',
    detail: 'Forecasts are planning estimates. Only approved orders and purchase orders create commitments.',
  },
  {
    title: 'Early involvement of resistant stakeholders',
    detail: 'Bring planners, plant heads and representatives in before decisions are fixed, not after.',
  },
  {
    title: 'Feedback must result in action',
    detail: 'Every logged item gets an owner, a decision and a response to the contributor.',
  },
  {
    title: 'Respectful workforce engagement',
    detail: 'Workforce questions go through HR and authorised representatives, with no unverified promises.',
  },
  {
    title: 'Audience-specific communication',
    detail: 'Executives get decisions and risk; operators get process and practical impact; shop floor gets plain Tamil material.',
  },
  {
    title: 'Adoption and operational performance measurement',
    detail: 'Track sentiment, usage, overrides and process outcomes — not just project delivery dates.',
  },
];

export interface SuccessMetric {
  metric: string;
  target: string;
  measurement: string;
  status: 'Not Yet Measured' | 'Demonstration Value';
  detail: string;
}

export const SUCCESS_METRICS: SuccessMetric[] = [
  {
    metric: 'Planner briefing attendance',
    target: 'At least 90%',
    measurement: 'Attendance records',
    status: 'Not Yet Measured',
    detail: 'Briefing attendance has not been captured in this demonstration.',
  },
  {
    metric: 'Resistance reduction',
    target: '2 initially resistant or concerned groups reach Neutral or better by Week 8',
    measurement: 'Sentiment tracker',
    status: 'Demonstration Value',
    detail: 'Derived from demonstration sentiment histories in this browser.',
  },
  {
    metric: 'Feedback collection',
    target: 'Every 2 weeks',
    measurement: 'Survey records',
    status: 'Not Yet Measured',
    detail: 'Cadence is defined; survey response data is not part of this demo.',
  },
  {
    metric: 'Feedback acknowledgement',
    target: 'Within 5 business days',
    measurement: 'Feedback log',
    status: 'Not Yet Measured',
    detail: 'Response times are not tracked in this demonstration.',
  },
  {
    metric: 'Planner participation',
    target: 'Weekly forums',
    measurement: 'Meeting records',
    status: 'Not Yet Measured',
    detail: 'Forum attendance records sit outside this static application.',
  },
  {
    metric: 'Communication ownership',
    target: 'All eight groups have an owner',
    measurement: 'Communication matrix',
    status: 'Demonstration Value',
    detail: 'Derived from the stakeholder register in this browser.',
  },
  {
    metric: 'Intervention management',
    target: 'All triggered declines receive an assigned intervention',
    measurement: 'Tracking sheet',
    status: 'Demonstration Value',
    detail: 'Generated by the rules in the engagement tracker.',
  },
  {
    metric: 'Supplier clarity',
    target: 'Supplier understands forecasts are not purchase orders',
    measurement: 'Supplier confirmation',
    status: 'Not Yet Measured',
    detail: 'Written acknowledgement is not recorded in this demonstration.',
  },
  {
    metric: 'Final stakeholder assessment',
    target: 'Compare desired and actual attitudes at Week 12',
    measurement: 'Week 12 assessment',
    status: 'Not Yet Measured',
    detail: 'The final assessment falls outside the current demonstration week.',
  },
];
