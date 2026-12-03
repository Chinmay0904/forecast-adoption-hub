import { useMemo, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { FilterX, Search, SlidersHorizontal, Users } from 'lucide-react';
import type { Attitude, Priority } from '../types';
import { PageHeader } from '../components/common/PageHeader';
import { Card, CardHeader } from '../components/common/Card';
import { Badge, AttitudeBadge, PriorityBadge, ScoreBadge, TrendBadge } from '../components/common/Badge';
import { Button } from '../components/common/Button';
import { EmptyState } from '../components/common/EmptyState';
import { Input, Select } from '../components/common/Field';
import { Modal } from '../components/common/Modal';
import { InfluenceInterestMatrix } from '../components/dashboard/InfluenceInterestMatrix';
import { StakeholderProfile } from '../components/stakeholders/StakeholderProfile';
import { useEngagement } from '../store/engagementStore';
import { ATTITUDE_ORDER, summariseStakeholder } from '../utils/sentiment';

export default function Stakeholders() {
  const { data } = useEngagement();
  const [params, setParams] = useSearchParams();
  const focus = params.get('focus');
  const selected = data.stakeholders.find((stakeholder) => stakeholder.id === focus) ?? null;

  const [query, setQuery] = useState('');
  const [priority, setPriority] = useState<'all' | Priority>('all');
  const [currentAttitude, setCurrentAttitude] = useState<'all' | Attitude>('all');
  const [desiredAttitude, setDesiredAttitude] = useState<'all' | Attitude>('all');

  const filtered = useMemo(
    () =>
      data.stakeholders.filter((stakeholder) => {
        const matchesQuery =
          !query.trim() ||
          `${stakeholder.name} ${stakeholder.category} ${stakeholder.owner} ${stakeholder.concerns.join(' ')}`
            .toLowerCase()
            .includes(query.trim().toLowerCase());
        const matchesPriority = priority === 'all' || stakeholder.priority === priority;
        const matchesCurrent =
          currentAttitude === 'all' || stakeholder.currentAttitude === currentAttitude;
        const matchesDesired =
          desiredAttitude === 'all' || stakeholder.desiredAttitude === desiredAttitude;
        return matchesQuery && matchesPriority && matchesCurrent && matchesDesired;
      }),
    [data.stakeholders, query, priority, currentAttitude, desiredAttitude],
  );

  const filtersActive =
    query.trim().length > 0 ||
    priority !== 'all' ||
    currentAttitude !== 'all' ||
    desiredAttitude !== 'all';

  const clearFilters = () => {
    setQuery('');
    setPriority('all');
    setCurrentAttitude('all');
    setDesiredAttitude('all');
  };

  const openProfile = (id: string) => setParams({ focus: id });
  const closeProfile = () => setParams({});

  return (
    <div>
      <PageHeader
        eyebrow="Stakeholder intelligence"
        title="Stakeholder map"
        description="Eight groups, assessed on influence, interest, current attitude and the attitude the programme needs. Open any profile for concerns, benefits, communication details and engagement objectives."
        meta={[
          { icon: Users, label: '8 stakeholder groups' },
          { icon: SlidersHorizontal, label: 'Illustrative assessment values' },
        ]}
        actions={
          <Badge tone="outline">
            {filtered.length} of {data.stakeholders.length} shown
          </Badge>
        }
      />

      <Card className="mb-5">
        <CardHeader
          title="Influence vs interest matrix"
          description="Quadrant placement drives the engagement approach on the strategy page"
          icon={SlidersHorizontal}
        />
        <InfluenceInterestMatrix
          stakeholders={data.stakeholders}
          entries={data.sentimentEntries}
          className="mt-4"
        />
      </Card>

      <Card className="mb-5" padded={false}>
        <div className="flex flex-col gap-3 p-4 lg:flex-row lg:items-end">
          <div className="relative min-w-0 flex-1">
            <label htmlFor="stakeholder-search" className="mb-1.5 block text-xs font-medium text-ink">
              Search stakeholders
            </label>
            <Search className="pointer-events-none absolute left-3 top-[34px] h-4 w-4 text-slate-400" aria-hidden />
            <Input
              id="stakeholder-search"
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              placeholder="Name, owner, category or concern…"
              className="pl-9"
            />
          </div>
          <div className="grid grid-cols-2 gap-2 sm:grid-cols-3">
            <div>
              <label htmlFor="filter-priority" className="mb-1.5 block text-xs font-medium text-ink">
                Priority
              </label>
              <Select
                id="filter-priority"
                value={priority}
                onChange={(event) => setPriority(event.target.value as 'all' | Priority)}
              >
                <option value="all">All priorities</option>
                <option value="High">High</option>
                <option value="Medium">Medium</option>
                <option value="Low">Low</option>
              </Select>
            </div>
            <div>
              <label htmlFor="filter-current" className="mb-1.5 block text-xs font-medium text-ink">
                Current attitude
              </label>
              <Select
                id="filter-current"
                value={currentAttitude}
                onChange={(event) => setCurrentAttitude(event.target.value as 'all' | Attitude)}
              >
                <option value="all">All attitudes</option>
                {ATTITUDE_ORDER.map((attitude) => (
                  <option key={attitude} value={attitude}>
                    {attitude}
                  </option>
                ))}
              </Select>
            </div>
            <div>
              <label htmlFor="filter-desired" className="mb-1.5 block text-xs font-medium text-ink">
                Desired attitude
              </label>
              <Select
                id="filter-desired"
                value={desiredAttitude}
                onChange={(event) => setDesiredAttitude(event.target.value as 'all' | Attitude)}
              >
                <option value="all">All attitudes</option>
                {ATTITUDE_ORDER.map((attitude) => (
                  <option key={attitude} value={attitude}>
                    {attitude}
                  </option>
                ))}
              </Select>
            </div>
          </div>
          <Button variant="ghost" onClick={clearFilters} disabled={!filtersActive} className="shrink-0">
            <FilterX className="h-3.5 w-3.5" aria-hidden />
            Clear
          </Button>
        </div>
      </Card>

      {filtered.length === 0 ? (
        <EmptyState
          title="No stakeholders match these filters"
          description="Try a different search term, or clear the priority and attitude filters to see all eight groups."
          action={
            <Button variant="secondary" onClick={clearFilters}>
              <FilterX className="h-3.5 w-3.5" aria-hidden />
              Clear all filters
            </Button>
          }
        />
      ) : (
        <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
          {filtered.map((stakeholder) => {
            const summary = summariseStakeholder(stakeholder, data.sentimentEntries);
            return (
              <Card key={stakeholder.id} className="flex flex-col">
                <div className="flex items-start justify-between gap-2">
                  <div className="min-w-0">
                    <h3 className="truncate text-sm font-semibold text-ink">{stakeholder.name}</h3>
                    <p className="mt-0.5 text-[11px] text-muted">{stakeholder.category}</p>
                  </div>
                  <PriorityBadge priority={stakeholder.priority} />
                </div>

                <div className="mt-3 grid grid-cols-2 gap-2">
                  <div>
                    <div className="flex items-center justify-between text-[10px] text-muted">
                      <span>Influence</span>
                      <span className="font-medium text-ink">{stakeholder.influence}/5</span>
                    </div>
                    <div className="mt-1 h-1.5 overflow-hidden rounded-full bg-slate-100">
                      <div
                        className="h-full rounded-full bg-brand-600"
                        style={{ width: `${(stakeholder.influence / 5) * 100}%` }}
                      />
                    </div>
                  </div>
                  <div>
                    <div className="flex items-center justify-between text-[10px] text-muted">
                      <span>Interest</span>
                      <span className="font-medium text-ink">{stakeholder.interest}/5</span>
                    </div>
                    <div className="mt-1 h-1.5 overflow-hidden rounded-full bg-slate-100">
                      <div
                        className="h-full rounded-full bg-brand-400"
                        style={{ width: `${(stakeholder.interest / 5) * 100}%`, backgroundColor: '#93C5FD' }}
                      />
                    </div>
                  </div>
                </div>

                <div className="mt-3 flex flex-wrap items-center gap-1.5">
                  <AttitudeBadge attitude={stakeholder.currentAttitude} />
                  <span className="text-[10px] text-slate-400">→</span>
                  <AttitudeBadge attitude={stakeholder.desiredAttitude} />
                  <TrendBadge trend={summary.trend} delta={summary.delta} />
                </div>

                <ul className="mt-3 space-y-1">
                  {stakeholder.concerns.slice(0, 2).map((concern) => (
                    <li key={concern} className="flex gap-1.5 text-[11px] leading-5 text-muted">
                      <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-warn" aria-hidden />
                      {concern}
                    </li>
                  ))}
                </ul>

                <div className="mt-auto flex items-center justify-between gap-2 border-t border-line pt-3">
                  <span className="text-[10px] text-muted">
                    Latest: <ScoreBadge score={summary.latestScore} />
                  </span>
                  <Button variant="soft" size="sm" onClick={() => openProfile(stakeholder.id)}>
                    View profile
                  </Button>
                </div>
              </Card>
            );
          })}
        </div>
      )}

      <Modal
        open={Boolean(selected)}
        onClose={closeProfile}
        title={selected ? selected.name : 'Stakeholder profile'}
        description="Assessment, engagement plan, communication details and recorded sentiment"
        size="lg"
      >
        {selected ? <StakeholderProfile key={selected.id} stakeholder={selected} /> : null}
      </Modal>
    </div>
  );
}
