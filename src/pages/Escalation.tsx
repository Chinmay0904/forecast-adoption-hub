import { useMemo, useState } from 'react';
import {
  ArrowDown,
  ArrowRight,
  CheckCircle2,
  ChevronDown,
  ChevronUp,
  CircleAlert,
  Clock,
  LifeBuoy,
  ShieldCheck,
  Siren,
  UserCog,
} from 'lucide-react';
import { PageHeader } from '../components/common/PageHeader';
import { Card, CardHeader, SectionHeading } from '../components/common/Card';
import { Badge } from '../components/common/Badge';
import { Button } from '../components/common/Button';
import {
  ESCALATION_LEVELS,
  ESCALATION_PRINCIPLES,
  ESCALATION_SCENARIOS,
  SPECIALIST_ESCALATIONS,
} from '../data/scenarios';
import { cn } from '../utils/cn';

export default function Escalation() {
  const [expanded, setExpanded] = useState<string[]>([ESCALATION_SCENARIOS[0].id]);
  const [checks, setChecks] = useState<Record<string, boolean>>({});

  const toggleExpanded = (id: string) =>
    setExpanded((current) =>
      current.includes(id) ? current.filter((item) => item !== id) : [...current, id],
    );

  const scenarioProgress = useMemo(
    () =>
      Object.fromEntries(
        ESCALATION_SCENARIOS.map((scenario) => {
          const done = scenario.checklist.filter((_, index) => checks[`${scenario.id}:${index}`]).length;
          return [scenario.id, { done, total: scenario.checklist.length }];
        }),
      ),
    [checks],
  );

  return (
    <div>
      <PageHeader
        eyebrow="Engagement delivery"
        title="Escalation playbook"
        description="How an issue moves from the operational owner to the steering committee, and what to do in the three scenarios most likely to derail adoption."
        meta={[
          { icon: Siren, label: '3 escalation scenarios' },
          { icon: ShieldCheck, label: 'Specialist routes for HR, IT, procurement and finance' },
        ]}
        actions={<Badge tone="warn">Use on impact, not hierarchy</Badge>}
      />

      <SectionHeading
        title="Escalation hierarchy"
        description="Each level has a different job — and a different decision boundary"
      />
      <div className="mb-8 grid gap-4 lg:grid-cols-3">
        {ESCALATION_LEVELS.map((level, index) => (
          <div key={level.level} className="relative">
            <Card className="h-full">
              <div className="flex items-start justify-between gap-2">
                <div className="flex items-center gap-2">
                  <span className="flex h-7 w-7 items-center justify-center rounded-full bg-brand-600 text-[11px] font-semibold text-white">
                    {index + 1}
                  </span>
                  <div>
                    <p className="text-[10px] font-semibold uppercase tracking-wide text-muted">
                      {level.level}
                    </p>
                    <h3 className="text-[13px] font-semibold text-ink">{level.title}</h3>
                  </div>
                </div>
                <Badge tone="outline">{level.responseTime}</Badge>
              </div>
              <p className="mt-2 text-[11px] leading-4 text-muted">
                <span className="font-medium text-slate-600">Owner:</span> {level.owner}
              </p>
              <ul className="mt-3 space-y-1.5 border-t border-line pt-3">
                {level.responsibilities.map((responsibility) => (
                  <li key={responsibility} className="flex gap-2 text-[11px] leading-5 text-muted">
                    <CheckCircle2 className="mt-0.5 h-3 w-3 shrink-0 text-brand-600" aria-hidden />
                    {responsibility}
                  </li>
                ))}
              </ul>
              <p className="mt-3 rounded-md bg-canvas px-2.5 py-2 text-[10px] leading-4 text-muted">
                <span className="font-medium text-slate-600">When:</span> {level.triggers}
              </p>
            </Card>
            {index < ESCALATION_LEVELS.length - 1 ? (
              <>
                <ArrowRight
                  className="absolute -right-3.5 top-1/2 hidden h-4 w-4 -translate-y-1/2 text-slate-300 lg:block"
                  aria-hidden
                />
                <ArrowDown className="mx-auto my-1 h-4 w-4 text-slate-300 lg:hidden" aria-hidden />
              </>
            ) : null}
          </div>
        ))}
      </div>

      <SectionHeading
        title="Specialist escalation routes"
        description="Some issues must never be handled by the project team alone"
      />
      <div className="mb-8 grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
        {SPECIALIST_ESCALATIONS.map((route) => (
          <Card key={route.concern} className="p-4">
            <div className="flex items-center gap-2">
              <LifeBuoy className="h-4 w-4 text-brand-600" aria-hidden />
              <h3 className="text-[12px] font-semibold text-ink">{route.concern}</h3>
            </div>
            <p className="mt-2 text-[11px] leading-5 text-muted">{route.route}</p>
            <Badge tone="outline" className="mt-2">
              {route.owner}
            </Badge>
          </Card>
        ))}
      </div>

      <SectionHeading
        title="Escalation scenarios"
        description="Expand a scenario for the response steps, owners and resolution checklist"
      />
      <div className="space-y-4">
        {ESCALATION_SCENARIOS.map((scenario) => {
          const isOpen = expanded.includes(scenario.id);
          const progress = scenarioProgress[scenario.id];
          return (
            <Card key={scenario.id}>
              <div className="flex flex-wrap items-start justify-between gap-3">
                <div className="flex items-start gap-3">
                  <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-warn-100 bg-warn-50 text-[12px] font-semibold text-warn-700">
                    {scenario.number}
                  </span>
                  <div>
                    <h3 className="text-sm font-semibold text-ink">{scenario.title}</h3>
                    <p className="mt-0.5 text-[11px] leading-5 text-muted">{scenario.summary}</p>
                    <div className="mt-2 flex flex-wrap items-center gap-1.5">
                      {scenario.owners.map((owner) => (
                        <Badge key={owner} tone="outline">
                          {owner}
                        </Badge>
                      ))}
                      <Badge tone={progress.done === progress.total ? 'success' : 'warn'}>
                        Checklist {progress.done}/{progress.total}
                      </Badge>
                    </div>
                  </div>
                </div>
                <Button variant="secondary" size="sm" onClick={() => toggleExpanded(scenario.id)}>
                  {isOpen ? (
                    <>
                      Hide response
                      <ChevronUp className="h-3.5 w-3.5" aria-hidden />
                    </>
                  ) : (
                    <>
                      View response
                      <ChevronDown className="h-3.5 w-3.5" aria-hidden />
                    </>
                  )}
                </Button>
              </div>

              {isOpen ? (
                <div className="mt-5 border-t border-line pt-5">
                  <div className="grid gap-5 lg:grid-cols-2">
                    <div>
                      <div className="rounded-lg border border-line bg-canvas p-3.5">
                        <p className="text-[10px] font-semibold uppercase tracking-wide text-muted">
                          Situation
                        </p>
                        <p className="mt-1 text-[12px] leading-5 text-ink">{scenario.situation}</p>
                      </div>
                      <div className="mt-3 rounded-lg border border-danger-100 bg-danger-50/70 p-3.5">
                        <p className="flex items-center gap-1.5 text-[10px] font-semibold uppercase tracking-wide text-danger-700">
                          <CircleAlert className="h-3.5 w-3.5" aria-hidden />
                          Potential impact
                        </p>
                        <ul className="mt-2 grid gap-1.5 sm:grid-cols-2">
                          {scenario.impact.map((impact) => (
                            <li key={impact} className="flex gap-1.5 text-[11px] leading-4 text-danger-700/90">
                              <span className="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-danger" aria-hidden />
                              {impact}
                            </li>
                          ))}
                        </ul>
                      </div>
                      <div className="mt-3 rounded-lg border border-line p-3.5">
                        <p className="text-[10px] font-semibold uppercase tracking-wide text-muted">
                          Escalation path
                        </p>
                        <div className="mt-2 flex flex-wrap items-center gap-1.5">
                          {scenario.escalation.map((step, index) => (
                            <span key={step} className="flex items-center gap-1.5">
                              <Badge tone={index === scenario.escalation.length - 1 ? 'brand' : 'outline'}>
                                {step}
                              </Badge>
                              {index < scenario.escalation.length - 1 ? (
                                <ArrowRight className="h-3 w-3 text-slate-300" aria-hidden />
                              ) : null}
                            </span>
                          ))}
                        </div>
                      </div>
                      <div className="mt-3 rounded-lg border border-brand-100 bg-brand-50 p-3.5">
                        <p className="text-[10px] font-semibold uppercase tracking-wide text-brand-700">
                          Communication principles
                        </p>
                        <ul className="mt-2 space-y-1.5">
                          {scenario.principles.map((principle) => (
                            <li key={principle} className="flex gap-1.5 text-[11px] leading-4 text-brand-700/90">
                              <span className="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-brand-600" aria-hidden />
                              {principle}
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>

                    <div className="space-y-4">
                      <div>
                        <p className="mb-2 flex items-center gap-1.5 text-[10px] font-semibold uppercase tracking-wide text-muted">
                          <UserCog className="h-3.5 w-3.5" aria-hidden />
                          Response steps
                        </p>
                        <ol className="space-y-2">
                          {scenario.response.map((step, index) => (
                            <li key={step} className="flex gap-2.5">
                              <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full border border-line bg-canvas text-[10px] font-semibold text-slate-500">
                                {index + 1}
                              </span>
                              <span className="pt-0.5 text-[11px] leading-5 text-muted">{step}</span>
                            </li>
                          ))}
                        </ol>
                      </div>

                      <div className="rounded-lg border border-line p-3.5">
                        <p className="flex items-center gap-1.5 text-[10px] font-semibold uppercase tracking-wide text-muted">
                          <ShieldCheck className="h-3.5 w-3.5" aria-hidden />
                          Resolution checklist
                        </p>
                        <ul className="mt-2 space-y-1.5">
                          {scenario.checklist.map((item, index) => {
                            const key = `${scenario.id}:${index}`;
                            return (
                              <li key={item}>
                                <label className="flex cursor-pointer items-start gap-2 text-[11px] leading-5 text-muted">
                                  <input
                                    type="checkbox"
                                    checked={Boolean(checks[key])}
                                    onChange={(event) =>
                                      setChecks((current) => ({
                                        ...current,
                                        [key]: event.target.checked,
                                      }))
                                    }
                                    className="mt-1 h-3.5 w-3.5 shrink-0 rounded border-line text-brand-600 accent-brand-600 focus:ring-brand-200"
                                  />
                                  <span className={cn(checks[key] && 'text-slate-400 line-through')}>
                                    {item}
                                  </span>
                                </label>
                              </li>
                            );
                          })}
                        </ul>
                        <div className="mt-2 flex items-center justify-between border-t border-line pt-2">
                          <span className="inline-flex items-center gap-1 text-[10px] text-muted">
                            <Clock className="h-3 w-3" aria-hidden />
                            {progress.done} of {progress.total} complete
                          </span>
                          {progress.done > 0 ? (
                            <Button
                              variant="ghost"
                              size="sm"
                              onClick={() =>
                                setChecks((current) => {
                                  const next = { ...current };
                                  scenario.checklist.forEach((_, itemIndex) => {
                                    delete next[`${scenario.id}:${itemIndex}`];
                                  });
                                  return next;
                                })
                              }
                            >
                              Reset
                            </Button>
                          ) : null}
                        </div>
                      </div>
                    </div>
                  </div>
                  <p className="mt-4 border-t border-line pt-3 text-[10px] leading-4 text-muted">
                    Checklist state is a local planning aid and is not saved to the engagement record.
                  </p>
                </div>
              ) : null}
            </Card>
          );
        })}
      </div>

      <div className="mt-6">
        <Card>
          <CardHeader
            title="Escalation principles"
            description="Consistent behaviour under pressure matters more than a perfect org chart"
            icon={ShieldCheck}
          />
          <ul className="mt-3 grid gap-2 sm:grid-cols-2 lg:grid-cols-3">
            {ESCALATION_PRINCIPLES.map((principle) => (
              <li
                key={principle}
                className="flex gap-2 rounded-lg border border-line bg-canvas p-2.5 text-[11px] leading-5 text-muted"
              >
                <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-brand-600" aria-hidden />
                {principle}
              </li>
            ))}
          </ul>
        </Card>
      </div>
    </div>
  );
}
