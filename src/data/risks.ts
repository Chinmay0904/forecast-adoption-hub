import type { Severity } from '../types';

export interface Risk {
  id: string;
  title: string;
  description: string;
  severity: Severity;
  owner: string;
  mitigation: string;
}

export const RISKS: Risk[] = [
  {
    id: 'risk-planner-resistance',
    title: 'Planner resistance',
    description: 'Planners reject or work around the forecast, reducing its influence on production planning.',
    severity: 'Critical',
    owner: 'Change Manager',
    mitigation: 'Planner co-design, documented override authority and weekly forums.',
  },
  {
    id: 'risk-jobs',
    title: 'Fear of job changes',
    description: 'Employees believe the system threatens roles, creating workforce relations issues.',
    severity: 'High',
    owner: 'HR Lead',
    mitigation: 'HR-led role-impact assessment and transparent communication with representatives.',
  },
  {
    id: 'risk-accuracy',
    title: 'Forecast errors',
    description: 'Inaccurate forecasts erode trust and trigger manual corrections during the pilot.',
    severity: 'High',
    owner: 'Planning Lead',
    mitigation: 'Controlled pilot scope, accuracy review and documented correction process.',
  },
  {
    id: 'risk-expectations',
    title: 'Conflicting sales and production expectations',
    description: 'Sales flexibility and production stability pull the plan in different directions.',
    severity: 'High',
    owner: 'Project Manager',
    mitigation: 'Cross-functional scenario reviews and one agreed planning cadence.',
  },
  {
    id: 'risk-supplier',
    title: 'Supplier misunderstanding',
    description: 'The supplier treats indicative forecast data as a binding purchase commitment.',
    severity: 'Medium',
    owner: 'Procurement Lead',
    mitigation: 'Provisional labelling, written clarification and monthly supplier review.',
  },
  {
    id: 'risk-data',
    title: 'Poor data quality',
    description: 'Missing or mis-mapped demand history makes forecasts unreliable for some product families.',
    severity: 'High',
    owner: 'IT Lead',
    mitigation: 'Data-quality review, mapping fixes and agreed quality thresholds before scaling.',
  },
  {
    id: 'risk-integration',
    title: 'Technical integration issues',
    description: 'Integration dependencies delay the pilot and reduce confidence in the platform.',
    severity: 'Medium',
    owner: 'IT Lead',
    mitigation: 'Dependency tracking, test windows and a documented fallback to manual planning.',
  },
];
