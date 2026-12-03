import { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  Compass,
  MessageSquare,
  Target,
  Users,
} from 'lucide-react';
import { PageHeader } from '../components/common/PageHeader';
import { Card, CardHeader, DefinitionRow, SectionHeading } from '../components/common/Card';
import { Badge, AttitudeBadge, PriorityBadge } from '../components/common/Badge';
import { useEngagement } from '../store/engagementStore';
import {
  COMMUNICATION_MATRIX,
  COMMUNICATION_STYLES,
  PRIORITISATION_MATRIX,
} from '../data/strategy';
import { cn } from '../utils/cn';

export default function Strategy() {
  const { data } = useEngagement();
  const [selectedId, setSelectedId] = useState(data.stakeholders[0]?.id ?? '');
  const selected =
    data.stakeholders.find((stakeholder) => stakeholder.id === selectedId) ?? data.stakeholders[0];

  return (
    <div>
      <PageHeader
        eyebrow="Engagement strategy"
        title="Who gets what attention, and why"
        description="Prioritisation follows influence and interest, but is adjusted for resistance, dependency and the cost of non-engagement. Each group has a named owner, a cadence and a feedback route."
        meta={[
          { icon: Users, label: '8 individual engagement plans' },
          { icon: MessageSquare, label: 'Audience-specific communication' },
        ]}
        actions={<Badge tone="outline">Planning assumptions</Badge>}
      />

      <SectionHeading
        title="Prioritisation matrix"
        description="Quadrant placement determines the engagement stance"
      />
      <div className="mb-8 grid gap-4 md:grid-cols-2">
        {PRIORITISATION_MATRIX.map((category) => (
          <Card key={category.id}>
            <div className="flex flex-wrap items-start justify-between gap-2">
              <div>
                <p className="text-[10px] font-semibold uppercase tracking-wide text-muted">
                  {category.category}
                </p>
                <h3 className="mt-1 text-sm font-semibold text-ink">{category.strategy}</h3>
              </div>
              <Badge tone={category.id === 'manage-closely' ? 'brand' : 'outline'}>
                {category.stakeholders.length} group{category.stakeholders.length === 1 ? '' : 's'}
              </Badge>
            </div>
            <div className="mt-2.5 flex flex-wrap gap-1.5">
              {category.stakeholders.map((name) => (
                <Badge key={name} tone="neutral">
                  {name}
                </Badge>
              ))}
            </div>
            <p className="mt-3 border-t border-line pt-3 text-xs leading-5 text-muted">
              {category.rationale}
            </p>
          </Card>
        ))}
      </div>

      <SectionHeading
        title="Individual engagement plans"
        description="One plan per stakeholder group, with a named owner and feedback mechanism"
      />
      <Card className="mb-8">
        <div className="flex flex-wrap gap-2">
          {data.stakeholders.map((stakeholder) => (
            <button
              key={stakeholder.id}
              type="button"
              onClick={() => setSelectedId(stakeholder.id)}
              className={cn(
                'rounded-lg border px-3 py-1.5 text-xs font-medium transition-colors',
                stakeholder.id === selected?.id
                  ? 'border-brand-200 bg-brand-50 text-brand-700'
                  : 'border-line bg-white text-muted hover:bg-slate-50 hover:text-ink',
              )}
              aria-pressed={stakeholder.id === selected?.id}
            >
              {stakeholder.shortName}
            </button>
          ))}
        </div>

        {selected ? (
          <div className="mt-5 grid gap-5 lg:grid-cols-[minmax(0,1fr)_280px]">
            <div>
              <div className="flex flex-wrap items-center gap-2">
                <h3 className="text-base font-semibold text-ink">{selected.name}</h3>
                <PriorityBadge priority={selected.priority} />
                <Badge tone="outline">{selected.category}</Badge>
              </div>
              <p className="mt-1 text-xs leading-5 text-muted">{selected.description}</p>
              <dl className="mt-3 divide-y divide-line">
                <DefinitionRow label="Engagement objective">{selected.engagementObjective}</DefinitionRow>
                <DefinitionRow label="Main concern">{selected.concerns[0]}</DefinitionRow>
                <DefinitionRow label="Expected benefit">{selected.benefits[0]}</DefinitionRow>
                <DefinitionRow label="Key message">{selected.keyMessage}</DefinitionRow>
                <DefinitionRow label="Communication channels">
                  <span className="flex flex-wrap gap-1.5">
                    {selected.channels.map((channel) => (
                      <Badge key={channel} tone="outline">
                        {channel}
                      </Badge>
                    ))}
                  </span>
                </DefinitionRow>
                <DefinitionRow label="Frequency">{selected.frequency}</DefinitionRow>
                <DefinitionRow label="Communication owner">{selected.owner}</DefinitionRow>
                <DefinitionRow label="Feedback mechanism">{selected.feedbackMechanism}</DefinitionRow>
                <DefinitionRow label="Desired outcome">{selected.desiredOutcome}</DefinitionRow>
              </dl>
            </div>
            <div className="space-y-3">
              <div className="rounded-lg border border-line bg-canvas p-3.5">
                <p className="text-[10px] font-semibold uppercase tracking-wide text-muted">
                  Attitude position
                </p>
                <div className="mt-2 space-y-2">
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-[11px] text-muted">Current</span>
                    <AttitudeBadge attitude={selected.currentAttitude} />
                  </div>
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-[11px] text-muted">Desired</span>
                    <AttitudeBadge attitude={selected.desiredAttitude} />
                  </div>
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-[11px] text-muted">Influence</span>
                    <span className="text-[11px] font-medium text-ink">{selected.influence} / 5</span>
                  </div>
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-[11px] text-muted">Interest</span>
                    <span className="text-[11px] font-medium text-ink">{selected.interest} / 5</span>
                  </div>
                </div>
              </div>
              <div className="rounded-lg border border-brand-100 bg-brand-50 p-3.5">
                <p className="text-[10px] font-semibold uppercase tracking-wide text-brand-700">
                  Why this priority
                </p>
                <p className="mt-1.5 text-[11px] leading-5 text-brand-700/90">
                  {selected.priorityRationale}
                </p>
              </div>
              <Link
                to={`/stakeholders?focus=${selected.id}`}
                className="inline-flex items-center gap-1 text-[11px] font-medium text-brand-700 hover:text-brand-600"
              >
                Open in stakeholder map
                <ArrowRight className="h-3 w-3" aria-hidden />
              </Link>
            </div>
          </div>
        ) : null}
      </Card>

      <SectionHeading
        title="Communication matrix"
        description="Every group has an owner, a cadence and a consistent message"
      />
      <Card className="mb-8" padded={false}>
        <div className="overflow-x-auto">
          <table className="w-full min-w-[820px] text-left">
            <thead>
              <tr className="border-b border-line bg-canvas/70 text-[10px] uppercase tracking-wide text-muted">
                <th className="px-4 py-2.5 font-medium">Stakeholder</th>
                <th className="px-4 py-2.5 font-medium">Key message</th>
                <th className="px-4 py-2.5 font-medium">Channel</th>
                <th className="px-4 py-2.5 font-medium">Frequency</th>
                <th className="px-4 py-2.5 font-medium">Owner</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-line">
              {COMMUNICATION_MATRIX.map((row) => (
                <tr key={row.stakeholderId} className="hover:bg-canvas/60">
                  <td className="px-4 py-3 text-xs font-medium text-ink">{row.stakeholder}</td>
                  <td className="px-4 py-3 text-[11px] leading-5 text-muted">{row.keyMessage}</td>
                  <td className="px-4 py-3 text-[11px] text-muted">{row.channel}</td>
                  <td className="px-4 py-3">
                    <Badge tone="outline">{row.frequency}</Badge>
                  </td>
                  <td className="px-4 py-3 text-[11px] text-muted">{row.owner}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Card>

      <SectionHeading
        title="Adaptive communication"
        description="Same facts, different framing for each audience"
      />
      <div className="grid gap-4 md:grid-cols-2">
        {COMMUNICATION_STYLES.map((style) => (
          <Card key={style.audience}>
            <div className="flex items-start justify-between gap-2">
              <div className="flex items-center gap-2">
                <span className="flex h-8 w-8 items-center justify-center rounded-lg border border-brand-100 bg-brand-50 text-brand-600">
                  {style.audience === 'Executives' ? (
                    <Target className="h-4 w-4" aria-hidden />
                  ) : style.audience === 'Operational Teams' ? (
                    <Users className="h-4 w-4" aria-hidden />
                  ) : style.audience === 'Technical Teams' ? (
                    <Compass className="h-4 w-4" aria-hidden />
                  ) : (
                    <MessageSquare className="h-4 w-4" aria-hidden />
                  )}
                </span>
                <h3 className="text-sm font-semibold text-ink">{style.audience}</h3>
              </div>
              <Badge tone="outline">{style.tone}</Badge>
            </div>
            <p className="mt-2.5 text-xs leading-5 text-muted">{style.approach}</p>
            <ul className="mt-3 space-y-1.5 border-t border-line pt-3">
              {style.principles.map((principle) => (
                <li key={principle} className="flex gap-2 text-[11px] leading-5 text-muted">
                  <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-brand-600" aria-hidden />
                  {principle}
                </li>
              ))}
            </ul>
          </Card>
        ))}
      </div>

      <div className="mt-6 rounded-xl border border-line bg-white p-4">
        <CardHeader
          title="Decision rights sit alongside communication"
          description="Who forecasts, who overrides and who approves the schedule must be published before the pilot, not negotiated during an incident."
          icon={Compass}
        />
      </div>
    </div>
  );
}
