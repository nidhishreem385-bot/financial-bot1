import React, { useEffect, useState } from "react";
import { Sparkles } from "lucide-react";
import {
  CATEGORIES,
  I18N,
  formatINR,
  getCatLabel,
} from "../data/constants";
import { AppState, Category, FinancialStats } from "../types";

interface BudgetModuleProps {
  state: AppState;
  stats: FinancialStats;
  onSaveBudgetCore: (income: number, plannedBudget: number) => void;
  onSaveCategoryCaps: (caps: Record<Category, number>) => void;
  onAiOptimizeBudget: () => void;
}

export const BudgetModule: React.FC<BudgetModuleProps> = ({
  state,
  stats,
  onSaveBudgetCore,
  onSaveCategoryCaps,
  onAiOptimizeBudget,
}) => {
  const t = I18N[state.lang];
  const [incomeInput, setIncomeInput] = useState(state.income);
  const [budgetInput, setBudgetInput] = useState(state.plannedBudget);
  const [capsDraft, setCapsDraft] = useState<Record<Category, number>>(state.caps);
  const [needsPct, setNeedsPct] = useState(50);
  const [wantsPct, setWantsPct] = useState(30);

  useEffect(() => {
    setIncomeInput(state.income);
    setBudgetInput(state.plannedBudget);
    setCapsDraft(state.caps);
  }, [state.income, state.plannedBudget, state.caps]);

  const handleTunerChange = (changed: "needs" | "wants", value: number) => {
    let n = changed === "needs" ? value : needsPct;
    let w = changed === "wants" ? value : wantsPct;
    if (n + w > 100) {
      if (changed === "needs") w = 100 - n;
      else n = 100 - w;
    }
    setNeedsPct(n);
    setWantsPct(w);
  };

  const savingsPct = 100 - needsPct - wantsPct;

  return (
    <section className="module-panel-active space-y-6">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
        {/* Income & Cap Inputs */}
        <div className="glass-card p-5 space-y-4">
          <div className="flex items-center justify-between gap-2 flex-wrap">
            <h3 className="font-display font-semibold text-[16px]">{t.bpCoreTitle}</h3>
            <button
              onClick={onAiOptimizeBudget}
              className="btn-gradient px-3.5 py-1.5 text-[12px] flex items-center gap-1.5"
            >
              <Sparkles className="w-3.5 h-3.5" />
              <span>{t.btnAiOptimize}</span>
            </button>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label
                className="block text-[12px] font-medium mb-1.5"
                style={{ color: "var(--text-secondary)" }}
              >
                {t.lblMonthlyIncome}
              </label>
              <input
                type="number"
                min="0"
                value={incomeInput}
                onChange={(e) => setIncomeInput(Math.max(0, Number(e.target.value) || 0))}
                className="fin-input tabular-nums font-semibold"
              />
            </div>
            <div>
              <label
                className="block text-[12px] font-medium mb-1.5"
                style={{ color: "var(--text-secondary)" }}
              >
                {t.lblPlannedBudget}
              </label>
              <input
                type="number"
                min="0"
                value={budgetInput}
                onChange={(e) => setBudgetInput(Math.max(0, Number(e.target.value) || 0))}
                className="fin-input tabular-nums font-semibold"
              />
            </div>
          </div>
          <button
            onClick={() => onSaveBudgetCore(incomeInput, budgetInput)}
            className="btn-subtle px-4 py-2 text-[13px] font-semibold"
          >
            {t.btnSaveBudget}
          </button>
        </div>

        {/* 50/30/20 Allocation Tuner */}
        <div className="glass-card p-5 space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="font-display font-semibold text-[16px]">{t.tunerTitle}</h3>
            <button
              onClick={() => {
                setNeedsPct(50);
                setWantsPct(30);
              }}
              className="btn-subtle px-2.5 py-1 text-[11px] font-mono"
            >
              50/30/20
            </button>
          </div>
          <div className="space-y-3">
            <div>
              <div className="flex justify-between text-[12.5px] font-medium mb-1">
                <span>{t.lblNeeds}</span>
                <span className="tabular-nums text-indigo-400">
                  {needsPct}% · {formatINR((state.income * needsPct) / 100)}
                </span>
              </div>
              <input
                type="range"
                min="20"
                max="80"
                value={needsPct}
                onChange={(e) => handleTunerChange("needs", Number(e.target.value))}
                className="fin-range"
              />
            </div>
            <div>
              <div className="flex justify-between text-[12.5px] font-medium mb-1">
                <span>{t.lblWants}</span>
                <span className="tabular-nums text-cyan-400">
                  {wantsPct}% · {formatINR((state.income * wantsPct) / 100)}
                </span>
              </div>
              <input
                type="range"
                min="5"
                max="60"
                value={wantsPct}
                onChange={(e) => handleTunerChange("wants", Number(e.target.value))}
                className="fin-range"
              />
            </div>
            <div>
              <div className="flex justify-between text-[12.5px] font-medium mb-1.5">
                <span>{t.lblSavingsAlloc}</span>
                <span className="tabular-nums text-emerald-400">
                  {savingsPct}% · {formatINR((state.income * savingsPct) / 100)}
                </span>
              </div>
              <div
                className="h-3 w-full rounded-full overflow-hidden flex"
                style={{ background: "var(--surface-subtle)" }}
              >
                <div
                  className="bg-indigo-500 h-full transition-all duration-200"
                  style={{ width: `${needsPct}%` }}
                />
                <div
                  className="bg-cyan-400 h-full transition-all duration-200"
                  style={{ width: `${wantsPct}%` }}
                />
                <div
                  className="bg-emerald-400 h-full transition-all duration-200"
                  style={{ width: `${savingsPct}%` }}
                />
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Category Spending Caps Grid */}
      <div className="glass-card p-5">
        <div className="flex items-center justify-between gap-2 flex-wrap mb-4">
          <h3 className="font-display font-semibold text-[16px]">{t.catCapsTitle}</h3>
          <button
            onClick={() => onSaveCategoryCaps(capsDraft)}
            className="btn-gradient px-4 py-2 text-[12.5px]"
          >
            {t.btnSaveCaps}
          </button>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {CATEGORIES.map((cat) => {
            const cap = capsDraft[cat] || 0;
            const spent = stats.byCat[cat] || 0;
            const pct = cap > 0 ? Math.min(100, Math.round((spent / cap) * 100)) : 0;
            const barColor =
              spent > cap
                ? "bg-rose-500"
                : pct >= 75
                ? "bg-amber-400"
                : "bg-emerald-400";
            return (
              <div
                key={cat}
                className="rounded-xl p-4 border space-y-3"
                style={{
                  background: "var(--surface-subtle)",
                  borderColor: "var(--border)",
                }}
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="font-semibold text-[13.5px]">
                    {getCatLabel(cat, state.lang)}
                  </span>
                  <input
                    type="number"
                    min="0"
                    value={cap}
                    onChange={(e) =>
                      setCapsDraft((prev) => ({
                        ...prev,
                        [cat]: Math.max(0, Number(e.target.value) || 0),
                      }))
                    }
                    className="fin-input w-24 text-right tabular-nums text-[12px] py-1 px-2"
                  />
                </div>
                <div
                  className="h-2 w-full rounded-full overflow-hidden"
                  style={{ background: "rgba(148,163,184,0.18)" }}
                >
                  <div
                    className={`h-full rounded-full transition-all duration-500 ${barColor}`}
                    style={{ width: `${pct}%` }}
                  />
                </div>
                <div
                  className="flex justify-between text-[11.5px] tabular-nums"
                  style={{ color: "var(--text-secondary)" }}
                >
                  <span>{formatINR(spent)}</span>
                  <span>{pct}%</span>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
