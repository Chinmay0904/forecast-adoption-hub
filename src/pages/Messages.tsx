import { useState } from 'react';
import {
  Check,
  Copy,
  Languages,
  MessageSquare,
  Pencil,
  Send,
} from 'lucide-react';
import { PageHeader } from '../components/common/PageHeader';
import { Card, CardHeader } from '../components/common/Card';
import { Badge } from '../components/common/Badge';
import { Button } from '../components/common/Button';
import { Field, Input, Textarea } from '../components/common/Field';
import { Modal } from '../components/common/Modal';
import { useEngagement } from '../store/engagementStore';
import { useToast } from '../components/common/Toast';
import { copyText } from '../utils/export';
import { cn } from '../utils/cn';
import type { CommunicationMessage } from '../types';

function CopyButton({
  label,
  text,
  variant = 'secondary',
}: {
  label: string;
  text: string;
  variant?: 'primary' | 'secondary' | 'soft';
}) {
  const toast = useToast();
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    const ok = await copyText(text);
    if (!ok) {
      toast('Copy failed. Select the message text and copy it manually.', 'error');
      return;
    }
    setCopied(true);
    toast('Message copied to clipboard.');
    window.setTimeout(() => setCopied(false), 1800);
  };

  return (
    <Button variant={variant} size="sm" onClick={handleCopy}>
      {copied ? <Check className="h-3.5 w-3.5 text-success" aria-hidden /> : <Copy className="h-3.5 w-3.5" aria-hidden />}
      {copied ? 'Copied' : label}
    </Button>
  );
}

const MESSAGE_TEXT = (message: CommunicationMessage): string =>
  `${message.subject}\n\n${message.content}`;

