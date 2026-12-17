import React, { useEffect, useRef, useState } from "react";
import {
  Chart,
  LineController,
  LineElement,
  PointElement,
  CategoryScale,
  LinearScale,
  Filler,
  Tooltip,
  Legend,
} from "chart.js";
import { I18N, formatINR } from "../data/constants";
import { AppState, Goal } from "../types";

Chart.register(
  LineController,
  LineElement,
  PointElement,
  CategoryScale,
  LinearScale,
  Filler,
  Tooltip,
  Legend
);

interface SavingsModuleProps {
  state: AppState;
  onAddGoal: (goal: Goal) => void;
  onDepositGoal: (id: string, amt: number) => void;
  onDeleteGoal: (id: string) => void;
}

export const SavingsModule: React.FC<SavingsModuleProps> = ({
  state,
  onAddGoal,
  onDepositGoal,
  onDeleteGoal,
}) => {
  const t = I18N[state.lang];
  const [calcMode, setCalcMode] = useState<"sip" | "lump">("sip");
  const [calcAmt, setCalcAmt] = useState(5000);
  const [calcRate, setCalcRate] = useState(12);
  const [calcYears, setCalcYears] = useState(10);

  const [goalTitle, setGoalTitle] = useState("");
  const [goalTarget, setGoalTarget] = useState("");
  const [goalSaved, setGoalSaved] = useState("0");
  const [goalDate, setGoalDate] = useState("");

  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const chartRef = useRef<Chart | null>(null);

  const labels: string[] = [];
  const invested: number[] = [];
  const totalWealth: number[] = [];

  for (let y = 1; y <= calcYears; y++) {
    labels.push("Yr " + y);
    if (calcMode === "sip") {
      const mr = calcRate / 12 / 100;
      const n = y * 12;
      invested.push(calcAmt * n);
      totalWealth.push(
        Math.round(calcAmt * (((Math.pow(1 + mr, n) - 1) / mr) * (1 + mr)))
      );
    } else {
      invested.push(calcAmt);
      totalWealth.push(Math.round(calcAmt * Math.pow(1 + calcRate / 100, y)));
    }
  }

  const finInv = invested[invested.length - 1] || 0;
  const finVal = totalWealth[totalWealth.length - 1] || 0;

  useEffect(() => {
    if (!canvasRef.current) return;
    const styles = getComputedStyle(document.documentElement);
    const tick = styles.getPropertyValue("--chart-tick").trim() || "#94A3B8";
    const grid =
      styles.getPropertyValue("--chart-grid").trim() ||
      "rgba(148, 163, 184, 0.12)";

    chartRef.current?.destroy();
    chartRef.current = new Chart(canvasRef.current, {
      type: "line",
      data: {
        labels,
        datasets: [
          {
            label: state.lang === "kn" ? "ಒಟ್ಟು ಸಂಪತ್ತು" : "Total Wealth",
            data: totalWealth,
            borderColor: "#06B6D4",
            backgroundColor: "rgba(6, 182, 212, 0.18)",
            fill: true,
            borderWidth: 2.5,
            tension: 0.35,
          },
          {
            label: state.lang === "kn" ? "ಹೂಡಿಕೆ" : "Invested Principal",
            data: invested,
            borderColor: "#6366F1",
            borderDash: [5, 4],
            fill: false,
            borderWidth: 2,
            tension: 0.25,
          },
        ],
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        plugins: { legend: { labels: { color: tick } } },
        scales: {
          x: { ticks: { color: tick }, grid: { display: false } },
          y: {
            ticks: {
              color: tick,
              callback: (v) => "₹" + Number(v).toLocaleString("en-IN"),
            },
            grid: { color: grid },
          },
        },
      },
    });

    return () => {
      chartRef.current?.destroy();
    };
  }, [calcMode, calcAmt, calcRate, calcYears, state.lang, state.theme]);

  const handleGoalSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!goalTitle.trim() || !goalTarget) return;
    onAddGoal({
      id: "g" + Date.now(),
      title: goalTitle.trim(),
      target: Number(goalTarget),
      saved: Number(goalSaved) || 0,
      date: goalDate,
    });
    setGoalTitle("");
    setGoalTarget("");
    setGoalSaved("0");
    setGoalDate("");
  };

  return (
    <section className="module-panel-active space-y-6">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
        {/* Calculator Controls */}
        <div className="glass-card p-5 lg:col-span-4 space-y-4">
          <div className="flex items-center justify-between gap-2">
            <h3 className="font-display font-semibold text-[15px]">{t.calcTitle}</h3>
            <div
              className="flex p-0.5 rounded-xl border"
              style={{
                background: "var(--surface-subtle)",
                borderColor: "var(--border)",
              }}
            >
              <button
                onClick={() => setCalcMode("sip")}
                className={`px-2.5 py-1 rounded-lg text-[11px] font-semibold cursor-pointer ${
                  calcMode === "sip"
                    ? "bg-gradient-to-r from-indigo-500 to-cyan-500 text-white"
                    : ""
                }`}
                style={
                  calcMode !== "sip" ? { color: "var(--text-secondary)" } : undefined
                }
              >
                Monthly SIP
              </button>
              <button
                onClick={() => setCalcMode("lump")}
                className={`px-2.5 py-1 rounded-lg text-[11px] font-semibold cursor-pointer ${
                  calcMode === "lump"
                    ? "bg-gradient-to-r from-indigo-500 to-cyan-500 text-white"
                    : ""
                }`}
                style={
                  calcMode !== "lump" ? { color: "var(--text-secondary)" } : undefined
                }
              >
                Lump Sum / FD
              </button>
            </div>
          </div>

          <div>
            <div className="flex justify-between text-[12px] font-medium mb-1">
              <span>
                {calcMode === "sip"
                  ? state.lang === "kn"
                    ? "ಮಾಸಿಕ ಹೂಡಿಕೆ"
                    : "Monthly Investment"
                  : state.lang === "kn"
                  ? "ಒಟ್ಟು ಹೂಡಿಕೆ"
                  : "Lump Sum Principal"}
              </span>
              <span className="tabular-nums font-semibold text-cyan-400">
                {formatINR(calcAmt)}
              </span>
            </div>
            <input
              type="range"
              min="500"
              max="100000"
              step="500"
              value={calcAmt}
              onChange={(e) => setCalcAmt(Number(e.target.value))}
              className="fin-range"
            />
          </div>

          <div>
            <div className="flex justify-between text-[12px] font-medium mb-1">
              <span>{t.lblReturnRate}</span>
              <span className="tabular-nums font-semibold text-indigo-400">
                {calcRate}%
              </span>
            </div>
            <input
              type="range"
              min="4"
              max="20"
              step="0.5"
              value={calcRate}
              onChange={(e) => setCalcRate(Number(e.target.value))}
              className="fin-range"
            />
          </div>

          <div>
            <div className="flex justify-between text-[12px] font-medium mb-1">
              <span>{t.lblTenure}</span>
              <span className="tabular-nums font-semibold">{calcYears} yrs</span>
            </div>
            <input
              type="range"
              min="1"
              max="30"
              step="1"
              value={calcYears}
              onChange={(e) => setCalcYears(Number(e.target.value))}
              className="fin-range"
            />
          </div>

          <div
            className="pt-3 border-t space-y-2.5 text-[13px]"
            style={{ borderColor: "var(--border)" }}
          >
            <div className="flex justify-between">
              <span style={{ color: "var(--text-secondary)" }}>
                {t.lblInvested}
              </span>
              <strong className="tabular-nums">{formatINR(finInv)}</strong>
            </div>
            <div className="flex justify-between">
              <span style={{ color: "var(--text-secondary)" }}>
                {t.lblEstReturns}
              </span>
              <strong className="tabular-nums text-emerald-400">
                {formatINR(finVal - finInv)}
              </strong>
            </div>
            <div className="flex justify-between items-center pt-1.5">
              <span className="font-semibold">{t.lblMaturity}</span>
              <span className="font-display font-bold text-lg tabular-nums px-2.5 py-0.5 rounded-lg bg-cyan-500/15 text-cyan-400 border border-cyan-500/30">
                {formatINR(finVal)}
              </span>
            </div>
          </div>
        </div>

        {/* Area Growth Chart */}
        <div className="glass-card p-5 lg:col-span-8">
          <div className="flex items-center justify-between mb-4">
            <h3 className="font-display font-semibold text-[15px]">
              {t.growthChartTitle}
            </h3>
            <span className="text-[11px] font-mono text-emerald-400">
              {t.compoundingTag}
            </span>
          </div>
          <div className="h-[295px] w-full relative">
            <canvas ref={canvasRef} />
          </div>
        </div>
      </div>

      {/* Goals Manager */}
      <div className="glass-card p-5">
        <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
          <h3 className="font-display font-semibold text-[16px]">
            {t.goalsMgrTitle}
          </h3>
          <form onSubmit={handleGoalSubmit} className="flex flex-wrap gap-2">
            <input
              type="text"
              required
              value={goalTitle}
              onChange={(e) => setGoalTitle(e.target.value)}
              className="fin-input w-40"
              placeholder="Goal title"
            />
            <input
              type="number"
              min="100"
              required
              value={goalTarget}
              onChange={(e) => setGoalTarget(e.target.value)}
              className="fin-input w-28 tabular-nums"
              placeholder="Target ₹"
            />
            <input
              type="number"
              min="0"
              value={goalSaved}
              onChange={(e) => setGoalSaved(e.target.value)}
              className="fin-input w-28 tabular-nums"
              placeholder="Saved ₹"
            />
            <input
              type="date"
              value={goalDate}
              onChange={(e) => setGoalDate(e.target.value)}
              className="fin-input w-36 tabular-nums"
            />
            <button type="submit" className="btn-gradient px-3.5 py-2 text-[12.5px]">
              {t.btnAddGoal}
            </button>
          </form>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {state.goals.map((g) => {
            const pct = Math.min(
              100,
              Math.round((g.saved / Math.max(1, g.target)) * 100)
            );
            return (
              <div
                key={g.id}
                className="rounded-xl p-4 border space-y-3"
                style={{
                  background: "var(--surface-subtle)",
                  borderColor: "var(--border)",
                }}
              >
                <div className="flex justify-between items-start gap-2">
                  <div>
                    <div className="font-display font-semibold text-[14.5px]">
                      {g.title}
                    </div>
                    <div
                      className="text-[11px] font-mono mt-0.5"
                      style={{ color: "var(--text-muted)" }}
                    >
                      {g.date ? `Target: ${g.date}` : "Flexible Target"}
                    </div>
                  </div>
                  <button
                    onClick={() => onDeleteGoal(g.id)}
                    className="text-rose-400 hover:text-rose-300 text-xs font-bold cursor-pointer"
                  >
                    ✕
                  </button>
                </div>
                <div className="flex justify-between text-[12px] tabular-nums">
                  <span style={{ color: "var(--text-secondary)" }}>
                    {formatINR(g.saved)} / {formatINR(g.target)}
                  </span>
                  <span className="font-semibold text-cyan-400">{pct}%</span>
                </div>
                <div
                  className="h-2 w-full rounded-full overflow-hidden"
                  style={{ background: "rgba(148,163,184,0.2)" }}
                >
                  <div
                    className="h-full rounded-full bg-gradient-to-r from-indigo-500 to-cyan-400 transition-all duration-500"
                    style={{ width: `${pct}%` }}
                  />
                </div>
                <button
                  onClick={() => onDepositGoal(g.id, 1000)}
                  className="btn-subtle w-full py-1.5 text-[12px] font-semibold text-emerald-400"
                >
                  + ₹1,000 Deposit
                </button>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
