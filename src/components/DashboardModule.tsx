import React, { useEffect, useRef } from "react";
import {
  Sparkles,
  Activity,
  ArrowDownLeft,
  Target,
  ArrowUpRight,
  ShieldCheck,
  ArrowRight,
} from "lucide-react";
import {
  Chart,
  BarController,
  BarElement,
  CategoryScale,
  LinearScale,
  DoughnutController,
  ArcElement,
  Tooltip,
  Legend,
} from "chart.js";
import {
  CATEGORIES,
  CHART_COLORS,
  I18N,
  formatINR,
  getCatLabel,
} from "../data/constants";
import { AppState, FinancialStats, ModuleId } from "../types";

Chart.register(
  BarController,
  BarElement,
  CategoryScale,
  LinearScale,
  DoughnutController,
  ArcElement,
  Tooltip,
  Legend
);

interface DashboardModuleProps {
  state: AppState;
  stats: FinancialStats;
  onSwitchModule: (mod: ModuleId) => void;
  onAskAiDiagnostic: () => void;
  onDepositGoal: (id: string, amt: number) => void;
}

export const DashboardModule: React.FC<DashboardModuleProps> = ({
  state,
  stats,
  onSwitchModule,
  onAskAiDiagnostic,
  onDepositGoal,
}) => {
  const t = I18N[state.lang];
  const barCanvasRef = useRef<HTMLCanvasElement | null>(null);
  const doughnutCanvasRef = useRef<HTMLCanvasElement | null>(null);
  const barChartRef = useRef<Chart | null>(null);
  const doughnutChartRef = useRef<Chart | null>(null);

  const budgetPct =
    state.income > 0 ? Math.round((state.plannedBudget / state.income) * 100) : 0;

  const healthLabel =
    stats.score >= 78
      ? state.lang === "kn"
        ? "ಅತ್ಯುತ್ತಮ"
        : "Excellent"
      : stats.score >= 55
      ? state.lang === "kn"
        ? "ಉತ್ತಮ"
        : "Good"
      : state.lang === "kn"
      ? "ಗಮನ ಅಗತ್ಯ"
      : "Needs Focus";

  const recentTx = [...state.expenses]
    .sort((a, b) => b.date.localeCompare(a.date))
    .slice(0, 5);

  useEffect(() => {
    const styles = getComputedStyle(document.documentElement);
    const tick = styles.getPropertyValue("--chart-tick").trim() || "#94A3B8";
    const grid =
      styles.getPropertyValue("--chart-grid").trim() ||
      "rgba(148, 163, 184, 0.12)";

    if (barCanvasRef.current) {
      barChartRef.current?.destroy();
      barChartRef.current = new Chart(barCanvasRef.current, {
        type: "bar",
        data: {
          labels:
            state.lang === "kn"
              ? ["ಆದಾಯ", "ಬಜೆಟ್", "ಖರ್ಚು"]
              : ["Income", "Budget", "Spend"],
          datasets: [
            {
              data: [state.income, state.plannedBudget, stats.spent],
              backgroundColor: [
                "#6366F1",
                "#06B6D4",
                stats.util > 100 ? "#F43F5E" : "#10B981",
              ],
              borderRadius: 8,
              borderSkipped: false,
            },
          ],
        },
        options: {
          responsive: true,
          maintainAspectRatio: false,
          plugins: { legend: { display: false } },
          scales: {
            x: {
              ticks: { color: tick, font: { weight: "bold" } },
              grid: { display: false },
            },
            y: {
              ticks: {
                color: tick,
                callback: (v) =>
                  "₹" + (Number(v) >= 1000 ? Number(v) / 1000 + "k" : v),
              },
              grid: { color: grid },
            },
          },
        },
      });
    }

    if (doughnutCanvasRef.current) {
      doughnutChartRef.current?.destroy();
      const activeCats = CATEGORIES.filter((c) => stats.byCat[c] > 0);
      doughnutChartRef.current = new Chart(doughnutCanvasRef.current, {
        type: "doughnut",
        data: {
          labels: activeCats.map((c) => getCatLabel(c, state.lang)),
          datasets: [
            {
              data: activeCats.map((c) => stats.byCat[c]),
              backgroundColor: CHART_COLORS,
              borderColor: state.theme === "dark" ? "#0F172A" : "#FFFFFF",
              borderWidth: 2,
            },
          ],
        },
        options: {
          responsive: true,
          maintainAspectRatio: false,
          cutout: "64%",
          plugins: {
            legend: {
              position: "bottom",
              labels: { color: tick, boxWidth: 10, font: { size: 11 } },
            },
          },
        },
      });
    }

    return () => {
      barChartRef.current?.destroy();
      doughnutChartRef.current?.destroy();
    };
  }, [state.income, state.plannedBudget, state.lang, state.theme, stats]);

  return (
    <section className="module-panel-active space-y-6">
      {/* Dynamic AI Insights Banner */}
      <div
        className="glass-card p-5 flex flex-col md:flex-row md:items-center justify-between gap-4"
        style={{ borderColor: "rgba(6, 182, 212, 0.3)" }}
      >
        <div className="flex items-start gap-3.5">
          <div className="w-10 h-10 rounded-xl bg-cyan-500/15 border border-cyan-500/30 flex items-center justify-center shrink-0 mt-0.5">
            <Sparkles className="w-5 h-5 text-cyan-400" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <span className="text-[11px] font-semibold uppercase tracking-wider text-cyan-400">
                {t.aiInsightsBadge}
              </span>
              <span className="px-2 py-0.5 rounded-full text-[10px] font-medium bg-emerald-500/15 text-emerald-400 border border-emerald-500/25">
                {t.liveSyncBadge}
              </span>
            </div>
            <p
              className="text-[13.5px] mt-1 leading-relaxed"
              style={{ color: "var(--text-primary)" }}
            >
              {state.lang === "kn" ? (
                <>
                  ಬಜೆಟ್ ಬಳಕೆ <strong>{stats.util}%</strong>. ನಿಮ್ಮ ಅತಿ ಹೆಚ್ಚು ಖರ್ಚು{" "}
                  <strong>
                    {getCatLabel(stats.topCat[0], "kn")} ({formatINR(stats.topCat[1])})
                  </strong>
                  . ಸುರಕ್ಷಿತವಾಗಿ ಉಳಿಸಬಹುದಾದ ಮೊತ್ತ:{" "}
                  <strong className="text-emerald-400">
                    {formatINR(Math.max(0, stats.remaining))}
                  </strong>
                  .
                </>
              ) : (
                <>
                  Budget utilization is at <strong>{stats.util}%</strong>. Highest spend is{" "}
                  <strong>
                    {getCatLabel(stats.topCat[0], "en")} ({formatINR(stats.topCat[1])})
                  </strong>
                  . Safe remaining spend balance:{" "}
                  <strong className="text-emerald-400">
                    {formatINR(Math.max(0, stats.remaining))}
                  </strong>
                  .
                </>
              )}
            </p>
          </div>
        </div>
        <button
          onClick={onAskAiDiagnostic}
          className="btn-gradient px-4 py-2.5 text-[13px] flex items-center gap-2 shrink-0 justify-center"
        >
          <Activity className="w-4 h-4" />
          <span>{t.btnAiDiagnostic}</span>
        </button>
      </div>

      {/* Top Row: 4 KPI Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4 sm:gap-5">
        <div className="glass-card glass-card-hover p-5">
          <div className="flex items-center justify-between">
            <span
              className="text-[12px] font-medium"
              style={{ color: "var(--text-secondary)" }}
            >
              {t.kpiIncome}
            </span>
            <div className="w-8 h-8 rounded-lg bg-indigo-500/15 flex items-center justify-center">
              <ArrowDownLeft className="w-4 h-4 text-indigo-400" />
            </div>
          </div>
          <div className="font-display font-bold text-2xl sm:text-[26px] tabular-nums mt-3">
            {formatINR(state.income)}
          </div>
          <div className="text-[11.5px] mt-1.5" style={{ color: "var(--text-muted)" }}>
            {t.kpiIncomeSub}
          </div>
        </div>

        <div className="glass-card glass-card-hover p-5">
          <div className="flex items-center justify-between">
            <span
              className="text-[12px] font-medium"
              style={{ color: "var(--text-secondary)" }}
            >
              {t.kpiBudget}
            </span>
            <div className="w-8 h-8 rounded-lg bg-cyan-500/15 flex items-center justify-center">
              <Target className="w-4 h-4 text-cyan-400" />
            </div>
          </div>
          <div className="font-display font-bold text-2xl sm:text-[26px] tabular-nums mt-3">
            {formatINR(state.plannedBudget)}
          </div>
          <div className="text-[11.5px] mt-1.5" style={{ color: "var(--text-muted)" }}>
            {state.lang === "kn"
              ? `ಮಾಸಿಕ ಆದಾಯದ ${budgetPct}%`
              : `${budgetPct}% of monthly income`}
          </div>
        </div>

        <div className="glass-card glass-card-hover p-5">
          <div className="flex items-center justify-between">
            <span
              className="text-[12px] font-medium"
              style={{ color: "var(--text-secondary)" }}
            >
              {t.kpiExpenses}
            </span>
            <div className="w-8 h-8 rounded-lg bg-rose-500/15 flex items-center justify-center">
              <ArrowUpRight className="w-4 h-4 text-rose-400" />
            </div>
          </div>
          <div className="font-display font-bold text-2xl sm:text-[26px] tabular-nums mt-3">
            {formatINR(stats.spent)}
          </div>
          <div className="text-[11.5px] mt-1.5" style={{ color: "var(--text-muted)" }}>
            {state.lang === "kn"
              ? `${state.expenses.length} ವಹಿವಾಟುಗಳು ದಾಖಲಾಗಿವೆ`
              : `${state.expenses.length} transactions logged`}
          </div>
        </div>

        <div className="glass-card glass-card-hover p-5">
          <div className="flex items-center justify-between">
            <span
              className="text-[12px] font-medium"
              style={{ color: "var(--text-secondary)" }}
            >
              {t.kpiRemaining}
            </span>
            <div className="w-8 h-8 rounded-lg bg-emerald-500/15 flex items-center justify-center">
              <ShieldCheck className="w-4 h-4 text-emerald-400" />
            </div>
          </div>
          <div
            className={`font-display font-bold text-2xl sm:text-[26px] tabular-nums mt-3 ${
              stats.remaining >= 0 ? "text-emerald-400" : "text-rose-400"
            }`}
          >
            {formatINR(stats.remaining)}
          </div>
          <div className="mt-2.5">
            <div
              className="flex justify-between text-[10.5px] tabular-nums mb-1"
              style={{ color: "var(--text-secondary)" }}
            >
              <span>{t.utilizationLbl}</span>
              <span>{stats.util}%</span>
            </div>
            <div
              className="h-1.5 w-full rounded-full overflow-hidden"
              style={{ background: "var(--surface-subtle)" }}
            >
              <div
                className={`h-full rounded-full transition-all duration-500 ${
                  stats.util > 100
                    ? "bg-rose-500"
                    : stats.util > 75
                    ? "bg-amber-400"
                    : "bg-gradient-to-r from-cyan-400 to-emerald-400"
                }`}
                style={{ width: `${Math.min(100, Math.max(0, stats.util))}%` }}
              />
            </div>
          </div>
        </div>
      </div>

      {/* Middle Row: Financial Health Score + Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
        {/* Health Score Gauge */}
        <div className="glass-card p-5 lg:col-span-4 flex flex-col justify-between">
          <div className="flex items-center justify-between">
            <h3 className="font-display font-semibold text-[15px]">
              {t.healthScoreTitle}
            </h3>
            <span className="text-[11px] font-mono px-2 py-0.5 rounded-full bg-indigo-500/15 text-indigo-400 border border-indigo-500/25">
              0–100
            </span>
          </div>
          <div className="flex flex-col items-center justify-center my-4">
            <div className="relative w-40 h-40">
              <svg className="w-40 h-40 -rotate-90" viewBox="0 0 140 140">
                <defs>
                  <linearGradient id="healthGrad" x1="0%" y1="0%" x2="100%" y2="0%">
                    <stop offset="0%" stopColor="#06B6D4" />
                    <stop offset="55%" stopColor="#6366F1" />
                    <stop offset="100%" stopColor="#10B981" />
                  </linearGradient>
                </defs>
                <circle
                  cx="70"
                  cy="70"
                  r="56"
                  fill="none"
                  stroke="rgba(148,163,184,0.16)"
                  strokeWidth="11"
                />
                <circle
                  cx="70"
                  cy="70"
                  r="56"
                  fill="none"
                  stroke="url(#healthGrad)"
                  strokeWidth="11"
                  strokeLinecap="round"
                  strokeDasharray="351.86"
                  strokeDashoffset={351.86 - (351.86 * stats.score) / 100}
                  className="transition-all duration-700"
                />
              </svg>
              <div className="absolute inset-0 flex flex-col items-center justify-center">
                <span className="font-display font-bold text-4xl tabular-nums">
                  {stats.score}
                </span>
                <span className="text-[12px] font-medium text-emerald-400 mt-0.5">
                  {healthLabel}
                </span>
              </div>
            </div>
          </div>
          <div className="grid grid-cols-2 gap-2.5 text-[12px]">
            <div
              className="rounded-xl p-2.5 border text-center"
              style={{
                background: "var(--surface-subtle)",
                borderColor: "var(--border)",
              }}
            >
              <div style={{ color: "var(--text-muted)" }}>{t.savingsRateLbl}</div>
              <div className="font-mono font-semibold text-emerald-400 mt-0.5">
                {stats.savingsRate}%
              </div>
            </div>
            <div
              className="rounded-xl p-2.5 border text-center"
              style={{
                background: "var(--surface-subtle)",
                borderColor: "var(--border)",
              }}
            >
              <div style={{ color: "var(--text-muted)" }}>{t.adherenceLbl}</div>
              <div className="font-mono font-semibold text-cyan-400 mt-0.5">
                {stats.adherence}%
              </div>
            </div>
          </div>
        </div>

        {/* Bar Chart */}
        <div className="glass-card p-5 lg:col-span-4">
          <div className="flex items-center justify-between mb-4">
            <h3 className="font-display font-semibold text-[15px]">{t.barChartTitle}</h3>
            <span className="text-[11px] font-mono" style={{ color: "var(--text-muted)" }}>
              INR (₹)
            </span>
          </div>
          <div className="h-[245px] w-full relative">
            <canvas ref={barCanvasRef} />
          </div>
        </div>

        {/* Doughnut Chart */}
        <div className="glass-card p-5 lg:col-span-4">
          <div className="flex items-center justify-between mb-4">
            <h3 className="font-display font-semibold text-[15px]">{t.doughnutTitle}</h3>
            <span className="text-[11px] font-mono font-semibold text-cyan-400">
              {formatINR(stats.spent)}
            </span>
          </div>
          <div className="h-[245px] w-full relative">
            <canvas ref={doughnutCanvasRef} />
          </div>
        </div>
      </div>

      {/* Bottom Row: Recent Transactions + Savings Goals Preview */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
        <div className="glass-card p-5 lg:col-span-7">
          <div className="flex items-center justify-between mb-4">
            <h3 className="font-display font-semibold text-[15px]">{t.recentTxTitle}</h3>
            <button
              onClick={() => onSwitchModule("expenses")}
              className="text-[12px] font-semibold text-cyan-400 hover:underline flex items-center gap-1 cursor-pointer"
            >
              <span>{t.viewAllLbl}</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr
                  className="border-b text-[11px] uppercase tracking-wider"
                  style={{ borderColor: "var(--border)", color: "var(--text-muted)" }}
                >
                  <th className="py-2.5 pr-3">{t.colDesc}</th>
                  <th className="py-2.5 px-3">{t.colCat}</th>
                  <th className="py-2.5 px-3">{t.colDate}</th>
                  <th className="py-2.5 pl-3 text-right">{t.colAmt}</th>
                </tr>
              </thead>
              <tbody className="divide-y text-[13px]" style={{ borderColor: "var(--border)" }}>
                {recentTx.map((e) => (
                  <tr key={e.id}>
                    <td className="py-2.5 pr-3 font-medium">{e.desc}</td>
                    <td className="py-2.5 px-3">
                      <span
                        className="px-2 py-0.5 rounded-full text-[11px] font-medium border"
                        style={{
                          background: "var(--surface-subtle)",
                          borderColor: "var(--border)",
                        }}
                      >
                        {getCatLabel(e.category, state.lang)}
                      </span>
                    </td>
                    <td
                      className="py-2.5 px-3 tabular-nums text-[12px]"
                      style={{ color: "var(--text-muted)" }}
                    >
                      {e.date}
                    </td>
                    <td className="py-2.5 pl-3 text-right tabular-nums font-semibold">
                      {formatINR(e.amount)}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        <div className="glass-card p-5 lg:col-span-5 flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between mb-4">
              <h3 className="font-display font-semibold text-[15px]">
                {t.goalsPreviewTitle}
              </h3>
              <button
                onClick={() => onSwitchModule("savings")}
                className="text-[12px] font-semibold text-cyan-400 hover:underline flex items-center gap-1 cursor-pointer"
              >
                <span>{t.manageLbl}</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>
            <div className="space-y-4">
              {state.goals.map((g) => {
                const pct = Math.min(
                  100,
                  Math.round((g.saved / Math.max(1, g.target)) * 100)
                );
                return (
                  <div
                    key={g.id}
                    className="rounded-xl p-3.5 border space-y-2"
                    style={{
                      background: "var(--surface-subtle)",
                      borderColor: "var(--border)",
                    }}
                  >
                    <div className="flex justify-between items-center text-[13px] font-semibold">
                      <span>{g.title}</span>
                      <span className="tabular-nums text-cyan-400">{pct}%</span>
                    </div>
                    <div
                      className="h-2 w-full rounded-full overflow-hidden"
                      style={{ background: "rgba(148,163,184,0.18)" }}
                    >
                      <div
                        className="h-full rounded-full bg-gradient-to-r from-indigo-500 to-cyan-400 transition-all duration-500"
                        style={{ width: `${pct}%` }}
                      />
                    </div>
                    <div
                      className="flex justify-between items-center text-[11.5px] tabular-nums"
                      style={{ color: "var(--text-secondary)" }}
                    >
                      <span>
                        {formatINR(g.saved)} / {formatINR(g.target)}
                      </span>
                      <button
                        onClick={() => onDepositGoal(g.id, 1000)}
                        className="text-emerald-400 font-semibold hover:underline cursor-pointer"
                      >
                        + ₹1,000
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
