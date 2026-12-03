import type { LucideIcon } from 'lucide-react';
import type { ReactNode } from 'react';
import { Card } from '../common/Card';
import { Badge } from '../common/Badge';
import { cn } from '../../utils/cn';

export type KpiStatus = 'Measured' | 'Demo value' | 'Not yet measured';

const STATUS_TONE: Record<KpiStatus, 'success' | 'brand' | 'outline'> = {
  Measured: 'success',
  'Demo value': 'brand',
  'Not yet measured': 'outline',
};

export function KpiCard({
  label,
  value,
  target,
  icon: Icon,
  status,
  note,
  tone = 'brand',
  className,
}: {
  label: string;
  value: ReactNode;
  target: string;
  icon: LucideIcon;
  status: KpiStatus;
  note?: string;
  tone?: 'brand' | 'success' | 'warn' | 'danger';
  className?: string;
}) {
  const iconTone = {
    brand: 'border-brand-100 bg-brand-50 text-brand-600',
    success: 'border-[#DCFCE7] bg-success-50 text-success-700',
    warn: 'border-[#FEF3C7] bg-warn-50 text-warn-700',
    danger: 'border-[#FEE2E2] bg-danger-50 text-danger-700',
  };
  return (
    <Card className={cn('flex flex-col p-4', className)}>
      <div className="flex items-start justify-between gap-2">
        <p className="text-[11px] font-medium uppercase tracking-[0.06em] text-muted">{label}</p>
        <span
          className={cn(
            'flex h-7 w-7 shrink-0 items-center justify-center rounded-md border',
            iconTone[tone],
          )}
        >
          <Icon className="h-3.5 w-3.5" aria-hidden />
        </span>
      </div>
      <p className="mt-2.5 text-xl font-semibold tracking-tight text-ink">{value}</p>
      <p className="mt-1 text-[11px] leading-4 text-muted">Target: {target}</p>
      <div className="mt-3 flex flex-wrap items-center gap-1.5 border-t border-line pt-2.5">
        <Badge tone={STATUS_TONE[status]}>{status}</Badge>
        {note ? <span className="text-[10px] leading-4 text-muted">{note}</span> : null}
      </div>
    </Card>
  );
}
