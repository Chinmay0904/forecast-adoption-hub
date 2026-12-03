import type { CommunicationActivity } from '../types';
import { STAKEHOLDER_IDS } from './stakeholders';

/**
 * Initial 12-week engagement calendar. Activity statuses are demonstration
 * values and can be edited on the calendar page.
 */
export const CALENDAR_ACTIVITIES: CommunicationActivity[] = [
  {
    id: 'wk1-kickoff',
    week: 1,
    title: 'Project introduction and stakeholder alignment',
    description:
      'Programme kickoff covering objectives, scope, governance, decision rights and the engagement approach. Each group confirms a named point of contact.',
    stakeholderIds: STAKEHOLDER_IDS,
    channel: 'Kickoff',
    owner: 'Project Sponsor',
    expectedOutcome: 'Project awareness',
    status: 'Completed',
  },
  {
    id: 'wk2-interviews',
    week: 2,
    title: 'Stakeholder interviews and resistance assessment',
    description:
      'Structured interviews with planners, plant heads, sales and procurement to surface concerns, decision-rights questions and resistance themes.',
    stakeholderIds: ['production-planners', 'plant-heads', 'sales', 'procurement'],
    channel: 'Interviews',
    owner: 'Change Manager',
    expectedOutcome: 'Identify concerns',
    status: 'Completed',
  },
  {
    id: 'wk3-codesign',
    week: 3,
    title: 'Planner co-design and decision-rights workshop',
    description:
      'Co-design session with planners and plant heads to define override rules, exception handling and who owns the final planning decision. Postponed to recover planner availability.',
    stakeholderIds: ['production-planners', 'plant-heads'],
    channel: 'Workshop',
    owner: 'Change Manager',
    expectedOutcome: 'Build trust',
    status: 'Delayed',
  },
  {
    id: 'wk4-readiness',
    week: 4,
    title: 'Technical and operational readiness briefing',
    description:
      'Review data sources, integration dependencies, infrastructure and operational readiness with IT, Procurement and Plant Heads.',
    stakeholderIds: ['it', 'procurement', 'plant-heads'],
    channel: 'Meetings and demonstrations',
    owner: 'IT Lead and Plant Change Lead',
    expectedOutcome: 'Understand readiness',
    status: 'In Progress',
  },
  {
    id: 'wk5-training',
    week: 5,
    title: 'Forecast demonstration and planner training',
    description:
      'Hands-on demonstration of forecast views, override procedures and exception management for planners and sales.',
    stakeholderIds: ['production-planners', 'sales'],
    channel: 'Training',
    owner: 'Planning Lead',
    expectedOutcome: 'Improve confidence',
    status: 'Planned',
  },
  {
    id: 'wk6-simulation',
    week: 6,
    title: 'Scenario simulation and cross-functional review',
    description:
      'Simulate a demand shock and a capacity constraint to test how Sales, Procurement and Plant Heads coordinate using the forecast.',
    stakeholderIds: ['sales', 'procurement', 'plant-heads'],
    channel: 'Simulation',
    owner: 'Project Manager',
    expectedOutcome: 'Align expectations',
    status: 'Planned',
  },
  {
    id: 'wk7-pilot',
    week: 7,
    title: 'Controlled pilot and shop-floor briefings',
    description:
      'Start the controlled pilot on a limited product family, supported by Tamil toolbox talks for shop-floor staff and daily planner check-ins.',
    stakeholderIds: ['production-planners', 'plant-heads'],
    channel: 'Pilot review and Tamil toolbox talks',
    owner: 'Plant Change Lead',
    expectedOutcome: 'Support adoption',
    status: 'Planned',
  },
  {
    id: 'wk8-sentiment',
    week: 8,
    title: 'Sentiment review and feedback interventions',
    description:
      'Fortnightly pulse survey, planner forum and targeted interventions for groups whose sentiment has declined.',
    stakeholderIds: STAKEHOLDER_IDS,
    channel: 'Pulse survey and planner forum',
    owner: 'Change Manager',
    expectedOutcome: 'Address resistance',
    status: 'Planned',
  },
  {
    id: 'wk9-pilot-review',
    week: 9,
    title: 'Pilot review and process improvement',
    description:
      'Review forecast performance, override patterns, material planning impact and open technical issues with planners, procurement and IT.',
    stakeholderIds: ['production-planners', 'procurement', 'it'],
    channel: 'Review',
    owner: 'Project Manager',
    expectedOutcome: 'Resolve issues',
    status: 'Planned',
  },
  {
    id: 'wk10-benefits',
    week: 10,
    title: 'Business benefit and performance review',
    description:
      'Executive review of measured benefits, cost assumptions, forecast performance and progress against adoption targets.',
    stakeholderIds: ['board', 'finance', 'plant-heads'],
    channel: 'Executive review',
    owner: 'Project Sponsor and Finance Lead',
    expectedOutcome: 'Validate progress',
    status: 'Planned',
  },
  {
    id: 'wk11-transition',
    week: 11,
    title: 'Operational readiness and transition planning',
    description:
      'Agree the steady-state operating model, ownership of forecast reviews and support arrangements for internal groups.',
    stakeholderIds: ['board', 'plant-heads', 'production-planners', 'sales', 'procurement', 'it', 'finance'],
    channel: 'Training and review',
    owner: 'Change Manager',
    expectedOutcome: 'Prepare transition',
    status: 'Planned',
  },
  {
    id: 'wk12-handover',
    week: 12,
    title: 'Final engagement assessment and handover',
    description:
      'Final sentiment assessment, adoption-readiness review, lessons learned and handover of the engagement model to business owners.',
    stakeholderIds: STAKEHOLDER_IDS,
    channel: 'Review and survey',
    owner: 'Project Manager',
    expectedOutcome: 'Assess adoption readiness',
    status: 'Planned',
  },
];
