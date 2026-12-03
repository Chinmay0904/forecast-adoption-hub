import type {
  CheckpointName,
  Intervention,
  InterventionTrigger,
  SentimentEntry,
  Severity,
  Stakeholder,
} from '../types';
import type { SentimentSummary } from './sentiment';
import { attitudeScore } from './sentiment';

export const CHECKPOINTS: { checkpoint: CheckpointName; week: number; short: string }[] = [
  { checkpoint: 'Baseline', week: 0, short: 'Week 0' },
  { checkpoint: 'Checkpoint 1', week: 2, short: 'Week 2' },
  { checkpoint: 'Checkpoint 2', week: 4, short: 'Week 4' },
  { checkpoint: 'Checkpoint 3', week: 6, short: 'Week 6' },
  { checkpoint: 'Checkpoint 4', week: 8, short: 'Week 8' },
  { checkpoint: 'Checkpoint 5', week: 10, short: 'Week 10' },
  { checkpoint: 'Final Assessment', week: 12, short: 'Week 12' },
];

export const checkpointWeek = (checkpoint: CheckpointName): number =>
  CHECKPOINTS.find((c) => c.checkpoint === checkpoint)?.week ?? 0;

export const RECOMMENDED_ACTIONS: Record<string, string> = {
  board: 'Executive review of risks and business value',
  'plant-heads': 'Plant-level discussion and implementation review',
  'production-planners': 'Planner forum, co-design and decision-rights clarification',
  sales: 'Sales and planning alignment workshop',
  procurement: 'Review material assumptions and supplier lead times',
  it: 'Technical issue review and reliability briefing',
  finance: 'Review business benefits and financial assumptions',
  'yarn-supplier': 'Procurement-led clarification and supplier review',
};

export const DEFAULT_INTERVENTION_OWNERS: Record<string, string> = {
  board: 'Project Sponsor',
  'plant-heads': 'Plant Change Lead',
  'production-planners': 'Change Manager',
  sales: 'Sales Lead',
  procurement: 'Procurement Lead',
  it: 'IT Lead',
  finance: 'Finance Lead',
  'yarn-supplier': 'Procurement Lead',
};

export interface TriggerEvaluation {
  trigger: InterventionTrigger;
  label: string;
  description: string;
  severity: Severity;
  owner: string;
  recommendedAction: string;
  requiresExplanation: boolean;
}

/**
 * Rules are evaluated against the latest assessment of a stakeholder.
 * They are pure functions so the UI can show a preview and the store can create
 * records only for genuinely new trigger events.
 */
export const evaluateTriggers = (summary: SentimentSummary): TriggerEvaluation[] => {
  const { stakeholder, latest, latestScore, delta } = summary;
  if (!latest || latestScore === null) return [];
  const recommendedAction =
    RECOMMENDED_ACTIONS[stakeholder.id] ?? 'Review stakeholder engagement approach';
  const defaultOwner =
    DEFAULT_INTERVENTION_OWNERS[stakeholder.id] ?? stakeholder.owner ?? 'Change Manager';
  const triggers: TriggerEvaluation[] = [];

  if (summary.isSignificantDecline && delta !== null) {
    triggers.push({
      trigger: 'significant-decline',
      label: 'Significant decline',
      description: `Sentiment fell by ${Math.abs(delta)} points between consecutive assessments, reaching ${latestScore} of 5 (${latest.checkpoint}).`,
      severity: 'Critical',
      owner: 'Project Manager',
      recommendedAction: `${recommendedAction}. Escalate and agree a corrective action plan.`,
      requiresExplanation: true,
    });
  }

  if (summary.isDeclining && !summary.isSignificantDecline) {
    triggers.push({
      trigger: 'decline',
      label: 'Backward movement',
      description: `Sentiment decreased by ${Math.abs(delta ?? 1)} point(s) to ${latestScore} of 5 (${latest.checkpoint}).`,
      severity: 'High',
      owner: defaultOwner,
      recommendedAction,
      requiresExplanation: false,
    });
  }

  if (summary.isCritical) {
    triggers.push({
      trigger: 'critical-resistance',
      label: 'Critical resistance',
      description: `Sentiment is at or below 2 of 5 (${latestScore}) and needs an immediate engagement review.`,
      severity: 'Critical',
      owner: 'Change Manager',
      recommendedAction: `${recommendedAction}. Escalate to the Project Manager and record an intervention note.`,
      requiresExplanation: true,
    });
  }

  if (summary.isTargetAchieved && !triggers.length) {
    triggers.push({
      trigger: 'target-achieved',
      label: 'Desired attitude achieved',
      description: `Latest sentiment (${latestScore}) meets or exceeds the desired attitude (${attitudeScore(
        stakeholder.desiredAttitude,
      )}).`,
      severity: 'Low',
      owner: stakeholder.owner,
      recommendedAction: 'Continue monitoring and invite the group into adoption advocacy activities.',
      requiresExplanation: false,
    });
  }

  return triggers;
};

export const interventionId = (
  stakeholderId: string,
  checkpoint: CheckpointName,
  trigger: InterventionTrigger,
): string => `int-${stakeholderId}-${checkpoint.replace(/\s+/g, '').toLowerCase()}-${trigger}`;

export const addDays = (isoDate: string, days: number): string => {
  const date = new Date(`${isoDate.slice(0, 10)}T00:00:00Z`);
  if (Number.isNaN(date.getTime())) return isoDate;
  date.setUTCDate(date.getUTCDate() + days);
  return date.toISOString().slice(0, 10);
};

export const buildIntervention = (
  stakeholder: Stakeholder,
  entry: SentimentEntry,
  trigger: TriggerEvaluation,
): Intervention => {
  const dueDays = trigger.severity === 'Critical' ? 7 : trigger.severity === 'High' ? 10 : 14;
  return {
    id: interventionId(stakeholder.id, entry.checkpoint, trigger.trigger),
    stakeholderId: stakeholder.id,
    triggerType: trigger.trigger,
    triggerLabel: trigger.label,
    description: trigger.description,
    severity: trigger.severity,
    recommendedAction: trigger.recommendedAction,
    owner: trigger.owner,
    status: trigger.trigger === 'target-achieved' ? 'Completed' : 'Open',
    createdAt: entry.recordedDate || new Date().toISOString().slice(0, 10),
    dueDate: addDays(entry.recordedDate || new Date().toISOString().slice(0, 10), dueDays),
    checkpoint: entry.checkpoint,
    requiresExplanation: trigger.requiresExplanation,
    completedAt: trigger.trigger === 'target-achieved' ? entry.recordedDate : undefined,
  };
};

export const interventionIsOutstanding = (intervention: Intervention): boolean =>
  intervention.status !== 'Completed';
