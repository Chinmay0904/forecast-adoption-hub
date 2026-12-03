import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight, MousePointerClick } from 'lucide-react';
import type { Stakeholder } from '../../types';
import { summariseStakeholder } from '../../utils/sentiment';
import { AttitudeBadge, PriorityBadge, ScoreBadge } from '../common/Badge';
import { cn } from '../../utils/cn';
import { ATTITUDE_MEANING } from '../../utils/sentiment';

const position = (value: number): number => 14 + ((Math.max(1, Math.min(5, value)) - 1) / 4) * 72;

const initials = (name: string): string => {
  const words = name.split(/\s+/).filter(Boolean);
  if (words.length === 1) return words[0].slice(0, 2).toUpperCase();
  return words
    .slice(0, 2)
    .map((word) => word[0])
    .join('')
    .toUpperCase();
};

export function InfluenceInterestMatrix({
  stakeholders,
  entries,
  className,
}: {
  stakeholders: Stakeholder[];
  entries: Parameters<typeof summariseStakeholder>[1];
  className?: string;
}) {
  const [selectedId, setSelectedId] = useState<string | null>(stakeholders[0]?.id ?? null);

  // IT and Finance can share the same influence/interest pair. Offset coincident
  // points slightly so every group stays visible and clickable about its quadrant.
  const collisionOffsets = useMemo(() => {
    const groups = new Map<string, string[]>();
    stakeholders.forEach((stakeholder) => {
      const key = `${stakeholder.influence}-${stakeholder.interest}`;
      groups.set(key, [...(groups.get(key) ?? []), stakeholder.id]);
    });
    const offsets = new Map<string, { x: number; y: number }>();
    groups.forEach((ids) => {
      if (ids.length < 2) return;
      ids.forEach((id, index) => {
        offsets.set(id, {
          x: (index - (ids.length - 1) / 2) * 44,
          y: ids.length > 2 ? (index % 2 === 0 ? -14 : 14) : 0,
        });
      });
    });
    return offsets;
  }, [stakeholders]);

  const selected = useMemo(
    () => stakeholders.find((stakeholder) => stakeholder.id === selectedId) ?? null,
    [stakeholders, selectedId],
  );
  const summary = useMemo(
    () => (selected ? summariseStakeholder(selected, entries) : null),
    [selected, entries],
  );

  return (
    <div className={cn('grid gap-5 lg:grid-cols-[minmax(0,1fr)_250px]', className)}>
      <div className="min-w-0">
        <div className="relative ml-6 mt-2 h-[340px] rounded-lg border border-line bg-canvas/50">
          <div className="absolute inset-0 grid grid-cols-2 grid-rows-2 overflow-hidden rounded-lg">
            <div className="border-b border-r border-line/80 p-2">
              <span className="text-[10px] font-medium uppercase tracking-wide text-slate-400">
                Keep satisfied
              </span>
            </div>
            <div className="border-b border-line/80 p-2 text-right">
              <span className="text-[10px] font-medium uppercase tracking-wide text-slate-400">
                Manage closely
              </span>
            </div>
            <div className="border-r border-line/80 p-2">
              <span className="text-[10px] font-medium uppercase tracking-wide text-slate-400">
                Monitor
              </span>
            </div>
            <div className="p-2 text-right">
              <span className="text-[10px] font-medium uppercase tracking-wide text-slate-400">
                Keep informed
              </span>
            </div>
          </div>

          <div className="pointer-events-none absolute inset-y-0 left-1/2 w-px bg-line" aria-hidden />
          <div className="pointer-events-none absolute inset-x-0 top-1/2 h-px bg-line" aria-hidden />

          <span className="absolute -left-6 top-1/2 -translate-y-1/2 -rotate-90 text-[10px] font-medium uppercase tracking-wide text-muted">
            Influence
          </span>
          <span className="absolute -bottom-5 left-1/2 -translate-x-1/2 text-[10px] font-medium uppercase tracking-wide text-muted">
            Interest →
          </span>

          {stakeholders.map((stakeholder) => {
            const offset = collisionOffsets.get(stakeholder.id) ?? { x: 0, y: 0 };
            const left = position(stakeholder.interest);
            const bottom = position(stakeholder.influence);
            const isActive = stakeholder.id === selectedId;
            const latest =
              summariseStakeholder(stakeholder, entries).latestScore ?? null;
            return (
              <button
                key={stakeholder.id}
                type="button"
                onClick={() => setSelectedId(stakeholder.id)}
                style={{
                  left: `${left}%`,
                  bottom: `${bottom}%`,
                  transform: `translate(calc(-50% + ${offset.x}px), calc(50% + ${offset.y}px)) scale(${isActive ? 1.1 : 1})`,
                }}
                className={cn(
                  'absolute flex h-9 w-9 items-center justify-center rounded-full border-2 text-[10px] font-semibold shadow-sm transition-all',
                  isActive ? 'z-20' : 'z-10',
                  isActive
                    ? 'border-brand-600 bg-brand-600 text-white ring-4 ring-brand-100'
                    : 'border-white bg-white text-slate-600 hover:border-brand-200 hover:text-brand-700',
                )}
                aria-label={`${stakeholder.name}: influence ${stakeholder.influence}, interest ${stakeholder.interest}`}
                aria-pressed={isActive}
                title={`${stakeholder.name} — influence ${stakeholder.influence}, interest ${stakeholder.interest}, latest sentiment ${latest ?? 'not recorded'}`}
              >
                {initials(stakeholder.shortName)}
              </button>
            );
          })}
        </div>
        <p className="mt-4 flex items-center gap-1.5 text-[11px] text-muted">
          <MousePointerClick className="h-3.5 w-3.5 text-slate-400" aria-hidden />
          Select a point to inspect the stakeholder. Scores use a 1–5 scale. Groups with identical
          scores are offset slightly for legibility.
        </p>
      </div>

      <div className="rounded-lg border border-line bg-white p-3.5">
        {selected && summary ? (
          <div>
            <p className="text-[10px] font-semibold uppercase tracking-wide text-slate-400">
              Selected stakeholder
            </p>
            <h3 className="mt-1 text-sm font-semibold leading-5 text-ink">{selected.name}</h3>
            <p className="text-[11px] text-muted">{selected.category}</p>
            <dl className="mt-3 space-y-2 text-xs">
              <div className="flex items-center justify-between gap-2">
                <dt className="text-muted">Influence</dt>
                <dd className="font-medium text-ink">{selected.influence} / 5</dd>
              </div>
              <div className="flex items-center justify-between gap-2">
                <dt className="text-muted">Interest</dt>
                <dd className="font-medium text-ink">{selected.interest} / 5</dd>
              </div>
              <div className="flex items-center justify-between gap-2">
                <dt className="text-muted">Current attitude</dt>
                <dd>
                  <AttitudeBadge attitude={selected.currentAttitude} />
                </dd>
              </div>
              <div className="flex items-center justify-between gap-2">
                <dt className="text-muted">Latest sentiment</dt>
                <dd>
                  <ScoreBadge score={summary.latestScore} />
                </dd>
              </div>
              <div className="flex items-center justify-between gap-2">
                <dt className="text-muted">Engagement priority</dt>
                <dd>
                  <PriorityBadge priority={selected.priority} />
                </dd>
              </div>
            </dl>
            <p className="mt-3 rounded-md bg-canvas px-2.5 py-2 text-[11px] leading-4 text-muted">
              {ATTITUDE_MEANING[selected.currentAttitude]} · Desired: {selected.desiredAttitude}
            </p>
            <Link
              to={`/stakeholders?focus=${selected.id}`}
              className="mt-3 inline-flex items-center gap-1 text-[11px] font-medium text-brand-700 hover:text-brand-600"
            >
              View full profile
              <ArrowUpRight className="h-3 w-3" aria-hidden />
            </Link>
          </div>
        ) : (
          <p className="text-xs text-muted">No stakeholders available.</p>
        )}
      </div>
    </div>
  );
}
