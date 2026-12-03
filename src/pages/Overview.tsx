import { useMemo } from 'react';
import { Link } from 'react-router-dom';
import {
  Activity,
  ArrowRight,
  CalendarRange,
  CheckCircle2,
  ClipboardList,
  Inbox,
  Layers,
  MessageSquare,
  ShieldAlert,
  Siren,
  TrendingUp,
  Users,
} from 'lucide-react';
import { PageHeader } from '../components/common/PageHeader';
import { Card, CardHeader, ProgressBar } from '../components/common/Card';
import { KpiCard } from '../components/dashboard/KpiCard';
import { InfluenceInterestMatrix } from '../components/dashboard/InfluenceInterestMatrix';
import { AttitudeDistributionChart } from '../components/charts/AttitudeDistributionChart';
import { SentimentTrendChart } from '../components/charts/SentimentTrendChart';
import {
  ActivityStatusBadge,
  AttitudeBadge,
  Badge,
  PriorityBadge,
  ScoreBadge,
  SeverityBadge,
  TrendBadge,
} from '../components/common/Badge';
import { buttonClasses } from '../components/common/Button';
import { useEngagement } from '../store/engagementStore';
import {
  attitudeDistribution,
  buildDashboardMetrics,
  interventionStatusCounts,
} from '../utils/selectors';
import { formatScore, scoreToAttitude } from '../utils/sentiment';
import { PROJECT, DEMO_NOTICE } from '../data/project';
import { ENGAGEMENT_PRIORITIES } from '../data/strategy';
import { RISKS } from '../data/risks';

