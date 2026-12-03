import {
  createContext,
  useCallback,
  useContext,
  useMemo,
  useRef,
  type ReactNode,
} from 'react';
import type {
  ActivityStatus,
  AppData,
  Attitude,
  CheckpointName,
  CommunicationActivity,
  CommunicationMessage,
  Feedback,
  FeedbackCategory,
  FeedbackStatus,
  Intervention,
  InterventionStatus,
  SentimentEntry,
  Stakeholder,
} from '../types';
import { STAKEHOLDERS } from '../data/stakeholders';
import { CALENDAR_ACTIVITIES } from '../data/calendar';
import { MESSAGES } from '../data/messages';
import { SAMPLE_FEEDBACK } from '../data/feedback';
import { INITIAL_INTERVENTIONS, INITIAL_SENTIMENT_ENTRIES } from '../data/initialTracking';
import { useLocalStorage, type StorageStatus } from '../hooks/useLocalStorage';
import {
  ATTITUDE_ORDER,
  summariseStakeholder,
} from '../utils/sentiment';
import {
  CHECKPOINTS,
  buildIntervention,
  checkpointWeek,
  evaluateTriggers,
  interventionId,
} from '../utils/interventions';
import { categoryOwner } from '../utils/selectors';
import { todayISO } from '../utils/export';

export const STORAGE_KEY = 'forecast-adoption-hub:data:v1';
const DATA_VERSION = 1;

const clone = <T,>(value: T): T => JSON.parse(JSON.stringify(value)) as T;

export const createInitialData = (): AppData => ({
  version: DATA_VERSION,
  stakeholders: clone(STAKEHOLDERS),
  sentimentEntries: clone(INITIAL_SENTIMENT_ENTRIES),
  interventions: clone(INITIAL_INTERVENTIONS),
  activities: clone(CALENDAR_ACTIVITIES),
  messages: clone(MESSAGES),
  feedback: clone(SAMPLE_FEEDBACK),
});

const isRecord = (value: unknown): value is Record<string, unknown> =>
  typeof value === 'object' && value !== null;

const isAttitude = (value: unknown): value is Attitude =>
  typeof value === 'string' && ATTITUDE_ORDER.includes(value as Attitude);

const isFeedbackCategory = (value: unknown): value is FeedbackCategory =>
  ['Technical', 'Operational', 'Communication', 'Trust', 'Workforce', 'Supplier'].includes(
    String(value),
  );

const isFeedbackStatus = (value: unknown): value is FeedbackStatus =>
  ['Open', 'In Progress', 'Resolved'].includes(String(value));

const isInterventionStatus = (value: unknown): value is InterventionStatus =>
  ['Open', 'In Progress', 'Completed'].includes(String(value));

const clampUnit = (value: unknown, fallback: number): number => {
  const number = Number(value);
  if (!Number.isFinite(number)) return fallback;
  return Math.min(5, Math.max(1, Math.round(number)));
};

const text = (value: unknown, fallback: string): string =>
  typeof value === 'string' && value.trim().length > 0 ? value : fallback;

/**
 * Accepts persisted data only when the overall shape is intact, then reconciles
 * records against the canonical stakeholder and calendar definitions. Unknown or
 * corrupt records are dropped instead of crashing the application.
 */