export default function Messages() {
  const { data, updateMessage } = useEngagement();
  const toast = useToast();
  const [audience, setAudience] = useState('All audiences');
  const [editingId, setEditingId] = useState<string | null>(null);
  const [draft, setDraft] = useState({ subject: '', content: '', tamilContent: '', englishTranslation: '' });
  const [errors, setErrors] = useState<Record<string, string>>({});

  const audiences = ['All audiences', ...new Set(data.messages.map((message) => message.audience))];
  const filtered =
    audience === 'All audiences'
      ? data.messages
      : data.messages.filter((message) => message.audience === audience);

  const editing = data.messages.find((message) => message.id === editingId) ?? null;

  const openEdit = (message: CommunicationMessage) => {
    setEditingId(message.id);
    setDraft({
      subject: message.subject,
      content: message.content,
      tamilContent: message.tamilContent ?? '',
      englishTranslation: message.englishTranslation ?? '',
    });
    setErrors({});
  };

  const saveEdit = () => {
    if (!editing) return;
    const next: Record<string, string> = {};
    if (!draft.subject.trim()) next.subject = 'A subject line is required.';
    if (!draft.content.trim()) next.content = 'Message content is required.';
    if (editing.tamilContent && !draft.tamilContent.trim()) {
      next.tamilContent = 'Tamil content is required for this bilingual message.';
    }
    setErrors(next);
    if (Object.keys(next).length) {
      toast('Complete the required message fields.', 'error');
      return;
    }
    updateMessage(editing.id, {
      subject: draft.subject.trim(),
      content: draft.content.trim(),
      tamilContent: editing.tamilContent ? draft.tamilContent.trim() : undefined,
      englishTranslation: editing.englishTranslation
        ? draft.englishTranslation.trim()
        : undefined,
    });
    setEditingId(null);
    toast('Message updated in this browser.');
  };

  return (
    <div>
      <PageHeader
        eyebrow="Engagement delivery"
        title="Message library"
        description="Five ready-to-use messages for the audiences that matter most. Copy a message, or edit the wording and save your own version in this browser."
        meta={[
          { icon: MessageSquare, label: '5 audience messages' },
          { icon: Languages, label: 'Tamil + English shop-floor version' },
        ]}
        actions={<Badge tone="outline">{filtered.length} shown</Badge>}
      />

      <div className="mb-5 flex flex-wrap gap-2">
        {audiences.map((item) => (
          <button
            key={item}
            type="button"
            onClick={() => setAudience(item)}
            className={cn(
              'rounded-full border px-3 py-1.5 text-[11px] font-medium transition-colors',
              audience === item
                ? 'border-brand-200 bg-brand-50 text-brand-700'
                : 'border-line bg-white text-muted hover:bg-slate-50 hover:text-ink',
            )}
            aria-pressed={audience === item}
          >
            {item}
          </button>
        ))}
      </div>

      <div className="space-y-5">
        {filtered.map((message) => (
          <Card key={message.id}>
            <div className="flex flex-wrap items-start justify-between gap-3">
              <div className="flex items-start gap-3">
                <span className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-brand-100 bg-brand-50 text-brand-600">
                  <Send className="h-4 w-4" aria-hidden />
                </span>
                <div>
                  <div className="flex flex-wrap items-center gap-2">
                    <Badge tone="brand">{message.audience}</Badge>
                    {message.tamilContent ? <Badge tone="outline">Bilingual</Badge> : null}
                  </div>
                  <h2 className="mt-1.5 text-sm font-semibold text-ink">{message.subject}</h2>
                </div>
              </div>
              <div className="flex flex-wrap gap-2">
                {!message.tamilContent ? (
                  <CopyButton label="Copy message" text={MESSAGE_TEXT(message)} variant="soft" />
                ) : null}
                <Button variant="secondary" size="sm" onClick={() => openEdit(message)}>
                  <Pencil className="h-3.5 w-3.5" aria-hidden />
                  Edit
                </Button>
              </div>
            </div>

            <div className="mt-4 grid gap-3 rounded-lg border border-line bg-canvas p-3 sm:grid-cols-3">
              <div>
                <p className="text-[10px] uppercase tracking-wide text-muted">Purpose</p>
                <p className="mt-0.5 text-[11px] leading-5 text-ink">{message.purpose}</p>
              </div>
              <div>
                <p className="text-[10px] uppercase tracking-wide text-muted">Channel</p>
                <p className="mt-0.5 text-[11px] leading-5 text-ink">{message.channel}</p>
              </div>
              <div>
                <p className="text-[10px] uppercase tracking-wide text-muted">Suggested timing</p>
                <p className="mt-0.5 text-[11px] leading-5 text-ink">{message.timing}</p>
              </div>
            </div>

            {message.tamilContent ? (
              <div className="mt-4 grid gap-4 lg:grid-cols-2">
                <div className="rounded-lg border border-line p-4">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <p className="text-[11px] font-semibold uppercase tracking-wide text-brand-700">
                      Tamil version · தமிழ்
                    </p>
                    <CopyButton
                      label="Copy Tamil"
                      text={`${message.tamilSubject ?? message.subject}\n\n${message.tamilContent}`}
                      variant="soft"
                    />
                  </div>
                  <h3 className="mt-3 text-[13px] font-semibold text-ink">
                    {message.tamilSubject ?? message.subject}
                  </h3>
                  <div className="mt-2 space-y-3 text-[13px] leading-7 text-ink">
                    {message.tamilContent.split('\n\n').map((paragraph) => (
                      <p key={paragraph}>{paragraph}</p>
                    ))}
                  </div>
                </div>
                <div className="rounded-lg border border-line p-4">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <p className="text-[11px] font-semibold uppercase tracking-wide text-muted">
                      English meaning
                    </p>
                    <CopyButton
                      label="Copy English"
                      text={`${message.subject}\n\n${message.englishTranslation ?? ''}`}
                      variant="soft"
                    />
                  </div>
                  <div className="mt-3 space-y-3 text-[12px] leading-6 text-muted">
                    {(message.englishTranslation ?? '').split('\n\n').map((paragraph) => (
                      <p key={paragraph}>{paragraph}</p>
                    ))}
                  </div>
                </div>
              </div>
            ) : (
              <>
                <div className="mt-4 space-y-3 text-[13px] leading-6 text-ink">
                  {message.content.split('\n\n').map((paragraph) => (
                    <p key={paragraph}>{paragraph}</p>
                  ))}
                </div>
                <div className="mt-4 flex flex-wrap items-center justify-between gap-2 border-t border-line pt-3">
                  <p className="text-[11px] leading-5 text-muted">
                    <span className="font-medium text-ink">Expected action:</span>{' '}
                    {message.expectedAction}
                  </p>
                  <CopyButton label="Copy message" text={MESSAGE_TEXT(message)} variant="soft" />
                </div>
              </>
            )}

            {message.tamilContent ? (
              <div className="mt-3 border-t border-line pt-3">
                <p className="text-[11px] leading-5 text-muted">
                  <span className="font-medium text-ink">Expected action:</span>{' '}
                  {message.expectedAction}
                </p>
              </div>
            ) : null}
          </Card>
        ))}
      </div>

      <Card className="mt-6">
        <CardHeader
          title="Message discipline"
          description="Every message keeps the same boundaries: forecasts inform decisions, people remain accountable, and only approved orders or purchase orders are commitments."
          icon={MessageSquare}
        />
      </Card>

      <Modal
        open={Boolean(editing)}
        onClose={() => setEditingId(null)}
        title="Edit message"
        description="Changes are saved in this browser only."
        size="lg"
        footer={
          <>
            <Button variant="secondary" onClick={() => setEditingId(null)}>
              Cancel
            </Button>
            <Button variant="primary" onClick={saveEdit}>
              Save message
            </Button>
          </>
        }
      >
        {editing ? (
          <div className="space-y-3">
            <Field label="Subject" htmlFor="edit-subject" error={errors.subject} required>
              <Input
                id="edit-subject"
                value={draft.subject}
                onChange={(event) => setDraft((current) => ({ ...current, subject: event.target.value }))}
              />
            </Field>
            <Field
              label={editing.tamilContent ? 'Tamil content' : 'Message content'}
              htmlFor="edit-content"
              error={errors.content}
              required
              hint="Separate paragraphs with a blank line."
            >
              <Textarea
                id="edit-content"
                rows={8}
                value={draft.content}
                onChange={(event) => setDraft((current) => ({ ...current, content: event.target.value }))}
              />
            </Field>
            {editing.tamilContent ? (
              <>
                <Field
                  label="Tamil subject"
                  htmlFor="edit-tamil-subject"
                  hint="The Tamil subject is stored with the message."
                >
                  <Input
                    id="edit-tamil-subject"
                    value={editing.tamilSubject ?? editing.subject}
                    readOnly
                    className="bg-slate-50"
                  />
                </Field>
                <Field
                  label="English meaning"
                  htmlFor="edit-english"
                  hint="Displayed alongside the Tamil version so supervisors can explain it."
                >
                  <Textarea
                    id="edit-english"
                    rows={6}
                    value={draft.englishTranslation}
                    onChange={(event) =>
                      setDraft((current) => ({ ...current, englishTranslation: event.target.value }))
                    }
                  />
                </Field>
              </>
            ) : null}
            <div className="rounded-lg border border-brand-100 bg-brand-50 p-3 text-[10px] leading-4 text-brand-700">
              Keep audience boundaries explicit: forecasts are planning estimates, not confirmed
              orders, purchase commitments or promises about roles.
            </div>
          </div>
        ) : null}
      </Modal>
    </div>
  );
}
