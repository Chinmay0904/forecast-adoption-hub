import { useState } from 'react';
import {
  AlertCircle,
  BadgeCheck,
  CalendarClock,
  CheckCircle2,
  MessageSquare,
  Pencil,
  Save,
  Target,
  Users,
  X,
} from 'lucide-react';
import type { Attitude, Priority, Stakeholder } from '../../types';
import { useEngagement } from '../../store/engagementStore';
import { useToast } from '../common/Toast';
import { Badge, AttitudeBadge, PriorityBadge, ScoreBadge, TrendBadge } from '../common/Badge';
import { Button } from '../common/Button';
import { DefinitionRow } from '../common/Card';
import { Field, Input, Select, Textarea } from '../common/Field';
import { summariseStakeholder, ATTITUDE_ORDER, ATTITUDE_MEANING, scoreToAttitude } from '../../utils/sentiment';

interface FormState {
  influence: string;
  interest: string;
  currentAttitude: Attitude;
  desiredAttitude: Attitude;
  priority: Priority;
  engagementObjective: string;
  keyMessage: string;
  owner: string;
  frequency: string;
}

const toForm = (stakeholder: Stakeholder): FormState => ({
  influence: String(stakeholder.influence),
  interest: String(stakeholder.interest),
  currentAttitude: stakeholder.currentAttitude,
  desiredAttitude: stakeholder.desiredAttitude,
  priority: stakeholder.priority,
  engagementObjective: stakeholder.engagementObjective,
  keyMessage: stakeholder.keyMessage,
  owner: stakeholder.owner,
  frequency: stakeholder.frequency,
});

