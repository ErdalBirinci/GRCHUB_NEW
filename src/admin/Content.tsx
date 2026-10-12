import React from "react";
import {
  BookOpen,
  Check,
  ChevronDown,
  Dices,
  FileQuestion,
  FlaskConical,
  Pencil,
  RotateCcw,
  Save,
  Search,
  Timer,
} from "lucide-react";
import { LESSONS, LEVELS_ALL, getLessonsByLevel, getLevel } from "../data/curriculum";
import { PROGRAM_WEEKS } from "../types";
import type { Quiz, QuizQuestion } from "../types";
import { QUIZZES, QUIZ_QUESTIONS } from "../data/quizBank";
import { LABS } from "../data/labs";
import { GAMES } from "../data/games";
import { useStore } from "../store/StoreContext";
import {
  BadgeMedallion,
  Button,
  Card,
  Field,
  Pill,
  ProgressBar,
  StatCard,
  inputCls,
  textareaCls,
} from "../components/ui";
import { BADGES, RARITY_GRADIENT } from "../data/badges";
import { cx } from "../lib/cn";
import {
  type OverrideKind,
  getContentVersion,
  getOverrides,
  isItemEdited,
  resetAllOverrides,
  resetOverride,
  setOverride,
  subscribeContentOverrides,
} from "../data/contentOverrides";

/* ============================================================
   Field specs + draft helpers for the scalar editors
   ============================================================ */

interface FieldSpec {
  key: string;
  label: string;
  type: "text" | "textarea" | "number" | "checkbox";
  required?: boolean;
  min?: number;
  max?: number;
  step?: number;
  hint?: string;
}

const LESSON_FIELDS: FieldSpec[] = [
  { key: "title", label: "Title", type: "text", required: true },
  { key: "summary", label: "Summary", type: "textarea", required: true },
  { key: "xp", label: "XP reward", type: "number", min: 0, step: 5 },
  { key: "durationMin", label: "Duration (minutes)", type: "number", min: 1, step: 1 },
  {
    key: "published",
    label: "Published",
    type: "checkbox",
    hint: "Unpublished lessons are hidden from learners.",
  },
];

const LAB_FIELDS: FieldSpec[] = [
  { key: "title", label: "Title", type: "text", required: true },
  { key: "summary", label: "Summary", type: "textarea" },
  { key: "deliverable", label: "Deliverable", type: "textarea" },
  { key: "xp", label: "XP reward", type: "number", min: 0, step: 5 },
  { key: "durationMin", label: "Duration (minutes)", type: "number", min: 1, step: 1 },
  { key: "industry", label: "Industry chip", type: "text" },
  { key: "orgSize", label: "Org size chip", type: "text" },
  { key: "stakes", label: "Stakes chip", type: "text" },
  { key: "scenario", label: "Scenario", type: "textarea" },
];

type Draft = Record<string, string | boolean>;

const toDraft = (item: object, fields: FieldSpec[]): Draft => {
  const rec = item as Record<string, unknown>;
  const d: Draft = {};
  for (const f of fields) {
    const v = rec[f.key];
    if (f.type === "checkbox") d[f.key] = Boolean(v);
    else d[f.key] = v === undefined || v === null ? "" : String(v);
  }
  return d;
};

const parseNumber = (f: FieldSpec, s: string): number | null => {
  const n = Number(s);
  if (s.trim() === "" || !Number.isFinite(n)) return null;
  const v = f.step === 1 ? Math.round(n) : n;
  if (f.min !== undefined && v < f.min) return null;
  if (f.max !== undefined && v > f.max) return null;
  return v;
};

const fieldDirty = (f: FieldSpec, raw: string | boolean, item: object): boolean => {
  const rec = item as Record<string, unknown>;
  if (f.type === "checkbox") return Boolean(raw) === Boolean(rec[f.key]);
  if (f.type === "number") {
    const n = parseNumber(f, String(raw ?? ""));
    const live = typeof rec[f.key] === "number" ? rec[f.key] : Number.NaN;
    return n === null || n !== live;
  }
  return String(raw ?? "") !== (rec[f.key] === undefined || rec[f.key] === null ? "" : String(rec[f.key]));
};

interface BuiltPatch {
  patch: Record<string, unknown>;
  errors: string[];
}

const buildPatch = (fields: FieldSpec[], draft: Draft, item: object): BuiltPatch => {
  const rec = item as Record<string, unknown>;
  const patch: Record<string, unknown> = {};
  const errors: string[] = [];
  for (const f of fields) {
    const raw = draft[f.key] ?? "";
    if (f.type === "checkbox") {
      const b = Boolean(raw);
      if (b !== Boolean(rec[f.key])) patch[f.key] = b;
    } else if (f.type === "number") {
      const n = parseNumber(f, String(raw));
      if (n === null) {
        errors.push(`${f.label} must be a number${f.min !== undefined ? ` of at least ${f.min}` : ""}.`);
        continue;
      }
      if (n !== (typeof rec[f.key] === "number" ? rec[f.key] : Number.NaN)) patch[f.key] = n;
    } else {
      const s = String(raw);
      if (f.required && !s.trim()) {
        errors.push(`${f.label} cannot be empty.`);
        continue;
      }
      const live = rec[f.key] === undefined || rec[f.key] === null ? "" : String(rec[f.key]);
      if (s !== live) patch[f.key] = s;
    }
  }
  return { patch, errors };
};

/* ============================================================
   Scalar item editor (lessons & labs)
   ============================================================ */