export default function Overview() {
  const { data } = useEngagement();
  const metrics = useMemo(() => buildDashboardMetrics(data), [data]);
  const distribution = useMemo(() => attitudeDistribution(data), [data]);
  const interventionCounts = useMemo(
    () => interventionStatusCounts(data.interventions),
    [data.interventions],
  );

  const upcoming = data.activities
    .filter((activity) => activity.status !== 'Completed')
    .sort((a, b) => a.week - b.week)
    .slice(0, 5);

  const calendarPercent = Math.round(
    (metrics.completedActivities / Math.max(1, data.activities.length)) * 100,
  );

  return (
    <div>
      <PageHeader
        eyebrow="Executive overview"
        title={PROJECT.name}
        description={PROJECT.tagline}
        meta={[
          { icon: Layers, label: PROJECT.client },
          { icon: CalendarRange, label: `${PROJECT.durationWeeks}-week programme` },
          { icon: Activity, label: `Status: ${PROJECT.status}` },
          { icon: Users, label: `Week ${PROJECT.currentWeek} of ${PROJECT.durationWeeks}` },
        ]}
        actions={
          <>
            <Badge tone="outline">Illustrative data</Badge>
            <Link to="/tracking" className={buttonClasses('primary', 'md')}>
              Open engagement tracker
              <ArrowRight className="h-4 w-4" aria-hidden />
            </Link>
          </>
        }
      />

      <div className="mb-6 grid gap-3 sm:grid-cols-2 xl:grid-cols-6">
        <KpiCard
          label="Stakeholder groups"
          value={data.stakeholders.length}
          target="8 groups"
          icon={Users}
          status="Measured"
          note="All eight assessed"
        />
        <KpiCard
          label="Project duration"
          value={`${PROJECT.durationWeeks} weeks`}
          target="12 weeks"
          icon={CalendarRange}
          status="Measured"
          note={`Current: Week ${PROJECT.currentWeek}`}
        />
        <KpiCard
          label="Planner briefing attendance"
          value="Not measured"
          target="90%"
          icon={ClipboardList}
          status="Not yet measured"
          note="No attendance records in this demo"
        />
        <KpiCard
          label="Sentiment improvement"
          value={`${metrics.resistanceReduction} group${metrics.resistanceReduction === 1 ? '' : 's'}`}
          target="2 groups by Week 8"
          icon={TrendingUp}
          status="Demo value"
          tone="success"
          note="Initially concerned, now Neutral+"
        />
        <KpiCard
          label="Feedback frequency"
          value="Every 2 weeks"
          target="Every 2 weeks"
          icon={Inbox}
          status="Demo value"
          note={`${metrics.openFeedback} open feedback item${metrics.openFeedback === 1 ? '' : 's'}`}
        />
        <KpiCard
          label="Escalation scenarios"
          value={3}
          target="3 scenarios"
          icon={Siren}
          status="Measured"
          note="Documented with escalation paths"
        />
      </div>

      <div className="mb-6 grid gap-5 xl:grid-cols-3">
        <Card className="xl:col-span-1">
          <CardHeader
            title="Stakeholder sentiment"
            description="Current attitude and latest recorded score"
            icon={Users}
            action={<Link to="/tracking" className="text-[11px] font-medium text-brand-700 hover:text-brand-600">Tracker</Link>}
          />
          <ul className="mt-4 divide-y divide-line">
            {metrics.summaries.map((summary) => (
              <li key={summary.stakeholder.id}>
                <Link
                  to={`/stakeholders?focus=${summary.stakeholder.id}`}
                  className="flex items-center justify-between gap-2 py-2.5 hover:bg-canvas/70"
                >
                  <div className="min-w-0">
                    <p className="truncate text-[13px] font-medium text-ink">
                      {summary.stakeholder.shortName}
                    </p>
                    <div className="mt-1 flex items-center gap-1.5">
                      <AttitudeBadge
                        attitude={
                          summary.latestScore !== null
                            ? scoreToAttitude(summary.latestScore)
                            : summary.stakeholder.currentAttitude
                        }
                      />
                      <TrendBadge trend={summary.trend} delta={summary.delta} />
                    </div>
                  </div>
                  <div className="text-right">
                    <ScoreBadge score={summary.latestScore} />
                    <p className="mt-1 text-[10px] text-muted">
                      Desired {summary.stakeholder.desiredAttitude}
                    </p>
                  </div>
                </Link>
              </li>
            ))}
          </ul>
          <div className="mt-4 border-t border-line pt-3">
            <div className="flex items-center justify-between text-[11px] text-muted">
              <span>Average sentiment</span>
              <span className="font-semibold text-ink">
                {metrics.averageSentiment === null ? 'Not recorded' : formatScore(metrics.averageSentiment)}
              </span>
            </div>
            <AttitudeDistributionChart data={distribution} height={150} />
          </div>
        </Card>

        <Card className="xl:col-span-2">
          <CardHeader
            title="Influence vs interest matrix"
            description="Where each group sits, and what that means for engagement"
            icon={Layers}
            action={<Badge tone="brand">Interactive</Badge>}
          />
          <InfluenceInterestMatrix
            stakeholders={data.stakeholders}
            entries={data.sentimentEntries}
            className="mt-4"
          />
        </Card>
      </div>

      <div className="mb-6 grid gap-5 xl:grid-cols-3">
        <Card>
          <CardHeader
            title="Engagement priorities"
            description="Six actions that carry the adoption plan"
            icon={CheckCircle2}
          />
          <ol className="mt-4 space-y-3">
            {ENGAGEMENT_PRIORITIES.map((priority, index) => (
              <li key={priority.id} className="flex gap-3">
                <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full border border-brand-100 bg-brand-50 text-[10px] font-semibold text-brand-700">
                  {index + 1}
                </span>
                <div className="min-w-0">
                  <Link
                    to={`/stakeholders?focus=${priority.stakeholderId}`}
                    className="text-[13px] font-medium leading-5 text-ink hover:text-brand-700"
                  >
                    {priority.title}
                  </Link>
                  <p className="mt-0.5 text-[11px] leading-4 text-muted">{priority.detail}</p>
                </div>
              </li>
            ))}
          </ol>
        </Card>

        <Card className="xl:col-span-2" padded={false}>
          <div className="px-5 pt-5">
            <CardHeader
              title="Upcoming activities"
              description="Next engagement moments from the 12-week calendar"
              icon={CalendarRange}
              action={
                <Link to="/calendar" className="text-[11px] font-medium text-brand-700 hover:text-brand-600">
                  Full calendar
                </Link>
              }
            />
          </div>
          <div className="mt-4 overflow-x-auto">
            <table className="w-full min-w-[620px] border-collapse text-left">
              <thead>
                <tr className="border-y border-line bg-canvas/70 text-[10px] uppercase tracking-wide text-muted">
                  <th className="px-5 py-2 font-medium">Activity</th>
                  <th className="px-3 py-2 font-medium">Week</th>
                  <th className="px-3 py-2 font-medium">Owner</th>
                  <th className="px-3 py-2 font-medium">Group</th>
                  <th className="px-5 py-2 font-medium">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-line">
                {upcoming.map((activity) => {
                  const groupNames = activity.stakeholderIds
                    .slice(0, 2)
                    .map((id) => data.stakeholders.find((s) => s.id === id)?.shortName ?? id);
                  return (
                    <tr key={activity.id} className="align-top">
                      <td className="px-5 py-3">
                        <p className="text-[12px] font-medium leading-5 text-ink">{activity.title}</p>
                        <p className="mt-0.5 line-clamp-1 text-[10px] text-muted">{activity.channel}</p>
                      </td>
                      <td className="px-3 py-3 text-[11px] text-muted">W{activity.week}</td>
                      <td className="px-3 py-3 text-[11px] text-muted">{activity.owner}</td>
                      <td className="px-3 py-3 text-[11px] text-muted">
                        {groupNames.join(', ')}
                        {activity.stakeholderIds.length > 2 ? ` +${activity.stakeholderIds.length - 2}` : ''}
                      </td>
                      <td className="px-5 py-3">
                        <ActivityStatusBadge status={activity.status} />
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
          {upcoming.length === 0 ? (
            <p className="px-5 pb-5 text-xs text-muted">All calendar activities are completed.</p>
          ) : null}
        </Card>
      </div>

      <div className="grid gap-5 xl:grid-cols-3">
        <Card className="xl:col-span-2">
          <CardHeader
            title="Critical risks"
            description="Drawn from the engagement risk log"
            icon={ShieldAlert}
            action={<Badge tone="danger">{RISKS.filter((r) => r.severity === 'Critical').length} critical</Badge>}
          />
          <div className="mt-4 grid gap-2.5 sm:grid-cols-2">
            {RISKS.map((risk) => (
              <div key={risk.id} className="rounded-lg border border-line p-3">
                <div className="flex items-start justify-between gap-2">
                  <p className="text-[12px] font-medium leading-5 text-ink">{risk.title}</p>
                  <SeverityBadge severity={risk.severity} />
                </div>
                <p className="mt-1 text-[11px] leading-4 text-muted">{risk.description}</p>
                <p className="mt-2 border-t border-line pt-2 text-[10px] leading-4 text-slate-500">
                  <span className="font-medium text-slate-600">Mitigation:</span> {risk.mitigation}
                  <span className="ml-1 text-slate-400">· Owner: {risk.owner}</span>
                </p>
              </div>
            ))}
          </div>
        </Card>

        <div className="space-y-5">
          <Card>
            <CardHeader title="Programme signals" icon={Activity} />
            <dl className="mt-4 space-y-3 text-xs">
              <div className="flex items-center justify-between">
                <dt className="text-muted">Average sentiment</dt>
                <dd className="font-medium text-ink">
                  {metrics.averageSentiment === null ? 'Not recorded' : formatScore(metrics.averageSentiment)}
                </dd>
              </div>
              <div className="flex items-center justify-between">
                <dt className="text-muted">Improving groups</dt>
                <dd className="font-medium text-success-700">{metrics.improving}</dd>
              </div>
              <div className="flex items-center justify-between">
                <dt className="text-muted">Declining groups</dt>
                <dd className="font-medium text-danger">{metrics.declining}</dd>
              </div>
              <div className="flex items-center justify-between">
                <dt className="text-muted">Outstanding interventions</dt>
                <dd>
                  <Badge tone={metrics.outstandingInterventions > 0 ? 'warn' : 'success'}>
                    {metrics.outstandingInterventions}
                  </Badge>
                </dd>
              </div>
              <div className="flex items-center justify-between">
                <dt className="text-muted">Calendar completed</dt>
                <dd className="font-medium text-ink">
                  {metrics.completedActivities}/{data.activities.length}
                </dd>
              </div>
            </dl>
            <ProgressBar value={calendarPercent} className="mt-2" />
            <p className="mt-1.5 text-[10px] text-muted">{calendarPercent}% of scheduled activities complete</p>

            <div className="mt-4 border-t border-line pt-3">
              <p className="mb-2 text-[10px] font-semibold uppercase tracking-wide text-slate-400">
                Intervention status
              </p>
              <div className="space-y-1.5">
                {interventionCounts.map((row) => (
                  <div key={row.status} className="flex items-center justify-between text-[11px]">
                    <span className="text-muted">{row.status}</span>
                    <span className="font-medium text-ink">{row.count}</span>
                  </div>
                ))}
              </div>
              <Link
                to="/tracking"
                className="mt-3 inline-flex items-center gap-1 text-[11px] font-medium text-brand-700 hover:text-brand-600"
              >
                Manage interventions
                <ArrowRight className="h-3 w-3" aria-hidden />
              </Link>
            </div>
          </Card>

          <div className="grid grid-cols-2 gap-3">
            <Link to="/messages" className="rounded-xl border border-line bg-white p-3 shadow-card hover:border-brand-200">
              <MessageSquare className="h-4 w-4 text-brand-600" aria-hidden />
              <p className="mt-2 text-[12px] font-medium text-ink">5 messages ready</p>
              <p className="text-[10px] text-muted">Including Tamil shop-floor version</p>
            </Link>
            <Link to="/feedback" className="rounded-xl border border-line bg-white p-3 shadow-card hover:border-brand-200">
              <Inbox className="h-4 w-4 text-brand-600" aria-hidden />
              <p className="mt-2 text-[12px] font-medium text-ink">
                {data.feedback.length} feedback items
              </p>
              <p className="text-[10px] text-muted">Open, in progress and resolved</p>
            </Link>
          </div>

          <div className="rounded-xl border border-brand-100 bg-brand-50 p-3.5">
            <p className="text-[11px] font-semibold text-brand-700">Illustrative data notice</p>
            <p className="mt-1 text-[10px] leading-4 text-brand-700/80">{DEMO_NOTICE}</p>
          </div>
        </div>
      </div>

      <div className="mt-6 grid gap-5 lg:grid-cols-2">
        <Card>
          <CardHeader
            title="Overall sentiment trend"
            description="Average recorded score by checkpoint (demo histories)"
            icon={TrendingUp}
            action={<Badge tone="outline">1–5 scale</Badge>}
          />
          <div className="mt-4">
            <SentimentTrendChart entries={data.sentimentEntries} />
          </div>
        </Card>
        <Card>
          <CardHeader
            title="Sentiment distribution"
            description="Latest attitude of all eight groups"
            icon={Users}
            action={
              <Link to="/stakeholders" className="text-[11px] font-medium text-brand-700 hover:text-brand-600">
                Open map
              </Link>
            }
          />
          <div className="mt-4 grid gap-4 sm:grid-cols-[minmax(0,1fr)_160px]">
            <AttitudeDistributionChart data={distribution} height={200} />
            <ul className="space-y-1.5 self-center">
              {distribution.map((row) => (
                <li key={row.attitude} className="flex items-center justify-between text-[11px]">
                  <span className="inline-flex items-center gap-1.5 text-muted">
                    <span
                      className="h-2 w-2 rounded-full"
                      style={{ backgroundColor: row.color }}
                      aria-hidden
                    />
                    {row.attitude}
                  </span>
                  <span className="font-medium text-ink">{row.count}</span>
                </li>
              ))}
            </ul>
          </div>
        </Card>
      </div>

      <div className="mt-6 flex flex-wrap items-center justify-between gap-2 rounded-xl border border-line bg-white px-4 py-3">
        <div className="flex flex-wrap items-center gap-2">
          {metrics.summaries
            .filter((s) => s.isCritical || s.isDeclining)
            .map((s) => (
              <Badge key={s.stakeholder.id} tone="danger">
                {s.stakeholder.shortName}: {s.label}
              </Badge>
            ))}
          {metrics.declining === 0 ? (
            <Badge tone="success">No declining stakeholders</Badge>
          ) : null}
        </div>
        <div className="flex items-center gap-2">
          <PriorityBadge priority="High" />
          <span className="text-[11px] text-muted">
            Planner intervention is the highest-priority open action.
          </span>
        </div>
      </div>
    </div>
  );
}