export function StakeholderProfile({ stakeholder }: { stakeholder: Stakeholder }) {
  const { data, updateStakeholder } = useEngagement();
  const toast = useToast();
  const summary = summariseStakeholder(stakeholder, data.sentimentEntries);
  const [editing, setEditing] = useState(false);
  const [form, setForm] = useState<FormState>(() => toForm(stakeholder));
  const [errors, setErrors] = useState<Record<string, string>>({});

  const update = <K extends keyof FormState>(key: K, value: FormState[K]) =>
    setForm((current) => ({ ...current, [key]: value }));

  const handleSave = () => {
    const next: Record<string, string> = {};
    const influence = Number(form.influence);
    const interest = Number(form.interest);
    if (!Number.isInteger(influence) || influence < 1 || influence > 5) {
      next.influence = 'Enter a whole number from 1 to 5.';
    }
    if (!Number.isInteger(interest) || interest < 1 || interest > 5) {
      next.interest = 'Enter a whole number from 1 to 5.';
    }
    if (form.engagementObjective.trim().length < 15) {
      next.engagementObjective = 'Describe the engagement objective in at least 15 characters.';
    }
    if (form.keyMessage.trim().length < 10) {
      next.keyMessage = 'Add a usable key message of at least 10 characters.';
    }
    if (!form.owner.trim()) next.owner = 'Assign a communication owner.';
    if (!form.frequency.trim()) next.frequency = 'Set a communication frequency.';
    setErrors(next);
    if (Object.keys(next).length) {
      toast('Check the highlighted assessment fields.', 'error');
      return;
    }
    updateStakeholder(stakeholder.id, {
      influence,
      interest,
      currentAttitude: form.currentAttitude,
      desiredAttitude: form.desiredAttitude,
      priority: form.priority,
      engagementObjective: form.engagementObjective.trim(),
      keyMessage: form.keyMessage.trim(),
      owner: form.owner.trim(),
      frequency: form.frequency.trim(),
    });
    setEditing(false);
    toast('Stakeholder assessment saved to this browser.');
  };

  return (
    <div className="space-y-5">
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div>
          <div className="flex flex-wrap items-center gap-2">
            <Badge tone="outline">{stakeholder.category}</Badge>
            <PriorityBadge priority={stakeholder.priority} />
            <Badge tone="brand">{stakeholder.influence}/{stakeholder.interest} influence–interest</Badge>
          </div>
          <h2 className="mt-2 text-lg font-semibold text-ink">{stakeholder.name}</h2>
          <p className="mt-1 max-w-2xl text-xs leading-5 text-muted">{stakeholder.description}</p>
        </div>
        {!editing ? (
          <Button variant="secondary" size="sm" onClick={() => setEditing(true)}>
            <Pencil className="h-3.5 w-3.5" aria-hidden />
            Edit assessment
          </Button>
        ) : (
          <div className="flex gap-2">
            <Button
              variant="ghost"
              size="sm"
              onClick={() => {
                setForm(toForm(stakeholder));
                setErrors({});
                setEditing(false);
              }}
            >
              <X className="h-3.5 w-3.5" aria-hidden />
              Cancel
            </Button>
            <Button variant="primary" size="sm" onClick={handleSave}>
              <Save className="h-3.5 w-3.5" aria-hidden />
              Save assessment
            </Button>
          </div>
        )}
      </div>

      {editing ? (
        <div className="rounded-xl border border-brand-100 bg-brand-50/40 p-4">
          <p className="mb-3 text-[11px] font-semibold uppercase tracking-wide text-brand-700">
            Editable assessment
          </p>
          <div className="grid gap-3 sm:grid-cols-2">
            <Field label="Influence (1–5)" htmlFor="edit-influence" error={errors.influence} required>
              <Input
                id="edit-influence"
                type="number"
                min={1}
                max={5}
                step={1}
                value={form.influence}
                onChange={(event) => update('influence', event.target.value)}
                aria-invalid={Boolean(errors.influence)}
              />
            </Field>
            <Field label="Interest (1–5)" htmlFor="edit-interest" error={errors.interest} required>
              <Input
                id="edit-interest"
                type="number"
                min={1}
                max={5}
                step={1}
                value={form.interest}
                onChange={(event) => update('interest', event.target.value)}
                aria-invalid={Boolean(errors.interest)}
              />
            </Field>
            <Field label="Current attitude" htmlFor="edit-current">
              <Select
                id="edit-current"
                value={form.currentAttitude}
                onChange={(event) => update('currentAttitude', event.target.value as Attitude)}
              >
                {ATTITUDE_ORDER.map((attitude) => (
                  <option key={attitude} value={attitude}>
                    {attitude}
                  </option>
                ))}
              </Select>
            </Field>
            <Field label="Desired attitude" htmlFor="edit-desired">
              <Select
                id="edit-desired"
                value={form.desiredAttitude}
                onChange={(event) => update('desiredAttitude', event.target.value as Attitude)}
              >
                {ATTITUDE_ORDER.map((attitude) => (
                  <option key={attitude} value={attitude}>
                    {attitude}
                  </option>
                ))}
              </Select>
            </Field>
            <Field label="Priority" htmlFor="edit-priority">
              <Select
                id="edit-priority"
                value={form.priority}
                onChange={(event) => update('priority', event.target.value as Priority)}
              >
                <option value="High">High</option>
                <option value="Medium">Medium</option>
                <option value="Low">Low</option>
              </Select>
            </Field>
            <Field label="Communication owner" htmlFor="edit-owner" error={errors.owner} required>
              <Input
                id="edit-owner"
                value={form.owner}
                onChange={(event) => update('owner', event.target.value)}
                aria-invalid={Boolean(errors.owner)}
              />
            </Field>
            <Field label="Frequency" htmlFor="edit-frequency" error={errors.frequency} required>
              <Input
                id="edit-frequency"
                value={form.frequency}
                onChange={(event) => update('frequency', event.target.value)}
              />
            </Field>
            <Field
              label="Engagement objective"
              htmlFor="edit-objective"
              error={errors.engagementObjective}
              required
              className="sm:col-span-2"
            >
              <Textarea
                id="edit-objective"
                rows={2}
                value={form.engagementObjective}
                onChange={(event) => update('engagementObjective', event.target.value)}
              />
            </Field>
            <Field
              label="Key message"
              htmlFor="edit-message"
              error={errors.keyMessage}
              required
              className="sm:col-span-2"
            >
              <Textarea
                id="edit-message"
                rows={2}
                value={form.keyMessage}
                onChange={(event) => update('keyMessage', event.target.value)}
              />
            </Field>
          </div>
          <p className="mt-3 text-[10px] leading-4 text-brand-700/70">
            Saving updates the stakeholder register and dashboard calculations in this browser only.
          </p>
        </div>
      ) : null}

      <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
        <div className="rounded-lg border border-line bg-canvas p-3">
          <p className="text-[10px] font-medium uppercase tracking-wide text-muted">Influence</p>
          <p className="mt-1 text-lg font-semibold text-ink">{stakeholder.influence} / 5</p>
        </div>
        <div className="rounded-lg border border-line bg-canvas p-3">
          <p className="text-[10px] font-medium uppercase tracking-wide text-muted">Interest</p>
          <p className="mt-1 text-lg font-semibold text-ink">{stakeholder.interest} / 5</p>
        </div>
        <div className="rounded-lg border border-line bg-canvas p-3">
          <p className="text-[10px] font-medium uppercase tracking-wide text-muted">Current attitude</p>
          <div className="mt-1.5">
            <AttitudeBadge attitude={stakeholder.currentAttitude} />
          </div>
          <p className="mt-1 text-[10px] leading-4 text-muted">
            {ATTITUDE_MEANING[stakeholder.currentAttitude]}
          </p>
        </div>
        <div className="rounded-lg border border-line bg-canvas p-3">
          <p className="text-[10px] font-medium uppercase tracking-wide text-muted">Desired attitude</p>
          <div className="mt-1.5">
            <AttitudeBadge attitude={stakeholder.desiredAttitude} />
          </div>
          <p className="mt-1 text-[10px] leading-4 text-muted">
            Latest score: {summary.latestScore ?? 'not recorded'}
          </p>
        </div>
      </div>

      <div className="grid gap-4 lg:grid-cols-2">
        <div className="rounded-lg border border-line p-4">
          <h3 className="flex items-center gap-2 text-[12px] font-semibold text-ink">
            <AlertCircle className="h-4 w-4 text-warn" aria-hidden />
            Concerns
          </h3>
          <ul className="mt-2.5 space-y-1.5">
            {stakeholder.concerns.map((concern) => (
              <li key={concern} className="flex gap-2 text-[11px] leading-5 text-muted">
                <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-warn" aria-hidden />
                {concern}
              </li>
            ))}
          </ul>
        </div>
        <div className="rounded-lg border border-line p-4">
          <h3 className="flex items-center gap-2 text-[12px] font-semibold text-ink">
            <CheckCircle2 className="h-4 w-4 text-success" aria-hidden />
            Expected benefits
          </h3>
          <ul className="mt-2.5 space-y-1.5">
            {stakeholder.benefits.map((benefit) => (
              <li key={benefit} className="flex gap-2 text-[11px] leading-5 text-muted">
                <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-success" aria-hidden />
                {benefit}
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className="rounded-lg border border-line px-4 py-2">
        <h3 className="flex items-center gap-2 py-2 text-[12px] font-semibold text-ink">
          <Target className="h-4 w-4 text-brand-600" aria-hidden />
          Engagement plan
        </h3>
        <dl className="divide-y divide-line">
          <DefinitionRow label="Engagement objective">{stakeholder.engagementObjective}</DefinitionRow>
          <DefinitionRow label="Main concern">{stakeholder.concerns[0]}</DefinitionRow>
          <DefinitionRow label="Expected benefit">{stakeholder.benefits[0]}</DefinitionRow>
          <DefinitionRow label="Key message">{stakeholder.keyMessage}</DefinitionRow>
          <DefinitionRow label="Channels">
            <span className="flex flex-wrap gap-1.5">
              {stakeholder.channels.map((channel) => (
                <Badge key={channel} tone="outline">
                  {channel}
                </Badge>
              ))}
            </span>
          </DefinitionRow>
          <DefinitionRow label="Frequency">{stakeholder.frequency}</DefinitionRow>
          <DefinitionRow label="Communication owner">{stakeholder.owner}</DefinitionRow>
          <DefinitionRow label="Feedback mechanism">{stakeholder.feedbackMechanism}</DefinitionRow>
          <DefinitionRow label="Desired outcome">{stakeholder.desiredOutcome}</DefinitionRow>
          <DefinitionRow label="Priority rationale">{stakeholder.priorityRationale}</DefinitionRow>
        </dl>
      </div>

      <div className="rounded-lg border border-line p-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h3 className="flex items-center gap-2 text-[12px] font-semibold text-ink">
            <MessageSquare className="h-4 w-4 text-brand-600" aria-hidden />
            Recorded sentiment history
          </h3>
          <div className="flex items-center gap-1.5">
            <Badge tone="outline">Illustrative</Badge>
            <TrendBadge trend={summary.trend} delta={summary.delta} />
          </div>
        </div>
        {summary.history.length ? (
          <ol className="mt-3 space-y-3">
            {summary.history.map((entry) => (
              <li key={entry.id} className="flex gap-3">
                <span className="mt-0.5 flex h-12 w-14 shrink-0 flex-col items-center justify-center rounded-lg border border-line bg-canvas text-center">
                  <span className="text-[9px] uppercase tracking-wide text-muted">{entry.checkpoint}</span>
                  <span className="text-[10px] font-semibold text-ink">W{entry.week}</span>
                </span>
                <div className="min-w-0">
                  <div className="flex flex-wrap items-center gap-1.5">
                    <ScoreBadge score={entry.score} />
                    <AttitudeBadge attitude={scoreToAttitude(entry.score)} />
                    <span className="inline-flex items-center gap-1 text-[10px] text-muted">
                      <CalendarClock className="h-3 w-3" aria-hidden />
                      {entry.recordedDate}
                    </span>
                  </div>
                  <p className="mt-1 text-[11px] leading-5 text-muted">{entry.notes}</p>
                  {entry.reasons ? (
                    <p className="mt-0.5 text-[10px] leading-4 text-slate-500">
                      Reason: {entry.reasons}
                    </p>
                  ) : null}
                </div>
              </li>
            ))}
          </ol>
        ) : (
          <p className="mt-2 text-xs text-muted">No sentiment assessments recorded yet.</p>
        )}
      </div>

      <div className="flex items-start gap-2 rounded-lg border border-line bg-canvas p-3 text-[10px] leading-4 text-muted">
        <BadgeCheck className="mt-0.5 h-3.5 w-3.5 shrink-0 text-brand-600" aria-hidden />
        <span>
          Assessment values are illustrative planning assumptions. Attitude labels and recorded
          sentiment scores are managed separately: editing the attitude here does not overwrite the
          sentiment history.
        </span>
      </div>

      <div className="flex items-center gap-2 text-[10px] text-muted">
        <Users className="h-3.5 w-3.5" aria-hidden />
        Sentiment scale: {ATTITUDE_ORDER.map((a) => `${a} (${ATTITUDE_MEANING[a].toLowerCase()})`).join(' · ')}
      </div>
    </div>
  );
}
