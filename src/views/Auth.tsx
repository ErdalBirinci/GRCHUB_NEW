import React from "react";
import { Link, useNavigate } from "react-router-dom";
import { motion } from "motion/react";
import {
  ArrowLeft,
  ArrowRight,
  Ban,
  Check,
  ChevronDown,
  Compass,
  CreditCard,
  Lock,
  Mail,
  ShieldCheck,
  Sparkles,
} from "lucide-react";
import { Button, Field, Logo, Pill, inputCls, Divider, BadgeMedallion } from "../components/ui";
import { useStore } from "../store/StoreContext";
import { RARITY_GRADIENT } from "../data/badges";
import { formatEUR } from "../lib/format";

/* ------------------------------------------------------------
   Split layout
   ------------------------------------------------------------ */

const Panel: React.FC<{
  title: string;
  sub: string;
  /** Wider content column (checkout: order summary + payment form side by side). */
  wide?: boolean;
  children: React.ReactNode;
}> = ({ title, sub, wide, children }) => (
  <div className="min-h-screen grid lg:grid-cols-2">
    {/* brand side */}
    <aside className="relative hidden lg:flex flex-col justify-between p-12 bg-navy-900 text-white overflow-hidden">
      <div className="absolute inset-0 dotgrid opacity-25" />
      <div
        className="absolute -top-32 -left-24 size-[420px] rounded-full blur-[100px] opacity-45"
        style={{ background: "radial-gradient(circle, #ff7a18 0%, transparent 65%)" }}
      />
      <div
        className="absolute -bottom-40 -right-20 size-[380px] rounded-full blur-[100px] opacity-40"
        style={{ background: "radial-gradient(circle, #2f9bff 0%, transparent 65%)" }}
      />

      <Link to="/" className="relative">
        <Logo light />
      </Link>

      <div className="relative">
        <h2 className="text-[40px] leading-[1.08] font-bold tracking-[-0.035em] max-w-md">
          Six levels. 24 weeks. <span className="text-flame-400">One rank.</span>
        </h2>
        <p className="mt-4 text-[16px] text-navy-200 max-w-md leading-relaxed">
          Join learners who practised their way into governance, risk and compliance — with
          badges, streaks and certificates to prove every step.
        </p>

        <div className="mt-8 flex gap-4">
          {["compass", "radar", "scroll"].map((icon, i) => (
            <div key={icon} className="flex flex-col items-center gap-2 w-24 text-center">
              <BadgeMedallion
                icon={icon}
                colors={RARITY_GRADIENT[(["common", "rare", "epic"] as const)[i]]}
                size={56}
              />
              <span className="text-[12px] text-navy-300 font-semibold">
                {["Explorer", "Risk Scout", "Practitioner"][i]}
              </span>
            </div>
          ))}
        </div>
      </div>

      <p className="relative text-[13px] text-navy-400">
        © {new Date().getFullYear()} GRCHub · Governance, Risk &amp; Compliance
      </p>
    </aside>

    {/* form side */}
    <main className="flex flex-col bg-white">
      <div className="lg:hidden px-6 pt-6">
        <Link to="/">
          <Logo />
        </Link>
      </div>
      <div className="flex-1 grid place-items-center px-6 py-10">
        <div className={wide ? "w-full max-w-[980px]" : "w-full max-w-[420px]"}>
          <Link
            to="/"
            className="inline-flex items-center gap-1.5 text-[13.5px] font-semibold text-ink-mute hover:text-ink transition mb-6"
          >
            <ArrowLeft size={15} /> Back to home
          </Link>
          <h1 className="text-[30px] font-bold tracking-[-0.03em]">{title}</h1>
          <p className="mt-1.5 text-[15px] text-ink-soft">{sub}</p>
          <div className="mt-7">{children}</div>
        </div>
      </div>
    </main>
  </div>
);