const ScalarItemEditor: React.FC<{
  kind: "lessons" | "labs";
  item: object;
  fields: FieldSpec[];
  icon: React.ReactNode;
  meta?: React.ReactNode;
  onDirty?: (dirty: boolean) => void;
}> = ({ kind, item, fields, icon, meta, onDirty }) => {
  const rec = item as Record<string, unknown>;
  const id = String(rec.id);
  const edited = isItemEdited(kind, id);

  const [draft, setDraft] = React.useState<Draft>(() => toDraft(item, fields));
  const [errors, setErrors] = React.useState<string[]>([]);
  const [savedAt, setSavedAt] = React.useState(0);

  const dirty = fields.some((f) => fieldDirty(f, draft[f.key] ?? "", item));

  const onDirtyRef = React.useRef(onDirty);
  onDirtyRef.current = onDirty;
  React.useEffect(() => {
    onDirtyRef.current?.(dirty);
  }, [dirty]);

  React.useEffect(() => {
    if (!savedAt) return;
    const t = setTimeout(() => setSavedAt(0), 2600);
    return () => clearTimeout(t);
  }, [savedAt]);

  const set = (key: string, value: string | boolean) =>
    setDraft((d) => ({ ...d, [key]: value }));

  const save = () => {
    const { patch, errors: errs } = buildPatch(fields, draft, item);
    if (errs.length) {
      setErrors(errs);
      return;
    }
    setErrors([]);
    if (Object.keys(patch).length > 0) {
      setOverride(kind, id, patch as never);
    }
    setSavedAt(Date.now());
  };

  const cancel = () => {
    setDraft(toDraft(item, fields));
    setErrors([]);
  };

  const restore = () => {
    if (dirty && !window.confirm("Discard unsaved changes and restore the original content?")) return;
    resetOverride(kind, id);
    setDraft(toDraft(item, fields)); // item was patched back in place
    setErrors([]);
  };

  return (
    <div className="flex flex-col h-full">
      {/* header */}
      <div className="flex items-center gap-2.5 pb-3 border-b border-line">
        {icon}
        <div className="min-w-0 flex-1">
          <p className="text-[15px] font-bold truncate">{String(rec.title)}</p>
          <p className="text-[12px] text-ink-mute">
            <span className="font-mono">{id}</span>
            {meta ? <> · {meta}</> : null}
          </p>
        </div>
        {edited && <Pill tone="flame">Edited</Pill>}
      </div>

      {/* fields */}
      <div className="flex-1 overflow-y-auto py-4 space-y-4 max-h-[min(62vh,640px)]">
        {fields.map((f) => {
          const raw = draft[f.key] ?? "";
          const changed = fieldDirty(f, raw, item);
          if (f.type === "checkbox") {
            return (
              <label key={f.key} className="flex items-start gap-2.5 cursor-pointer select-none">
                <input
                  type="checkbox"
                  checked={Boolean(raw)}
                  onChange={(e) => set(f.key, e.target.checked)}
                  className="mt-0.5 size-4 rounded accent-[#ff7a18]"
                />
                <span>
                  <span className="block text-[13px] font-semibold text-ink-soft">
                    {f.label}
                    {changed && <span className="text-flame-500 ml-1">•</span>}
                  </span>
                  {f.hint && <span className="block text-[12px] text-ink-mute">{f.hint}</span>}
                </span>
              </label>
            );
          }
          return (
            <Field key={f.key} label={f.label}>
              <span className="relative block">
                {f.type === "textarea" ? (
                  <textarea
                    className={textareaCls}
                    rows={f.key === "scenario" ? 5 : 3}
                    value={String(raw)}
                    onChange={(e) => set(f.key, e.target.value)}
                  />
                ) : (
                  <input
                    className={cx(inputCls, "h-11 pr-7")}
                    type={f.type === "number" ? "number" : "text"}
                    min={f.min}
                    max={f.max}
                    step={f.step}
                    value={String(raw)}
                    onChange={(e) => set(f.key, e.target.value)}
                  />
                )}
                {changed && (
                  <span className="absolute right-2.5 top-2 text-flame-500 text-[14px] leading-none" title="Changed">
                    •
                  </span>
                )}
              </span>
            </Field>
          );
        })}

        {errors.length > 0 && (
          <div className="rounded-xl bg-rose-100/70 border border-rose-200 px-3.5 py-2.5">
            {errors.map((e) => (
              <p key={e} className="text-[12.5px] font-semibold text-rose-600">
                {e}
              </p>
            ))}
          </div>
        )}
      </div>

      {/* footer */}
      <div className="flex items-center gap-2.5 pt-3 border-t border-line">
        {dirty ? (
          <Pill tone="gold">Unsaved changes</Pill>
        ) : savedAt ? (
          <Pill tone="mint">
            <Check size={13} /> Saved
          </Pill>
        ) : edited ? (
          <Button variant="secondary" size="sm" onClick={restore}>
            <RotateCcw size={14} /> Restore original
          </Button>
        ) : (
          <span className="text-[12.5px] text-ink-mute">No local edits</span>
        )}

        <div className="ml-auto flex items-center gap-2">
          {edited && dirty && (
            <Button variant="secondary" size="sm" onClick={restore}>
              <RotateCcw size={14} /> Restore original
            </Button>
          )}
          {dirty && (
            <>
              <Button variant="ghost" size="sm" onClick={cancel}>
                Cancel
              </Button>
              <Button variant="primary" size="sm" onClick={save}>
                <Save size={14} /> Save
              </Button>
            </>
          )}
        </div>
      </div>
    </div>
  );
};

/* ============================================================
   Quiz editor (quiz scalars + per-question editing)
   ============================================================ */

interface QDraft {
  prompt: string;
  options: string[];
  answerIndex: number;
  explain: string;
}

const liveQDraft = (q: QuizQuestion): QDraft => ({
  prompt: q.prompt,
  options: [...q.options],
  answerIndex: q.answerIndex,
  explain: q.explain,
});