export const normaliseAppData = (raw: unknown): AppData | null => {
  if (!isRecord(raw)) return null;
  const arrays = ['stakeholders', 'sentimentEntries', 'interventions', 'activities', 'messages', 'feedback'];
  if (!arrays.every((key) => Array.isArray(raw[key]))) return null;

  const base = createInitialData();
  const storedStakeholders = raw.stakeholders as unknown[];

  const stakeholders: Stakeholder[] = base.stakeholders.map((definition) => {
    const stored = storedStakeholders.find(
      (item): item is Partial<Stakeholder> => isRecord(item) && item.id === definition.id,
    );
    if (!stored) return definition;
    return {
      ...definition,
      influence: clampUnit(stored.influence, definition.influence),
      interest: clampUnit(stored.interest, definition.interest),
      currentAttitude: isAttitude(stored.currentAttitude)
        ? stored.currentAttitude
        : definition.currentAttitude,
      desiredAttitude: isAttitude(stored.desiredAttitude)
        ? stored.desiredAttitude
        : definition.desiredAttitude,
      priority:
        stored.priority === 'High' || stored.priority === 'Medium' || stored.priority === 'Low'
          ? stored.priority
          : definition.priority,
      engagementObjective: text(stored.engagementObjective, definition.engagementObjective),
      keyMessage: text(stored.keyMessage, definition.keyMessage),
      owner: text(stored.owner, definition.owner),
      frequency: text(stored.frequency, definition.frequency),
    };
  });

  const stakeholderIds = new Set(stakeholders.map((s) => s.id));
  const checkpointNames = CHECKPOINTS.map((c) => c.checkpoint);

  const entriesById = new Map<string, SentimentEntry>();
  (raw.sentimentEntries as unknown[]).forEach((item) => {
    if (!isRecord(item)) return;
    const stakeholderId = String(item.stakeholderId ?? '');
    const checkpoint = String(item.checkpoint ?? '') as CheckpointName;
    const score = Number(item.score);
    if (!stakeholderIds.has(stakeholderId)) return;
    if (!checkpointNames.includes(checkpoint)) return;
    if (!Number.isFinite(score) || score < 1 || score > 5) return;
    const entry: SentimentEntry = {
      id: text(item.id, `se-${stakeholderId}-${checkpoint}`),
      stakeholderId,
      checkpoint,
      week: checkpointWeek(checkpoint),
      score: Math.round(score),
      notes: typeof item.notes === 'string' ? item.notes : '',
      reasons: typeof item.reasons === 'string' ? item.reasons : undefined,
      recordedDate:
        typeof item.recordedDate === 'string' && item.recordedDate.length >= 10
          ? item.recordedDate
          : todayISO(),
    };
    entriesById.set(`${stakeholderId}:${checkpoint}`, entry);
  });

  const interventions: Intervention[] = (raw.interventions as unknown[])
    .filter(isRecord)
    .flatMap((item) => {
      const stakeholderId = String(item.stakeholderId ?? '');
      if (!stakeholderIds.has(stakeholderId)) return [];
      if (!isInterventionStatus(item.status)) return [];
      const stakeholder = stakeholders.find((s) => s.id === stakeholderId);
      const trigger = String(item.triggerType ?? 'decline');
      return [
        {
          id: text(item.id, `int-${stakeholderId}-${Date.now()}`),
          stakeholderId,
          triggerType: ['decline', 'critical-resistance', 'significant-decline', 'target-achieved'].includes(
            trigger,
          )
            ? (trigger as Intervention['triggerType'])
            : 'decline',
          triggerLabel: text(item.triggerLabel, 'Intervention'),
          description: text(item.description, 'Recorded intervention trigger.'),
          severity:
            item.severity === 'Critical' ||
            item.severity === 'High' ||
            item.severity === 'Medium' ||
            item.severity === 'Low'
              ? item.severity
              : 'Medium',
          recommendedAction: text(
            item.recommendedAction,
            'Review stakeholder engagement approach',
          ),
          owner: text(item.owner, stakeholder?.owner ?? 'Change Manager'),
          status: item.status,
          createdAt: text(item.createdAt, todayISO()),
          dueDate: text(item.dueDate, todayISO()),
          completedAt: typeof item.completedAt === 'string' ? item.completedAt : undefined,
          checkpoint:
            typeof item.checkpoint === 'string' &&
            checkpointNames.includes(item.checkpoint as CheckpointName)
              ? (item.checkpoint as CheckpointName)
              : undefined,
          requiresExplanation: Boolean(item.requiresExplanation),
        },
      ];
    });

  const storedActivities = raw.activities as unknown[];
  const activities: CommunicationActivity[] = base.activities.map((definition) => {
    const stored = storedActivities.find(
      (item): item is Partial<CommunicationActivity> =>
        isRecord(item) && item.id === definition.id,
    );
    const status = stored?.status;
    const validStatus: ActivityStatus[] = ['Planned', 'In Progress', 'Completed', 'Delayed'];
    return {
      ...definition,
      status:
        typeof status === 'string' && validStatus.includes(status as ActivityStatus)
          ? (status as ActivityStatus)
          : definition.status,
      owner: text(stored?.owner, definition.owner),
    };
  });

  const storedMessages = raw.messages as unknown[];
  const messages: CommunicationMessage[] = base.messages.map((definition) => {
    const stored = storedMessages.find(
      (item): item is Partial<CommunicationMessage> => isRecord(item) && item.id === definition.id,
    );
    return {
      ...definition,
      subject: text(stored?.subject, definition.subject),
      content: text(stored?.content, definition.content),
      // Bilingual fields exist only on the message that is genuinely bilingual;
      // never copy English content into the Tamil field during normalisation.
      tamilContent: definition.tamilContent
        ? text(stored?.tamilContent, definition.tamilContent)
        : undefined,
      englishTranslation: definition.englishTranslation
        ? text(stored?.englishTranslation, definition.englishTranslation)
        : undefined,
    };
  });

  const feedback: Feedback[] = (raw.feedback as unknown[])
    .filter(isRecord)
    .flatMap((item) => {
      const stakeholderId = String(item.stakeholderId ?? '');
      if (!stakeholderIds.has(stakeholderId)) return [];
      if (!isFeedbackCategory(item.category) || !isFeedbackStatus(item.status)) return [];
      return [
        {
          id: text(item.id, `fb-${Date.now()}`),
          stakeholderId,
          category: item.category,
          description: text(item.description, 'Feedback record'),
          impact: text(item.impact, ''),
          requiredAction: text(item.requiredAction, ''),
          owner: text(item.owner, categoryOwner[item.category]),
          status: item.status,
          createdAt: text(item.createdAt, todayISO()),
          updatedAt: text(item.updatedAt, todayISO()),
          isDemo: Boolean(item.isDemo),
        },
      ];
    });

  return {
    version: DATA_VERSION,
    stakeholders,
    sentimentEntries: [...entriesById.values()],
    interventions,
    activities,
    messages,
    feedback,
  };
};

