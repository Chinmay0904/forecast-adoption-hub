import { useMemo, useState } from 'react';
import {
  ArrowRight,
  Building2,
  CheckCircle2,
  ClipboardList,
  Inbox,
  MessageSquare,
  Quote,
  Send,
  Truck,
  Users,
} from 'lucide-react';
import type { FeedbackCategory, FeedbackStatus } from '../types';
import { PageHeader } from '../components/common/PageHeader';
import { Card, CardHeader, SectionHeading } from '../components/common/Card';
import { Badge } from '../components/common/Badge';
import { Button } from '../components/common/Button';
import { EmptyState } from '../components/common/EmptyState';
import { Field, Input, Select, Textarea, FormError } from '../components/common/Field';
import { useEngagement } from '../store/engagementStore';
import { useToast } from '../components/common/Toast';
import {
  FEEDBACK_CATEGORIES,
  FEEDBACK_MECHANISMS,
  FEEDBACK_WORKFLOW,
  YOU_SAID_WE_DID,
} from '../data/feedback';
import { feedbackTone } from '../utils/selectors';
import { cn } from '../utils/cn';

const CATEGORY_TONE: Record<FeedbackCategory, 'brand' | 'warn' | 'danger' | 'neutral' | 'success'> = {
  Technical: 'brand',
  Operational: 'warn',
  Communication: 'neutral',
  Trust: 'danger',
  Workforce: 'warn',
  Supplier: 'success',
};

const MECHANISM_ICONS = {
  pulse: ClipboardList,
  forums: Users,
  shopfloor: MessageSquare,
  functional: Building2,
  supplier: Truck,
};

const initialForm = {
  stakeholderId: '',
  category: '' as '' | FeedbackCategory,
  description: '',
  impact: '',
  requiredAction: '',
};

