import React from "react";
import { Link } from "react-router-dom";
import { motion } from "motion/react";
import { Award, Check, Copy, Download, GraduationCap, Lock, ShieldCheck } from "lucide-react";
import { useStore } from "../store/StoreContext";
import { getLessonsByLevel, LEVELS_ALL } from "../data/curriculum";
import { QUIZZES } from "../data/quizBank";
import { Button, Card, Logo, Modal, Pill, BadgeMedallion } from "../components/ui";
import { BADGES, RARITY_GRADIENT } from "../data/badges";
import { formatDate, formatNumber } from "../lib/format";
import { cx } from "../lib/cn";
import "../styles/verify.css";
import "../styles/content-visuals.css";

/* ------------------------------------------------------------
   Verification affordances — small pills that sit on a cert card
   ------------------------------------------------------------ */

const pillBase =
  "cv-pill-verify inline-flex items-center gap-1.5 rounded-full border border-line bg-white px-3 py-1.5 text-[12.5px] font-semibold transition-all duration-200 active:scale-[0.97]";
const pillVerify = cx(pillBase, "text-navy-700 hover:border-flame-300 hover:text-flame-600");
const pillCopy = cx(pillBase, "text-ink-soft hover:border-navy-200 hover:text-ink");

const modalLinkCls =
  "inline-flex items-center justify-center gap-2 rounded-full border border-line bg-white px-5 h-11 text-[15px] font-semibold text-ink transition-all duration-200 hover:border-navy-200 hover:bg-navy-50 active:scale-[0.97]";

/** Public verification URL for a credential — the same link the copy button writes. */
const verifyUrl = (certNo: string): string =>
  `${window.location.origin}${window.location.pathname}#/verify/${certNo}`;

/** Clipboard API with a hidden-textarea fallback for non-secure contexts. */
const copyToClipboard = async (text: string): Promise<boolean> => {
  if (navigator.clipboard?.writeText) {
    try {
      await navigator.clipboard.writeText(text);
      return true;
    } catch {
      /* fall through to the legacy path */
    }
  }
  try {
    const ta = document.createElement("textarea");
    ta.value = text;
    ta.setAttribute("readonly", "");
    ta.style.position = "fixed";
    ta.style.opacity = "0";
    document.body.appendChild(ta);
    ta.select();
    const ok = document.execCommand("copy");
    document.body.removeChild(ta);
    return ok;
  } catch {
    return false;
  }
};

const CertificateSheet: React.FC<{
  holder: string;
  title: string;
  level: string;
  certNo: string;
  date: number;
  score: number;
}> = ({ holder, title, level, certNo, date, score }) => (
  <div className="print-sheet cv-paper relative rounded-[26px] overflow-hidden bg-white border border-line">
    {/* frame */}
    <div className="absolute inset-0 border-[10px] border-navy-900 rounded-[26px] pointer-events-none" />
    <div className="absolute inset-3 border border-flame-500/50 rounded-[18px] pointer-events-none" />
    <div
      className="absolute -top-24 -right-24 size-56 rounded-full blur-[70px] opacity-30"
      style={{ background: "radial-gradient(circle, #ff7a18, transparent 70%)" }}
    />
    <span className="cv-paper__emboss" aria-hidden />
    <span className="cv-paper__corner cv-paper__corner--tl" aria-hidden />
    <span className="cv-paper__corner cv-paper__corner--br" aria-hidden />

    <div className="relative px-8 py-9 text-center">
      <div className="flex justify-center">
        <Logo size={34} />
      </div>

      <p className="mt-6 text-[11.5px] font-bold uppercase tracking-[0.34em] text-flame-600">
        Certificate of Achievement
      </p>

      <h2 className="mt-3 text-[13px] font-semibold text-ink-mute">This certifies that</h2>
      <p className="mt-1.5 text-[32px] font-bold tracking-[-0.03em] text-navy-900">{holder}</p>

      <h2 className="mt-3 text-[13px] font-semibold text-ink-mute">
        has successfully completed GRCHub Level — {level}
      </h2>
      <p className="mt-1.5 text-[24px] font-bold text-flame-600 tracking-[-0.02em]">“{title}”</p>

      <div className="mt-6 flex items-center justify-center gap-8 text-[12px]">
        <div>
          <p className="font-bold text-navy-900">{formatNumber(score)}%</p>
          <p className="text-ink-mute mt-0.5">final score</p>
        </div>
        <div className="h-8 w-px bg-line" />
        <div>
          <p className="font-bold text-navy-900">{formatDate(date)}</p>
          <p className="text-ink-mute mt-0.5">issued</p>
        </div>
        <div className="h-8 w-px bg-line" />
        <div>
          <p className="font-bold text-navy-900 font-mono">{certNo}</p>
          <p className="text-ink-mute mt-0.5">credential id</p>
        </div>
      </div>

      <div className="mt-7 flex items-end justify-between gap-6">
        <div className="text-left">
          <div className="w-40 border-b border-navy-300 pb-1 text-[15px] font-semibold italic text-navy-700">
            Erdal Birinci
          </div>
          <p className="text-[11px] text-ink-mute mt-1">Programme Director, GRCHub</p>
        </div>

        <span className="cv-seal">
          <BadgeMedallion icon="crown" colors={RARITY_GRADIENT.legendary} size={54} />
          <span className="cv-seal__shine" aria-hidden />
        </span>

        <div className="text-right">
          <div className="w-40 border-b border-navy-300 pb-1 text-[15px] font-semibold text-navy-700">
            GRC Programme
          </div>
          <p className="text-[11px] text-ink-mute mt-1">24-week professional track</p>
        </div>
      </div>

      <p className="mt-6 text-[10.5px] text-ink-mute">
        Verify this credential at{" "}
        <span className="font-mono font-semibold">grchub.io/verify/{certNo}</span>
      </p>
      <p className="mt-1 text-[10.5px] text-ink-mute">
        Certificate issued digitally and linked to this credential id.
      </p>
    </div>
  </div>
);

