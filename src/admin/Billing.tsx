import React from "react";
import { useNavigate } from "react-router-dom";
import { Download, Receipt, RotateCcw, TrendingUp } from "lucide-react";
import { useStore } from "../store/StoreContext";
import { metrics } from "../store/selectors";
import { Avatar, Button, Card, Pill, StatCard, inputCls } from "../components/ui";
import { AreaChart } from "./charts";
import { formatDate, formatEUR, timeAgo } from "../lib/format";
import { cx } from "../lib/cn";

type StatusFilter = "all" | "paid" | "refunded" | "failed";

export const AdminSubscriptions: React.FC = () => {
  const { state, refundInvoice, updateUser } = useStore();
  const nav = useNavigate();
  const m = React.useMemo(() => metrics(state), [state]);

  const [q, setQ] = React.useState("");
  const [status, setStatus] = React.useState<StatusFilter>("all");
  const [page, setPage] = React.useState(0);
  const PAGE = 14;

  const rows = React.useMemo(() => {
    const term = q.trim().toLowerCase();
    return state.invoices.filter((inv) => {
      if (status !== "all" && inv.status !== status) return false;
      if (!term) return true;
      const u = state.users.find((x) => x.id === inv.userId);
      return (
        inv.id.toLowerCase().includes(term) ||
        (u && `${u.name} ${u.email}`.toLowerCase().includes(term))
      );
    });
  }, [state.invoices, state.users, q, status]);

  React.useEffect(() => setPage(0), [q, status]);
  const pages = Math.max(1, Math.ceil(rows.length / PAGE));
  const pageRows = rows.slice(page * PAGE, page * PAGE + PAGE);

  const userById = (id: string) => state.users.find((u) => u.id === id);

  const exportCsv = () => {
    const head = "invoice,user,email,date,amount,currency,status\n";
    const body = rows
      .map((i) => {
        const u = userById(i.userId);
        return [i.id, u?.name ?? "", u?.email ?? "", new Date(i.date).toISOString().slice(0, 10), i.amount, i.currency, i.status].join(",");
      })
      .join("\n");
    const blob = new Blob([head + body], { type: "text/csv" });
    const a = document.createElement("a");
    a.href = URL.createObjectURL(blob);
    a.download = "grchub-invoices.csv";
    a.click();
  };

  const totals = {
    paid: state.invoices.filter((i) => i.status === "paid").length,
    refunded: state.invoices.filter((i) => i.status === "refunded").length,
    revenue: state.invoices.filter((i) => i.status === "paid").reduce((s, i) => s + i.amount, 0),
  };

  const upcoming = state.users
    .filter((u) => u.plan === "monthly" && u.renewsAt && !u.cancelAtPeriodEnd)
    .sort((a, b) => (a.renewsAt ?? 0) - (b.renewsAt ?? 0))
    .slice(0, 6);

  return (
    <div className="stagger">
      <div className="flex flex-wrap items-end justify-between gap-4 mb-5">
        <div>
          <p className="text-[13px] font-semibold text-flame-600">Revenue</p>
          <h1 className="text-[28px] font-bold tracking-[-0.03em] mt-0.5">Subscriptions</h1>
          <p className="text-[14.5px] text-ink-soft mt-1">
            Every recurring charge, refund and renewal across the platform.
          </p>
        </div>
        <Button variant="secondary" size="sm" onClick={exportCsv}>
          <Download size={15} /> Export invoices
        </Button>
      </div>

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-5">
        <StatCard label="MRR" value={formatEUR(m.mrr, 0)} delta="+8.4%" tone="flame" hint={`${m.activeSubs} paying`} />
        <StatCard label="Lifetime revenue" value={formatEUR(totals.revenue, 0)} tone="mint" hint={`${state.invoices.length} invoices`} />
        <StatCard label="Refunds" value={`${totals.refunded}`} tone="grape" hint="issued to date" />
        <StatCard label="Upcoming renewals" value={`${upcoming.length}`} tone="sky" hint="next 30 days" />
      </div>

      <Card className="p-5 mb-5">
        <div className="flex items-center justify-between mb-1">
          <div>
            <h3 className="text-[17px] font-bold">Billing volume</h3>
            <p className="text-[13px] text-ink-mute">Monthly recognised revenue</p>
          </div>
          <Pill tone="flame">
            <TrendingUp size={13} /> {formatEUR(state.settings.monthlyPrice)}/user
          </Pill>
        </div>
        <AreaChart data={m.revenueSeries} format={(n) => formatEUR(n, 0)} stroke="#10b981" fill="rgba(16,185,129,0.18)" />
      </Card>

      <div className="grid lg:grid-cols-[1fr_320px] gap-4">
        {/* invoices */}
        <Card className="overflow-hidden">
          <div className="flex flex-wrap items-center gap-3 px-5 py-4 border-b border-line">
            <h3 className="text-[17px] font-bold flex-1">Invoices</h3>
            <input
              className="h-10 w-52 rounded-full bg-navy-50 border border-line px-4 text-[14px] outline-none focus:border-flame-400"
              placeholder="Search invoice / user…"
              value={q}
              onChange={(e) => setQ(e.target.value)}
            />
            <select
              className="h-10 rounded-full border border-line bg-white px-3.5 text-[13.5px] font-semibold outline-none"
              value={status}
              onChange={(e) => setStatus(e.target.value as StatusFilter)}
            >
              <option value="all">All</option>
              <option value="paid">Paid</option>
              <option value="refunded">Refunded</option>
              <option value="failed">Failed</option>
            </select>
          </div>

          <div className="divide-y divide-line">
            {pageRows.map((inv) => {
              const u = userById(inv.userId);
              return (
                <div
                  key={inv.id}
                  className="grid grid-cols-[110px_1fr_120px_100px_90px_80px] gap-3 items-center px-5 py-3.5 hover:bg-navy-50/70 transition"
                >
                  <span className="text-[13px] font-mono font-semibold">{inv.id}</span>
                  <button
                    className="flex items-center gap-2.5 min-w-0 text-left"
                    onClick={() => nav(`/admin/users?u=${inv.userId}`)}
                  >
                    {u && <Avatar name={u.name} color={u.avatarColor} size={30} />}
                    <span className="min-w-0">
                      <span className="block text-[13.5px] font-semibold truncate">
                        {u?.name ?? "Deleted user"}
                      </span>
                      <span className="block text-[11.5px] text-ink-mute truncate">
                        {u?.email ?? "—"}
                      </span>
                    </span>
                  </button>
                  <span className="text-[13px] text-ink-soft">{formatDate(inv.date)}</span>
                  <span className="text-[14px] font-bold text-right">
                    {formatEUR(inv.amount)}
                  </span>
                  <span className="text-right">
                    <Pill tone={inv.status === "paid" ? "mint" : inv.status === "refunded" ? "gold" : "flame"}>
                      {inv.status}
                    </Pill>
                  </span>
                  <span className="text-right">
                    {inv.status === "paid" ? (
                      <button
                        onClick={() => refundInvoice(inv.id)}
                        className="inline-flex items-center gap-1 text-[12.5px] font-semibold text-ink-mute hover:text-flame-600 transition"
                        title="Issue refund"
                      >
                        <RotateCcw size={14} /> Refund
                      </button>
                    ) : (
                      <span className="text-[12.5px] text-ink-mute">—</span>
                    )}
                  </span>
                </div>
              );
            })}
            {pageRows.length === 0 && (
              <p className="px-5 py-10 text-center text-[14px] text-ink-mute">No invoices found.</p>
            )}
          </div>

          <div className="flex items-center justify-between px-5 py-3 border-t border-line bg-navy-50/50">
            <span className="text-[13px] text-ink-mute">
              {rows.length} invoice{rows.length === 1 ? "" : "s"}
            </span>
            <div className="flex gap-2">
              <Button size="sm" variant="secondary" disabled={page === 0} onClick={() => setPage(page - 1)}>
                Previous
              </Button>
              <Button
                size="sm"
                variant="secondary"
                disabled={page >= pages - 1}
                onClick={() => setPage(page + 1)}
              >
                Next
              </Button>
            </div>
          </div>
        </Card>

        {/* upcoming renewals */}
        <Card className="p-5 h-fit">
          <div className="flex items-center gap-2 mb-4">
            <Receipt size={17} className="text-flame-600" />
            <h3 className="text-[17px] font-bold">Next renewals</h3>
          </div>
          <div className="space-y-3">
            {upcoming.map((u) => (
              <button
                key={u.id}
                onClick={() => nav(`/admin/users?u=${u.id}`)}
                className="w-full flex items-center gap-3 rounded-2xl border border-line px-3.5 py-2.5 hover:border-flame-300 transition text-left"
              >
                <Avatar name={u.name} color={u.avatarColor} size={32} />
                <div className="flex-1 min-w-0">
                  <p className="text-[13.5px] font-semibold truncate">{u.name}</p>
                  <p className="text-[11.5px] text-ink-mute">
                    {u.renewsAt ? formatDate(u.renewsAt) : "—"} · {timeAgo(u.lastActiveAt)}
                  </p>
                </div>
                <span className={cx("text-[13px] font-bold", u.status === "past_due" ? "text-rose-500" : "text-navy-700")}>
                  {formatEUR(u.monthlyPrice, 0)}
                </span>
              </button>
            ))}
          </div>

          <div className="mt-5 rounded-2xl bg-navy-50 p-4">
            <p className="text-[13px] text-ink-soft leading-relaxed">
              Need to change a price globally? Update it in{" "}
              <button
                className="font-bold text-flame-600 hover:underline"
                onClick={() => nav("/admin/settings")}
              >
                Settings
              </button>{" "}
              — existing subscribers keep their rate for the current period.
            </p>
          </div>
        </Card>
      </div>
    </div>
  );
};
