import type { ReactNode } from 'react';
import { ArrowDownRight, ArrowUpRight, Minus } from 'lucide-react';
import type {
  ActivityStatus,
  Attitude,
  Priority,
  Severity,
  Trend,
} from '../../types';
import { ATTITUDE_CHART_COLORS, ATTITUDE_TONE } from '../../utils/sentiment';
import { cn } from '../../utils/cn';

export type BadgeTone = 'brand' | 'success' | 'warn' | 'danger' | 'neutral' | 'outline';

const TONES: Record<BadgeTone, string> = {
  brand: 'border-brand-100 bg-brand-50 text-brand-700',
  success: 'border-[#DCFCE7] bg-success-50 text-success-700',
  warn: 'border-[#FEF3C7] bg-warn-50 text-warn-700',
  danger: 'border-[#FEE2E2] bg-danger-50 text-danger-700',
  neutral: 'border-line bg-slate-50 text-slate-600',
  outline: 'border-line bg-white text-muted',
};

export function Badge({
  children,
  tone = 'neutral',
  className,
  dotColor,
}: {
  children: ReactNode;
  tone?: BadgeTone;
  className?: string;
  dotColor?: string;
}) {
  return (
    <span
      className={cn(
        'inline-flex items-center gap-1.5 rounded-full border px-2 py-0.5 text-[11px] font-medium leading-4',
        TONES[tone],
        className,
      )}
    >
      {dotColor ? (
        <span
          className="h-1.5 w-1.5 shrink-0 rounded-full"
          style={{ backgroundColor: dotColor }}
          aria-hidden
        />
      ) : null}
      {children}
    </span>
  );
}

export function AttitudeBadge({
  attitude,
  score,
  className,
}: {
  attitude: Attitude;
  score?: number | null;
  className?: string;
}) {
  return (
    <Badge
      tone={ATTITUDE_TONE[attitude]}
      dotColor={ATTITUDE_CHART_COLORS[attitude]}
      className={className}
    >
      {attitude}
      {typeof score === 'number' ? (
        <span className="text-[10px] font-normal opacity-70">({score}/5)</span>
      ) : null}
    </Badge>
  );
}

export function ScoreBadge({ score }: { score: number | null }) {
  if (score === null) return <Badge tone="outline">No score</Badge>;
  const label =
    score <= 1 ? 'Resistant' : score <= 2 ? 'Concerned' : score <= 3 ? 'Neutral' : score <= 4 ? 'Supportive' : 'Champion';
  const tone: BadgeTone = score <= 1 ? 'danger' : score <= 3 ? 'warn' : score <= 4 ? 'brand' : 'success';
  return (
    <Badge tone={tone} dotColor={ATTITUDE_CHART_COLORS[label as Attitude]}>
      {score}/5
    </Badge>
  );
}

export function PriorityBadge({ priority }: { priority: Priority }) {
  const tone: BadgeTone = priority === 'High' ? 'brand' : priority === 'Medium' ? 'warn' : 'neutral';
  return <Badge tone={tone}>{priority} priority</Badge>;
}

export function TrendBadge({ trend, delta }: { trend: Trend; delta?: number | null }) {
  const Icon = trend === 'Improving' ? ArrowUpRight : trend === 'Declining' ? ArrowDownRight : Minus;
  const tone: BadgeTone = trend === 'Improving' ? 'success' : trend === 'Declining' ? 'danger' : 'neutral';
  return (
    <Badge tone={tone}>
      <Icon className="h-3 w-3" aria-hidden />
      {trend}
      {typeof delta === 'number' && delta !== 0 ? (
        <span className="opacity-70">
          {delta > 0 ? '+' : ''}
          {delta}
        </span>
      ) : null}
    </Badge>
  );
}

const ACTIVITY_TONE: Record<ActivityStatus, BadgeTone> = {
  Planned: 'neutral',
  'In Progress': 'brand',
  Completed: 'success',
  Delayed: 'warn',
};

export function ActivityStatusBadge({ status }: { status: ActivityStatus }) {
  return <Badge tone={ACTIVITY_TONE[status]}>{status}</Badge>;
}

export function InterventionStatusBadge({ status }: { status: string }) {
  const tone: BadgeTone = status === 'Completed' ? 'success' : status === 'In Progress' ? 'brand' : 'warn';
  return <Badge tone={tone}>{status}</Badge>;
}

const SEVERITY_TONE: Record<Severity, BadgeTone> = {
  Critical: 'danger',
  High: 'warn',
  Medium: 'brand',
  Low: 'neutral',
};

export function SeverityBadge({ severity }: { severity: Severity }) {
  return <Badge tone={SEVERITY_TONE[severity]}>{severity}</Badge>;
}
