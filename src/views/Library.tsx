import React from "react";
import { motion } from "motion/react";
import {
  ArrowUpRight,
  Check,
  ChevronRight,
  Clock,
  Lock,
  Search,
  Sparkles,
  Unlock,
  X,
} from "lucide-react";
import { useStore } from "../store/StoreContext";
import { KIND_META, LIBRARY_CATEGORIES, LIBRARY_DOCS, LIBRARY_PATHS } from "../data/library";
import { LEVELS_ALL } from "../data/curriculum";
import { Button, Card, Modal, Pill, ProgressBar } from "../components/ui";
import { LessonIcon } from "../components/ContentBlocks";
import { cx } from "../lib/cn";
import { XP_RULES } from "../types";
import type { LibraryCategory, LibraryDoc, LibraryLevel } from "../types";
import "../styles/content-visuals.css";

const PATH_GRAD: Record<string, string> = {
  navy: "from-navy-700 to-navy-900",
  flame: "from-flame-400 to-flame-600",
  mint: "from-mint-400 to-mint-500",
  sky: "from-sky-400 to-sky-500",
  grape: "from-grape-400 to-grape-500",
  gold: "from-gold-500 to-flame-500",
};

/** Cover band gradient per library category — the "spine" of each card. */
const CAT_GRAD: Record<LibraryCategory, string> = {
  frameworks: "linear-gradient(115deg, #275a95 0%, #123059 55%, #040d1f 100%)",
  regulations: "linear-gradient(115deg, #ff9436 0%, #f26508 55%, #b8460a 100%)",
  risk: "linear-gradient(115deg, #7cc4ff 0%, #2f9bff 55%, #0b4f92 100%)",
  privacy: "linear-gradient(115deg, #5ee7bd 0%, #10b981 55%, #067a58 100%)",
  operations: "linear-gradient(115deg, #a78bff 0%, #7c5cff 55%, #4a2fd0 100%)",
  career: "linear-gradient(115deg, #ffd166 0%, #f59e0b 55%, #b26a06 100%)",
};

const LEVEL_TONE: Record<LibraryLevel, "mint" | "sky" | "grape"> = {
  beginner: "mint",
  intermediate: "sky",
  advanced: "grape",
};

/* ============================================================
   Library — curated public GRC education & documents
   ============================================================ */