export interface AssessmentInput {
  stakeholderId: string;
  checkpoint: CheckpointName;
  score: number;
  notes: string;
  reasons: string;
  recordedDate?: string;
}

interface EngagementContextValue {
  data: AppData;
  storageAvailable: boolean;
  storageStatus: StorageStatus;
  addAssessment: (input: AssessmentInput) => {
    entry: SentimentEntry | null;
    createdInterventions: Intervention[];
  };
  updateAssessment: (
    stakeholderId: string,
    patch: { score?: number; notes?: string; reasons?: string },
  ) => Intervention[];
  updateIntervention: (id: string, patch: { status?: InterventionStatus; owner?: string }) => void;
  updateActivityStatus: (id: string, status: ActivityStatus) => void;
  updateMessage: (
    id: string,
    patch: {
      subject?: string;
      content?: string;
      tamilContent?: string;
      englishTranslation?: string;
    },
  ) => void;
  updateStakeholder: (id: string, patch: Partial<Stakeholder>) => void;
  addFeedback: (input: {
    stakeholderId: string;
    category: FeedbackCategory;
    description: string;
    impact: string;
    requiredAction: string;
  }) => Feedback;
  updateFeedbackStatus: (id: string, status: FeedbackStatus) => void;
  resetData: () => void;
}

const EngagementContext = createContext<EngagementContextValue | null>(null);

const buildNewInterventions = (
  stakeholders: Stakeholder[],
  entries: SentimentEntry[],
  existing: Intervention[],
  stakeholderId: string,
): Intervention[] => {
  const stakeholder = stakeholders.find((s) => s.id === stakeholderId);
  if (!stakeholder) return [];
  const summary = summariseStakeholder(stakeholder, entries);
  if (!summary.latest) return [];
  return evaluateTriggers(summary)
    .filter(
      (trigger) =>
        !existing.some(
          (item) =>
            item.id === interventionId(stakeholderId, summary.latest!.checkpoint, trigger.trigger),
        ),
    )
    .map((trigger) => buildIntervention(stakeholder, summary.latest!, trigger));
};

