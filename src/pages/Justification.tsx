import { Link } from 'react-router-dom';
import {
  AlertTriangle,
  ArrowRight,
  Eye,
  FlaskConical,
  Link2,
  Scale,
  ShieldCheck,
  TrendingDown,
  Users,
} from 'lucide-react';
import type { LucideIcon } from 'lucide-react';
import { PageHeader } from '../components/common/PageHeader';
import { Card, CardHeader, SectionHeading } from '../components/common/Card';
import { Badge } from '../components/common/Badge';
import { buttonClasses } from '../components/common/Button';
import { useEngagement } from '../store/engagementStore';
import {
  CONFLICT_MATRIX,
  GOVERNANCE_PRINCIPLES,
  PRIORITISATION_CRITERIA,
  STAKEHOLDER_JUSTIFICATIONS,
  SUCCESS_METRICS,
} from '../data/justification';
import { buildDashboardMetrics } from '../utils/selectors';

const CRITERIA_ICONS: Record<string, LucideIcon> = {
  scale: Scale,
  eye: Eye,
  users: Users,
  alert: AlertTriangle,
  'trending-down': TrendingDown,
  link: Link2,
};

export default function Justification() {
  const { data } = useEngagement();
  const metrics = buildDashboardMetrics(data);

  return (
    <div>
      <PageHeader
        eyebrow="Stakeholder intelligence"
        title="Project justification"
        description="Why each group is prioritised, how conflicting expectations are resolved, and which governance principles keep the plan honest. Targets appear as targets, never as achievements."
        meta={[
          { icon: Scale, label: 'Six prioritisation criteria' },
          { icon: ShieldCheck, label: 'Eight governance principles' },
        ]}
        actions={
          <Link to="/strategy" className={buttonClasses('secondary', 'md')}>
            Engagement strategy
            <ArrowRight className="h-4 w-4" aria-hidden />
          </Link>
        }
      />

      <SectionHeading
        title="Prioritisation criteria"
        description="No single factor decides priority; the combination does"
      />
      <div className="mb-8 grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
        {PRIORITISATION_CRITERIA.map((criterion) => {
          const Icon = CRITERIA_ICONS[criterion.icon] ?? Scale;
          return (
            <Card key={criterion.id}>
              <div className="flex items-center gap-2">
                <span className="flex h-8 w-8 items-center justify-center rounded-lg border border-brand-100 bg-brand-50 text-brand-600">
                  <Icon className="h-4 w-4" aria-hidden />
                </span>
                <h3 className="text-[13px] font-semibold text-ink">{criterion.title}</h3>
              </div>
              <p className="mt-2 text-[11px] leading-5 text-muted">{criterion.description}</p>
            </Card>
          );
        })}
      </div>

      <SectionHeading
        title="Stakeholder justification"
        description="Priority decisions and the reasoning behind them"
      />
      <div className="mb-8 grid gap-4 lg:grid-cols-2">
        {STAKEHOLDER_JUSTIFICATIONS.map((item) => {
          const stakeholder = data.stakeholders.find((s) => s.id === item.stakeholderId);
          return (
            <Card key={item.stakeholderId}>
              <div className="flex flex-wrap items-start justify-between gap-2">
                <div>
                  <h3 className="text-sm font-semibold text-ink">{item.stakeholder}</h3>
                  <p className="mt-0.5 text-[11px] font-medium text-brand-700">{item.headline}</p>
                </div>
                <Badge tone={item.priority === 'High' ? 'brand' : 'outline'}>
                  {item.priority} priority
                </Badge>
              </div>
              <p className="mt-2.5 text-[11px] leading-5 text-muted">{item.rationale}</p>
              <div className="mt-3 flex flex-wrap gap-1.5 border-t border-line pt-3">
                {item.drivers.map((driver) => (
                  <Badge key={driver} tone="neutral">
                    {driver}
                  </Badge>
                ))}
              </div>
              {stakeholder ? (
                <Link
                  to={`/stakeholders?focus=${stakeholder.id}`}
                  className="mt-3 inline-flex items-center gap-1 text-[11px] font-medium text-brand-700 hover:text-brand-600"
                >
                  View stakeholder profile
                  <ArrowRight className="h-3 w-3" aria-hidden />
                </Link>
              ) : null}
            </Card>
          );
        })}
      </div>

      <SectionHeading
        title="Conflict resolution matrix"
        description="Where expectations collide, and who arbitrates"
      />
      <Card className="mb-8" padded={false}>
        <div className="overflow-x-auto">
          <table className="w-full min-w-[760px] text-left">
            <thead>
              <tr className="border-b border-line bg-canvas/70 text-[10px] uppercase tracking-wide text-muted">
                <th className="px-4 py-2.5 font-medium">Conflict</th>
                <th className="px-4 py-2.5 font-medium">Expectations</th>
                <th className="px-4 py-2.5 font-medium">Resolution</th>
                <th className="px-4 py-2.5 font-medium">Owner</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-line">
              {CONFLICT_MATRIX.map((row) => (
                <tr key={row.conflict} className="hover:bg-canvas/60">
                  <td className="px-4 py-3 text-[11px] font-medium text-ink">{row.conflict}</td>
                  <td className="px-4 py-3 text-[11px] text-muted">{row.expectations}</td>
                  <td className="px-4 py-3">
                    <Badge tone="brand">{row.resolution}</Badge>
                  </td>
                  <td className="px-4 py-3 text-[11px] text-muted">{row.owner}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Card>

      <SectionHeading
        title="Governance principles"
        description="The rules that keep decisions defensible when pressure increases"
      />
      <div className="mb-8 grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
        {GOVERNANCE_PRINCIPLES.map((principle, index) => (
          <Card key={principle.title} className="p-4">
            <span className="text-[10px] font-semibold text-slate-400">
              {String(index + 1).padStart(2, '0')}
            </span>
            <h3 className="mt-1 text-[12px] font-semibold leading-5 text-ink">{principle.title}</h3>
            <p className="mt-1.5 text-[10px] leading-4 text-muted">{principle.detail}</p>
          </Card>
        ))}
      </div>

      <SectionHeading
        title="Success metrics"
        description="Targets and measurement sources. Nothing here is reported as an achievement."
      />
      <Card padded={false}>
        <div className="overflow-x-auto">
          <table className="w-full min-w-[900px] text-left">
            <thead>
              <tr className="border-b border-line bg-canvas/70 text-[10px] uppercase tracking-wide text-muted">
                <th className="px-4 py-2.5 font-medium">KPI</th>
                <th className="px-4 py-2.5 font-medium">Target</th>
                <th className="px-4 py-2.5 font-medium">Measurement</th>
                <th className="px-4 py-2.5 font-medium">Status</th>
                <th className="px-4 py-2.5 font-medium">Current position</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-line">
              {SUCCESS_METRICS.map((row) => {
                const derivedDetail =
                  row.metric === 'Communication ownership'
                    ? `${metrics.groupsWithOwner} of 8 groups have a named owner (derived from the stakeholder register).`
                    : row.metric === 'Resistance reduction'
                      ? `${metrics.resistanceReduction} initially concerned or resistant group(s) now score Neutral or better (demonstration histories).`
                      : row.metric === 'Intervention management'
                        ? `${metrics.outstandingInterventions} outstanding intervention record(s); ${metrics.needingIntervention} group(s) currently need intervention.`
                        : row.detail;
                return (
                  <tr key={row.metric} className="align-top hover:bg-canvas/60">
                    <td className="px-4 py-3 text-[11px] font-medium text-ink">{row.metric}</td>
                    <td className="px-4 py-3 text-[11px] leading-5 text-muted">{row.target}</td>
                    <td className="px-4 py-3 text-[11px] text-muted">{row.measurement}</td>
                    <td className="px-4 py-3">
                      <Badge tone={row.status === 'Not Yet Measured' ? 'outline' : 'brand'}>
                        {row.status}
                      </Badge>
                    </td>
                    <td className="px-4 py-3 text-[10px] leading-4 text-muted">{derivedDetail}</td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
        <div className="border-t border-line px-4 py-3">
          <p className="flex items-start gap-1.5 text-[10px] leading-4 text-muted">
            <FlaskConical className="mt-0.5 h-3.5 w-3.5 shrink-0 text-slate-400" aria-hidden />
            Demonstration values are derived from seeded sentiment histories in this browser, not from
            interviews, company records or measured forecast performance. No target is presented as
            achieved unless the underlying demonstration data shows it.
          </p>
        </div>
      </Card>

      <div className="mt-6">
        <Card>
          <CardHeader
            title="Why this matters for adoption"
            description="Prioritisation is only credible if the trade-offs are explicit and the escalation routes are usable."
            icon={Scale}
          />
          <p className="mt-3 text-[11px] leading-5 text-muted">
            The production planner is the pivotal stakeholder: high interest, direct daily use, active
            resistance and control over the practical workaround. Board sponsorship and plant leadership
            provide the authority to act on that resistance; Procurement and Sales keep demand and supply
            aligned; IT and Finance keep the platform and the investment case credible; the yarn supplier
            stays inside a clearly bounded information relationship.
          </p>
        </Card>
      </div>
    </div>
  );
}