const ErrorNote: React.FC<{ msg?: string }> = ({ msg }) =>
  msg ? (
    <motion.p
      initial={{ opacity: 0, y: -6 }}
      animate={{ opacity: 1, y: 0 }}
      className="mb-4 rounded-2xl bg-rose-100 text-rose-500 px-4 py-3 text-[13.5px] font-semibold"
    >
      {msg}
    </motion.p>
  ) : null;

/* ------------------------------------------------------------
   Login
   ------------------------------------------------------------ */

export const Login: React.FC = () => {
  const { login } = useStore();
  const nav = useNavigate();
  const [email, setEmail] = React.useState("");
  const [password, setPassword] = React.useState("");
  const [error, setError] = React.useState<string | undefined>();

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    const r = login(email, password);
    if (!r.ok) return setError(r.error);
    nav(email.toLowerCase() === "admin@grchub.io" ? "/admin" : "/app");
  };

  const quick = (mail: string, pass: string) => {
    setEmail(mail);
    setPassword(pass);
    const r = login(mail, pass);
    if (r.ok) nav(mail === "admin@grchub.io" ? "/admin" : "/app");
  };

  return (
    <Panel title="Welcome back" sub="Sign in to continue your journey.">
      <ErrorNote msg={error} />
      <form onSubmit={submit} className="space-y-4">
        <Field label="Email">
          <input
            className={inputCls}
            type="email"
            autoComplete="email"
            placeholder="you@company.com"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />
        </Field>
        <Field label="Password">
          <input
            className={inputCls}
            type="password"
            autoComplete="current-password"
            placeholder="••••••••"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
          />
        </Field>
        <Button type="submit" size="lg" className="w-full">
          Sign in <ArrowRight size={17} />
        </Button>
      </form>

      <Divider label="or try a demo account" />

      <div className="grid gap-2.5">
        <button
          onClick={() => quick("demo@grchub.io", "demo1234")}
          className="w-full flex items-center justify-between rounded-2xl border border-line px-4 py-3.5 hover:border-flame-300 hover:bg-flame-50 transition group"
        >
          <span className="text-left">
            <span className="block text-[14.5px] font-bold">Learner demo</span>
            <span className="block text-[12.5px] text-ink-mute">demo@grchub.io · Level 1 done</span>
          </span>
          <ArrowRight size={17} className="text-ink-mute group-hover:text-flame-500 transition" />
        </button>
        <button
          onClick={() => quick("admin@grchub.io", "admin1234")}
          className="w-full flex items-center justify-between rounded-2xl border border-line px-4 py-3.5 hover:border-navy-300 hover:bg-navy-50 transition group"
        >
          <span className="text-left">
            <span className="block text-[14.5px] font-bold">Admin demo</span>
            <span className="block text-[12.5px] text-ink-mute">admin@grchub.io · Full console</span>
          </span>
          <ShieldCheck size={17} className="text-ink-mute group-hover:text-navy-600 transition" />
        </button>
      </div>

      <p className="mt-6 text-center text-[14px] text-ink-soft">
        New here?{" "}
        <Link to="/signup" className="font-bold text-flame-600 hover:underline">
          Create an account
        </Link>
      </p>
    </Panel>
  );
};

/* ------------------------------------------------------------
   Signup
   ------------------------------------------------------------ */

/** Mirrors views/Placement.tsx — same localStorage contract. */
const PLACEMENT_KEY = "grchub.placement.v1";

const hasPlacementResult = (): boolean => {
  try {
    return localStorage.getItem(PLACEMENT_KEY) !== null;
  } catch {
    return false;
  }
};