export default function Feedback() {
  const { data, addFeedback, updateFeedbackStatus } = useEngagement();
  const toast = useToast();
  const [form, setForm] = useState(initialForm);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [statusFilter, setStatusFilter] = useState<'all' | FeedbackStatus>('all');
  const [categoryFilter, setCategoryFilter] = useState<'all' | FeedbackCategory>('all');
  const [submitted, setSubmitted] = useState<string | null>(null);

  const filtered = useMemo(
    () =>
      [...data.feedback]
        .filter(
          (item) =>
            (statusFilter === 'all' || item.status === statusFilter) &&
            (categoryFilter === 'all' || item.category === categoryFilter),
        )
        .sort((a, b) => b.createdAt.localeCompare(a.createdAt)),
    [data.feedback, statusFilter, categoryFilter],
  );

  const stats = {
    total: data.feedback.length,
    open: data.feedback.filter((item) => item.status === 'Open').length,
    progress: data.feedback.filter((item) => item.status === 'In Progress').length,
    resolved: data.feedback.filter((item) => item.status === 'Resolved').length,
  };

  const submit = () => {
    const next: Record<string, string> = {};
    if (!form.stakeholderId) next.stakeholderId = 'Select the stakeholder group raising the feedback.';
    if (!form.category) next.category = 'Choose a feedback category.';
    if (form.description.trim().length < 15) {
      next.description = 'Describe the concern in at least 15 characters.';
    }
    if (form.impact.trim().length < 10) {
      next.impact = 'Explain the impact in at least 10 characters.';
    }
    if (form.requiredAction.trim().length < 5) {
      next.requiredAction = 'Suggest a required action.';
    }
    setErrors(next);
    if (Object.keys(next).length) {
      toast('Feedback was not submitted. Check the highlighted fields.', 'error');
      return;
    }
    const record = addFeedback({
      stakeholderId: form.stakeholderId,
      category: form.category as FeedbackCategory,
      description: form.description,
      impact: form.impact,
      requiredAction: form.requiredAction,
    });
    setSubmitted(record.id);
    setForm(initialForm);
    setErrors({});
    toast('Feedback submitted and saved in this browser.');
  };

  return (
    <div>
      <PageHeader
        eyebrow="Engagement delivery"
        title="Feedback centre"
        description="Five feedback channels, a clear route from comment to action, and a local feedback log. Submitted feedback is stored in this browser only and is not sent anywhere."
        meta={[
          { icon: Inbox, label: `${stats.total} feedback records` },
          { icon: ClipboardList, label: 'Fortnightly pulse survey' },
        ]}
        actions={
          <>
            <Badge tone="warn">{stats.open} open</Badge>
            <Badge tone="success">{stats.resolved} resolved</Badge>
          </>
        }
      />

      <SectionHeading
        title="Feedback mechanisms"
        description="Each channel has a different cadence and a different kind of signal"
      />
      <div className="mb-8 grid gap-4 md:grid-cols-2 xl:grid-cols-3">
        {FEEDBACK_MECHANISMS.map((mechanism) => {
          const Icon = MECHANISM_ICONS[mechanism.id as keyof typeof MECHANISM_ICONS] ?? Inbox;
          return (
            <Card key={mechanism.id} className="flex flex-col">
              <div className="flex items-start justify-between gap-2">
                <div className="flex items-center gap-2">
                  <span className="flex h-8 w-8 items-center justify-center rounded-lg border border-brand-100 bg-brand-50 text-brand-600">
                    <Icon className="h-4 w-4" aria-hidden />
                  </span>
                  <h3 className="text-[13px] font-semibold text-ink">{mechanism.title}</h3>
                </div>
                <Badge tone="outline">{mechanism.cadence}</Badge>
              </div>
              <p className="mt-2.5 text-[11px] leading-5 text-muted">{mechanism.description}</p>
              {mechanism.questions ? (
                <ol className="mt-3 space-y-1.5 border-t border-line pt-3">
                  {mechanism.questions.map((question, index) => (
                    <li key={question} className="flex gap-2 text-[11px] leading-5 text-muted">
                      <span className="font-medium text-slate-400">{index + 1}.</span>
                      {question}
                    </li>
                  ))}
                </ol>
              ) : null}
              {mechanism.methods ? (
                <div className="mt-3 flex flex-wrap gap-1.5 border-t border-line pt-3">
                  {mechanism.methods.map((method) => (
                    <Badge key={method} tone="neutral">
                      {method}
                    </Badge>
                  ))}
                </div>
              ) : null}
            </Card>
          );
        })}
      </div>

      <SectionHeading
        title="Feedback-to-action workflow"
        description="Feedback is only valuable if the loop closes"
      />
      <Card className="mb-8">
        <div className="flex flex-wrap items-stretch gap-2">
          {FEEDBACK_WORKFLOW.map((step, index) => (
            <div key={step.id} className="flex items-center gap-2">
              <div className="min-w-[135px] flex-1 rounded-lg border border-line bg-canvas p-3">
                <div className="flex items-center gap-1.5">
                  <span className="flex h-5 w-5 items-center justify-center rounded-full bg-brand-600 text-[10px] font-semibold text-white">
                    {index + 1}
                  </span>
                  <p className="text-[11px] font-semibold text-ink">{step.title}</p>
                </div>
                <p className="mt-1.5 text-[10px] leading-4 text-muted">{step.detail}</p>
              </div>
              {index < FEEDBACK_WORKFLOW.length - 1 ? (
                <ArrowRight className="hidden h-3.5 w-3.5 shrink-0 text-slate-300 xl:block" aria-hidden />
              ) : null}
            </div>
          ))}
        </div>
      </Card>

      <div className="mb-8 grid gap-5 xl:grid-cols-2">
        <Card padded={false}>
          <div className="px-4 pt-4">
            <CardHeader
              title="Feedback categories"
              description="Category determines the response and the owner"
              icon={ClipboardList}
            />
          </div>
          <div className="mt-3 overflow-x-auto">
            <table className="w-full min-w-[520px] text-left">
              <thead>
                <tr className="border-y border-line bg-canvas/70 text-[10px] uppercase tracking-wide text-muted">
                  <th className="px-4 py-2 font-medium">Category</th>
                  <th className="px-4 py-2 font-medium">Example</th>
                  <th className="px-4 py-2 font-medium">Response</th>
                  <th className="px-4 py-2 font-medium">Owner</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-line">
                {FEEDBACK_CATEGORIES.map((row) => (
                  <tr key={row.category}>
                    <td className="px-4 py-2.5">
                      <Badge tone={CATEGORY_TONE[row.category as FeedbackCategory] ?? 'neutral'}>
                        {row.category}
                      </Badge>
                    </td>
                    <td className="px-4 py-2.5 text-[11px] text-muted">{row.example}</td>
                    <td className="px-4 py-2.5 text-[11px] text-muted">{row.response}</td>
                    <td className="px-4 py-2.5 text-[11px] text-ink">{row.owner}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </Card>

        <Card>
          <CardHeader
            title="You said — we did"
            description="Illustrative examples of feedback changing the plan"
            icon={Quote}
          />
          <ul className="mt-3 space-y-3">
            {YOU_SAID_WE_DID.map((item) => (
              <li key={item.youSaid} className="rounded-lg border border-line p-3">
                <div className="flex items-start gap-2">
                  <Quote className="mt-0.5 h-3.5 w-3.5 shrink-0 text-slate-300" aria-hidden />
                  <p className="text-[11px] font-medium leading-5 text-ink">“{item.youSaid}”</p>
                </div>
                <div className="mt-2 flex items-start gap-2 border-t border-line pt-2">
                  <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-success" aria-hidden />
                  <p className="text-[11px] leading-5 text-muted">{item.weDid}</p>
                </div>
                <Badge tone="outline" className="mt-2">
                  {item.category}
                </Badge>
              </li>
            ))}
          </ul>
        </Card>
      </div>

      <div className="grid gap-5 xl:grid-cols-[380px_minmax(0,1fr)]">
        <Card>
          <CardHeader
            title="Log feedback"
            description="Local demonstration form — nothing leaves this browser"
            icon={Send}
          />
          <div className="mt-4 space-y-3">
            {submitted ? (
              <div className="rounded-lg border border-success-100 bg-success-50 p-3">
                <p className="flex items-center gap-1.5 text-[11px] font-semibold text-success-700">
                  <CheckCircle2 className="h-3.5 w-3.5" aria-hidden />
                  Feedback submitted
                </p>
                <p className="mt-1 text-[10px] leading-4 text-success-700/80">
                  The record is at the top of the feedback log with status Open and an assigned owner.
                </p>
                <Button
                  variant="ghost"
                  size="sm"
                  className="mt-1 px-0 text-success-700"
                  onClick={() => {
                    setSubmitted(null);
                    document.getElementById('feedback-log')?.scrollIntoView({ behavior: 'smooth' });
                  }}
                >
                  View in feedback log
                  <ArrowRight className="h-3 w-3" aria-hidden />
                </Button>
              </div>
            ) : null}
            <Field
              label="Stakeholder group"
              htmlFor="fb-stakeholder"
              error={errors.stakeholderId}
              required
            >
              <Select
                id="fb-stakeholder"
                value={form.stakeholderId}
                onChange={(event) =>
                  setForm((current) => ({ ...current, stakeholderId: event.target.value }))
                }
              >
                <option value="">Select a group…</option>
                {data.stakeholders.map((stakeholder) => (
                  <option key={stakeholder.id} value={stakeholder.id}>
                    {stakeholder.name}
                  </option>
                ))}
              </Select>
            </Field>
            <Field label="Category" htmlFor="fb-category" error={errors.category} required>
              <Select
                id="fb-category"
                value={form.category}
                onChange={(event) =>
                  setForm((current) => ({
                    ...current,
                    category: event.target.value as '' | FeedbackCategory,
                  }))
                }
              >
                <option value="">Select a category…</option>
                {FEEDBACK_CATEGORIES.map((row) => (
                  <option key={row.category} value={row.category}>
                    {row.category}
                  </option>
                ))}
              </Select>
            </Field>
            <Field
              label="Concern description"
              htmlFor="fb-description"
              error={errors.description}
              required
            >
              <Textarea
                id="fb-description"
                rows={3}
                value={form.description}
                onChange={(event) =>
                  setForm((current) => ({ ...current, description: event.target.value }))
                }
                placeholder="What is the concern, and where did it come from?"
              />
            </Field>
            <Field label="Impact" htmlFor="fb-impact" error={errors.impact} required>
              <Textarea
                id="fb-impact"
                rows={2}
                value={form.impact}
                onChange={(event) => setForm((current) => ({ ...current, impact: event.target.value }))}
                placeholder="What happens if this is not addressed?"
              />
            </Field>
            <Field
              label="Suggested action"
              htmlFor="fb-action"
              error={errors.requiredAction}
              required
            >
              <Input
                id="fb-action"
                value={form.requiredAction}
                onChange={(event) =>
                  setForm((current) => ({ ...current, requiredAction: event.target.value }))
                }
                placeholder="e.g. Publish the override procedure"
              />
            </Field>
            {Object.keys(errors).length ? (
              <FormError>Some fields need attention before this feedback can be saved.</FormError>
            ) : null}
            <Button variant="primary" onClick={submit} className="w-full">
              <Send className="h-3.5 w-3.5" aria-hidden />
              Submit feedback
            </Button>
            <p className="text-[10px] leading-4 text-muted">
              Local demonstration functionality. No survey service, account or network request is
              involved.
            </p>
          </div>
        </Card>

        <Card id="feedback-log" padded={false}>
          <div className="flex flex-col gap-3 p-4 sm:flex-row sm:items-end sm:justify-between">
            <CardHeader
              title="Feedback log"
              description="Update status to move an item through the workflow"
              icon={Inbox}
              action={<Badge tone="outline">{filtered.length} shown</Badge>}
            />
            <div className="flex flex-wrap gap-2">
              <div>
                <label htmlFor="fb-status" className="mb-1 block text-[10px] font-medium text-muted">
                  Status
                </label>
                <Select
                  id="fb-status"
                  value={statusFilter}
                  className="h-8 w-[132px] text-xs"
                  onChange={(event) =>
                    setStatusFilter(event.target.value as 'all' | FeedbackStatus)
                  }
                >
                  <option value="all">All statuses</option>
                  <option value="Open">Open</option>
                  <option value="In Progress">In Progress</option>
                  <option value="Resolved">Resolved</option>
                </Select>
              </div>
              <div>
                <label htmlFor="fb-category-filter" className="mb-1 block text-[10px] font-medium text-muted">
                  Category
                </label>
                <Select
                  id="fb-category-filter"
                  value={categoryFilter}
                  className="h-8 w-[138px] text-xs"
                  onChange={(event) =>
                    setCategoryFilter(event.target.value as 'all' | FeedbackCategory)
                  }
                >
                  <option value="all">All categories</option>
                  {FEEDBACK_CATEGORIES.map((row) => (
                    <option key={row.category} value={row.category}>
                      {row.category}
                    </option>
                  ))}
                </Select>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-2 border-y border-line bg-canvas/60 px-4 py-2.5 text-center sm:grid-cols-4">
            <div>
              <p className="text-[10px] uppercase tracking-wide text-muted">Total</p>
              <p className="text-sm font-semibold text-ink">{stats.total}</p>
            </div>
            <div>
              <p className="text-[10px] uppercase tracking-wide text-muted">Open</p>
              <p className="text-sm font-semibold text-warn">{stats.open}</p>
            </div>
            <div>
              <p className="text-[10px] uppercase tracking-wide text-muted">In progress</p>
              <p className="text-sm font-semibold text-brand-700">{stats.progress}</p>
            </div>
            <div>
              <p className="text-[10px] uppercase tracking-wide text-muted">Resolved</p>
              <p className="text-sm font-semibold text-success">{stats.resolved}</p>
            </div>
          </div>

          {filtered.length === 0 ? (
            <div className="p-4">
              <EmptyState
                title="No feedback matches these filters"
                description="Try another status or category, or log a new feedback item using the form."
                icon={Inbox}
                action={
                  <Button
                    variant="secondary"
                    size="sm"
                    onClick={() => {
                      setStatusFilter('all');
                      setCategoryFilter('all');
                    }}
                  >
                    Clear filters
                  </Button>
                }
              />
            </div>
          ) : (
            <ul className="divide-y divide-line">
              {filtered.map((item) => {
                const group = data.stakeholders.find((s) => s.id === item.stakeholderId);
                return (
                  <li
                    key={item.id}
                    className={cn(
                      'p-4',
                      submitted === item.id && 'bg-success-50/40',
                    )}
                  >
                    <div className="flex flex-wrap items-start justify-between gap-2">
                      <div className="flex flex-wrap items-center gap-1.5">
                        <Badge tone={CATEGORY_TONE[item.category]}>{item.category}</Badge>
                        <span className="text-[11px] font-medium text-ink">
                          {group?.shortName ?? item.stakeholderId}
                        </span>
                        <Badge tone={feedbackTone(item.status)}>{item.status}</Badge>
                        {item.isDemo ? <Badge tone="outline">Demo</Badge> : null}
                      </div>
                      <Select
                        aria-label={`Update status for feedback from ${group?.shortName ?? 'stakeholder'}`}
                        value={item.status}
                        className="h-7 w-[124px] text-[11px]"
                        onChange={(event) => {
                          updateFeedbackStatus(item.id, event.target.value as FeedbackStatus);
                          toast(`Feedback marked ${event.target.value}.`);
                        }}
                      >
                        <option value="Open">Open</option>
                        <option value="In Progress">In Progress</option>
                        <option value="Resolved">Resolved</option>
                      </Select>
                    </div>
                    <p className="mt-2 text-[12px] leading-5 text-ink">{item.description}</p>
                    <div className="mt-2 grid gap-2 sm:grid-cols-2">
                      <p className="text-[10px] leading-4 text-muted">
                        <span className="font-medium text-slate-600">Impact:</span> {item.impact}
                      </p>
                      <p className="text-[10px] leading-4 text-muted">
                        <span className="font-medium text-slate-600">Required action:</span>{' '}
                        {item.requiredAction}
                      </p>
                    </div>
                    <div className="mt-2 flex flex-wrap items-center gap-x-3 gap-y-1 text-[10px] text-slate-400">
                      <span>Owner: {item.owner}</span>
                      <span>Created: {item.createdAt}</span>
                      <span>Updated: {item.updatedAt}</span>
                    </div>
                  </li>
                );
              })}
            </ul>
          )}
        </Card>
      </div>

      <div className="mt-6 rounded-xl border border-line bg-white p-4">
        <CardHeader
          title="Feedback to action, not feedback to a folder"
          description="Every record carries a category, an impact statement, a required action and an owner. The workflow is only complete when the contributor has been told what changed."
          icon={CheckCircle2}
        />
      </div>
    </div>
  );
}
