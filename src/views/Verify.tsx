import React from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import { ArrowLeft, Check, Printer, Search, ShieldAlert, ShieldCheck } from "lucide-react";
import { useStore } from "../store/StoreContext";
import { LEVELS_ALL } from "../data/curriculum";
import { formatDate, formatNumber } from "../lib/format";
import { Button, Logo, inputCls } from "../components/ui";
import { cx } from "../lib/cn";
import "../styles/verify.css";

/**
 * Public credential verification — anyone holding a certificate ID can
 * check that `GRCH-YYYY-L#-####` was actually issued by GRCHub.
 * Route: #/verify/:certNo? (no param → search form, with param → lookup)
 */

/** IDs are matched case-insensitively but stored/displayed canonically. */
const normalize = (raw?: string): string => (raw ?? "").trim().toUpperCase();

const PROOFS = [
  "The holder completed every lesson of that level and passed its checkpoint.",
  "The final score and issue date were recorded by GRCHub when the level was completed.",
  "Credentials are numbered sequentially — one per level of the 24-week programme.",
];

const TIPS = [
  "Check the format — IDs look like GRCH-2026-L2-0042, dashes included.",
  "Credentials are issued only after a level is completed in full: every lesson plus the checkpoint.",
  "Copy the ID straight from the certificate to avoid typos.",
];

const linkBtnCls =
  "flex-1 h-11 inline-flex items-center justify-center gap-2 rounded-full border border-line bg-white px-5 text-[15px] font-semibold text-ink transition-all duration-200 hover:border-navy-200 hover:bg-navy-50 active:scale-[0.97]";

