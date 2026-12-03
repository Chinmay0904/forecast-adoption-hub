/**
 * Domain types for the Forecast Adoption Hub.
 *
 * Everything in this application is illustrative planning data unless a value is
 * explicitly derived from the visitor's own browser session.
 */

export type Attitude = 'Resistant' | 'Concerned' | 'Neutral' | 'Supportive' | 'Champion';

export type Priority = 'High' | 'Medium' | 'Low';

export type Trend = 'Improving' | 'Stable' | 'Declining';

export type ActivityStatus = 'Planned' | 'In Progress' | 'Completed' | 'Delayed';

export type FeedbackCategory =
  | 'Technical'
  | 'Operational'
  | 'Communication'
  | 'Trust'
  | 'Workforce'
  | 'Supplier';

export type FeedbackStatus = 'Open' | 'In Progress' | 'Resolved';

export type InterventionStatus = 'Open' | 'In Progress' | 'Completed';

export type Severity = 'Low' | 'Medium' | 'High' | 'Critical';

export type InterventionTrigger =
  | 'decline'
  | 'critical-resistance'
  | 'significant-decline'
  | 'target-achieved';

export type StakeholderCategory =
  | 'Governance'
  | 'Operations'
  | 'Commercial'
  | 'Support function'
  | 'External';

export type CheckpointName =
  | 'Baseline'
  | 'Checkpoint 1'
  | 'Checkpoint 2'
  | 'Checkpoint 3'
  | 'Checkpoint 4'
  | 'Checkpoint 5'
  | 'Final Assessment';

export interface Stakeholder {
  id: string;
  name: string;
  shortName: string;
  category: StakeholderCategory;
  /** 1 (low) – 5 (high) */
  influence: number;
  /** 1 (low) – 5 (high) */
  interest: number;
  currentAttitude: Attitude;
  desiredAttitude: Attitude;
  priority: Priority;
  description: string;
  concerns: string[];
  benefits: string[];
  engagementObjective: string;
  keyMessage: string;
  channels: string[];
  frequency: string;
  owner: string;
  feedbackMechanism: string;
  desiredOutcome: string;
  priorityRationale: string;
  /** Sentiment history is stored as SentimentEntry records keyed by stakeholder id. */
}

export interface SentimentEntry {
  id: string;
  stakeholderId: string;
  checkpoint: CheckpointName;
  week: number;
  /** 1 Resistant – 5 Champion. Labels are deliberately kept separate from scores. */
  score: number;
  notes: string;
  reasons?: string;
  recordedDate: string;
}

export interface Intervention {
  id: string;
  stakeholderId: string;
  triggerType: InterventionTrigger;
  /** Human-readable rule name, e.g. "Significant decline". */
  triggerLabel: string;
  description: string;
  severity: Severity;
  recommendedAction: string;
  owner: string;
  status: InterventionStatus;
  createdAt: string;
  dueDate: string;
  completedAt?: string;
  /** Checkpoint that produced this intervention; used to prevent duplicate records. */
  checkpoint?: CheckpointName;
  /** True when the rule requires an explanation and corrective action. */
  requiresExplanation?: boolean;
}

export interface CommunicationActivity {
  id: string;
  week: number;
  title: string;
  description: string;
  stakeholderIds: string[];
  channel: string;
  owner: string;
  expectedOutcome: string;
  status: ActivityStatus;
}

export interface CommunicationMessage {
  id: string;
  audience: string;
  stakeholderId?: string;
  purpose: string;
  channel: string;
  timing: string;
  subject: string;
  content: string;
  tamilSubject?: string;
  tamilContent?: string;
  englishTranslation?: string;
  expectedAction: string;
}

export interface Feedback {
  id: string;
  stakeholderId: string;
  category: FeedbackCategory;
  description: string;
  impact: string;
  requiredAction: string;
  owner: string;
  status: FeedbackStatus;
  createdAt: string;
  updatedAt: string;
  isDemo?: boolean;
}

export interface AppData {
  version: number;
  stakeholders: Stakeholder[];
  sentimentEntries: SentimentEntry[];
  interventions: Intervention[];
  activities: CommunicationActivity[];
  messages: CommunicationMessage[];
  feedback: Feedback[];
}
