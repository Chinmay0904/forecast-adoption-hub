import type { Stakeholder } from '../types';

/**
 * Illustrative initial stakeholder assessment. Influence, interest and attitudes
 * are planning assumptions for the demonstration, not interview findings.
 */
export const STAKEHOLDERS: Stakeholder[] = [
  {
    id: 'board',
    name: 'Board of Directors',
    shortName: 'Board',
    category: 'Governance',
    influence: 5,
    interest: 4,
    currentAttitude: 'Neutral',
    desiredAttitude: 'Supportive',
    priority: 'High',
    description:
      'Sets the investment envelope, risk appetite and strategic direction for the forecasting programme.',
    concerns: [
      'Uncertain return on investment',
      'Implementation costs',
      'Operational disruption',
      'Lack of measurable business outcomes',
    ],
    benefits: [
      'Better demand visibility',
      'Improved business planning',
      'Potential inventory reduction',
      'Better management reporting',
    ],
    engagementObjective:
      'Secure executive sponsorship, agree the success measures and keep the investment case under monthly review.',
    keyMessage:
      'Forecasts improve demand visibility and decision quality. The model informs approvals; it does not replace them.',
    channels: ['Executive review', 'Monthly steering pack', 'Sponsor briefing'],
    frequency: 'Monthly',
    owner: 'Project Sponsor',
    feedbackMechanism: 'Executive review discussion and pre-read comments captured by the PMO',
    desiredOutcome:
      'The Board endorses the phased rollout, reviews benefit assumptions monthly and escalates unresolved risk through the steering committee.',
    priorityRationale:
      'The Board controls funding, scope and risk appetite. Without visible sponsorship, functional resistance has nowhere to escalate and decision rights become unclear.',
  },
  {
    id: 'plant-heads',
    name: 'Plant Heads',
    shortName: 'Plant Heads',
    category: 'Operations',
    influence: 5,
    interest: 5,
    currentAttitude: 'Concerned',
    desiredAttitude: 'Supportive',
    priority: 'High',
    description:
      'Accountable for plant output, capacity utilisation and production stability across the Coimbatore units.',
    concerns: [
      'Production schedule disruption',
      'Forecasts may ignore production capacity',
      'Operational accountability',
      'Unrealistic production expectations',
    ],
    benefits: [
      'Improved production visibility',
      'Better capacity planning',
      'Fewer last-minute changes',
      'Better coordination',
    ],
    engagementObjective:
      'Make plant leadership accountable co-owners of the pilot so shop-floor constraints shape the model and the schedule.',
    keyMessage:
      'The forecast will be calibrated with plant capacity, and your approval authority over the production schedule stays intact.',
    channels: ['Plant review', 'Weekly operations huddle', 'Pilot review'],
    frequency: 'Weekly',
    owner: 'Plant Change Lead',
    feedbackMechanism: 'Plant review action log and weekly pilot walkthrough with planners',
    desiredOutcome:
      'Plant Heads support the pilot, nominate planners for co-design and raise capacity constraints early instead of blocking outputs.',
    priorityRationale:
      'Plant Heads influence operational implementation directly and control the people and schedule the forecast will affect. Their resistance would stop adoption at the point of use.',
  },
  {
    id: 'production-planners',
    name: 'Production Planners',
    shortName: 'Production Planners',
    category: 'Operations',
    influence: 4,
    interest: 5,
    currentAttitude: 'Resistant',
    desiredAttitude: 'Neutral',
    priority: 'High',
    description:
      'Translate demand into production schedules, manage exceptions and hold the practical knowledge of machine and material constraints.',
    concerns: [
      'Fear of losing decision-making authority',
      'Concern that their experience will be replaced',
      'Distrust of inaccurate forecasts',
      'Additional workload',
    ],
    benefits: [
      'Reduced manual forecasting work',
      'Better demand visibility',
      'Faster planning decisions',
      'More time for exception management',
    ],
    engagementObjective:
      'Rebuild trust by making planners co-designers and keeping human judgement and override authority explicit in the process.',
    keyMessage:
      'This supports your planning work; your experience, customer knowledge and override authority remain central.',
    channels: ['Planner forums', 'Co-design workshops', 'Forecast training'],
    frequency: 'Weekly',
    owner: 'Change Manager',
    feedbackMechanism: 'Planner forum minutes, anonymous pulse survey and override-log review',
    desiredOutcome:
      'Planners move from resistance to neutral acceptance and use the forecast as one input rather than rejecting it outright.',
    priorityRationale:
      'Planners use the forecast daily and are the most resistant group. Non-engagement here would produce workarounds, silent overrides and a failed pilot regardless of model quality.',
  },
  {
    id: 'sales',
    name: 'Sales Team',
    shortName: 'Sales',
    category: 'Commercial',
    influence: 3,
    interest: 4,
    currentAttitude: 'Supportive',
    desiredAttitude: 'Champion',
    priority: 'Medium',
    description:
      'Owns customer relationships, confirmed orders and the market intelligence that explains demand shifts.',
    concerns: [
      'Forecasts may not match confirmed customer orders',
      'Seasonal changes',
      'Unrealistic sales expectations',
    ],
    benefits: [
      'Better demand planning',
      'Better production coordination',
      'More informed customer discussions',
    ],
    engagementObjective:
      'Align forecast use with confirmed orders and make Sales an active contributor of market and seasonal intelligence.',
    keyMessage:
      'The forecast improves visibility but does not replace confirmed customer orders or commercial judgement.',
    channels: ['Sales and operations planning meeting', 'Sales planning review', 'Demand review'],
    frequency: 'Every 2 weeks',
    owner: 'Sales Lead',
    feedbackMechanism: 'Sales planning meeting notes and forecast-versus-order variance review',
    desiredOutcome:
      'Sales champions the process, shares seasonal intelligence early and uses forecasts for capacity conversations without over-committing to customers.',
    priorityRationale:
      'Sales shapes demand inputs and customer commitments. Medium influence over implementation, but high value as a source of demand context and adoption advocacy.',
  },
  {
    id: 'procurement',
    name: 'Procurement Team',
    shortName: 'Procurement',
    category: 'Commercial',
    influence: 4,
    interest: 5,
    currentAttitude: 'Concerned',
    desiredAttitude: 'Supportive',
    priority: 'High',
    description:
      'Converts material requirements into purchase plans while managing yarn lead times, inventory and supplier relationships.',
    concerns: [
      'Incorrect material requirements',
      'Supplier lead times',
      'Excess or insufficient yarn inventory',
      'Forecast fluctuations',
    ],
    benefits: [
      'Better purchasing visibility',
      'Improved inventory planning',
      'Earlier material requirement identification',
      'Better supplier coordination',
    ],
    engagementObjective:
      'Use the forecast for material planning without letting it become an automatic purchasing commitment.',
    keyMessage:
      'The forecast supports material planning; it is not an automatic purchasing commitment.',
    channels: ['Procurement review', 'Weekly material planning huddle', 'Supplier review'],
    frequency: 'Weekly',
    owner: 'Procurement Lead',
    feedbackMechanism: 'Procurement review actions and supplier feedback log',
    desiredOutcome:
      'Procurement plans materials with forecast ranges, respects lead times and explains the forecast-versus-order distinction to suppliers.',
    priorityRationale:
      'Procurement translates forecasts into real spend and supplier commitments. Errors propagate quickly into inventory, cost and external relationships.',
  },
  {
    id: 'it',
    name: 'IT Team',
    shortName: 'IT',
    category: 'Support function',
    influence: 4,
    interest: 3,
    currentAttitude: 'Supportive',
    desiredAttitude: 'Champion',
    priority: 'Medium',
    description:
      'Owns data pipelines, integration, infrastructure, security and the reliability of planning systems.',
    concerns: ['Data quality', 'Integration', 'Infrastructure', 'Security and reliability'],
    benefits: [
      'Improved data-driven operations',
      'Standardised processes',
      'Better information availability',
      'Process automation opportunities',
    ],
    engagementObjective:
      'Secure a reliable, well-documented data and integration foundation with agreed quality thresholds.',
    keyMessage:
      'Data quality, integration and reliability are explicit workstreams with named owners and acceptance criteria.',
    channels: ['Technical meeting', 'Integration checkpoint', 'Reliability briefing'],
    frequency: 'Weekly',
    owner: 'IT Lead',
    feedbackMechanism: 'Technical meeting issue log and data-quality dashboard review',
    desiredOutcome:
      'IT champions the platform, resolves integration dependencies early and maintains the data-quality thresholds agreed with Planning.',
    priorityRationale:
      'IT controls integration and data reliability. Medium interest in the business outcome, but high influence over whether the pilot runs at all.',
  },
  {
    id: 'finance',
    name: 'Finance Team',
    shortName: 'Finance',
    category: 'Support function',
    influence: 4,
    interest: 3,
    currentAttitude: 'Neutral',
    desiredAttitude: 'Supportive',
    priority: 'Medium',
    description:
      'Validates project cost, benefit assumptions, inventory valuation and working-capital impact.',
    concerns: [
      'Unclear business benefits',
      'Implementation cost',
      'Inventory and working capital impact',
      'Difficulty validating savings',
    ],
    benefits: [
      'Improved financial planning',
      'Better inventory visibility',
      'More reliable assumptions',
      'Better performance measurement',
    ],
    engagementObjective:
      'Agree a defensible cost and benefit model so reported outcomes are measurable rather than promotional.',
    keyMessage:
      'Benefit assumptions and costs are documented, auditable and reviewed monthly with Finance.',
    channels: ['Financial review', 'Monthly benefits review', 'Cost model session'],
    frequency: 'Monthly',
    owner: 'Finance Lead',
    feedbackMechanism: 'Financial review minutes and benefit-tracking workbook',
    desiredOutcome:
      'Finance validates the cost model and agrees which benefits are measurable within the pilot window.',
    priorityRationale:
      'Finance validates the investment case and can stop expansion. Medium interest in delivery, but high influence over funding decisions.',
  },
  {
    id: 'yarn-supplier',
    name: 'Key Yarn Supplier',
    shortName: 'Yarn Supplier',
    category: 'External',
    influence: 3,
    interest: 3,
    currentAttitude: 'Concerned',
    desiredAttitude: 'Neutral',
    priority: 'Medium',
    description:
      'External supply partner providing yarn; needs demand visibility without receiving ambiguous commitments.',
    concerns: [
      'Unclear commitments',
      'Forecast fluctuations',
      'Material availability',
      'Confusion between forecasts and purchase orders',
    ],
    benefits: [
      'Earlier demand visibility',
      'Better supply planning',
      'Improved procurement coordination',
      'Predictable communication',
    ],
    engagementObjective:
      'Share indicative demand information for supply planning while keeping commitments strictly inside the purchase order process.',
    keyMessage:
      'Forecasts provide indicative visibility, not binding commitments. Purchase orders remain the only commitment.',
    channels: ['Formal email', 'Supplier review', 'Procurement-led clarification call'],
    frequency: 'Monthly',
    owner: 'Procurement Lead',
    feedbackMechanism: 'Supplier review discussion and written acknowledgement of forecast terms',
    desiredOutcome:
      'The supplier understands forecast information is provisional and plans capacity without treating it as a confirmed order.',
    priorityRationale:
      'An external dependency with moderate influence. Poorly framed communication risks commercial disagreement and excess material preparation, so engagement stays controlled and Procurement-led.',
  },
];

export const STAKEHOLDER_IDS = STAKEHOLDERS.map((s) => s.id);