export const Verify: React.FC = () => {
  const { certNo } = useParams<{ certNo?: string }>();
  const { state } = useStore();
  const nav = useNavigate();

  const wanted = normalize(certNo);
  const [query, setQuery] = React.useState<string>(wanted);

  /* keep the field in sync when the URL changes (check another → /verify) */
  React.useEffect(() => setQuery(wanted), [wanted]);

  const cert = React.useMemo(
    () =>
      wanted ? state.certificates.find((c) => normalize(c.certNo) === wanted) : undefined,
    [state.certificates, wanted],
  );
  const level = cert ? LEVELS_ALL.find((l) => l.id === cert.levelId) : undefined;

  const onSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const code = normalize(query);
    if (code) nav(`/verify/${encodeURIComponent(code)}`);
  };

  /* ------------------------------------------------------------
     Panels
     ------------------------------------------------------------ */

  const search = (
    <>
      <div>
        <p className="text-[11px] font-bold uppercase tracking-[0.16em] text-flame-600">
          Look up
        </p>
        <h2 className="text-[21px] font-bold mt-1.5">Enter a credential ID</h2>
        <p className="text-[14px] text-ink-soft mt-1.5">
          The ID sits at the bottom of the certificate, under{" "}
          <span className="font-semibold">credential id</span>.
        </p>
      </div>

      <form onSubmit={onSubmit} className="mt-5">
        <label
          htmlFor="grch-credential-id"
          className="block text-[13px] font-semibold text-ink-soft mb-1.5"
        >
          Credential ID
        </label>
        <div className="flex flex-col sm:flex-row gap-2.5">
          <input
            id="grch-credential-id"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="GRCH-2026-L2-0042"
            autoComplete="off"
            autoCapitalize="characters"
            spellCheck={false}
            aria-describedby="grch-credential-hint"
            className={cx(inputCls, "verify-input font-mono")}
          />
          <Button
            type="submit"
            disabled={!query.trim()}
            className="w-full sm:w-auto sm:shrink-0"
          >
            <Search size={16} /> Verify credential
          </Button>
        </div>
        <p id="grch-credential-hint" className="mt-2 text-[12.5px] text-ink-mute">
          Format <span className="font-mono font-semibold text-ink-soft">GRCH-YYYY-L#-####</span>{" "}
          · dashes included, letters are case-insensitive.
        </p>
      </form>

      <div className="mt-6 rounded-2xl border border-line bg-navy-50/60 p-4">
        <p className="text-[13.5px] font-bold text-ink">What a GRCHub credential proves</p>
        <ul className="mt-2.5 space-y-2">
          {PROOFS.map((text) => (
            <li key={text} className="flex items-start gap-2.5 text-[13.5px] text-ink-soft">
              <span className="mt-[3px] grid size-[17px] shrink-0 place-items-center rounded-full bg-mint-100 text-[#07805c]">
                <Check size={11} strokeWidth={3} />
              </span>
              <span>{text}</span>
            </li>
          ))}
        </ul>
      </div>
    </>
  );

  const verified = cert && (
    <>
      <div className="text-center">
        <span className="verify-seal mx-auto grid size-[74px] place-items-center rounded-full bg-gradient-to-br from-mint-400 to-mint-500 text-white shadow-[0_18px_34px_-16px_rgba(16,185,129,0.95)]">
          <Check size={38} strokeWidth={3} />
        </span>
        <p className="mt-5 flex items-center justify-center gap-1.5 text-[11.5px] font-bold uppercase tracking-[0.16em] text-[#066c4e]">
          <ShieldCheck size={14} /> Credential verified
        </p>
        <h2 className="mt-2 text-[27px] font-bold leading-tight tracking-[-0.03em]">
          {cert.holderName}
        </h2>
        <p className="mt-1 text-[16.5px] font-semibold text-flame-600">{cert.title}</p>
        <p className="mt-0.5 text-[13.5px] text-ink-mute">
          {level ? `Level ${level.index} — ${level.title}` : "GRCHub level credential"}
        </p>
      </div>

      <div className="mt-6 grid grid-cols-2 gap-3 text-left">
        <div className="rounded-2xl border border-line bg-navy-50/60 px-4 py-3">
          <p className="text-[10.5px] font-bold uppercase tracking-[0.14em] text-ink-mute">
            Issued
          </p>
          <p className="mt-1 text-[15px] font-bold text-ink">{formatDate(cert.issuedAt)}</p>
        </div>
        <div className="rounded-2xl border border-line bg-navy-50/60 px-4 py-3">
          <p className="text-[10.5px] font-bold uppercase tracking-[0.14em] text-ink-mute">
            Final score
          </p>
          <p className="mt-1 text-[15px] font-bold text-ink">{formatNumber(cert.finalScore)}%</p>
        </div>
        <div className="col-span-2 flex items-center justify-between gap-3 rounded-2xl border border-line bg-navy-50/60 px-4 py-3">
          <div className="min-w-0">
            <p className="text-[10.5px] font-bold uppercase tracking-[0.14em] text-ink-mute">
              Credential ID
            </p>
            <p className="mt-1 break-words font-mono text-[15px] font-bold text-navy-600">
              {cert.certNo}
            </p>
          </div>
          <span className="grid size-9 shrink-0 place-items-center rounded-xl bg-mint-100 text-[#07805c]">
            <ShieldCheck size={18} />
          </span>
        </div>
      </div>

      <div className="no-print mt-6 flex flex-col gap-3 sm:flex-row">
        <Button className="flex-1" onClick={() => window.print()}>
          <Printer size={16} /> Print
        </Button>
        <Link to="/verify" className={linkBtnCls}>
          <ArrowLeft size={16} /> Check another
        </Link>
      </div>

      <p className="mt-4 text-center text-[12.5px] text-ink-mute">
        Issued {formatDate(cert.issuedAt)} · confirmed against the GRCHub register on{" "}
        {formatDate(Date.now())}
      </p>
    </>
  );

  const notFound = (
    <>
      <div className="flex items-start gap-3.5">
        <span className="grid size-11 shrink-0 place-items-center rounded-2xl bg-rose-100 text-rose-500">
          <ShieldAlert size={22} />
        </span>
        <div className="min-w-0">
          <p className="text-[11.5px] font-bold uppercase tracking-[0.14em] text-[#b0173c]">
            Not found
          </p>
          <h2 className="mt-1 text-[20px] font-bold">No credential matches this ID</h2>
          <p className="mt-1.5 text-[14px] text-ink-soft">
            We checked every credential GRCHub has issued — nothing matches{" "}
            <span className="break-words font-mono font-semibold text-ink">{wanted}</span>.
          </p>
        </div>
      </div>

      <ul className="mt-5 space-y-2.5 rounded-2xl border border-line bg-navy-50/60 p-4">
        {TIPS.map((text) => (
          <li key={text} className="flex items-start gap-2.5 text-[13.5px] text-ink-soft">
            <span className="mt-[7px] size-1.5 shrink-0 rounded-full bg-flame-500" />
            <span>{text}</span>
          </li>
        ))}
      </ul>

      <div className="no-print mt-6 flex flex-col gap-3 sm:flex-row">
        <Link to="/verify" className={linkBtnCls}>
          <Search size={16} /> Check another
        </Link>
        <button type="button" onClick={() => window.history.back()} className={linkBtnCls}>
          <ArrowLeft size={16} /> Go back
        </button>
      </div>
    </>
  );

  const panel = wanted ? (cert ? verified : notFound) : search;

  /* ------------------------------------------------------------
     Shell
     ------------------------------------------------------------ */

  return (
    <div className="verify-page flex min-h-screen flex-col bg-canvas">
      <div className="verify-hero relative overflow-hidden bg-gradient-to-br from-navy-800 to-navy-950">
        <div className="absolute inset-0 dotgrid opacity-20" />
        <div
          className="pointer-events-none absolute -top-28 right-[-70px] size-72 rounded-full opacity-40 blur-[80px]"
          style={{ background: "radial-gradient(circle, #ff7a18, transparent 70%)" }}
        />
        <div className="relative mx-auto w-full max-w-[600px] px-5 pt-6 pb-16 sm:pb-20">
          <div className="flex items-center justify-between gap-4">
            <Link to="/" aria-label="GRCHub home">
              <Logo light size={26} />
            </Link>
            <span className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-white/5 px-3 py-1 text-[10.5px] font-bold uppercase tracking-[0.14em] text-white/85">
              <ShieldCheck size={13} className="text-mint-400" /> Public register
            </span>
          </div>

          <p className="mt-8 text-[11px] font-bold uppercase tracking-[0.18em] text-flame-400">
            Credential verification
          </p>
          <h1 className="mt-1.5 text-[26px] font-bold leading-tight tracking-[-0.03em] text-white sm:text-[30px]">
            {wanted ? "Check this credential" : "Verify a GRCHub credential"}
          </h1>
          <p className="mt-2 max-w-[440px] text-[14.5px] text-navy-200">
            {wanted
              ? "An independent check against the GRCHub credential register."
              : "Anyone holding a GRCHub certificate can confirm it here — no account required."}
          </p>
        </div>
      </div>

      <main className="verify-main relative z-10 -mt-9 flex-1 px-4 pb-14 sm:px-6">
        <div className="verify-card card mx-auto w-full max-w-[600px] p-5 sm:p-7">
          <div className="stagger" key={wanted || "search"}>
            {panel}
          </div>
        </div>

        <p className="verify-foot mx-auto mt-5 max-w-[600px] text-center text-[12.5px] leading-relaxed text-ink-mute">
          GRCHub issues one credential per completed level of the 24-week programme. Questions
          about a result?{" "}
          <a
            href="mailto:support@grchub.io"
            className="font-semibold text-flame-600 hover:underline"
          >
            support@grchub.io
          </a>
        </p>
      </main>
    </div>
  );
};
