import { useMemo, useState } from 'react';
import {
  CalendarDays,
  ChevronRight,
  FilterX,
  LayoutGrid,
  List,
  Users,
} from 'lucide-react';
import type { ActivityStatus } from '../types';
import { PageHeader } from '../components/common/PageHeader';
import { Card, CardHeader } from '../components/common/Card';
import { ActivityStatusBadge, Badge } from '../components/common/Badge';
import { Button } from '../components/common/Button';
import { EmptyState } from '../components/common/EmptyState';
import { Select } from '../components/common/Field';
import { Modal } from '../components/common/Modal';
import { useEngagement } from '../store/engagementStore';
import { useToast } from '../components/common/Toast';
import { cn } from '../utils/cn';

const STATUSES: ActivityStatus[] = ['Planned', 'In Progress', 'Completed', 'Delayed'];

export default function Calendar() {
  const { data, updateActivityStatus } = useEngagement();
  const toast = useToast();
  const [week, setWeek] = useState<'all' | string>('all');
  const [stakeholder, setStakeholder] = useState<'all' | string>('all');
  const [status, setStatus] = useState<'all' | ActivityStatus>('all');
  const [view, setView] = useState<'timeline' | 'grid'>('timeline');
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [draftStatus, setDraftStatus] = useState<ActivityStatus>('Planned');

  const filtered = useMemo(
    () =>
      [...data.activities]
        .filter((activity) => {
          const matchesWeek = week === 'all' || activity.week === Number(week);
          const matchesStakeholder =
            stakeholder === 'all' || activity.stakeholderIds.includes(stakeholder);
          const matchesStatus = status === 'all' || activity.status === status;
          return matchesWeek && matchesStakeholder && matchesStatus;
        })
        .sort((a, b) => a.week - b.week),
    [data.activities, week, stakeholder, status],
  );

  const selected = data.activities.find((activity) => activity.id === selectedId) ?? null;
  const filtersActive = week !== 'all' || stakeholder !== 'all' || status !== 'all';
  const clearFilters = () => {
    setWeek('all');
    setStakeholder('all');
    setStatus('all');
  };

  const counts = STATUSES.map((item) => ({
    status: item,
    count: data.activities.filter((activity) => activity.status === item).length,
  }));

  const groupedWeeks = useMemo(() => {
    const weeks = [...new Set(filtered.map((activity) => activity.week))].sort((a, b) => a - b);
    return weeks.map((weekNumber) => ({
      week: weekNumber,
      activities: filtered.filter((activity) => activity.week === weekNumber),
    }));
  }, [filtered]);

  const openActivity = (id: string) => {
    const activity = data.activities.find((item) => item.id === id);
    if (!activity) return;
    setDraftStatus(activity.status);
    setSelectedId(id);
  };

  const saveStatus = () => {
    if (!selected) return;
    updateActivityStatus(selected.id, draftStatus);
    toast(`Week ${selected.week} activity marked ${draftStatus}. Dashboard updated.`);
    setSelectedId(null);
  };

  return (
    <div>
      <PageHeader
        eyebrow="Engagement delivery"
        title="12-week communication calendar"
        description="The full engagement schedule from project introduction to final adoption assessment. Change an activity status and the overview and tracking views recalculate."
        meta={[
          { icon: CalendarDays, label: 'Weeks 1–12' },
          { icon: Users, label: 'Eight stakeholder groups' },
        ]}
        actions={
          <div className="flex rounded-lg border border-line bg-white p-0.5 shadow-sm">
            <button
              type="button"
              onClick={() => setView('timeline')}
              className={cn(
                'flex items-center gap-1.5 rounded-md px-2.5 py-1.5 text-[11px] font-medium',
                view === 'timeline' ? 'bg-brand-50 text-brand-700' : 'text-muted hover:text-ink',
              )}
              aria-pressed={view === 'timeline'}
            >
              <List className="h-3.5 w-3.5" aria-hidden />
              Timeline
            </button>
            <button
              type="button"
              onClick={() => setView('grid')}
              className={cn(
                'flex items-center gap-1.5 rounded-md px-2.5 py-1.5 text-[11px] font-medium',
                view === 'grid' ? 'bg-brand-50 text-brand-700' : 'text-muted hover:text-ink',
              )}
              aria-pressed={view === 'grid'}
            >
              <LayoutGrid className="h-3.5 w-3.5" aria-hidden />
              Week grid
            </button>
          </div>
        }
      />

      <div className="mb-5 grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
        {counts.map((item) => (
          <Card key={item.status} className="flex items-center justify-between p-4">
            <div>
              <p className="text-[11px] uppercase tracking-wide text-muted">{item.status}</p>
              <p className="mt-1 text-xl font-semibold text-ink">{item.count}</p>
            </div>
            <ActivityStatusBadge status={item.status} />
          </Card>
        ))}
      </div>

      <Card className="mb-5" padded={false}>
        <div className="grid gap-3 p-4 sm:grid-cols-2 lg:grid-cols-[1fr_1fr_1fr_auto] lg:items-end">
          <div>
            <label htmlFor="week-filter" className="mb-1.5 block text-xs font-medium text-ink">
              Week
            </label>
            <Select id="week-filter" value={week} onChange={(event) => setWeek(event.target.value)}>
              <option value="all">All weeks</option>
              {Array.from({ length: 12 }, (_, index) => index + 1).map((weekNumber) => (
                <option key={weekNumber} value={String(weekNumber)}>
                  Week {weekNumber}
                </option>
              ))}
            </Select>
          </div>
          <div>
            <label htmlFor="stakeholder-filter" className="mb-1.5 block text-xs font-medium text-ink">
              Stakeholder
            </label>
            <Select
              id="stakeholder-filter"
              value={stakeholder}
              onChange={(event) => setStakeholder(event.target.value)}
            >
              <option value="all">All stakeholders</option>
              {data.stakeholders.map((item) => (
                <option key={item.id} value={item.id}>
                  {item.shortName}
                </option>
              ))}
            </Select>
          </div>
          <div>
            <label htmlFor="status-filter" className="mb-1.5 block text-xs font-medium text-ink">
              Status
            </label>
            <Select
              id="status-filter"
              value={status}
              onChange={(event) => setStatus(event.target.value as 'all' | ActivityStatus)}
            >
              <option value="all">All statuses</option>
              {STATUSES.map((item) => (
                <option key={item} value={item}>
                  {item}
                </option>
              ))}
            </Select>
          </div>
          <Button variant="ghost" onClick={clearFilters} disabled={!filtersActive}>
            <FilterX className="h-3.5 w-3.5" aria-hidden />
            Clear
          </Button>
        </div>
      </Card>

      {filtered.length === 0 ? (
        <EmptyState
          title="No activities match these filters"
          description="Widen the week, stakeholder or status filter to see scheduled engagement activity."
          action={
            <Button variant="secondary" onClick={clearFilters}>
              Clear all filters
            </Button>
          }
        />
      ) : view === 'timeline' ? (
        <div className="space-y-5">
          {groupedWeeks.map((group) => (
            <div key={group.week} className="relative pl-6 sm:pl-8">
              <span className="absolute left-[7px] top-8 bottom-0 w-px bg-line sm:left-[11px]" aria-hidden />
              <span className="absolute left-0 top-3 flex h-4 w-4 items-center justify-center rounded-full border-2 border-brand-600 bg-white sm:left-1" aria-hidden />
              <div className="mb-2 flex flex-wrap items-center gap-2">
                <h2 className="text-sm font-semibold text-ink">Week {group.week}</h2>
                <Badge tone="outline">
                  {group.activities.length} activit{group.activities.length === 1 ? 'y' : 'ies'}
                </Badge>
              </div>
              <div className="grid gap-3 lg:grid-cols-2">
                {group.activities.map((activity) => {
                  const names = activity.stakeholderIds
                    .map((id) => data.stakeholders.find((s) => s.id === id)?.shortName ?? id)
                    .join(', ');
                  return (
                    <Card key={activity.id} className="flex flex-col p-4">
                      <div className="flex items-start justify-between gap-2">
                        <h3 className="text-[13px] font-semibold leading-5 text-ink">{activity.title}</h3>
                        <ActivityStatusBadge status={activity.status} />
                      </div>
                      <p className="mt-1.5 line-clamp-2 text-[11px] leading-5 text-muted">
                        {activity.description}
                      </p>
                      <dl className="mt-3 grid grid-cols-2 gap-x-3 gap-y-1.5 border-t border-line pt-3 text-[10px]">
                        <div>
                          <dt className="text-slate-400">Channel</dt>
                          <dd className="text-slate-600">{activity.channel}</dd>
                        </div>
                        <div>
                          <dt className="text-slate-400">Owner</dt>
                          <dd className="text-slate-600">{activity.owner}</dd>
                        </div>
                        <div className="col-span-2">
                          <dt className="text-slate-400">Outcome</dt>
                          <dd className="text-slate-600">{activity.expectedOutcome}</dd>
                        </div>
                        <div className="col-span-2">
                          <dt className="text-slate-400">Stakeholders</dt>
                          <dd className="line-clamp-1 text-slate-600">{names}</dd>
                        </div>
                      </dl>
                      <div className="mt-3 flex justify-end">
                        <Button variant="soft" size="sm" onClick={() => openActivity(activity.id)}>
                          Activity details
                          <ChevronRight className="h-3 w-3" aria-hidden />
                        </Button>
                      </div>
                    </Card>
                  );
                })}
              </div>
            </div>
          ))}
        </div>
      ) : (
        <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-3">
          {Array.from({ length: 12 }, (_, index) => index + 1).map((weekNumber) => {
            const activities = filtered.filter((activity) => activity.week === weekNumber);
            return (
              <Card key={weekNumber} className={cn('p-4', !activities.length && 'opacity-60')}>
                <div className="flex items-center justify-between">
                  <h3 className="text-xs font-semibold text-ink">Week {weekNumber}</h3>
                  <Badge tone="outline">{activities.length}</Badge>
                </div>
                <div className="mt-2 space-y-2">
                  {activities.length ? (
                    activities.map((activity) => (
                      <button
                        key={activity.id}
                        type="button"
                        onClick={() => openActivity(activity.id)}
                        className="w-full rounded-lg border border-line p-2.5 text-left transition-colors hover:border-brand-200 hover:bg-canvas"
                      >
                        <p className="text-[11px] font-medium leading-4 text-ink">{activity.title}</p>
                        <div className="mt-1.5 flex items-center justify-between gap-1">
                          <ActivityStatusBadge status={activity.status} />
                          <span className="text-[10px] text-muted">{activity.owner}</span>
                        </div>
                      </button>
                    ))
                  ) : (
                    <p className="py-4 text-center text-[10px] text-muted">No matching activity</p>
                  )}
                </div>
              </Card>
            );
          })}
        </div>
      )}

      <Modal
        open={Boolean(selected)}
        onClose={() => setSelectedId(null)}
        title={selected ? `Week ${selected.week}: ${selected.title}` : 'Activity'}
        description="Activity detail and status"
        footer={
          <>
            <Button variant="secondary" onClick={() => setSelectedId(null)}>
              Close
            </Button>
            <Button variant="primary" onClick={saveStatus}>
              Save status
            </Button>
          </>
        }
      >
        {selected ? (
          <div className="space-y-4">
            <div className="flex flex-wrap items-center gap-2">
              <ActivityStatusBadge status={selected.status} />
              <Badge tone="outline">{selected.channel}</Badge>
              <Badge tone="outline">Owner: {selected.owner}</Badge>
            </div>
            <p className="text-sm leading-6 text-muted">{selected.description}</p>
            <div className="grid gap-3 sm:grid-cols-2">
              <div className="rounded-lg border border-line bg-canvas p-3">
                <p className="text-[10px] uppercase tracking-wide text-muted">Expected outcome</p>
                <p className="mt-1 text-xs font-medium text-ink">{selected.expectedOutcome}</p>
              </div>
              <div className="rounded-lg border border-line bg-canvas p-3">
                <p className="text-[10px] uppercase tracking-wide text-muted">Stakeholders</p>
                <p className="mt-1 text-xs leading-5 text-ink">
                  {selected.stakeholderIds
                    .map((id) => data.stakeholders.find((s) => s.id === id)?.shortName ?? id)
                    .join(', ')}
                </p>
              </div>
            </div>
            <div>
              <label htmlFor="activity-status" className="mb-1.5 block text-xs font-medium text-ink">
                Update activity status
              </label>
              <Select
                id="activity-status"
                value={draftStatus}
                onChange={(event) => setDraftStatus(event.target.value as ActivityStatus)}
              >
                {STATUSES.map((item) => (
                  <option key={item} value={item}>
                    {item}
                  </option>
                ))}
              </Select>
              <p className="mt-1.5 text-[10px] leading-4 text-muted">
                Status changes feed the overview dashboard, activity counts and the completion metric.
              </p>
            </div>
            <div className="rounded-lg border border-brand-100 bg-brand-50 p-3 text-[10px] leading-4 text-brand-700">
              This is illustrative scheduling data. Changes are stored only in this browser.
            </div>
          </div>
        ) : null}
      </Modal>

      <div className="mt-6">
        <Card>
          <CardHeader
            title="Calendar operating rhythm"
            description="Weekly operational touchpoints with monthly executive reviews and fortnightly pulse surveys."
            icon={CalendarDays}
          />
          <div className="mt-3 grid gap-2 text-[11px] leading-5 text-muted sm:grid-cols-3">
            <p>
              <span className="font-medium text-ink">Weekly:</span> planner forum, plant review,
              procurement and technical meetings.
            </p>
            <p>
              <span className="font-medium text-ink">Fortnightly:</span> pulse survey and sales
              planning alignment.
            </p>
            <p>
              <span className="font-medium text-ink">Monthly:</span> executive review, financial
              review and supplier review.
            </p>
          </div>
        </Card>
      </div>
    </div>
  );
}
