import type { Attitude, SentimentEntry, Stakeholder, Trend } from '../types';

export const ATTITUDE_ORDER: Attitude[] = [
  'Resistant',
  'Concerned',
  'Neutral',
  'Supportive',
  'Champion',
];

export const ATTITUDE_SCORES: Record<Attitude, number> = {
  Resistant: 1,
  Concerned: 2,
  Neutral: 3,
  Supportive: 4,
  Champion: 5,
};

export const ATTITUDE_MEANING: Record<Attitude, string> = {
  Resistant: 'Strong opposition or lack of trust',
  Concerned: 'Significant concern or low confidence',
  Neutral: 'Understands the project but has limited commitment',
  Supportive: 'Accepts and supports implementation',
  Champion: 'Actively promotes adoption',
};

export type Tone = 'brand' | 'success' | 'warn' | 'danger' | 'neutral';

export const ATTITUDE_TONE: Record<Attitude, Tone> = {
  Resistant: 'danger',
  Concerned: 'warn',
  Neutral: 'neutral',
  Supportive: 'brand',
  Champion: 'success',
};

export const ATTITUDE_CHART_COLORS: Record<Attitude, string> = {
  Resistant: '#DC2626',
  Concerned: '#D97706',
  Neutral: '#64748B',
  Supportive: '#2563EB',
  Champion: '#16A34A',
};

export const attitudeScore = (attitude: Attitude): number => ATTITUDE_SCORES[attitude];

export const scoreToAttitude = (score: number): Attitude => {
  const clamped = Math.min(5, Math.max(1, Math.round(score)));
  return ATTITUDE_ORDER[clamped - 1];
};

export const sortByWeek = (entries: SentimentEntry[]): SentimentEntry[] =>
  [...entries].sort((a, b) => a.week - b.week || a.recordedDate.localeCompare(b.recordedDate));

export const historyFor = (entries: SentimentEntry[], stakeholderId: string): SentimentEntry[] =>
  sortByWeek(entries.filter((entry) => entry.stakeholderId === stakeholderId));

export const formatScore = (score: number): string => `${Math.round(score * 10) / 10} / 5`;

export interface SentimentSummary {
  stakeholder: Stakeholder;
  history: SentimentEntry[];
  latest?: SentimentEntry;
  previous?: SentimentEntry;
  latestScore: number | null;
  previousScore: number | null;
  delta: number | null;
  trend: Trend;
  /** At least one point lost since the previous assessment. */
  isDeclining: boolean;
  /** Score at or below 2. */
  isCritical: boolean;
  /** Two or more points lost between consecutive assessments. */
  isSignificantDecline: boolean;
  /** Latest score meets or exceeds the desired attitude. */
  isTargetAchieved: boolean;
  label: string;
  risk: 'High' | 'Medium' | 'Low';
}

export const summariseStakeholder = (
  stakeholder: Stakeholder,
  entries: SentimentEntry[],
): SentimentSummary => {
  const history = historyFor(entries, stakeholder.id);
  const latest = history[history.length - 1];
  const previous = history.length > 1 ? history[history.length - 2] : undefined;
  const latestScore = latest ? latest.score : null;
  const previousScore = previous ? previous.score : null;
  const delta = latestScore !== null && previousScore !== null ? latestScore - previousScore : null;
  const trend: Trend = delta === null || delta === 0 ? 'Stable' : delta > 0 ? 'Improving' : 'Declining';
  const isDeclining = delta !== null && delta <= -1;
  const isCritical = latestScore !== null && latestScore <= 2;
  const isSignificantDecline = delta !== null && delta <= -2;
  const isTargetAchieved =
    latestScore !== null && latestScore >= attitudeScore(stakeholder.desiredAttitude);

  let label = 'On track';
  if (isCritical) label = 'Critical';
  else if (isDeclining) label = 'Declining';
  else if (isTargetAchieved) label = 'Target achieved';
  else if (trend === 'Improving') label = 'Improving';
  else label = 'Stable';

  const risk: SentimentSummary['risk'] = isCritical
    ? 'High'
    : isDeclining || (latestScore !== null && latestScore < attitudeScore(stakeholder.desiredAttitude))
      ? 'Medium'
      : 'Low';

  return {
    stakeholder,
    history,
    latest,
    previous,
    latestScore,
    previousScore,
    delta,
    trend,
    isDeclining,
    isCritical,
    isSignificantDecline,
    isTargetAchieved,
    label,
    risk,
  };
};

export const summariseAll = (
  stakeholders: Stakeholder[],
  entries: SentimentEntry[],
): SentimentSummary[] => stakeholders.map((s) => summariseStakeholder(s, entries));

/** Average sentiment per recorded checkpoint, for the overall trend chart. */
export const averageByCheckpoint = (
  entries: SentimentEntry[],
): { checkpoint: string; week: number; average: number; recorded: number }[] => {
  const groups = new Map<string, { week: number; total: number; count: number }>();
  entries.forEach((entry) => {
    const key = `${entry.week}-${entry.checkpoint}`;
    const current = groups.get(key) ?? { week: entry.week, total: 0, count: 0 };
    groups.set(key, { week: entry.week, total: current.total + entry.score, count: current.count + 1 });
  });
  return [...groups.entries()]
    .map(([checkpoint, value]) => ({
      checkpoint,
      week: value.week,
      average: Math.round((value.total / value.count) * 100) / 100,
      recorded: value.count,
    }))
    .sort((a, b) => a.week - b.week)
    .map((item) => ({ ...item, checkpoint: item.checkpoint.split('-').slice(1).join('-') || 'Baseline' }));
};

export const averageScore = (summaries: SentimentSummary[]): number | null => {
  const scores = summaries.map((s) => s.latestScore).filter((v): v is number => v !== null);
  if (!scores.length) return null;
  return Math.round((scores.reduce((a, b) => a + b, 0) / scores.length) * 100) / 100;
};