export const Library: React.FC = () => {
  const { user, markDocRead } = useStore();

  const [q, setQ] = React.useState("");
  const [cat, setCat] = React.useState<"all" | LibraryCategory>("all");
  const [level, setLevel] = React.useState<"all" | LibraryLevel>("all");
  const [freeOnly, setFreeOnly] = React.useState(false);
  const [pathId, setPathId] = React.useState<string | null>(null);
  const [openDoc, setOpenDoc] = React.useState<LibraryDoc | null>(null);

  const readDocs = user?.progress.readDocs ?? [];
  const studiedCount = LIBRARY_DOCS.filter((d) => readDocs.includes(d.id)).length;
  const freeCount = LIBRARY_DOCS.filter((d) => d.free).length;
  const issuerCount = new Set(LIBRARY_DOCS.map((d) => d.issuer)).size;
  const activePath = LIBRARY_PATHS.find((p) => p.id === pathId) ?? null;

  const filtered = React.useMemo(() => {
    const needle = q.trim().toLowerCase();
    return LIBRARY_DOCS.filter((d) => {
      if (cat !== "all" && d.category !== cat) return false;
      if (level !== "all" && d.level !== level) return false;
      if (freeOnly && !d.free) return false;
      if (pathId && !(activePath?.docIds.includes(d.id) ?? false)) return false;
      if (needle) {
        const hay = [
          d.title,
          d.issuer,
          d.summary,
          d.kind,
          ...d.tags,
          ...d.takeaways,
        ]
          .join(" ")
          .toLowerCase();
        if (!hay.includes(needle)) return false;
      }
      return true;
    });
  }, [q, cat, level, freeOnly, pathId, activePath]);

  const reset = () => {
    setQ("");
    setCat("all");
    setLevel("all");
    setFreeOnly(false);
    setPathId(null);
  };

  const filtersOn =
    q.trim() !== "" || cat !== "all" || level !== "all" || freeOnly || pathId !== null;

  const studied = (doc: LibraryDoc) => readDocs.includes(doc.id);

  const mark = (doc: LibraryDoc) => markDocRead(doc.id, doc.title);

  const levelChip = (lvl: string) => {
    const l = LEVELS_ALL.find((x) => x.id === lvl);
    return l ? `L${l.index}` : lvl;
  };

  return (
    <div>
      {/* ---------- header ---------- */}
      <div className="mb-6">
        <div className="flex flex-wrap items-start justify-between gap-5">
          <div className="max-w-2xl">
            <span className="inline-flex items-center gap-2 rounded-full bg-flame-100 text-flame-700 px-3.5 py-1.5 text-[12px] font-bold uppercase tracking-[0.14em]">
              <Sparkles size={13} /> Library
            </span>
            <h1 className="text-[34px] md:text-[40px] font-bold tracking-[-0.03em] mt-3">
              The GRC Library
            </h1>
            <p className="text-[15.5px] text-ink-soft mt-2">
              Every classic GRC framework, regulation and guide — summarised by GRCHub, linked to
              its official public source, and mapped to the weeks where it helps. Open, read,
              mark as studied.
            </p>
          </div>

          <Card className="p-4 min-w-[240px]">
            <div className="flex items-baseline justify-between gap-4 mb-2">
              <p className="text-[12px] font-bold uppercase tracking-[0.14em] text-ink-mute">
                Studied
              </p>
              <p className="text-[14px] font-bold">
                {studiedCount}
                <span className="text-ink-mute font-semibold">/{LIBRARY_DOCS.length}</span>
              </p>
            </div>
            <ProgressBar
              value={(studiedCount / Math.max(1, LIBRARY_DOCS.length)) * 100}
              tone="flame"
              size="sm"
            />
            <p className="text-[12.5px] text-ink-mute mt-2">
              +{XP_RULES.docRead} XP the first time you study each document.
            </p>
          </Card>
        </div>

        <div className="mt-4 flex flex-wrap gap-2">
          <Pill tone="navy">{LIBRARY_DOCS.length} curated documents</Pill>
          <Pill tone="mint">{freeCount} free to open</Pill>
          <Pill tone="sky">{issuerCount} official sources</Pill>
          <Pill tone="grape">5 study paths</Pill>
        </div>
      </div>

      {/* ---------- study paths ---------- */}
      <section className="mb-6">
        <p className="text-[12px] font-bold uppercase tracking-[0.15em] text-ink-mute mb-3">
          Guided study paths
        </p>
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-5">
          {LIBRARY_PATHS.map((p, pi) => {
            const active = pathId === p.id;
            const doneInPath = p.docIds.filter((d) => readDocs.includes(d)).length;
            const pct = (doneInPath / Math.max(1, p.docIds.length)) * 100;
            return (
              <button
                key={p.id}
                onClick={() => setPathId(active ? null : p.id)}
                aria-pressed={active}
                className={cx(
                  "cv-path text-left rounded-[20px] p-4 text-white transition-all duration-200 shadow-card",
                  "bg-gradient-to-br",
                  PATH_GRAD[p.color] ?? "from-navy-700 to-navy-900",
                  active
                    ? "ring-2 ring-flame-400 -translate-y-0.5 shadow-pop"
                    : "hover:-translate-y-1 hover:shadow-pop",
                )}
                style={{ animationDelay: `${Math.min(pi * 60, 420)}ms` }}
              >
                <span className="grid place-items-center size-9 rounded-2xl bg-white/15 mb-3">
                  <LessonIcon name={p.icon} size={17} />
                </span>
                <p className="text-[14.5px] font-bold leading-tight">{p.title}</p>
                <p className="text-[12.5px] text-white/80 leading-snug mt-1">{p.subtitle}</p>
                {/* progress rail — how much of this path is studied */}
                <span className="mt-3 block">
                  <span className="flex items-baseline justify-between gap-2">
                    <span className="text-[11.5px] font-bold uppercase tracking-[0.12em] text-white/70">
                      {p.docIds.length} docs
                    </span>
                    <span className="text-[11.5px] font-bold text-white/90">
                      {doneInPath}/{p.docIds.length}
                    </span>
                  </span>
                  <span className="cv-path__track mt-1.5" aria-hidden>
                    <span className="cv-path__fill" style={{ width: `${pct}%` }} />
                  </span>
                </span>
              </button>
            );
          })}
        </div>
      </section>

      {/* ---------- controls ---------- */}
      <Card className="p-4 mb-5">
        <div className="flex flex-col gap-3">
          <div className="relative">
            <Search
              size={16}
              className="absolute left-3.5 top-1/2 -translate-y-1/2 text-ink-mute"
            />
            <input
              value={q}
              onChange={(e) => setQ(e.target.value)}
              placeholder="Search titles, issuers, tags or takeaways…"
              className="w-full rounded-2xl border border-line bg-navy-50/60 pl-10 pr-4 py-2.5 text-[14.5px] focus:outline-none focus:border-sky-400 focus:bg-white transition"
            />
          </div>

          {/* category tabs */}
          <div className="flex gap-1.5 overflow-x-auto pb-1">
            {(
              [
                { id: "all", label: "All", icon: "Sparkles" },
                ...LIBRARY_CATEGORIES.map((c) => ({ id: c.id, label: c.label, icon: c.icon })),
              ] as { id: "all" | LibraryCategory; label: string; icon: string }[]
            ).map((c) => (
              <button
                key={c.id}
                onClick={() => setCat(c.id)}
                className={cx(
                  "shrink-0 inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 text-[13px] font-semibold transition-all",
                  cat === c.id
                    ? "bg-navy-800 text-white shadow-[0_8px_18px_-12px_rgba(7,22,52,0.9)]"
                    : "bg-navy-50 text-ink-soft hover:bg-white hover:shadow-card",
                )}
              >
                <LessonIcon name={c.icon} size={14} />
                {c.label}
              </button>
            ))}
          </div>

          {/* level + free */}
          <div className="flex flex-wrap items-center gap-1.5">
            {(
              [
                { id: "all", label: "Any level" },
                { id: "beginner", label: "Beginner" },
                { id: "intermediate", label: "Intermediate" },
                { id: "advanced", label: "Advanced" },
              ] as { id: "all" | LibraryLevel; label: string }[]
            ).map((l) => (
              <button
                key={l.id}
                onClick={() => setLevel(l.id)}
                className={cx(
                  "rounded-full px-3 py-1 text-[12.5px] font-semibold transition",
                  level === l.id
                    ? "bg-flame-100 text-flame-700 ring-1 ring-flame-300"
                    : "text-ink-mute hover:text-ink",
                )}
              >
                {l.label}
              </button>
            ))}
            <span className="w-px h-5 bg-line mx-1.5" />
            <button
              onClick={() => setFreeOnly((v) => !v)}
              className={cx(
                "inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-[12.5px] font-semibold transition",
                freeOnly ? "bg-mint-100 text-[#07805c] ring-1 ring-mint-400/60" : "text-ink-mute hover:text-ink",
              )}
            >
              <Check size={12} strokeWidth={3} className={freeOnly ? "opacity-100" : "opacity-40"} />
              Free access only
            </button>
          </div>
        </div>
      </Card>

      {/* ---------- results meta ---------- */}
      <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
        <p className="text-[13.5px] text-ink-mute">
          <span className="font-bold text-ink">{filtered.length}</span> of {LIBRARY_DOCS.length}{" "}
          documents
          {activePath && (
            <>
              {" "}
              · in path{" "}
              <span className="font-bold text-flame-600">{activePath.title}</span>
            </>
          )}
        </p>
        {filtersOn && (
          <button
            onClick={reset}
            className="text-[13px] font-semibold text-ink-mute hover:text-flame-600 transition"
          >
            Reset filters
          </button>
        )}
      </div>

      {/* ---------- doc grid ---------- */}
      {filtered.length === 0 ? (
        <Card className="p-10 text-center">
          <span className="mx-auto grid place-items-center size-14 rounded-3xl bg-navy-50 text-navy-500 mb-4">
            <Search size={24} />
          </span>
          <h3 className="text-[19px] font-bold">Nothing matches that</h3>
          <p className="text-[14.5px] text-ink-mute mt-1.5">
            Try a broader search, or clear the filters to browse all {LIBRARY_DOCS.length}{" "}
            documents.
          </p>
          <Button variant="secondary" className="mt-4" onClick={reset}>
            Reset filters
          </Button>
        </Card>
      ) : (
        <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
          {filtered.map((d, i) => {
            const isStudied = studied(d);
            return (
              <motion.div
                key={d.id}
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: Math.min(i, 8) * 0.03 }}
              >
                <Card
                  className={cx(
                    "pr-doc p-0 h-full flex flex-col overflow-hidden transition-all duration-200 hover:-translate-y-1 hover:shadow-pop",
                    isStudied && "ring-1 ring-mint-400/50",
                  )}
                >
                  {/* cover band — category gradient, watermark icon, lock chip */}
                  <div
                    className="pr-doc__cover"
                    style={{ background: CAT_GRAD[d.category] }}
                  >
                    <span className="pr-doc__glow" aria-hidden />
                    <span className="pr-doc__icon" aria-hidden>
                      <LessonIcon name={KIND_META[d.kind].icon} size={40} />
                    </span>
                    <span className="pr-doc__scrim" aria-hidden />
                    <span className="pr-doc__top">
                      <span className="pr-doc__chip">
                        <LessonIcon name={KIND_META[d.kind].icon} size={12} />
                        {KIND_META[d.kind].label}
                      </span>
                      <span
                        className={cx(
                          "pr-doc__lock",
                          d.free ? "pr-doc__lock--free" : "pr-doc__lock--paid",
                        )}
                      >
                        {d.free ? (
                          <>
                            <Unlock size={11} strokeWidth={2.8} /> Free
                          </>
                        ) : (
                          <>
                            <Lock size={11} strokeWidth={2.8} /> Paid
                          </>
                        )}
                      </span>
                    </span>
                    <span className="pr-doc__bottom">
                      <span className="pr-doc__issuer">{d.issuer}</span>
                      {isStudied && (
                        <span className="pr-doc__studied">
                          <Check size={11} strokeWidth={3} /> Studied
                        </span>
                      )}
                    </span>
                  </div>

                  <div className="flex flex-col flex-1 p-5">
                    <button onClick={() => setOpenDoc(d)} className="text-left group/min">
                      <h3 className="text-[16.5px] font-bold leading-snug group-hover/min:text-flame-600 transition">
                        {d.title}
                      </h3>
                      <p className="text-[12.5px] text-ink-mute mt-1">
                        {d.issuer} · {d.edition}
                      </p>
                    </button>

                    <p className="text-[13.5px] leading-relaxed text-ink-soft mt-2.5 line-clamp-3 flex-1">
                      {d.summary}
                    </p>

                    <div className="flex flex-wrap items-center gap-1.5 mt-3">
                      <Pill tone={LEVEL_TONE[d.level]} className="capitalize">
                        {d.level}
                      </Pill>
                      <Pill>
                        <Clock size={12} /> {d.readMin} min
                      </Pill>
                      {d.relatedLevels.slice(0, 3).map((lvl) => (
                        <span
                          key={lvl}
                          className="rounded-md bg-navy-50 px-1.5 py-0.5 text-[11px] font-bold text-navy-600"
                        >
                          {levelChip(lvl)}
                        </span>
                      ))}
                    </div>

                    <div className="flex flex-wrap items-center gap-2 mt-4 pt-3.5 border-t border-line">
                      <a
                        href={d.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 text-[13px] font-bold text-navy-700 hover:text-flame-600 transition"
                      >
                        Open source <ArrowUpRight size={14} />
                      </a>
                      <span className="flex-1" />
                      {isStudied ? (
                        <Pill tone="mint">
                          <Check size={12} strokeWidth={3} /> Studied
                        </Pill>
                      ) : (
                        <Button size="sm" variant="secondary" onClick={() => mark(d)}>
                          Mark studied
                        </Button>
                      )}
                      <button
                        onClick={() => setOpenDoc(d)}
                        className="grid place-items-center size-7 rounded-full hover:bg-navy-50 text-ink-mute hover:text-ink transition"
                        aria-label={`Details for ${d.title}`}
                      >
                        <ChevronRight size={16} />
                      </button>
                    </div>
                  </div>
                </Card>
              </motion.div>
            );
          })}
        </div>
      )}

      {/* ---------- detail modal ---------- */}
      <Modal open={openDoc !== null} onClose={() => setOpenDoc(null)} wide label={openDoc?.title}>
        {openDoc && (
          <div>
            <div
              className="relative text-white px-6 py-5"
              style={{
                background: `linear-gradient(135deg, rgba(4,13,31,0.35), rgba(4,13,31,0.65)), ${CAT_GRAD[openDoc.category]}`,
              }}
            >
              <span className="cv-modal__grid" aria-hidden />
              <button
                onClick={() => setOpenDoc(null)}
                className="absolute right-4 top-4 grid place-items-center size-8 rounded-full bg-white/10 hover:bg-white/20 transition"
                aria-label="Close"
              >
                <X size={16} />
              </button>
              <div className="relative flex flex-wrap gap-1.5 mb-3 pr-10">
                <span className="inline-flex items-center gap-1.5 rounded-full bg-white/12 border border-white/15 px-2.5 py-1 text-[11.5px] font-bold">
                  <LessonIcon name={KIND_META[openDoc.kind].icon} size={12} />
                  {KIND_META[openDoc.kind].label}
                </span>
                <span className="rounded-full bg-white/12 border border-white/15 px-2.5 py-1 text-[11.5px] font-bold capitalize">
                  {openDoc.level}
                </span>
                <span
                  className={cx(
                    "inline-flex items-center gap-1 rounded-full px-2.5 py-1 text-[11.5px] font-bold",
                    openDoc.free
                      ? "bg-mint-500/90 text-white"
                      : "bg-white/12 border border-white/15",
                  )}
                >
                  {openDoc.free ? <Unlock size={11} /> : <Lock size={11} />}
                  {openDoc.free ? "Free to open" : "Paid / licensed"}
                </span>
                {studied(openDoc) && (
                  <span className="inline-flex items-center gap-1 rounded-full bg-white/15 px-2.5 py-1 text-[11.5px] font-bold">
                    <Check size={11} strokeWidth={3} /> Studied
                  </span>
                )}
              </div>
              <h2 className="relative text-[24px] font-bold leading-tight pr-6">{openDoc.title}</h2>
              <p className="relative text-[13.5px] text-white/75 mt-1.5">
                {openDoc.issuer} · {openDoc.edition}
              </p>
            </div>

            <div className="p-6 space-y-5">
              <p className="text-[15.5px] leading-relaxed text-ink-soft">{openDoc.summary}</p>

              <div>
                <p className="text-[11.5px] font-bold uppercase tracking-[0.15em] text-flame-600 mb-2.5">
                  Study takeaways
                </p>
                <ul className="space-y-2.5">
                  {openDoc.takeaways.map((t, i) => (
                    <li
                      key={t}
                      className="cv-rise-item flex gap-2.5 text-[14.5px] leading-relaxed text-ink-soft"
                      style={{ animationDelay: `${i * 70}ms` }}
                    >
                      <span className="mt-0.5 cv-check cv-check--sm">
                        <Check size={10} strokeWidth={3} />
                      </span>
                      {t}
                    </li>
                  ))}
                </ul>
              </div>

              <div className="flex flex-wrap gap-1.5">
                {openDoc.tags.map((t) => (
                  <Pill key={t}>#{t}</Pill>
                ))}
                {openDoc.relatedLevels.map((lvl) => (
                  <Pill key={lvl} tone="navy">
                    Week {LEVELS_ALL.find((l) => l.id === lvl)?.weeks[0] ?? "?"}–
                    {LEVELS_ALL.find((l) => l.id === lvl)?.weeks[1]} · {levelChip(lvl)}
                  </Pill>
                ))}
              </div>

              <div className="cv-facts rounded-2xl px-4 py-3.5 flex flex-wrap gap-x-6 gap-y-2 text-[13px] text-ink-soft">
                <span>
                  <span className="font-bold text-ink">{openDoc.readMin}</span> min read
                </span>
                <span>
                  <span className="font-bold text-ink">{openDoc.free ? "Yes" : "No"}</span> — free
                  access
                </span>
                <span className="capitalize">
                  Category: <span className="font-bold text-ink">{openDoc.category}</span>
                </span>
              </div>

              <div className="flex flex-wrap items-center gap-3">
                <a href={openDoc.url} target="_blank" rel="noopener noreferrer">
                  <Button size="lg">
                    Open official source <ArrowUpRight size={16} />
                  </Button>
                </a>
                {studied(openDoc) ? (
                  <Pill tone="mint">
                    <Check size={13} strokeWidth={3} /> Studied · +{XP_RULES.docRead} XP earned
                  </Pill>
                ) : (
                  <Button variant="secondary" size="lg" onClick={() => mark(openDoc)}>
                    Mark as studied · +{XP_RULES.docRead} XP
                  </Button>
                )}
              </div>
            </div>
          </div>
        )}
      </Modal>
    </div>
  );
};
