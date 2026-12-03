import type { ReactNode } from 'react';
import type { LucideIcon } from 'lucide-react';
import { cn } from '../../utils/cn';

export function PageHeader({
  eyebrow,
  title,
  description,
  meta,
  actions,
  className,
}: {
  eyebrow?: string;
  title: string;
  description?: string;
  meta?: { icon: LucideIcon; label: string }[];
  actions?: ReactNode;
  className?: string;
}) {
  return (
    <header className={cn('mb-6', className)}>
      <div className="flex flex-wrap items-start justify-between gap-4">
        <div className="max-w-3xl">
          {eyebrow ? (
            <p className="text-[11px] font-semibold uppercase tracking-[0.08em] text-brand-600">
              {eyebrow}
            </p>
          ) : null}
          <h1 className="mt-1 text-2xl font-semibold tracking-tight text-ink sm:text-[28px]">
            {title}
          </h1>
          {description ? (
            <p className="mt-2 text-sm leading-6 text-muted">{description}</p>
          ) : null}
        </div>
        {actions ? <div className="flex flex-wrap items-center gap-2">{actions}</div> : null}
      </div>
      {meta && meta.length ? (
        <div className="mt-4 flex flex-wrap items-center gap-x-5 gap-y-2">
          {meta.map((item) => (
            <span key={item.label} className="inline-flex items-center gap-1.5 text-xs text-muted">
              <item.icon className="h-3.5 w-3.5 text-slate-400" aria-hidden />
              {item.label}
            </span>
          ))}
        </div>
      ) : null}
    </header>
  );
}
