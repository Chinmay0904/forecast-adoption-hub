import { useMemo, useState } from 'react';
import {
  AlertTriangle,
  ArrowDownRight,
  ArrowUpRight,
  CheckCircle2,
  ClipboardList,
  Download,
  FileJson,
  History,
  Pencil,
  Plus,
  RotateCcw,
  Search,
  ShieldAlert,
  Target,
  TrendingUp,
} from 'lucide-react';
import type {
  CheckpointName,
  InterventionStatus,
  SentimentEntry,
} from '../types';
import { PageHeader } from '../components/common/PageHeader';
import { Card, CardHeader } from '../components/common/Card';
import {
  Badge,
  AttitudeBadge,
  InterventionStatusBadge,
  ScoreBadge,
  SeverityBadge,
  TrendBadge,
} from '../components/common/Badge';
import { Button } from '../components/common/Button';
import { ConfirmDialog, Modal } from '../components/common/Modal';
import { EmptyState } from '../components/common/EmptyState';
import { Field, Input, Select, Textarea } from '../components/common/Field';
import { KpiCard } from '../components/dashboard/KpiCard';
import { SentimentTrendChart } from '../components/charts/SentimentTrendChart';
import { StakeholderTrendChart } from '../components/charts/StakeholderTrendChart';
import { InterventionStatusChart } from '../components/charts/InterventionStatusChart';
import { useEngagement } from '../store/engagementStore';
import { useToast } from '../components/common/Toast';
import {
  ATTITUDE_ORDER,
  formatScore,
  scoreToAttitude,
  summariseAll,
  summariseStakeholder,
} from '../utils/sentiment';
import {
  CHECKPOINTS,
  checkpointWeek,
  evaluateTriggers,
} from '../utils/interventions';
import {
  assessmentCSVRows,
  buildDashboardMetrics,
  historyCSVRows,
  interventionStatusCounts,
  stakeholderRiskRows,
} from '../utils/selectors';
import { exportCSV, exportJSON, todayISO } from '../utils/export';
import { cn } from '../utils/cn';

type TableFilter = 'all' | 'critical' | 'declining' | 'improving' | 'stable' | 'achieved';

const SEVERITY_RANK = { Critical: 0, High: 1, Medium: 2, Low: 3 };

const RULES = [
  {
    title: 'Backward movement',
    detail: 'A drop of at least one point marks the group Declining and raises an intervention.',
  },
  {
    title: 'Critical resistance',
    detail: 'A score at or below 2 marks High Priority and requires an engagement review note.',
  },
  {
    title: 'Significant decline',
    detail: 'A two-point drop between consecutive assessments is Critical and requires escalation.',
  },
  {
    title: 'Desired attitude achieved',
    detail: 'A score at or above the desired attitude is recognised, monitored and used for advocacy.',
  },
];