export function EngagementProvider({ children }: { children: ReactNode }) {
  const {
    value,
    setValue,
    status,
    storageAvailable,
    resetValue,
  } = useLocalStorage<AppData>(STORAGE_KEY, createInitialData(), normaliseAppData);

  const dataRef = useRef(value);
  dataRef.current = value;

  const commit = useCallback(
    (next: AppData) => {
      dataRef.current = next;
      setValue(next);
    },
    [setValue],
  );

  const addAssessment = useCallback(
    (input: AssessmentInput) => {
      const current = dataRef.current;
      const stakeholder = current.stakeholders.find((s) => s.id === input.stakeholderId);
      if (!stakeholder) return { entry: null, createdInterventions: [] };
      const existing = current.sentimentEntries.find(
        (item) =>
          item.stakeholderId === input.stakeholderId && item.checkpoint === input.checkpoint,
      );
      const entry: SentimentEntry = {
        id:
          existing?.id ??
          `se-${input.stakeholderId}-${input.checkpoint.replace(/\s+/g, '').toLowerCase()}`,
        stakeholderId: input.stakeholderId,
        checkpoint: input.checkpoint,
        week: checkpointWeek(input.checkpoint),
        score: Math.min(5, Math.max(1, Math.round(input.score))),
        notes: input.notes.trim(),
        reasons: input.reasons.trim() || undefined,
        recordedDate: input.recordedDate ?? existing?.recordedDate ?? todayISO(),
      };
      const entries = existing
        ? current.sentimentEntries.map((item) => (item.id === existing.id ? entry : item))
        : [...current.sentimentEntries, entry];
      const created = buildNewInterventions(
        current.stakeholders,
        entries,
        current.interventions,
        input.stakeholderId,
      );
      commit({
        ...current,
        sentimentEntries: entries,
        interventions: [...current.interventions, ...created],
      });
      return { entry, createdInterventions: created };
    },
    [commit],
  );

  const updateAssessment = useCallback(
    (stakeholderId: string, patch: { score?: number; notes?: string; reasons?: string }) => {
      const current = dataRef.current;
      const history = current.sentimentEntries
        .filter((item) => item.stakeholderId === stakeholderId)
        .sort((a, b) => a.week - b.week);
      const latest = history[history.length - 1];
      if (!latest) return [];
      const updated: SentimentEntry = {
        ...latest,
        score:
          patch.score === undefined
            ? latest.score
            : Math.min(5, Math.max(1, Math.round(patch.score))),
        notes: patch.notes === undefined ? latest.notes : patch.notes.trim(),
        reasons: patch.reasons === undefined ? latest.reasons : patch.reasons.trim() || undefined,
      };
      const entries = current.sentimentEntries.map((item) =>
        item.id === latest.id ? updated : item,
      );
      const created = buildNewInterventions(
        current.stakeholders,
        entries,
        current.interventions,
        stakeholderId,
      );
      commit({
        ...current,
        sentimentEntries: entries,
        interventions: [...current.interventions, ...created],
      });
      return created;
    },
    [commit],
  );

  const updateIntervention = useCallback(
    (id: string, patch: { status?: InterventionStatus; owner?: string }) => {
      const current = dataRef.current;
      commit({
        ...current,
        interventions: current.interventions.map((item) =>
          item.id === id
            ? {
                ...item,
                ...patch,
                completedAt:
                  patch.status === 'Completed'
                    ? item.completedAt ?? todayISO()
                    : patch.status
                      ? undefined
                      : item.completedAt,
              }
            : item,
        ),
      });
    },
    [commit],
  );

  const updateActivityStatus = useCallback(
    (id: string, status: ActivityStatus) => {
      const current = dataRef.current;
      commit({
        ...current,
        activities: current.activities.map((item) =>
          item.id === id ? { ...item, status } : item,
        ),
      });
    },
    [commit],
  );

  const updateMessage = useCallback(
    (
      id: string,
      patch: {
        subject?: string;
        content?: string;
        tamilContent?: string;
        englishTranslation?: string;
      },
    ) => {
      const current = dataRef.current;
      commit({
        ...current,
        messages: current.messages.map((item) =>
          item.id === id ? { ...item, ...patch } : item,
        ),
      });
    },
    [commit],
  );

  const updateStakeholder = useCallback(
    (id: string, patch: Partial<Stakeholder>) => {
      const current = dataRef.current;
      commit({
        ...current,
        stakeholders: current.stakeholders.map((item) =>
          item.id === id ? { ...item, ...patch } : item,
        ),
      });
    },
    [commit],
  );

  const addFeedback = useCallback(
    (input: {
      stakeholderId: string;
      category: FeedbackCategory;
      description: string;
      impact: string;
      requiredAction: string;
    }) => {
      const current = dataRef.current;
      const record: Feedback = {
        id: `fb-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
        stakeholderId: input.stakeholderId,
        category: input.category,
        description: input.description.trim(),
        impact: input.impact.trim(),
        requiredAction: input.requiredAction.trim(),
        owner: categoryOwner[input.category],
        status: 'Open',
        createdAt: todayISO(),
        updatedAt: todayISO(),
      };
      commit({ ...current, feedback: [record, ...current.feedback] });
      return record;
    },
    [commit],
  );

  const updateFeedbackStatus = useCallback(
    (id: string, status: FeedbackStatus) => {
      const current = dataRef.current;
      commit({
        ...current,
        feedback: current.feedback.map((item) =>
          item.id === id ? { ...item, status, updatedAt: todayISO() } : item,
        ),
      });
    },
    [commit],
  );

  const resetData = useCallback(() => {
    resetValue(createInitialData());
  }, [resetValue]);

  const contextValue = useMemo<EngagementContextValue>(
    () => ({
      data: value,
      storageAvailable,
      storageStatus: status,
      addAssessment,
      updateAssessment,
      updateIntervention,
      updateActivityStatus,
      updateMessage,
      updateStakeholder,
      addFeedback,
      updateFeedbackStatus,
      resetData,
    }),
    [
      value,
      storageAvailable,
      status,
      addAssessment,
      updateAssessment,
      updateIntervention,
      updateActivityStatus,
      updateMessage,
      updateStakeholder,
      addFeedback,
      updateFeedbackStatus,
      resetData,
    ],
  );

  return (
    <EngagementContext.Provider value={contextValue}>{children}</EngagementContext.Provider>
  );
}

export function useEngagement(): EngagementContextValue {
  const context = useContext(EngagementContext);
  if (!context) throw new Error('useEngagement must be used within an EngagementProvider');
  return context;
}
