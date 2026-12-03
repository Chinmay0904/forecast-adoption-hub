import type { AppData, FeedbackCategory, Intervention } from '../types';
import {
  ATTITUDE_CHART_COLORS,
  ATTITUDE_ORDER,
  ATTITUDE_SCORES,
  averageScore,
  summariseAll,
  type SentimentSummary,
} from './sentiment';
import { interventionIsOutstanding, RECOMMENDED_ACTIONS } from './interventions';

export const stakeholderName = (data: AppData, id: string): string =>
  data.stakeholders.find((stakeholder) => stakeholder.id === id)?.shortName ?? id;

export interface DashboardMetrics {
  summaries: SentimentSummary[];
  averageSentiment: number | null;
  improving: number;
  declining: number;
  critical: number;
  targetAchieved: number;
  needingIntervention: number;
  outstandingInterventions: number;
  completedInterventions: number;
  totalInterventions: number;
  plannedActivities: number;
  completedActivities: number;
  delayedActivities: number;
  inProgressActivities: number;
  resistanceReduction: number;
  openFeedback: number;
  totalFeedback: number;
  groupsWithOwner: number;
}

export const buildDashboardMetrics = (data: AppData): DashboardMetrics => {
  const summaries = summariseAll(data.stakeholders, data.sentimentEntries);

  const resistanceReduction = summaries.filter((summary) => {
    const baseline = summary.history[0];
    if (!baseline) return false;
    const startedLow = baseline.score <= 2;
    const nowNeutralPlus = (summary.latestScore ?? 0) >= 3;
    return startedLow && nowNeutralPlus;
  }).length;

  return {
    summaries,
    averageSentiment: averageScore(summaries),
    improving: summaries.filter((s) => s.trend === 'Improving').length,
    declining: summaries.filter((s) => s.isDeclining).length,
    critical: summaries.filter((s) => s.isCritical).length,
    targetAchieved: summaries.filter((s) => s.isTargetAchieved).length,
    needingIntervention: summaries.filter(
      (s) => s.isDeclining || s.isCritical || s.isSignificantDecline,
    ).length,
    outstandingInterventions: data.interventions.filter(interventionIsOutstanding).length,
    completedInterventions: data.interventions.filter((i) => i.status === 'Completed').length,
    totalInterventions: data.interventions.length,
    plannedActivities: data.activities.filter((a) => a.status === 'Planned').length,
    completedActivities: data.activities.filter((a) => a.status === 'Completed').length,
    delayedActivities: data.activities.filter((a) => a.status === 'Delayed').length,
    inProgressActivities: data.activities.filter((a) => a.status === 'In Progress').length,
    resistanceReduction,
    openFeedback: data.feedback.filter((f) => f.status !== 'Resolved').length,
    totalFeedback: data.feedback.length,
    groupsWithOwner: data.stakeholders.filter((s) => Boolean(s.owner?.trim())).length,
  };
};

export interface AttitudeDistributionRow {
  attitude: string;
  count: number;
  color: string;
}

export const attitudeDistribution = (data: AppData): AttitudeDistributionRow[] => {
  const summaries = summariseAll(data.stakeholders, data.sentimentEntries);
  return ATTITUDE_ORDER.map((attitude) => ({
    attitude,
    count: summaries.filter((s) => (s.latestScore ?? 0) === ATTITUDE_SCORES[attitude]).length,
    color: ATTITUDE_CHART_COLORS[attitude],
  }));
};

export const feedbackTone = (status: string): 'warn' | 'brand' | 'success' =>
  status === 'Resolved' ? 'success' : status === 'In Progress' ? 'brand' : 'warn';

export const categoryOwner: Record<FeedbackCategory, string> = {
  Technical: 'IT Lead',
  Operational: 'Plant Change Lead',
  Communication: 'Change Manager',
  Trust: 'Change Manager',
  Workforce: 'HR Lead',
  Supplier: 'Procurement Lead',
};

export interface InterventionCountRow {
  status: string;
  count: number;
}

export const interventionStatusCounts = (interventions: Intervention[]): InterventionCountRow[] =>
  ['Open', 'In Progress', 'Completed'].map((status) => ({
    status,
    count: interventions.filter((i) => i.status === status).length,
  }));

export interface RiskyStakeholder {
  summary: SentimentSummary;
  recommendedAction: string;
  latestIntervention?: Intervention;
}

export const stakeholderRiskRows = (data: AppData): RiskyStakeholder[] =>
  summariseAll(data.stakeholders, data.sentimentEntries)
    .filter((summary) => summary.risk !== 'Low')
    .sort((a, b) => (a.latestScore ?? 0) - (b.latestScore ?? 0))
    .map((summary) => ({
      summary,
      recommendedAction: RECOMMENDED_ACTIONS[summary.stakeholder.id] ?? 'Review engagement approach',
      latestIntervention: [...data.interventions]
        .filter((i) => i.stakeholderId === summary.stakeholder.id)
        .sort((a, b) => b.createdAt.localeCompare(a.createdAt))[0],
    }));

export const assessmentCSVRows = (data: AppData): Record<string, unknown>[] => {
  const summaries = summariseAll(data.stakeholders, data.sentimentEntries);
  return summaries.map((s) => ({
    Stakeholder: s.stakeholder.name,
    Influence: s.stakeholder.influence,
    Interest: s.stakeholder.interest,
    'Current attitude': s.stakeholder.currentAttitude,
    'Desired attitude': s.stakeholder.desiredAttitude,
    'Latest sentiment': s.latestScore ?? '',
    'Previous sentiment': s.previousScore ?? '',
    Trend: s.trend,
    Status: s.label,
    Priority: s.stakeholder.priority,
    'Engagement owner': s.stakeholder.owner,
    'Recommended action': RECOMMENDED_ACTIONS[s.stakeholder.id] ?? '',
  }));
};

export const historyCSVRows = (data: AppData): Record<string, unknown>[] =>
  [...data.sentimentEntries]
    .sort((a, b) => a.week - b.week || a.stakeholderId.localeCompare(b.stakeholderId))
    .map((entry) => ({
      Stakeholder: stakeholderName(data, entry.stakeholderId),
      Checkpoint: entry.checkpoint,
      Week: entry.week,
      Score: entry.score,
      Attitude: ATTITUDE_ORDER[Math.max(0, Math.min(4, entry.score - 1))],
      Notes: entry.notes,
      Reasons: entry.reasons ?? '',
      'Recorded date': entry.recordedDate,
    }));