export default function Tracking() {
  const {
    data,
    storageAvailable,
    storageStatus,
    addAssessment,
    updateAssessment,
    updateIntervention,
    resetData,
  } = useEngagement();
  const toast = useToast();

  const summaries = useMemo(
    () => summariseAll(data.stakeholders, data.sentimentEntries),
    [data.stakeholders, data.sentimentEntries],
  );
  const metrics = useMemo(() => buildDashboardMetrics(data), [data]);
  const interventionCounts = useMemo(
    () => interventionStatusCounts(data.interventions),
    [data.interventions],
  );
  const riskRows = useMemo(() => stakeholderRiskRows(data), [data]);

  const [search, setSearch] = useState('');
  const [filter, setFilter] = useState<TableFilter>('all');
  const [trendStakeholder, setTrendStakeholder] = useState('all');
  const [formOpen, setFormOpen] = useState(false);
  const [editing, setEditing] = useState(false);
  const [formStakeholder, setFormStakeholder] = useState(data.stakeholders[2]?.id ?? data.stakeholders[0]?.id ?? '');
  const [checkpoint, setCheckpoint] = useState<CheckpointName>('Checkpoint 3');
  const [score, setScore] = useState(3);
  const [notes, setNotes] = useState('');
  const [reasons, setReasons] = useState('');
  const [formErrors, setFormErrors] = useState<Record<string, string>>({});
  const [historyId, setHistoryId] = useState<string | null>(null);
  const [confirmReset, setConfirmReset] = useState(false);

  const ownerOptions = useMemo(
    () =>
      [...new Set([
        ...data.stakeholders.map((stakeholder) => stakeholder.owner),
        ...data.interventions.map((intervention) => intervention.owner),
        'Project Manager',
        'Change Manager',
        'Project Sponsor',
        'HR Lead',
        'Procurement Head',
      ])].sort(),
    [data.stakeholders, data.interventions],
  );

  const filteredSummaries = useMemo(() => {
    const query = search.trim().toLowerCase();
    return summaries.filter((summary) => {
      const matchesSearch =
        !query ||
        `${summary.stakeholder.name} ${summary.stakeholder.owner} ${summary.stakeholder.category}`
          .toLowerCase()
          .includes(query);
      if (!matchesSearch) return false;
      switch (filter) {
        case 'critical':
          return summary.isCritical;
        case 'declining':
          return summary.isDeclining;
        case 'improving':
          return summary.trend === 'Improving';
        case 'stable':
          return summary.trend === 'Stable';
        case 'achieved':
          return summary.isTargetAchieved;
        default:
          return true;
      }
    });
  }, [summaries, search, filter]);

  const interventions = useMemo(
    () =>
      [...data.interventions].sort(
        (a, b) =>
          Number(a.status === 'Completed') - Number(b.status === 'Completed') ||
          SEVERITY_RANK[a.severity] - SEVERITY_RANK[b.severity] ||
          b.createdAt.localeCompare(a.createdAt),
      ),
    [data.interventions],
  );

  const historyStakeholder = data.stakeholders.find((item) => item.id === historyId) ?? null;
  const historySummary = historyStakeholder
    ? summariseStakeholder(historyStakeholder, data.sentimentEntries)
    : null;

  const nextCheckpointFor = (stakeholderId: string): CheckpointName => {
    const recorded = new Set(
      data.sentimentEntries
        .filter((entry) => entry.stakeholderId === stakeholderId)
        .map((entry) => entry.checkpoint),
    );
    return CHECKPOINTS.find((item) => !recorded.has(item.checkpoint))?.checkpoint ?? 'Final Assessment';
  };

  const openAdd = (stakeholderId?: string) => {
    const id = stakeholderId ?? formStakeholder;
    setEditing(false);
    setFormStakeholder(id);
    setCheckpoint(nextCheckpointFor(id));
    setScore(3);
    setNotes('');
    setReasons('');
    setFormErrors({});
    setFormOpen(true);
  };

  const openEdit = (stakeholderId: string) => {
    const summary = summaries.find((item) => item.stakeholder.id === stakeholderId);
    if (!summary?.latest) {
      toast('No assessment exists yet. Add the first assessment instead.', 'error');
      return;
    }
    setEditing(true);
    setFormStakeholder(stakeholderId);
    setCheckpoint(summary.latest.checkpoint);
    setScore(summary.latest.score);
    setNotes(summary.latest.notes);
    setReasons(summary.latest.reasons ?? '');
    setFormErrors({});
    setFormOpen(true);
  };

  const preview = useMemo(() => {
    if (!formOpen) return null;
    const stakeholder = data.stakeholders.find((item) => item.id === formStakeholder);
    if (!stakeholder) return null;
    const entry: SentimentEntry = {
      id: 'preview',
      stakeholderId: formStakeholder,
      checkpoint,
      week: checkpointWeek(checkpoint),
      score,
      notes,
      reasons,
      recordedDate: todayISO(),
    };
    const history = data.sentimentEntries.filter(
      (item) => !(item.stakeholderId === formStakeholder && item.checkpoint === checkpoint),
    );
    const summary = summariseStakeholder(stakeholder, [...history, entry]);
    return { summary, triggers: evaluateTriggers(summary) };
  }, [formOpen, data.sentimentEntries, data.stakeholders, formStakeholder, checkpoint, score, notes, reasons]);

  const saveAssessment = () => {
    const next: Record<string, string> = {};
    if (!formStakeholder) next.stakeholder = 'Select a stakeholder group.';
    if (!notes.trim() || notes.trim().length < 5) {
      next.notes = 'Add assessment notes describing what changed.';
    }
    if (score <= 2 && reasons.trim().length < 10) {
      next.reasons =
        'Critical resistance requires a recorded explanation and corrective action (at least 10 characters).';
    }
    setFormErrors(next);
    if (Object.keys(next).length) {
      toast('The assessment was not saved. Review the highlighted fields.', 'error');
      return;
    }

    if (editing) {
      const created = updateAssessment(formStakeholder, { score, notes, reasons });
      toast(
        created.length
          ? `Latest assessment updated. ${created.length} new intervention record(s) raised.`
          : 'Latest assessment updated.',
      );
    } else {
      const result = addAssessment({
        stakeholderId: formStakeholder,
        checkpoint,
        score,
        notes,
        reasons,
      });
      toast(
        result.createdInterventions.length
          ? `Assessment saved. ${result.createdInterventions.length} intervention record(s) raised automatically.`
          : 'Assessment saved. No new intervention was triggered.',
      );
    }
    setFormOpen(false);
  };

  const handleExport = (kind: 'assessments' | 'history' | 'json') => {
    const stamp = todayISO();
    if (kind === 'assessments') {
      const ok = exportCSV(`stakeholder-assessments-${stamp}.csv`, assessmentCSVRows(data));
      toast(ok ? 'Stakeholder assessments exported as CSV.' : 'No assessment data to export.', ok ? 'success' : 'error');
    } else if (kind === 'history') {
      const ok = exportCSV(`sentiment-history-${stamp}.csv`, historyCSVRows(data));
      toast(ok ? 'Sentiment history exported as CSV.' : 'No sentiment history to export.', ok ? 'success' : 'error');
    } else {
      const ok = exportJSON(`forecast-adoption-hub-${stamp}.json`, data);
      toast(ok ? 'All engagement data exported as JSON.' : 'Export failed in this browser.', ok ? 'success' : 'error');
    }
  };

  const showStorageWarning =
    !storageAvailable || storageStatus === 'invalid' || storageStatus === 'unavailable';

  return (
    <div>
      <PageHeader
        eyebrow="Live tracking"
        title="Engagement tracking"
        description="Record fortnightly sentiment, watch the automatic rules raise interventions, and export the engagement record. Demonstration histories start at Week 4 and every change persists in this browser."
        meta={[
          { icon: ClipboardList, label: '7 checkpoints from baseline to Week 12' },
          { icon: ShieldAlert, label: '4 automatic intervention rules' },
        ]}
        actions={
          <>
            <Button variant="secondary" size="md" onClick={() => setConfirmReset(true)}>
              <RotateCcw className="h-4 w-4" aria-hidden />
              Reset data
            </Button>
            <Button variant="primary" size="md" onClick={() => openAdd()}>
              <Plus className="h-4 w-4" aria-hidden />
              Add assessment
            </Button>
          </>
        }
      />

      {showStorageWarning ? (
        <div className="mb-5 flex items-start gap-2 rounded-xl border border-warn-100 bg-warn-50 p-3.5">
          <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0 text-warn-700" aria-hidden />
          <div className="text-[11px] leading-5 text-warn-700">
            <p className="font-semibold">
              {!storageAvailable
                ? 'Browser storage is unavailable.'
                : 'Saved tracking data could not be read.'}
            </p>
            <p className="mt-0.5">
              {!storageAvailable
                ? 'Changes will work for this session but will not survive a refresh. Check browser privacy settings or available storage space.'
                : 'The stored record was invalid, so the original demonstration data has been restored. Your previous changes could not be recovered.'}
            </p>
          </div>
        </div>
      ) : (
        <div className="mb-5 flex flex-wrap items-center justify-between gap-2 rounded-xl border border-line bg-white px-3.5 py-2.5">
          <p className="text-[11px] text-muted">
            <span className="font-medium text-ink">Storage ready.</span> Demonstration data loaded and
            saved to this browser only.
          </p>
          <div className="flex flex-wrap gap-2">
            <Button variant="secondary" size="sm" onClick={() => handleExport('assessments')}>
              <Download className="h-3.5 w-3.5" aria-hidden />
              Assessments CSV
            </Button>
            <Button variant="secondary" size="sm" onClick={() => handleExport('history')}>
              <Download className="h-3.5 w-3.5" aria-hidden />
              History CSV
            </Button>
            <Button variant="secondary" size="sm" onClick={() => handleExport('json')}>
              <FileJson className="h-3.5 w-3.5" aria-hidden />
              All data JSON
            </Button>
          </div>
        </div>
      )}

      <div className="mb-5 grid gap-3 sm:grid-cols-2 xl:grid-cols-6">
        <KpiCard
          label="Average sentiment"
          value={
            metrics.averageSentiment === null
              ? 'Not recorded'
              : formatScore(metrics.averageSentiment)
          }
          target="Monitor at each checkpoint"
          icon={TrendingUp}
          status="Demo value"
          note="Across all eight groups"
        />
        <KpiCard
          label="Improving"
          value={metrics.improving}
          target="Higher is better"
          icon={ArrowUpRight}
          status="Demo value"
          tone="success"
        />
        <KpiCard
          label="Declining"
          value={metrics.declining}
          target="Zero declining groups"
          icon={ArrowDownRight}
          status="Demo value"
          tone="danger"
        />
        <KpiCard
          label="Requiring intervention"
          value={metrics.needingIntervention}
          target="All triggered declines assigned"
          icon={ShieldAlert}
          status="Demo value"
          tone="warn"
        />
        <KpiCard
          label="Desired attitude met"
          value={metrics.targetAchieved}
          target="All eight by Week 12"
          icon={Target}
          status="Demo value"
          tone="success"
        />
        <KpiCard
          label="Outstanding interventions"
          value={metrics.outstandingInterventions}
          target="Zero outstanding"
          icon={ClipboardList}
          status="Demo value"
          tone={metrics.outstandingInterventions ? 'warn' : 'success'}
        />
      </div>

      <div className="mb-5 grid gap-5 xl:grid-cols-3">
        <Card className="xl:col-span-2">
          <CardHeader
            title="Overall sentiment trend"
            description="Average score by recorded checkpoint"
            icon={TrendingUp}
            action={<Badge tone="outline">Week 4 demonstration</Badge>}
          />
          <div className="mt-4">
            <SentimentTrendChart entries={data.sentimentEntries} height={270} />
          </div>
        </Card>

        <Card>
          <CardHeader title="Intervention status" description="Records created by the rules" icon={ShieldAlert} />
          <div className="mt-3">
            <InterventionStatusChart data={interventionCounts} height={170} />
          </div>
          <div className="mt-3 space-y-1.5 border-t border-line pt-3">
            {interventionCounts.map((row) => (
              <div key={row.status} className="flex items-center justify-between text-[11px]">
                <span className="text-muted">{row.status}</span>
                <span className="font-medium text-ink">{row.count}</span>
              </div>
            ))}
            <p className="pt-1 text-[10px] leading-4 text-muted">
              {metrics.completedInterventions} of {metrics.totalInterventions} intervention records
              completed.
            </p>
          </div>
        </Card>
      </div>

      <div className="mb-5 grid gap-5 xl:grid-cols-3">
        <Card className="xl:col-span-2">
          <CardHeader
            title="Individual stakeholder sentiment"
            description="View all groups, or isolate one history"
            icon={TrendingUp}
            action={
              <Select
                aria-label="Select stakeholder for sentiment chart"
                value={trendStakeholder}
                onChange={(event) => setTrendStakeholder(event.target.value)}
                className="h-8 w-[180px] text-xs"
              >
                <option value="all">All stakeholders</option>
                {data.stakeholders.map((stakeholder) => (
                  <option key={stakeholder.id} value={stakeholder.id}>
                    {stakeholder.shortName}
                  </option>
                ))}
              </Select>
            }
          />
          <div className="mt-3">
            <StakeholderTrendChart
              stakeholders={data.stakeholders}
              entries={data.sentimentEntries}
              selectedId={trendStakeholder}
              height={280}
            />
          </div>
        </Card>

        <Card>
          <CardHeader
            title="Stakeholder risk summary"
            description="Groups below their desired attitude"
            icon={ShieldAlert}
          />
          {riskRows.length ? (
            <ul className="mt-3 space-y-2.5">
              {riskRows.map((row) => (
                <li key={row.summary.stakeholder.id} className="rounded-lg border border-line p-2.5">
                  <div className="flex items-center justify-between gap-2">
                    <p className="text-[11px] font-medium text-ink">
                      {row.summary.stakeholder.shortName}
                    </p>
                    <ScoreBadge score={row.summary.latestScore} />
                  </div>
                  <p className="mt-1 text-[10px] leading-4 text-muted">{row.recommendedAction}</p>
                  <div className="mt-1.5 flex flex-wrap items-center gap-1">
                    <AttitudeBadge attitude={row.summary.stakeholder.desiredAttitude} />
                    {row.latestIntervention ? (
                      <InterventionStatusBadge status={row.latestIntervention.status} />
                    ) : (
                      <Badge tone="outline">No intervention</Badge>
                    )}
                  </div>
                </li>
              ))}
            </ul>
          ) : (
            <p className="mt-4 text-xs text-muted">
              No stakeholder is below its desired attitude in the current record.
            </p>
          )}
        </Card>
      </div>

      <Card className="mb-5" padded={false}>
        <div className="flex flex-col gap-3 p-4 lg:flex-row lg:items-end lg:justify-between">
          <CardHeader
            title="Sentiment tracking sheet"
            description="Attitude labels stay separate from recorded scores"
            icon={ClipboardList}
            action={<Badge tone="outline">{filteredSummaries.length} of 8</Badge>}
          />
          <div className="flex flex-col gap-2 sm:flex-row">
            <div className="relative">
              <label htmlFor="tracking-search" className="mb-1 block text-[10px] font-medium text-muted">
                Search
              </label>
              <Search className="pointer-events-none absolute left-2.5 top-[26px] h-3.5 w-3.5 text-slate-400" aria-hidden />
              <Input
                id="tracking-search"
                value={search}
                onChange={(event) => setSearch(event.target.value)}
                placeholder="Stakeholder or owner"
                className="h-8 w-[190px] pl-8 text-xs"
              />
            </div>
            <div>
              <label htmlFor="tracking-filter" className="mb-1 block text-[10px] font-medium text-muted">
                Status filter
              </label>
              <Select
                id="tracking-filter"
                value={filter}
                onChange={(event) => setFilter(event.target.value as TableFilter)}
                className="h-8 w-[170px] text-xs"
              >
                <option value="all">All stakeholders</option>
                <option value="critical">Critical</option>
                <option value="declining">Declining</option>
                <option value="improving">Improving</option>
                <option value="stable">Stable</option>
                <option value="achieved">Desired attitude met</option>
              </Select>
            </div>
          </div>
        </div>

        <div className="overflow-x-auto border-t border-line">
          <table className="w-full min-w-[1160px] text-left">
            <thead>
              <tr className="border-b border-line bg-canvas/70 text-[10px] uppercase tracking-wide text-muted">
                <th className="px-4 py-2.5 font-medium">Stakeholder</th>
                <th className="px-3 py-2.5 font-medium">Influence</th>
                <th className="px-3 py-2.5 font-medium">Interest</th>
                <th className="px-3 py-2.5 font-medium">Current attitude</th>
                <th className="px-3 py-2.5 font-medium">Desired</th>
                <th className="px-3 py-2.5 font-medium">Latest</th>
                <th className="px-3 py-2.5 font-medium">Previous</th>
                <th className="px-3 py-2.5 font-medium">Trend</th>
                <th className="px-3 py-2.5 font-medium">Intervention</th>
                <th className="px-3 py-2.5 font-medium">Owner</th>
                <th className="px-4 py-2.5 font-medium">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-line">
              {filteredSummaries.map((summary) => {
                const latestIntervention = [...data.interventions]
                  .filter((item) => item.stakeholderId === summary.stakeholder.id)
                  .sort((a, b) => b.createdAt.localeCompare(a.createdAt))[0];
                return (
                  <tr key={summary.stakeholder.id} className="align-middle hover:bg-canvas/60">
                    <td className="px-4 py-3">
                      <p className="text-[12px] font-medium text-ink">{summary.stakeholder.name}</p>
                      <p className="text-[10px] text-muted">{summary.stakeholder.category}</p>
                    </td>
                    <td className="px-3 py-3">
                      <span className="inline-flex h-5 w-5 items-center justify-center rounded border border-line bg-canvas text-[10px] font-medium text-ink">
                        {summary.stakeholder.influence}
                      </span>
                    </td>
                    <td className="px-3 py-3">
                      <span className="inline-flex h-5 w-5 items-center justify-center rounded border border-line bg-canvas text-[10px] font-medium text-ink">
                        {summary.stakeholder.interest}
                      </span>
                    </td>
                    <td className="px-3 py-3">
                      <AttitudeBadge attitude={summary.stakeholder.currentAttitude} />
                    </td>
                    <td className="px-3 py-3">
                      <AttitudeBadge attitude={summary.stakeholder.desiredAttitude} />
                    </td>
                    <td className="px-3 py-3">
                      <ScoreBadge score={summary.latestScore} />
                    </td>
                    <td className="px-3 py-3">
                      <ScoreBadge score={summary.previousScore} />
                    </td>
                    <td className="px-3 py-3">
                      <div className="flex flex-col items-start gap-1">
                        <TrendBadge trend={summary.trend} delta={summary.delta} />
                        {summary.isCritical ? <Badge tone="danger">Critical</Badge> : null}
                        {!summary.isCritical && summary.isTargetAchieved ? (
                          <Badge tone="success">Target met</Badge>
                        ) : null}
                      </div>
                    </td>
                    <td className="px-3 py-3">
                      {latestIntervention ? (
                        <div className="space-y-1">
                          <InterventionStatusBadge status={latestIntervention.status} />
                          <p className="text-[10px] leading-4 text-muted">{latestIntervention.triggerLabel}</p>
                        </div>
                      ) : (
                        <span className="text-[11px] text-muted">None</span>
                      )}
                    </td>
                    <td className="px-3 py-3 text-[11px] text-muted">{summary.stakeholder.owner}</td>
                    <td className="px-4 py-3">
                      <div className="flex items-center gap-1">
                        <Button
                          variant="ghost"
                          size="sm"
                          onClick={() => setHistoryId(summary.stakeholder.id)}
                          title={`View ${summary.stakeholder.shortName} sentiment history`}
                        >
                          <History className="h-3.5 w-3.5" aria-hidden />
                          History
                        </Button>
                        <Button
                          variant="ghost"
                          size="sm"
                          onClick={() => openEdit(summary.stakeholder.id)}
                          title="Edit the latest assessment"
                        >
                          <Pencil className="h-3.5 w-3.5" aria-hidden />
                          Edit
                        </Button>
                        <Button
                          variant="soft"
                          size="sm"
                          onClick={() => openAdd(summary.stakeholder.id)}
                          title="Add a new assessment"
                        >
                          <Plus className="h-3.5 w-3.5" aria-hidden />
                        </Button>
                      </div>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
        {filteredSummaries.length === 0 ? (
          <div className="p-4">
            <EmptyState
              title="No stakeholders match this view"
              description="Clear the search or choose another status filter to see the tracking sheet."
              action={
                <Button
                  variant="secondary"
                  size="sm"
                  onClick={() => {
                    setSearch('');
                    setFilter('all');
                  }}
                >
                  Clear filters
                </Button>
              }
            />
          </div>
        ) : null}
        <p className="border-t border-line px-4 py-2.5 text-[10px] leading-4 text-muted">
          Initial histories are illustrative demonstration data. Latest and previous scores come from
          recorded assessments, not the attitude labels above them.
        </p>
      </Card>

      <div className="mb-5 grid gap-5 xl:grid-cols-3">
        <Card className="xl:col-span-2" padded={false}>
          <div className="px-4 pt-4">
            <CardHeader
              title="Intervention register"
              description="Owners and statuses are editable; completion is recorded with today's date"
              icon={ShieldAlert}
              action={<Badge tone="warn">{metrics.outstandingInterventions} outstanding</Badge>}
            />
          </div>
          <div className="mt-3 overflow-x-auto">
            <table className="w-full min-w-[860px] text-left">
              <thead>
                <tr className="border-y border-line bg-canvas/70 text-[10px] uppercase tracking-wide text-muted">
                  <th className="px-4 py-2 font-medium">Stakeholder / trigger</th>
                  <th className="px-3 py-2 font-medium">Recommended action</th>
                  <th className="px-3 py-2 font-medium">Owner</th>
                  <th className="px-3 py-2 font-medium">Due</th>
                  <th className="px-4 py-2 font-medium">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-line">
                {interventions.map((intervention) => {
                  const stakeholder = data.stakeholders.find(
                    (item) => item.id === intervention.stakeholderId,
                  );
                  return (
                    <tr key={intervention.id} className="align-top">
                      <td className="px-4 py-3">
                        <p className="text-[11px] font-medium text-ink">
                          {stakeholder?.shortName ?? intervention.stakeholderId}
                        </p>
                        <div className="mt-1 flex flex-wrap items-center gap-1">
                          <SeverityBadge severity={intervention.severity} />
                          <span className="text-[10px] text-muted">{intervention.triggerLabel}</span>
                        </div>
                        {intervention.requiresExplanation ? (
                          <p className="mt-1 text-[10px] text-warn-700">Explanation required</p>
                        ) : null}
                      </td>
                      <td className="px-3 py-3 text-[10px] leading-4 text-muted">
                        {intervention.recommendedAction}
                      </td>
                      <td className="px-3 py-3">
                        <Select
                          aria-label="Assign intervention owner"
                          value={intervention.owner}
                          className="h-7 w-[150px] text-[10px]"
                          onChange={(event) => {
                            updateIntervention(intervention.id, { owner: event.target.value });
                            toast(`Intervention reassigned to ${event.target.value}.`);
                          }}
                        >
                          {ownerOptions.map((owner) => (
                            <option key={owner} value={owner}>
                              {owner}
                            </option>
                          ))}
                        </Select>
                      </td>
                      <td className="px-3 py-3 text-[10px] text-muted">{intervention.dueDate}</td>
                      <td className="px-4 py-3">
                        <Select
                          aria-label="Update intervention status"
                          value={intervention.status}
                          className="h-7 w-[118px] text-[10px]"
                          onChange={(event) => {
                            updateIntervention(intervention.id, {
                              status: event.target.value as InterventionStatus,
                            });
                            toast(`Intervention marked ${event.target.value}.`);
                          }}
                        >
                          <option value="Open">Open</option>
                          <option value="In Progress">In Progress</option>
                          <option value="Completed">Completed</option>
                        </Select>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
          {interventions.length === 0 ? (
            <p className="px-4 py-5 text-xs text-muted">No interventions have been triggered.</p>
          ) : null}
        </Card>

        <Card>
          <CardHeader
            title="Automatic rules"
            description="Evaluated when an assessment is saved, never during render"
            icon={AlertTriangle}
          />
          <ol className="mt-3 space-y-2.5">
            {RULES.map((rule, index) => (
              <li key={rule.title} className="rounded-lg border border-line p-2.5">
                <div className="flex items-center gap-1.5">
                  <span className="flex h-4 w-4 items-center justify-center rounded-full bg-brand-600 text-[9px] font-semibold text-white">
                    {index + 1}
                  </span>
                  <p className="text-[11px] font-semibold text-ink">{rule.title}</p>
                </div>
                <p className="mt-1 text-[10px] leading-4 text-muted">{rule.detail}</p>
              </li>
            ))}
          </ol>
          <p className="mt-3 border-t border-line pt-2.5 text-[10px] leading-4 text-muted">
            Intervention IDs combine stakeholder, checkpoint and rule. Re-rendering cannot create
            duplicates; only a new trigger event raises a new record.
          </p>
        </Card>
      </div>

      <Modal
        open={formOpen}
        onClose={() => setFormOpen(false)}
        title={editing ? 'Edit latest assessment' : 'Add sentiment assessment'}
        description={
          editing
            ? 'Updating the latest recorded score re-evaluates the rules for this checkpoint.'
            : 'Recorded against the selected checkpoint. An existing assessment for that checkpoint is updated instead of duplicated.'
        }
        footer={
          <>
            <Button variant="secondary" onClick={() => setFormOpen(false)}>
              Cancel
            </Button>
            <Button variant="primary" onClick={saveAssessment}>
              {editing ? 'Save changes' : 'Save assessment'}
            </Button>
          </>
        }
      >
        <div className="space-y-3">
          {!editing ? (
            <div className="grid gap-3 sm:grid-cols-2">
              <Field label="Stakeholder" htmlFor="assess-stakeholder" error={formErrors.stakeholder} required>
                <Select
                  id="assess-stakeholder"
                  value={formStakeholder}
                  onChange={(event) => {
                    setFormStakeholder(event.target.value);
                    setCheckpoint(nextCheckpointFor(event.target.value));
                  }}
                >
                  {data.stakeholders.map((stakeholder) => (
                    <option key={stakeholder.id} value={stakeholder.id}>
                      {stakeholder.name}
                    </option>
                  ))}
                </Select>
              </Field>
              <Field label="Checkpoint" htmlFor="assess-checkpoint" required>
                <Select
                  id="assess-checkpoint"
                  value={checkpoint}
                  onChange={(event) => setCheckpoint(event.target.value as CheckpointName)}
                >
                  {CHECKPOINTS.map((item) => (
                    <option key={item.checkpoint} value={item.checkpoint}>
                      {item.checkpoint} · Week {item.week}
                    </option>
                  ))}
                </Select>
              </Field>
            </div>
          ) : (
            <div className="flex flex-wrap items-center gap-2 rounded-lg border border-line bg-canvas p-3">
              <Badge tone="brand">
                {data.stakeholders.find((item) => item.id === formStakeholder)?.shortName}
              </Badge>
              <Badge tone="outline">{checkpoint} · Week {checkpointWeek(checkpoint)}</Badge>
              <span className="text-[10px] text-muted">Checkpoint cannot change while editing.</span>
            </div>
          )}

          <div className="grid gap-3 sm:grid-cols-2">
            <Field label="Recorded sentiment score" htmlFor="assess-score" required>
              <Select
                id="assess-score"
                value={String(score)}
                onChange={(event) => setScore(Number(event.target.value))}
              >
                {ATTITUDE_ORDER.map((attitude, index) => (
                  <option key={attitude} value={index + 1}>
                    {index + 1} — {attitude}
                  </option>
                ))}
              </Select>
            </Field>
            <div className="rounded-lg border border-line bg-canvas p-2.5">
              <p className="text-[10px] uppercase tracking-wide text-muted">Reading</p>
              <div className="mt-1 flex items-center gap-1.5">
                <ScoreBadge score={score} />
                <AttitudeBadge attitude={scoreToAttitude(score)} />
              </div>
              <p className="mt-1 text-[10px] text-muted">
                Desired:{' '}
                {data.stakeholders.find((item) => item.id === formStakeholder)?.desiredAttitude ?? '—'}
              </p>
            </div>
          </div>

          <Field
            label="Assessment notes"
            htmlFor="assess-notes"
            error={formErrors.notes}
            hint="What changed, and what evidence supports the score?"
            required
          >
            <Textarea
              id="assess-notes"
              rows={3}
              value={notes}
              onChange={(event) => setNotes(event.target.value)}
              placeholder="e.g. Planner forum raised concerns about override authority after the workshop was postponed."
            />
          </Field>

          <Field
            label="Reasons for change and corrective action"
            htmlFor="assess-reasons"
            error={formErrors.reasons}
            hint="Required when the score is 2 or below."
          >
            <Textarea
              id="assess-reasons"
              rows={2}
              value={reasons}
              onChange={(event) => setReasons(event.target.value)}
              placeholder="Root cause, agreed action and who owns it."
            />
          </Field>

          {preview ? (
            <div
              className={cn(
                'rounded-lg border p-3',
                preview.triggers.length
                  ? 'border-warn-100 bg-warn-50'
                  : 'border-success-100 bg-success-50',
              )}
            >
              <p className="text-[10px] font-semibold uppercase tracking-wide text-muted">
                Rule preview for this input
              </p>
              {preview.triggers.length ? (
                <ul className="mt-2 space-y-1.5">
                  {preview.triggers.map((trigger) => (
                    <li key={trigger.trigger} className="flex flex-wrap items-center gap-1.5">
                      <SeverityBadge severity={trigger.severity} />
                      <span className="text-[11px] font-medium text-ink">{trigger.label}</span>
                      <span className="text-[10px] text-muted">→ {trigger.owner}</span>
                    </li>
                  ))}
                </ul>
              ) : (
                <p className="mt-1 flex items-center gap-1.5 text-[11px] text-success-700">
                  <CheckCircle2 className="h-3.5 w-3.5" aria-hidden />
                  No intervention rule is triggered by this assessment.
                </p>
              )}
              {preview.summary.isTargetAchieved ? (
                <p className="mt-1.5 text-[10px] leading-4 text-success-700">
                  Desired attitude met — consider an adoption advocacy role.
                </p>
              ) : null}
            </div>
          ) : null}

          <p className="text-[10px] leading-4 text-muted">
            Scores are stored separately from attitude labels. New assessment records are labelled as
            demonstration data until a real measurement source is connected.
          </p>
        </div>
      </Modal>

      <Modal
        open={Boolean(historyStakeholder)}
        onClose={() => setHistoryId(null)}
        title={historyStakeholder ? `${historyStakeholder.name} — sentiment history` : 'Sentiment history'}
        description="Chronological assessments, notes and reasons"
        footer={
          <Button variant="secondary" onClick={() => setHistoryId(null)}>
            Close
          </Button>
        }
      >
        {historySummary && historyStakeholder ? (
          <div>
            <div className="mb-4 flex flex-wrap items-center gap-2 rounded-lg border border-line bg-canvas p-3">
              <ScoreBadge score={historySummary.latestScore} />
              <Badge tone="outline">Desired: {historyStakeholder.desiredAttitude}</Badge>
              <TrendBadge trend={historySummary.trend} delta={historySummary.delta} />
              <Badge tone="outline">{historySummary.history.length} assessments</Badge>
            </div>
            {historySummary.history.length ? (
              <ol className="space-y-3">
                {historySummary.history.map((entry) => (
                  <li key={entry.id} className="rounded-lg border border-line p-3">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="text-[11px] font-semibold text-ink">
                        {entry.checkpoint} · Week {entry.week}
                      </span>
                      <ScoreBadge score={entry.score} />
                      <AttitudeBadge attitude={scoreToAttitude(entry.score)} />
                      <span className="ml-auto text-[10px] text-muted">{entry.recordedDate}</span>
                    </div>
                    <p className="mt-2 text-[11px] leading-5 text-muted">{entry.notes}</p>
                    {entry.reasons ? (
                      <p className="mt-1 text-[10px] leading-4 text-slate-500">
                        <span className="font-medium text-slate-600">Reason:</span> {entry.reasons}
                      </p>
                    ) : null}
                  </li>
                ))}
              </ol>
            ) : (
              <p className="text-xs text-muted">No assessments recorded for this stakeholder.</p>
            )}
          </div>
        ) : null}
      </Modal>

      <ConfirmDialog
        open={confirmReset}
        title="Reset demonstration data?"
        message="This replaces all tracking assessments, interventions, feedback entries, message edits and activity statuses with the original demonstration data. Your current changes will be lost and cannot be recovered."
        confirmLabel="Reset data"
        onConfirm={() => {
          resetData();
          toast('Demonstration data restored.');
        }}
        onClose={() => setConfirmReset(false)}
      />

      <div className="mt-6 flex flex-wrap items-center justify-between gap-3 rounded-xl border border-line bg-white px-4 py-3">
        <p className="max-w-3xl text-[10px] leading-4 text-muted">
          Data stays in this browser using LocalStorage. It is not shared across devices, not sent to
          a server and not visible to other visitors. Export CSV or JSON before clearing browser data
          if the record matters.
        </p>
        <div className="flex items-center gap-2">
          <Badge tone={metrics.outstandingInterventions > 0 ? 'warn' : 'outline'}>
            {metrics.outstandingInterventions} outstanding
          </Badge>
          <Button variant="ghost" size="sm" onClick={() => handleExport('json')}>
            <FileJson className="h-3.5 w-3.5" aria-hidden />
            Backup JSON
          </Button>
        </div>
      </div>
    </div>
  );
}