export const Signup: React.FC = () => {
  const { signup } = useStore();
  const nav = useNavigate();
  const [name, setName] = React.useState("");
  const [email, setEmail] = React.useState("");
  const [password, setPassword] = React.useState("");
  const [error, setError] = React.useState<string | undefined>();

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    const r = signup(name, email, password);
    if (!r.ok) return setError(r.error);
    // New learners get calibrated first; returning ones keep the old path.
    nav(hasPlacementResult() ? "/checkout" : "/app/placement");
  };

  return (
    <Panel title="Create your account" sub="Join in under a minute — then find your level.">
      <ErrorNote msg={error} />
      <form onSubmit={submit} className="space-y-4">
        <Field label="Full name">
          <input
            className={inputCls}
            placeholder="Alex Rivera"
            value={name}
            onChange={(e) => setName(e.target.value)}
            required
          />
        </Field>
        <Field label="Email">
          <input
            className={inputCls}
            type="email"
            autoComplete="email"
            placeholder="you@company.com"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />
        </Field>
        <Field label="Password" hint="At least 6 characters.">
          <input
            className={inputCls}
            type="password"
            autoComplete="new-password"
            placeholder="••••••••"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
          />
        </Field>
        <Button type="submit" size="lg" className="w-full">
          Continue <ArrowRight size={17} />
        </Button>
      </form>

      <p className="mt-5 flex items-center justify-center gap-1.5 text-[13px] text-ink-mute text-center">
        <Compass size={13} className="shrink-0" /> Not sure where to start? Take the 2-minute
        placement test.
      </p>

      <p className="mt-4 flex items-center justify-center gap-1.5 text-[13px] text-ink-mute">
        <Lock size={13} /> Demo environment — nothing is charged.
      </p>

      <p className="mt-5 text-center text-[14px] text-ink-soft">
        Already a member?{" "}
        <Link to="/login" className="font-bold text-flame-600 hover:underline">
          Sign in
        </Link>
      </p>
    </Panel>
  );
};

/* ------------------------------------------------------------
   Checkout
   ------------------------------------------------------------ */

const cardDigits = (v: string) => v.replace(/\D/g, "");

/** Digits only, capped at 19, grouped in 4s: "4242 4242 4242 4242". */
const formatCardNumber = (v: string) =>
  cardDigits(v).slice(0, 19).replace(/(.{4})/g, "$1 ").trim();

type CardBrand = "visa" | "mastercard" | "unknown";

/** Cheap prefix detection — Visa (4…) and Mastercard (51–55, 2221–2720). */
const detectBrand = (v: string): CardBrand => {
  const d = cardDigits(v);
  if (/^4/.test(d)) return "visa";
  if (/^(5[1-5]|2(2[2-9]|[3-6]\d|7[01]|720))/.test(d)) return "mastercard";
  return "unknown";
};

/** Luhn checksum so fat-fingered numbers are caught before "processing". */
const luhnOk = (v: string): boolean => {
  const d = cardDigits(v);
  if (d.length < 13) return false;
  let sum = 0;
  for (let i = 0; i < d.length; i++) {
    let n = Number(d[d.length - 1 - i]);
    if (i % 2 === 1) {
      n *= 2;
      if (n > 9) n -= 9;
    }
    sum += n;
  }
  return sum % 10 === 0;
};

/** Auto-insert the slash while typing: "12" → "12/" → "12/34". */
const formatExpiry = (v: string) => {
  const d = cardDigits(v).slice(0, 4);
  return d.length <= 2 ? d : `${d.slice(0, 2)}/${d.slice(2)}`;
};

const validateCard = (v: string): string | undefined => {
  const d = cardDigits(v);
  if (!d) return "Card number is required.";
  if (d.length < 13) return "Enter the full card number (13–19 digits).";
  if (!luhnOk(d)) return "That card number isn't valid — check for typos.";
  return undefined;
};

const validateExpiry = (v: string): string | undefined => {
  const m = /^(\d{2})\/(\d{2})$/.exec(v);
  if (!m) return "Use MM/YY, e.g. 04/29.";
  const month = Number(m[1]);
  if (month < 1 || month > 12) return "Month must be between 01 and 12.";
  // Cards are valid through the end of the printed month.
  const validUntil = new Date(2000 + Number(m[2]), month, 1);
  if (validUntil.getTime() <= Date.now()) return "This card has expired.";
  return undefined;
};

const validateCvc = (v: string): string | undefined =>
  /^\d{3,4}$/.test(v) ? undefined : "3–4 digits.";