const QuizEditor: React.FC<{ quiz: Quiz; onDirty?: (dirty: boolean) => void }> = ({
  quiz,
  onDirty,
}) => {
  const questions = React.useMemo(
    () =>
      quiz.questionIds
        .map((qid) => QUIZ_QUESTIONS.find((x) => x.id === qid))
        .filter((x): x is QuizQuestion => Boolean(x)),
    [quiz],
  );

  const [title, setTitle] = React.useState(quiz.title);
  const [subtitle, setSubtitle] = React.useState(quiz.subtitle);
  const [passPct, setPassPct] = React.useState(String(Math.round(quiz.passScore * 100)));
  const [qDrafts, setQDrafts] = React.useState<Record<string, QDraft>>(() =>
    Object.fromEntries(questions.map((q) => [q.id, liveQDraft(q)])),
  );
  const [openId, setOpenId] = React.useState<string | null>(null);
  const [errors, setErrors] = React.useState<string[]>([]);
  const [savedAt, setSavedAt] = React.useState(0);

  const edited = isItemEdited("quizzes", quiz.id);
  const questionsEdited = questions.filter((q) => isItemEdited("quizQuestions", q.id)).length;

  const passNum = Number(passPct);
  const pass01 = Number.isFinite(passNum) ? Math.round(passNum) / 100 : Number.NaN;
  const scalarsDirty =
    title !== quiz.title ||
    subtitle !== quiz.subtitle ||
    !Number.isFinite(pass01) ||
    pass01 !== quiz.passScore;

  const qDirty = (q: QDraft | undefined, live: QuizQuestion): boolean => {
    if (!q) return false;
    return (
      q.prompt !== live.prompt ||
      q.explain !== live.explain ||
      q.answerIndex !== live.answerIndex ||
      q.options.length !== live.options.length ||
      q.options.some((o, i) => o !== live.options[i])
    );
  };

  const anyDirty = scalarsDirty || questions.some((q) => qDirty(qDrafts[q.id], q));

  const onDirtyRef = React.useRef(onDirty);
  onDirtyRef.current = onDirty;
  React.useEffect(() => {
    onDirtyRef.current?.(anyDirty);
  }, [anyDirty]);

  React.useEffect(() => {
    if (!savedAt) return;
    const t = setTimeout(() => setSavedAt(0), 2600);
    return () => clearTimeout(t);
  }, [savedAt]);

  const setQField = (qid: string, patch: Partial<QDraft>) =>
    setQDrafts((prev) => ({ ...prev, [qid]: { ...prev[qid], ...patch } }));

  const resetDrafts = () => {
    setTitle(quiz.title);
    setSubtitle(quiz.subtitle);
    setPassPct(String(Math.round(quiz.passScore * 100)));
    setQDrafts(Object.fromEntries(questions.map((q) => [q.id, liveQDraft(q)])));
    setErrors([]);
  };

  const save = () => {
    const errs: string[] = [];
    if (!title.trim()) errs.push("Quiz title cannot be empty.");
    if (!Number.isFinite(passNum) || passNum < 1 || passNum > 100)
      errs.push("Pass score must be a number between 1 and 100.");
    for (const q of questions) {
      const d = qDrafts[q.id];
      if (!d) continue;
      if (!d.prompt.trim()) errs.push(`Question “${q.id}”: the prompt cannot be empty.`);
      if (d.options.some((o) => !o.trim()))
        errs.push(`Question “${q.id}”: every option needs text.`);
      if (d.answerIndex < 0 || d.answerIndex >= d.options.length)
        errs.push(`Question “${q.id}”: pick which option is correct.`);
    }
    if (errs.length) {
      setErrors(errs);
      return;
    }
    setErrors([]);

    if (scalarsDirty) {
      const patch: Partial<Quiz> = {};
      if (title.trim() !== quiz.title) patch.title = title.trim();
      if (subtitle !== quiz.subtitle) patch.subtitle = subtitle;
      if (pass01 !== quiz.passScore) patch.passScore = pass01;
      if (Object.keys(patch).length > 0) setOverride("quizzes", quiz.id, patch);
    }

    for (const q of questions) {
      const d = qDrafts[q.id];
      if (!d || !qDirty(d, q)) continue;
      const patch: Partial<QuizQuestion> = {};
      if (d.prompt.trim() !== q.prompt) patch.prompt = d.prompt.trim();
      if (d.explain !== q.explain) patch.explain = d.explain;
      if (d.answerIndex !== q.answerIndex) patch.answerIndex = d.answerIndex;
      if (d.options.length !== q.options.length || d.options.some((o, i) => o !== q.options[i]))
        patch.options = d.options.map((o) => o.trim());
      if (Object.keys(patch).length > 0) setOverride("quizQuestions", q.id, patch);
    }
    setSavedAt(Date.now());
  };

  const restoreQuestion = (q: QuizQuestion) => {
    resetOverride("quizQuestions", q.id);
    setQDrafts((prev) => ({ ...prev, [q.id]: liveQDraft(q) })); // q patched back in place
  };

  const revertQuestion = (q: QuizQuestion) => {
    setQDrafts((prev) => ({ ...prev, [q.id]: liveQDraft(q) }));
  };

  const restoreQuiz = () => {
    if (anyDirty && !window.confirm("Discard unsaved changes and restore the original quiz?")) return;
    resetOverride("quizzes", quiz.id);
    resetDrafts();
  };

  return (
    <div className="flex flex-col h-full">
      {/* header */}
      <div className="flex items-center gap-2.5 pb-3 border-b border-line">
        <FileQuestion size={16} className="text-sky-500 shrink-0" />
        <div className="min-w-0 flex-1">
          <p className="text-[15px] font-bold truncate">{quiz.title}</p>
          <p className="text-[12px] text-ink-mute">
            <span className="font-mono">{quiz.id}</span> · {questions.length} questions
            {questionsEdited > 0 ? ` · ${questionsEdited} question${questionsEdited > 1 ? "s" : ""} edited` : ""}
          </p>
        </div>
        {edited && <Pill tone="flame">Edited</Pill>}
      </div>

      {/* body */}
      <div className="flex-1 overflow-y-auto py-4 space-y-4 max-h-[min(62vh,640px)]">
        <div className="grid sm:grid-cols-2 gap-3">
          <Field label="Checkpoint title">
            <input className={cx(inputCls, "h-11")} value={title} onChange={(e) => setTitle(e.target.value)} />
          </Field>
          <Field label="Pass score (%)">
            <input
              className={cx(inputCls, "h-11")}
              type="number"
              min={1}
              max={100}
              step={1}
              value={passPct}
              onChange={(e) => setPassPct(e.target.value)}
            />
          </Field>
          <div className="sm:col-span-2">
            <Field label="Subtitle">
              <input className={cx(inputCls, "h-11")} value={subtitle} onChange={(e) => setSubtitle(e.target.value)} />
            </Field>
          </div>
        </div>

        <div className="flex items-center gap-2">
          <p className="text-[13px] font-bold text-ink-soft">Questions</p>
          <Pill tone="sky">{questions.length}</Pill>
          {questionsEdited > 0 && <Pill tone="flame">{questionsEdited} edited</Pill>}
        </div>

        <div className="space-y-2">
          {questions.map((q, i) => {
            const d = qDrafts[q.id];
            if (!d) return null;
            const open = openId === q.id;
            const qEdited = isItemEdited("quizQuestions", q.id);
            const dirtyQ = qDirty(d, q);
            return (
              <div
                key={q.id}
                className={cx("rounded-2xl border overflow-hidden", open ? "border-line bg-white" : "border-line/70 bg-navy-50/50")}
              >
                <button
                  onClick={() => setOpenId(open ? null : q.id)}
                  className="w-full flex items-center gap-3 px-3.5 py-2.5 text-left hover:bg-navy-50/70 transition"
                >
                  <span className="size-7 shrink-0 grid place-items-center rounded-full bg-navy-100 text-navy-700 text-[12px] font-bold">
                    {i + 1}
                  </span>
                  <span className="flex-1 min-w-0 text-[13.5px] font-semibold truncate">
                    {d.prompt || "Untitled question"}
                  </span>
                  {dirtyQ && <Pill tone="gold">unsaved</Pill>}
                  {qEdited && <Pill tone="flame">edited</Pill>}
                  <ChevronDown size={16} className={cx("text-ink-mute shrink-0 transition-transform", open && "rotate-180")} />
                </button>

                {open && (
                  <div className="px-3.5 pt-3 pb-3.5 border-t border-line space-y-3">
                    <div className="flex flex-wrap items-center gap-1.5">
                      <Pill tone="muted">{q.topic}</Pill>
                      <Pill tone={q.difficulty === "easy" ? "mint" : q.difficulty === "medium" ? "gold" : "flame"}>
                        {q.difficulty}
                      </Pill>
                      <span className="text-[11.5px] font-mono text-ink-mute">{q.id}</span>
                    </div>

                    <Field label="Question prompt">
                      <textarea
                        className={textareaCls}
                        rows={3}
                        value={d.prompt}
                        onChange={(e) => setQField(q.id, { prompt: e.target.value })}
                      />
                    </Field>

                    <div>
                      <p className="text-[13px] font-semibold text-ink-soft mb-1.5">
                        Options <span className="text-ink-mute font-normal">— select the radio button of the correct answer</span>
                      </p>
                      {d.options.map((opt, oi) => (
                        <div key={oi} className="flex items-center gap-2.5 mt-2">
                          <input
                            type="radio"
                            name={`grchub-correct-${q.id}`}
                            checked={d.answerIndex === oi}
                            onChange={() => setQField(q.id, { answerIndex: oi })}
                            className="size-4 shrink-0 accent-[#ff7a18]"
                            aria-label={`Mark option ${oi + 1} as correct`}
                          />
                          <input
                            className={cx(inputCls, "h-10 text-[14px]")}
                            value={opt}
                            placeholder={`Option ${oi + 1}`}
                            onChange={(e) =>
                              setQField(q.id, {
                                options: d.options.map((x, xi) => (xi === oi ? e.target.value : x)),
                              })
                            }
                          />
                        </div>
                      ))}
                    </div>

                    <Field label="Explanation shown after answering">
                      <textarea
                        className={textareaCls}
                        rows={2}
                        value={d.explain}
                        onChange={(e) => setQField(q.id, { explain: e.target.value })}
                      />
                    </Field>

                    <div className="flex items-center gap-2">
                      {qEdited && (
                        <Button variant="secondary" size="sm" onClick={() => restoreQuestion(q)}>
                          <RotateCcw size={13} /> Restore original
                        </Button>
                      )}
                      {dirtyQ && (
                        <Button variant="ghost" size="sm" onClick={() => revertQuestion(q)}>
                          Discard edits
                        </Button>
                      )}
                    </div>
                  </div>
                )}
              </div>
            );
          })}
        </div>

        {errors.length > 0 && (
          <div className="rounded-xl bg-rose-100/70 border border-rose-200 px-3.5 py-2.5">
            {errors.map((e) => (
              <p key={e} className="text-[12.5px] font-semibold text-rose-600">
                {e}
              </p>
            ))}
          </div>
        )}
      </div>

      {/* footer */}
      <div className="flex items-center gap-2.5 pt-3 border-t border-line">
        {anyDirty ? (
          <Pill tone="gold">Unsaved changes</Pill>
        ) : savedAt ? (
          <Pill tone="mint">
            <Check size={13} /> Saved
          </Pill>
        ) : edited || questionsEdited > 0 ? (
          <Button variant="secondary" size="sm" onClick={restoreQuiz}>
            <RotateCcw size={14} /> Restore original
          </Button>
        ) : (
          <span className="text-[12.5px] text-ink-mute">No local edits</span>
        )}

        <div className="ml-auto flex items-center gap-2">
          {anyDirty && (
            <>
              <Button variant="ghost" size="sm" onClick={resetDrafts}>
                Cancel
              </Button>
              <Button variant="primary" size="sm" onClick={save}>
                <Save size={14} /> Save
              </Button>
            </>
          )}
        </div>
      </div>
    </div>
  );
};