export const Certificates: React.FC = () => {
  const { user, state } = useStore();
  const [openId, setOpenId] = React.useState<string | null>(null);
  const [copiedNo, setCopiedNo] = React.useState<string | null>(null);
  const copyTimer = React.useRef<number | null>(null);

  /* ---- copy-link feedback: local state + one timeout ---- */
  const showCopied = React.useCallback((certNo: string) => {
    setCopiedNo(certNo);
    if (copyTimer.current) window.clearTimeout(copyTimer.current);
    copyTimer.current = window.setTimeout(() => setCopiedNo(null), 1800);
  }, []);

  const onCopy = (certNo: string) => {
    void copyToClipboard(verifyUrl(certNo)).then((ok) => ok && showCopied(certNo));
  };

  /* ---- print: tag <body> so verify.css puts only the paper on
     the page while window.print() runs (the modal overlay itself
     is `.no-print` in ui.tsx) ---- */
  const printSheet = React.useCallback(() => {
    const cleanup = () => {
      document.body.classList.remove("printing-cert");
      window.removeEventListener("afterprint", cleanup);
    };
    document.body.classList.add("printing-cert");
    window.addEventListener("afterprint", cleanup);
    try {
      window.print();
    } catch {
      cleanup();
    }
  }, []);

  React.useEffect(
    () => () => {
      if (copyTimer.current) window.clearTimeout(copyTimer.current);
      document.body.classList.remove("printing-cert");
    },
    [],
  );

  if (!user) return null;

  const mine = state.certificates.filter((c) => c.holderId === user.id);
  const byLevel = new Map(mine.map((c) => [c.levelId, c]));
  const open = mine.find((c) => c.id === openId) ?? null;

  const sheet = open ? (
    <CertificateSheet
      holder={open.holderName}
      title={open.title}
      level={LEVELS_ALL.find((l) => l.id === open.levelId)?.title ?? open.levelId}
      certNo={open.certNo}
      date={open.issuedAt}
      score={open.finalScore}
    />
  ) : null;

  return (
    <div className="stagger">
      <div className="mb-6">
        <p className="text-[13px] font-semibold text-flame-600">Credentials</p>
        <h1 className="text-[30px] font-bold tracking-[-0.03em] leading-tight mt-0.5">
          Certificates
        </h1>
        <p className="text-[15px] text-ink-soft mt-1.5">
          {mine.length} of {LEVELS_ALL.length} issued — finish every lesson and pass the
          checkpoint of a level to claim the next one.
        </p>
      </div>

      {mine.length === 0 && (
        <Card className="p-8 text-center mb-6">
          <span className="mx-auto grid place-items-center size-14 rounded-3xl bg-navy-100 text-navy-500">
            <GraduationCap size={26} />
          </span>
          <h2 className="text-[20px] font-bold mt-4">No certificates yet</h2>
          <p className="text-[15px] text-ink-soft mt-1.5 max-w-md mx-auto">
            Complete Level 1 — six lessons plus the Foundation Checkpoint — and your first
            numbered certificate is issued instantly.
          </p>
          <p className="mt-2.5 text-[13.5px] text-ink-mute max-w-md mx-auto">
            Every certificate ships with its own verification link, so anyone can confirm it at{" "}
            <span className="font-semibold text-ink-soft">grchub.io/verify</span> — no account
            needed.
          </p>
          <Link to="/app/learn">
            <Button className="mt-5">Start Level 1</Button>
          </Link>
        </Card>
      )}

      <div className="grid sm:grid-cols-2 gap-4">
        {LEVELS_ALL.map((lvl) => {
          const cert = byLevel.get(lvl.id);
          const badge = BADGES.find((b) => b.id === lvl.badgeId);
          /* Requirement progress for locked levels — the same two conditions
             isLevelComplete() gates a certificate on: every lesson, then the
             checkpoint quiz. Surfaced because the header copy tells learners
             exactly these two things are missing. */
          const lessons = getLessonsByLevel(lvl.id);
          const doneLessons = lessons.filter((l) =>
            user.progress.completedLessons.includes(l.id),
          ).length;
          const quiz = QUIZZES.find((q) => q.levelId === lvl.id);
          const qr = quiz ? user.progress.quizResults[quiz.id] : undefined;
          const quizPassed = !!quiz && !!qr && qr.score / qr.total >= quiz.passScore;
          const quizPct = qr && qr.total > 0 ? Math.round((qr.score / qr.total) * 100) : null;
          return (
            <Card
              key={lvl.id}
              className={cx(
                "cv-row relative p-5 flex items-start gap-4 transition-all duration-300",
                cert
                  ? "bg-gradient-to-br from-white to-flame-50/70 hover:-translate-y-1 hover:shadow-pop cursor-pointer"
                  : "bg-navy-50/60",
              )}
              onClick={() => cert && setOpenId(cert.id)}
            >
              {/* issued cards echo the certificate's own inner flame rule */}
              {cert && (
                <span
                  aria-hidden
                  className="pointer-events-none absolute inset-[7px] rounded-[14px] border border-flame-500/40"
                />
              )}
              <BadgeMedallion
                icon={badge?.icon ?? "shield"}
                colors={RARITY_GRADIENT[badge?.rarity ?? "common"]}
                size={58}
                locked={!cert}
              />
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-2 flex-wrap">
                  <p className="text-[12px] font-bold text-flame-600 tracking-wide">
                    LEVEL {lvl.index}
                  </p>
                  {cert ? (
                    <Pill tone="mint">
                      <Award size={12} /> Issued
                    </Pill>
                  ) : (
                    <Pill tone="muted">
                      <Lock size={12} /> Locked
                    </Pill>
                  )}
                </div>
                <h3 className="text-[18px] font-bold mt-1">{lvl.rank}</h3>
                <p className="text-[13.5px] text-ink-mute mt-0.5">{lvl.title}</p>
                {!cert && lessons.length > 0 && (
                  <div className="mt-3">
                    <div className="flex items-center justify-between gap-3 text-[11.5px] font-semibold">
                      <span className="text-ink-mute">
                        {doneLessons}/{lessons.length} lessons
                      </span>
                      <span
                        className={cx(
                          "inline-flex items-center gap-1",
                          quizPassed
                            ? "text-ink-soft"
                            : quizPct !== null
                              ? "text-flame-600"
                              : "text-ink-mute",
                        )}
                      >
                        {quizPassed && <Check size={12} className="text-mint-500" />}
                        {quizPassed
                          ? "Checkpoint passed"
                          : quizPct !== null
                            ? `Checkpoint ${quizPct}%`
                            : "Checkpoint pending"}
                      </span>
                    </div>
                    <div className="mt-1.5 h-1.5 rounded-full bg-navy-100 overflow-hidden">
                      <div
                        className="h-full rounded-full bg-navy-300"
                        style={{
                          width: `${Math.max(2, (doneLessons / lessons.length) * 100)}%`,
                        }}
                      />
                    </div>
                  </div>
                )}
                {cert && (
                  <div className="mt-3 flex flex-wrap items-center gap-3 text-[13px]">
                    <span className="font-mono font-semibold text-navy-600">{cert.certNo}</span>
                    <span className="text-ink-mute">{formatDate(cert.issuedAt)}</span>
                    <span className="font-bold text-flame-600">{cert.finalScore}%</span>
                  </div>
                )}
                {cert && (
                  /* interactive affordances — never printed */
                  <div
                    className="no-print mt-3 flex flex-wrap items-center gap-2"
                    onClick={(e) => e.stopPropagation()}
                  >
                    <Link to={`/verify/${cert.certNo}`} className={pillVerify}>
                      <ShieldCheck size={14} /> Verify
                    </Link>
                    <button
                      type="button"
                      onClick={() => onCopy(cert.certNo)}
                      className={pillCopy}
                      aria-live="polite"
                    >
                      {copiedNo === cert.certNo ? (
                        <>
                          <Check size={14} className="text-mint-500" /> Copied!
                        </>
                      ) : (
                        <>
                          <Copy size={14} /> Copy link
                        </>
                      )}
                    </button>
                  </div>
                )}
              </div>
              {cert && <Download size={18} className="text-ink-mute shrink-0 mt-1" />}
            </Card>
          );
        })}
      </div>

      {/* certificate modal */}
      <Modal open={!!open} onClose={() => setOpenId(null)} wide label="Certificate of achievement">
        {open && sheet && (
          <div className="p-5">
            <motion.div
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ type: "spring", stiffness: 200, damping: 22 }}
            >
              {sheet}
            </motion.div>
            <div className="no-print mt-4 flex flex-wrap justify-end gap-3">
              <Link
                to={`/verify/${open.certNo}`}
                onClick={() => setOpenId(null)}
                className={modalLinkCls}
              >
                <ShieldCheck size={16} /> Verify online
              </Link>
              <Button variant="secondary" onClick={() => setOpenId(null)}>
                Close
              </Button>
              <Button onClick={printSheet}>
                <Download size={16} /> Print / save PDF
              </Button>
            </div>
          </div>
        )}
      </Modal>

      {/* print-only copy of the paper (the modal overlay is .no-print) */}
      {open && sheet && <div className="grch-print-cert">{sheet}</div>}
    </div>
  );
};