const validateHolder = (v: string): string | undefined =>
  v.trim().length >= 2 ? undefined : "Name as printed on the card.";

const validateCountry = (v: string): string | undefined =>
  v ? undefined : "Select a billing country.";

type CardErrors = {
  card?: string;
  exp?: string;
  cvc?: string;
  holder?: string;
  country?: string;
};

const ERROR_LABELS: Record<keyof CardErrors, string> = {
  card: "card number",
  exp: "expiry",
  cvc: "CVC",
  holder: "name on card",
  country: "country",
};

const COUNTRIES: ReadonlyArray<readonly [string, string]> = [
  ["DE", "Germany"],
  ["FR", "France"],
  ["NL", "Netherlands"],
  ["ES", "Spain"],
  ["IT", "Italy"],
  ["PL", "Poland"],
  ["IE", "Ireland"],
  ["AT", "Austria"],
  ["BE", "Belgium"],
  ["PT", "Portugal"],
  ["SE", "Sweden"],
  ["DK", "Denmark"],
  ["FI", "Finland"],
  ["CZ", "Czechia"],
  ["GR", "Greece"],
  ["RO", "Romania"],
  ["OTHER", "Other"],
];

/** Post-payment beat: big check, warm welcome, one clear next step. */
const CheckoutSuccess: React.FC<{ firstName: string }> = ({ firstName }) => {
  const nav = useNavigate();
  return (
    <div className="min-h-screen grid place-items-center bg-canvas px-6 py-12">
      <div className="w-full max-w-[460px] text-center">
        <motion.span
          initial={{ scale: 0.35, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ type: "spring", stiffness: 220, damping: 15 }}
          className="mx-auto grid size-20 place-items-center rounded-full bg-gradient-to-b from-mint-400 to-mint-500 text-white shadow-[0_18px_36px_-14px_rgba(16,185,129,0.85)]"
        >
          <Check size={40} strokeWidth={3} />
        </motion.span>
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.12, duration: 0.35 }}
        >
          <h1 className="mt-6 text-[32px] font-bold tracking-[-0.03em]">
            Welcome aboard{firstName ? `, ${firstName}` : ""}!
          </h1>
          <p className="mt-2.5 text-[15.5px] text-ink-soft leading-relaxed">
            Your GRCHub Monthly membership is active and a demo invoice has been added to your
            account. All 6 levels, badges and labs are unlocked.
          </p>
          <Button size="lg" className="mt-7 w-full" onClick={() => nav("/app?welcome=1")}>
            Start learning <ArrowRight size={17} />
          </Button>
          <p className="mt-4 inline-flex items-center gap-1.5 text-[12.5px] text-ink-mute">
            <Lock size={13} /> Demo payment — nothing was charged.
          </p>
        </motion.div>
      </div>
    </div>
  );
};