/* ============================================================
   Admin — Content (mini-CMS)
   ============================================================ */

type TabKey = "lessons" | "quizzes" | "labs";

export const AdminContent: React.FC = () => {
  const { state } = useStore();
  const [openLevel, setOpenLevel] = React.useState<string>("l1");

  // re-render whenever overrides change (save / restore)
  const version = React.useSyncExternalStore(subscribeContentOverrides, getContentVersion);

  const [tab, setTab] = React.useState<TabKey>("lessons");
  const [query, setQuery] = React.useState("");
  const [editedOnly, setEditedOnly] = React.useState(false);
  const [selectedId, setSelectedId] = React.useState<string | null>(null);
  const [editorDirty, setEditorDirty] = React.useState(false);
  const [confirmResetAll, setConfirmResetAll] = React.useState(false);

  const learners = state.users.filter((u) => u.role === "learner");
  const completionByLesson = (id: string) =>
    learners.length
      ? Math.round((learners.filter((u) => u.progress.completedLessons.includes(id)).length / learners.length) * 100)
      : 0;

  const diff = (lvlId: string) => {
    const qs = QUIZ_QUESTIONS.filter((q) => q.levelId === lvlId);
    return {
      easy: qs.filter((q) => q.difficulty === "easy").length,
      medium: qs.filter((q) => q.difficulty === "medium").length,
      hard: qs.filter((q) => q.difficulty === "hard").length,
    };
  };

  const levelLabel = (levelId: string) => getLevel(levelId)?.title ?? levelId;
  const matches = (title: string, id: string, levelId: string) => {
    const q = query.trim().toLowerCase();
    if (!q) return true;
    return (
      title.toLowerCase().includes(q) ||
      id.toLowerCase().includes(q) ||
      levelLabel(levelId).toLowerCase().includes(q)
    );
  };

  const quizEdited = (q: Quiz) =>
    isItemEdited("quizzes", q.id) || q.questionIds.some((qid) => isItemEdited("quizQuestions", qid));

  const editedCounts = React.useMemo(() => {
    void version; // depend on the override change feed
    const o = getOverrides();
    const lessons = Object.keys(o.lessons).length;
    const labs = Object.keys(o.labs).length;
    const quizzes = QUIZZES.filter((q) => quizEdited(q)).length;
    return { lessons, labs, quizzes, total: lessons + labs + quizzes };
  }, [version]);

  const filteredLessons = LESSONS.filter(
    (l) => matches(l.title, l.id, l.levelId) && (!editedOnly || isItemEdited("lessons", l.id)),
  );
  const filteredQuizzes = QUIZZES.filter(
    (q) => matches(q.title, q.id, q.levelId) && (!editedOnly || quizEdited(q)),
  );
  const filteredLabs = LABS.filter(
    (l) => matches(l.title, l.id, l.levelId) && (!editedOnly || isItemEdited("labs", l.id)),
  );

  const selectedLesson = tab === "lessons" && selectedId ? LESSONS.find((l) => l.id === selectedId) : undefined;
  const selectedQuiz = tab === "quizzes" && selectedId ? QUIZZES.find((q) => q.id === selectedId) : undefined;
  const selectedLab = tab === "labs" && selectedId ? LABS.find((l) => l.id === selectedId) : undefined;

  const guardDiscard = () =>
    !editorDirty || window.confirm("You have unsaved changes. Discard them?");

  const requestSelect = (id: string) => {
    if (id === selectedId) return;
    if (!guardDiscard()) return;
    setEditorDirty(false);
    setSelectedId(id);
  };

  const changeTab = (t: TabKey) => {
    if (t === tab) return;
    if (!guardDiscard()) return;
    setTab(t);
    setSelectedId(null);
    setEditorDirty(false);
    setQuery("");
    setEditedOnly(false);
  };

  const restoreFromList = (kind: OverrideKind, id: string) => {
    if (selectedId === id && !guardDiscard()) return;
    resetOverride(kind, id);
    if (selectedId === id) {
      setSelectedId(null);
      setEditorDirty(false);
    }
  };

  const resetEverything = () => {
    if (!confirmResetAll) {
      setConfirmResetAll(true);
      return;
    }
    resetAllOverrides();
    setConfirmResetAll(false);
    setSelectedId(null);
    setEditorDirty(false);
  };

  const totalMinutes = LESSONS.reduce((s, l) => s + l.durationMin, 0);

  const TABS: { key: TabKey; label: string; icon: React.ComponentType<{ size?: number; className?: string }>; count: number; edited: number }[] = [
    { key: "lessons", label: "Lessons", icon: BookOpen, count: LESSONS.length, edited: editedCounts.lessons },
    { key: "quizzes", label: "Quizzes", icon: FileQuestion, count: QUIZZES.length, edited: editedCounts.quizzes },
    { key: "labs", label: "Labs", icon: FlaskConical, count: LABS.length, edited: editedCounts.labs },
  ];

  const rowCls = (selected: boolean) =>
    cx(
      "w-full text-left rounded-2xl border px-4 py-3 transition",
      selected
        ? "border-flame-400 bg-flame-50/70 shadow-sm"
        : "border-line bg-white hover:border-navy-200 hover:bg-navy-50/70",
    );

  const EditorPlaceholder: React.FC<{ text: string }> = ({ text }) => (
    <div className="grid place-items-center py-16 text-center">
      <Pencil size={22} className="text-ink-mute mb-2" />
      <p className="text-[13.5px] text-ink-mute max-w-[260px]">{text}</p>
    </div>
  );

  return (
    <div className="stagger">
      <div className="mb-5">
        <p className="text-[13px] font-semibold text-flame-600">Curriculum management</p>
        <h1 className="text-[28px] font-bold tracking-[-0.03em] mt-0.5">Content</h1>
        <p className="text-[14.5px] text-ink-soft mt-1">
          The full 24-week programme — lessons, checkpoints, labs and games. Edit lesson,
          quiz and lab copy below; changes are saved locally and applied everywhere instantly.
        </p>
      </div>

      <div className="grid grid-cols-2 lg:grid-cols-6 gap-4 mb-5">
        <StatCard label="Levels" value={`${LEVELS_ALL.length}`} tone="navy" hint="6 ranks" />
        <StatCard
          label="Lessons"
          value={`${LESSONS.length}`}
          tone="flame"
          hint={`${Math.round(totalMinutes / 60)}h of content`}
        />
        <StatCard
          label="Questions"
          value={`${QUIZ_QUESTIONS.length}`}
          tone="sky"
          hint={`${QUIZZES.length} checkpoints`}
        />
        <StatCard
          label="Labs"
          value={`${LABS.length}`}
          tone="grape"
          hint={`${LABS.reduce((s, l) => s + l.steps.length, 0)} steps · ${LABS.filter((l) => l.story).length} story missions`}
        />
        <StatCard label="Mini-games" value={`${GAMES.length}`} tone="gold" hint="6 game types" />
        <StatCard
          label="Edited"
          value={`${editedCounts.total}`}
          tone="mint"
          hint="overrides stored in this browser"
        />
      </div>

      {/* ---------------- content studio (mini-CMS) ---------------- */}
      <Card className="overflow-hidden mb-5">
        <div className="px-5 py-4 border-b border-line flex flex-wrap items-center gap-3">
          <Pencil size={17} className="text-flame-600" />
          <h3 className="text-[17px] font-bold">Content studio</h3>
          <Pill tone="navy">edits persist per browser</Pill>
          <div className="ml-auto flex items-center gap-2">
            {editedCounts.total > 0 && (
              <Button variant="secondary" size="sm" onClick={resetEverything}>
                <RotateCcw size={14} />
                {confirmResetAll ? "Click again to confirm" : `Restore all originals (${editedCounts.total})`}
              </Button>
            )}
          </div>
        </div>

        {/* tabs */}
        <div className="px-5 pt-4 flex flex-wrap items-center gap-2">
          {TABS.map(({ key, label, icon: Icon, count, edited }) => (
            <button
              key={key}
              onClick={() => changeTab(key)}
              className={cx(
                "inline-flex items-center gap-2 rounded-full px-4 py-2 text-[13.5px] font-semibold transition",
                tab === key ? "bg-navy-800 text-white" : "text-ink-soft bg-navy-50 hover:bg-navy-100",
              )}
            >
              <Icon size={15} />
              {label}
              <span className={cx("text-[11.5px] font-bold", tab === key ? "text-white/70" : "text-ink-mute")}>
                {count}
              </span>
              {edited > 0 && (
                <span className="inline-grid place-items-center min-w-5 h-5 px-1 rounded-full bg-flame-500 text-white text-[11px] font-bold">
                  {edited}
                </span>
              )}
            </button>
          ))}

          <div className="ml-auto flex items-center gap-2">
            <div className="flex items-center gap-2 h-10 w-56 rounded-full bg-navy-50 border border-line px-3.5">
              <Search size={15} className="text-ink-mute shrink-0" />
              <input
                placeholder="Search by title, id or level…"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                className="bg-transparent text-[13.5px] outline-none w-full placeholder:text-ink-mute"
              />
            </div>
            <button
              onClick={() => setEditedOnly((v) => !v)}
              className={cx(
                "h-10 rounded-full px-3.5 text-[13px] font-semibold border transition",
                editedOnly
                  ? "bg-flame-500 text-white border-flame-500"
                  : "bg-white text-ink-soft border-line hover:border-navy-200",
              )}
            >
              Edited only
            </button>
          </div>
        </div>

        {/* list + editor */}
        <div className="p-5 grid gap-4 xl:grid-cols-[380px_minmax(0,1fr)] items-start">
          {/* list */}
          <div className="space-y-2 max-h-[560px] overflow-y-auto pr-1">
            {tab === "lessons" &&
              (filteredLessons.length === 0 ? (
                <p className="text-[13.5px] text-ink-mute py-8 text-center">No lessons match your search.</p>
              ) : (
                filteredLessons.map((l) => {
                  const isEdited = isItemEdited("lessons", l.id);
                  return (
                    <div key={l.id} className={rowCls(selectedId === l.id)}>
                      <button onClick={() => requestSelect(l.id)} className="w-full text-left">
                        <div className="flex items-start gap-2">
                          <div className="min-w-0 flex-1">
                            <p className="text-[14px] font-semibold truncate">{l.title}</p>
                            <p className="text-[11.5px] font-mono text-ink-mute">{l.id}</p>
                          </div>
                          {isEdited && <Pill tone="flame">Edited</Pill>}
                        </div>
                        <div className="mt-1.5 flex flex-wrap items-center gap-1.5">
                          <Pill tone="navy">{levelLabel(l.levelId)}</Pill>
                          <Pill tone="muted">week {l.week}</Pill>
                          <span className="text-[12px] text-ink-mute inline-flex items-center gap-1">
                            <Timer size={12} /> {l.durationMin}m
                          </span>
                          <span className="text-[12px] font-bold text-flame-600">+{l.xp}</span>
                          {!l.published && <Pill tone="gold">draft</Pill>}
                        </div>
                        <div className="mt-2">
                          <ProgressBar value={completionByLesson(l.id)} size="sm" tone="sky" />
                          <span className="text-[11px] text-ink-mute">{completionByLesson(l.id)}% completed</span>
                        </div>
                      </button>
                      {isEdited && (
                        <div className="mt-2 flex justify-end">
                          <button
                            onClick={() => restoreFromList("lessons", l.id)}
                            className="inline-flex items-center gap-1.5 text-[12px] font-semibold text-ink-soft hover:text-flame-600 transition"
                          >
                            <RotateCcw size={12} /> Restore original
                          </button>
                        </div>
                      )}
                    </div>
                  );
                })
              ))}

            {tab === "quizzes" &&
              (filteredQuizzes.length === 0 ? (
                <p className="text-[13.5px] text-ink-mute py-8 text-center">No checkpoints match your search.</p>
              ) : (
                filteredQuizzes.map((q) => (
                  <button key={q.id} onClick={() => requestSelect(q.id)} className={rowCls(selectedId === q.id)}>
                    <div className="flex items-start gap-2">
                      <div className="min-w-0 flex-1">
                        <p className="text-[14px] font-semibold truncate">{q.title}</p>
                        <p className="text-[11.5px] font-mono text-ink-mute">{q.id}</p>
                      </div>
                      {quizEdited(q) && <Pill tone="flame">Edited</Pill>}
                    </div>
                    <div className="mt-1.5 flex flex-wrap items-center gap-1.5">
                      <Pill tone="navy">{levelLabel(q.levelId)}</Pill>
                      <Pill tone="sky">{q.questionIds.length} questions</Pill>
                      <Pill tone="mint">pass {Math.round(q.passScore * 100)}%</Pill>
                      <span className="text-[12px] font-bold text-flame-600">+{q.xp}</span>
                    </div>
                    {isItemEdited("quizzes", q.id) && (
                      <div className="mt-2 flex justify-end">
                        <span
                          onClick={(e) => {
                            e.stopPropagation();
                            restoreFromList("quizzes", q.id);
                          }}
                          className="inline-flex items-center gap-1.5 text-[12px] font-semibold text-ink-soft hover:text-flame-600 transition cursor-pointer"
                        >
                          <RotateCcw size={12} /> Restore original
                        </span>
                      </div>
                    )}
                  </button>
                ))
              ))}

            {tab === "labs" &&
              (filteredLabs.length === 0 ? (
                <p className="text-[13.5px] text-ink-mute py-8 text-center">No labs match your search.</p>
              ) : (
                filteredLabs.map((l) => {
                  const isEdited = isItemEdited("labs", l.id);
                  return (
                    <div key={l.id} className={rowCls(selectedId === l.id)}>
                      <button onClick={() => requestSelect(l.id)} className="w-full text-left">
                        <div className="flex items-start gap-2">
                          <div className="min-w-0 flex-1">
                            <p className="text-[14px] font-semibold truncate">{l.title}</p>
                            <p className="text-[11.5px] font-mono text-ink-mute">{l.id}</p>
                          </div>
                          {isEdited && <Pill tone="flame">Edited</Pill>}
                        </div>
                        <div className="mt-1.5 flex flex-wrap items-center gap-1.5">
                          <Pill tone="navy">{levelLabel(l.levelId)}</Pill>
                          <Pill tone="grape">{l.story ? `${l.story.scenes.length} chapters` : `${l.steps.length} steps`}</Pill>
                          <span className="text-[12px] text-ink-mute inline-flex items-center gap-1">
                            <Timer size={12} /> {l.durationMin}m
                          </span>
                          <span className="text-[12px] font-bold text-flame-600">+{l.xp}</span>
                        </div>
                      </button>
                      {isEdited && (
                        <div className="mt-2 flex justify-end">
                          <button
                            onClick={() => restoreFromList("labs", l.id)}
                            className="inline-flex items-center gap-1.5 text-[12px] font-semibold text-ink-soft hover:text-flame-600 transition"
                          >
                            <RotateCcw size={12} /> Restore original
                          </button>
                        </div>
                      )}
                    </div>
                  );
                })
              ))}
          </div>

          {/* editor */}
          <div className="rounded-[20px] border border-line bg-navy-50/40 p-4 xl:sticky xl:top-[88px] self-start">
            {tab === "lessons" &&
              (selectedLesson ? (
                <ScalarItemEditor
                  key={selectedLesson.id}
                  kind="lessons"
                  item={selectedLesson}
                  fields={LESSON_FIELDS}
                  icon={<BookOpen size={16} className="text-flame-600 shrink-0" />}
                  meta={
                    <>
                      week {selectedLesson.week} · {selectedLesson.durationMin} min · +{selectedLesson.xp} XP
                    </>
                  }
                  onDirty={setEditorDirty}
                />
              ) : (
                <EditorPlaceholder text="Select a lesson from the list to edit its title, summary, XP and duration." />
              ))}

            {tab === "quizzes" &&
              (selectedQuiz ? (
                <QuizEditor key={selectedQuiz.id} quiz={selectedQuiz} onDirty={setEditorDirty} />
              ) : (
                <EditorPlaceholder text="Select a checkpoint to edit its title, pass score and every question." />
              ))}

            {tab === "labs" &&
              (selectedLab ? (
                <ScalarItemEditor
                  key={selectedLab.id}
                  kind="labs"
                  item={selectedLab}
                  fields={LAB_FIELDS}
                  icon={<FlaskConical size={16} className="text-grape-500 shrink-0" />}
                  meta={<>+{selectedLab.xp} XP · {selectedLab.durationMin} min</>}
                  onDirty={setEditorDirty}
                />
              ) : (
                <EditorPlaceholder text="Select a lab to edit its title, deliverable, XP and dossier chips." />
              ))}
          </div>
        </div>
      </Card>

      {/* curriculum tree */}
      <Card className="overflow-hidden mb-5">
        <div className="px-5 py-4 border-b border-line flex items-center gap-2">
          <BookOpen size={17} className="text-flame-600" />
          <h3 className="text-[17px] font-bold">Programme structure</h3>
          <Pill tone="navy" className="ml-auto">weeks 1–{PROGRAM_WEEKS}</Pill>
        </div>

        <div className="divide-y divide-line">
          {LEVELS_ALL.map((lvl) => {
            const lessons = getLessonsByLevel(lvl.id);
            const quiz = QUIZZES.find((q) => q.levelId === lvl.id);
            const labs = LABS.filter((l) => l.levelId === lvl.id);
            const games = GAMES.filter((g) => g.levelId === lvl.id);
            const d = diff(lvl.id);
            const open = openLevel === lvl.id;

            return (
              <div key={lvl.id}>
                <button
                  onClick={() => setOpenLevel(open ? "" : lvl.id)}
                  className="w-full flex items-center gap-4 px-5 py-4 hover:bg-navy-50/70 transition text-left"
                >
                  <BadgeMedallion
                    icon={BADGES.find((b) => b.id === lvl.badgeId)?.icon ?? "shield"}
                    colors={RARITY_GRADIENT[BADGES.find((b) => b.id === lvl.badgeId)?.rarity ?? "common"]}
                    size={42}
                  />
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2 flex-wrap">
                      <p className="text-[15.5px] font-bold">
                        Level {lvl.index} · {lvl.title}
                      </p>
                      <Pill tone="muted">weeks {lvl.weeks[0]}–{lvl.weeks[1]}</Pill>
                      <Pill tone="flame">{lvl.rank}</Pill>
                    </div>
                    <p className="text-[13px] text-ink-mute mt-0.5 truncate">{lvl.subtitle}</p>
                  </div>
                  <div className="hidden md:flex items-center gap-4 text-[13px] text-ink-mute">
                    <span className="inline-flex items-center gap-1.5">
                      <BookOpen size={14} /> {lessons.length}
                    </span>
                    <span className="inline-flex items-center gap-1.5">
                      <FileQuestion size={14} /> {quiz?.questionIds.length ?? 0}
                    </span>
                    <span className="inline-flex items-center gap-1.5">
                      <FlaskConical size={14} /> {labs.length}
                    </span>
                    <span className="inline-flex items-center gap-1.5">
                      <Dices size={14} /> {games.length}
                    </span>
                  </div>
                  <ChevronDown
                    size={18}
                    className={cx("text-ink-mute transition-transform", open && "rotate-180")}
                  />
                </button>

                {open && (
                  <div className="px-5 pb-5 bg-navy-50/50">
                    <div className="rounded-2xl bg-white border border-line divide-y divide-line overflow-hidden">
                      {lessons.map((l) => (
                        <div
                          key={l.id}
                          className="grid grid-cols-[1fr_90px_80px_110px_120px] gap-3 items-center px-4 py-3"
                        >
                          <div className="min-w-0">
                            <p className="text-[14px] font-semibold truncate">
                              {l.title}
                              <span className="ml-2 text-[11.5px] font-mono text-ink-mute">{l.id}</span>
                              {isItemEdited("lessons", l.id) && (
                                <span className="ml-2 inline-flex align-middle">
                                  <Pill tone="flame">Edited</Pill>
                                </span>
                              )}
                            </p>
                            <p className="text-[12.5px] text-ink-mute truncate">{l.summary}</p>
                          </div>
                          <span className="text-[13px] text-ink-soft inline-flex items-center gap-1.5">
                            <Timer size={13} /> {l.durationMin}m
                          </span>
                          <span className="text-[13px] font-bold text-flame-600">+{l.xp}</span>
                          <span>
                            <Pill tone={l.checkpoint ? "mint" : "muted"}>
                              {l.checkpoint ? "checkpoint" : "none"}
                            </Pill>
                          </span>
                          <div>
                            <ProgressBar value={completionByLesson(l.id)} size="sm" tone="sky" />
                            <span className="text-[11.5px] text-ink-mute">
                              {completionByLesson(l.id)}% completed
                            </span>
                          </div>
                        </div>
                      ))}

                      {quiz && (
                        <div className="px-4 py-3 flex flex-wrap items-center gap-3 bg-sky-100/40">
                          <span className="text-[14px] font-semibold">{quiz.title}</span>
                          {quizEdited(quiz) && <Pill tone="flame">Edited</Pill>}
                          <Pill tone="sky">{quiz.questionIds.length} questions</Pill>
                          <Pill tone="mint">{d.easy} easy</Pill>
                          <Pill tone="gold">{d.medium} medium</Pill>
                          <Pill tone="flame">{d.hard} hard</Pill>
                          <span className="ml-auto text-[13px] text-ink-mute">
                            pass {Math.round(quiz.passScore * 100)}% · +{quiz.xp} XP
                          </span>
                        </div>
                      )}
                    </div>

                    <div className="mt-3 grid sm:grid-cols-2 gap-3">
                      {labs.map((lab) => (
                        <div key={lab.id} className="rounded-2xl bg-white border border-line px-4 py-3">
                          <div className="flex items-center gap-2">
                            <FlaskConical size={15} className="text-grape-500" />
                            <p className="text-[14px] font-semibold">{lab.title}</p>
                            {isItemEdited("labs", lab.id) && <Pill tone="flame">Edited</Pill>}
                            <span className="ml-auto text-[12.5px] font-bold text-flame-600">
                              +{lab.xp}
                            </span>
                          </div>
                          <p className="text-[12.5px] text-ink-mute mt-1">
                            {lab.story ? `${lab.story.scenes.length} chapters` : `${lab.steps.length} steps`} · {lab.durationMin} min ·{" "}
                            <span className="font-mono">{lab.id}</span>
                          </p>
                        </div>
                      ))}
                      {games.map((g) => (
                        <div key={g.id} className="rounded-2xl bg-white border border-line px-4 py-3">
                          <div className="flex items-center gap-2">
                            <Dices size={15} className="text-flame-600" />
                            <p className="text-[14px] font-semibold">{g.title}</p>
                            <span className="ml-auto text-[12.5px] font-bold text-flame-600">
                              +{g.xp}
                            </span>
                          </div>
                          <p className="text-[12.5px] text-ink-mute mt-1">
                            {g.config.kind} mode · <span className="font-mono">{g.id}</span>
                          </p>
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </Card>

      {/* question bank */}
      <Card className="overflow-hidden">
        <div className="px-5 py-4 border-b border-line flex items-center gap-2">
          <FileQuestion size={17} className="text-sky-500" />
          <h3 className="text-[17px] font-bold">Question bank</h3>
          <Pill tone="sky" className="ml-auto">{QUIZ_QUESTIONS.length} items</Pill>
        </div>
        <div className="divide-y divide-line max-h-[440px] overflow-y-auto">
          {QUIZZES.map((q) => {
            const qs = QUIZ_QUESTIONS.filter((x) => x.levelId === q.levelId);
            return (
              <div key={q.id} className="px-5 py-4">
                <div className="flex flex-wrap items-center gap-2">
                  <p className="text-[15px] font-bold">{q.title}</p>
                  <Pill tone="muted">{q.id}</Pill>
                  {quizEdited(q) && <Pill tone="flame">Edited</Pill>}
                  <span className="ml-auto text-[13px] text-ink-mute">
                    {qs.length} questions · pass {Math.round(q.passScore * 100)}%
                  </span>
                </div>
                <div className="mt-2 flex flex-wrap gap-1.5">
                  {qs.map((question) => (
                    <span
                      key={question.id}
                      title={question.prompt}
                      className={cx(
                        "rounded-full px-2.5 py-1 text-[11.5px] font-semibold cursor-default",
                        question.difficulty === "easy"
                          ? "bg-mint-100 text-[#07805c]"
                          : question.difficulty === "medium"
                            ? "bg-gold-100 text-[#9a6700]"
                            : "bg-rose-100 text-rose-500",
                        isItemEdited("quizQuestions", question.id) && "ring-2 ring-flame-400",
                      )}
                    >
                      {question.topic}
                    </span>
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      </Card>
    </div>
  );
};