export const Checkout: React.FC = () => {
  const { user, subscribe, state } = useStore();
  const nav = useNavigate();
  const [card, setCard] = React.useState("");
  const [exp, setExp] = React.useState("");
  const [cvc, setCvc] = React.useState("");
  const [holder, setHolder] = React.useState(user?.name ?? "");
  const [country, setCountry] = React.useState("");
  const [touched, setTouched] = React.useState<Record<keyof CardErrors, boolean>>({
    card: false,
    exp: false,
    cvc: false,
    holder: false,
    country: false,
  });
  const [phase, setPhase] = React.useState<"form" | "processing" | "success">("form");

  React.useEffect(() => {
    if (!user) nav("/signup");
  }, [user, nav]);

  if (!user) return null;

  if (phase === "success") {
    return <CheckoutSuccess firstName={user.name.trim().split(/\s+/)[0] ?? ""} />;
  }

  const errors: CardErrors = {
    card: validateCard(card),
    exp: validateExpiry(exp),
    cvc: validateCvc(cvc),
    holder: validateHolder(holder),
    country: validateCountry(country),
  };
  const valid = Object.values(errors).every((e) => !e);
  const missing = (Object.keys(ERROR_LABELS) as (keyof CardErrors)[])
    .filter((k) => errors[k])
    .map((k) => ERROR_LABELS[k]);

  const blur = (key: keyof CardErrors) => () => setTouched((t) => ({ ...t, [key]: true }));
  const showErr = (key: keyof CardErrors) =>
    touched[key] && errors[key] ? (
      <span className="mt-1.5 block text-[12.5px] font-semibold text-rose-500">{errors[key]}</span>
    ) : null;
  const invalidCls = (key: keyof CardErrors) =>
    touched[key] && errors[key] ? "border-rose-500 focus:border-rose-500 focus:ring-rose-100" : "";

  const pay = (e: React.FormEvent) => {
    e.preventDefault();
    setTouched({ card: true, exp: true, cvc: true, holder: true, country: true });
    if (!valid) return;
    setPhase("processing");
    window.setTimeout(() => {
      subscribe();
      setPhase("success");
    }, 850);
  };

  const price = state.settings.monthlyPrice;
  const brand = detectBrand(card);

  return (
    <Panel title="Start your membership" sub="Step 2 of 2 — full access, cancel any time." wide>
      <div className="grid gap-6 lg:grid-cols-2 lg:items-start">
        {/* Order summary — above the form on mobile, sticky on desktop */}
        <aside className="order-1 lg:order-2 lg:sticky lg:top-8">
          <div className="rounded-3xl border border-line bg-white p-5 shadow-card">
            <p className="text-[12px] font-bold uppercase tracking-[0.14em] text-flame-600">
              Order summary
            </p>

            <div className="mt-4 flex items-start justify-between gap-4">
              <div>
                <p className="text-[15px] font-bold">GRCHub Monthly</p>
                <p className="mt-0.5 text-[13px] text-ink-mute">
                  All 6 levels · {state.settings.trialDays}-day guarantee
                </p>
              </div>
              <p className="text-[15px] font-semibold tabular-nums">{formatEUR(price)}</p>
            </div>

            <div className="mt-3 flex flex-wrap gap-1.5">
              <Pill tone="mint">
                <Check size={12} /> 6 certificates
              </Pill>
              <Pill tone="sky">12 badges</Pill>
              <Pill tone="grape">Labs &amp; games</Pill>
            </div>

            <div className="mt-4 space-y-2 border-t border-dashed border-line pt-4 text-[13.5px]">
              <div className="flex items-baseline justify-between gap-4 text-ink-mute">
                <span>VAT</span>
                <span>Included where applicable</span>
              </div>
              <div className="flex items-baseline justify-between gap-4">
                <span className="font-bold">Total due today</span>
                <span className="text-[22px] font-bold tabular-nums">{formatEUR(price)}</span>
              </div>
              <p className="text-[12.5px] text-ink-mute">Renews monthly · cancel any time</p>
            </div>

            <div className="mt-4 grid grid-cols-3 gap-2 border-t border-line pt-4 text-center text-[11.5px] font-semibold text-ink-soft">
              <span className="flex flex-col items-center gap-1.5">
                <Ban size={15} className="text-mint-500" /> Cancel anytime
              </span>
              <span className="flex flex-col items-center gap-1.5">
                <Lock size={15} className="text-mint-500" /> Secure (demo) payment
              </span>
              <span className="flex flex-col items-center gap-1.5">
                <Mail size={15} className="text-mint-500" /> Invoice emailed
              </span>
            </div>
          </div>

          <p className="mt-3 rounded-2xl border border-line bg-navy-50 px-4 py-3 text-[12.5px] leading-relaxed text-ink-soft">
            <span className="font-bold text-ink">Demo checkout</span> — use 4242 4242 4242 4242 or
            any test number. Nothing is charged.
          </p>
        </aside>

        {/* Payment form */}
        <form onSubmit={pay} noValidate className="order-2 lg:order-1 space-y-4">
          <Field label="Card number">
            <div className="relative">
              <input
                className={`${inputCls} pr-[100px] font-mono tracking-[0.08em] ${invalidCls("card")}`}
                inputMode="numeric"
                autoComplete="cc-number"
                placeholder="4242 4242 4242 4242"
                value={card}
                onChange={(e) => setCard(formatCardNumber(e.target.value))}
                onBlur={blur("card")}
                aria-invalid={touched.card && !!errors.card}
                required
              />
              <span className="pointer-events-none absolute right-3 top-1/2 flex -translate-y-1/2 items-center gap-2">
                <CreditCard size={18} className="text-ink-mute" />
                {brand !== "unknown" && (
                  <span
                    className={`rounded-md px-2 py-1 text-[10px] font-extrabold tracking-[0.08em] ${
                      brand === "visa"
                        ? "bg-[#1a2f57] text-white"
                        : "bg-[#fde4e8] text-[#b3233c]"
                    }`}
                  >
                    {brand === "visa" ? "VISA" : "MC"}
                  </span>
                )}
              </span>
            </div>
            {showErr("card")}
          </Field>

          <div className="grid grid-cols-2 gap-4">
            <Field label="Expiry">
              <input
                className={`${inputCls} font-mono ${invalidCls("exp")}`}
                inputMode="numeric"
                autoComplete="cc-exp"
                placeholder="MM/YY"
                value={exp}
                onChange={(e) => setExp(formatExpiry(e.target.value))}
                onBlur={blur("exp")}
                aria-invalid={touched.exp && !!errors.exp}
                required
              />
              {showErr("exp")}
            </Field>
            <Field label="CVC">
              <input
                className={`${inputCls} font-mono ${invalidCls("cvc")}`}
                inputMode="numeric"
                autoComplete="cc-csc"
                placeholder="123"
                value={cvc}
                onChange={(e) => setCvc(e.target.value.replace(/\D/g, "").slice(0, 4))}
                onBlur={blur("cvc")}
                aria-invalid={touched.cvc && !!errors.cvc}
                required
              />
              {showErr("cvc")}
            </Field>
          </div>

          <Field label="Name on card">
            <input
              className={`${inputCls} ${invalidCls("holder")}`}
              autoComplete="cc-name"
              placeholder="Alex Rivera"
              value={holder}
              onChange={(e) => setHolder(e.target.value)}
              onBlur={blur("holder")}
              aria-invalid={touched.holder && !!errors.holder}
              required
            />
            {showErr("holder")}
          </Field>

          <Field label="Billing country">
            <div className="relative">
              <select
                className={`${inputCls} appearance-none pr-10 ${invalidCls("country")}`}
                value={country}
                onChange={(e) => setCountry(e.target.value)}
                onBlur={blur("country")}
                aria-invalid={touched.country && !!errors.country}
                required
              >
                <option value="" disabled>
                  Select country…
                </option>
                {COUNTRIES.map(([code, name]) => (
                  <option key={code} value={code}>
                    {name}
                  </option>
                ))}
              </select>
              <ChevronDown
                size={17}
                className="pointer-events-none absolute right-4 top-1/2 -translate-y-1/2 text-ink-mute"
              />
            </div>
            {showErr("country")}
          </Field>

          <Button type="submit" size="lg" className="w-full" disabled={!valid || phase !== "form"}>
            {phase === "processing" ? (
              <>
                <span className="size-4 rounded-full border-2 border-white/40 border-t-white animate-[grc-spin_0.7s_linear_infinite]" />
                Processing…
              </>
            ) : (
              <>
                <Sparkles size={17} /> Pay {formatEUR(price)} &amp; start
              </>
            )}
          </Button>

          {!valid && missing.length > 0 && (
            <p className="text-center text-[12.5px] text-ink-mute">
              Still needed: {missing.join(", ")}.
            </p>
          )}

          <p className="flex items-center justify-center gap-1.5 text-center text-[12.5px] text-ink-mute">
            <Lock size={13} className="shrink-0" /> Payments are simulated — your card details
            never leave the browser.
          </p>
        </form>
      </div>
    </Panel>
  );
};
