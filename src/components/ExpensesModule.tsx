import React, { useState } from "react";
import { Download } from "lucide-react";
import {
  CATEGORIES,
  I18N,
  formatINR,
  getCatLabel,
} from "../data/constants";
import { AppState, Category, Expense, PaymentMode } from "../types";

interface ExpensesModuleProps {
  state: AppState;
  onSaveExpense: (expense: Expense, isEdit: boolean) => void;
  onDeleteExpense: (id: string) => void;
  onExportCsv: () => void;
}

const MODES: PaymentMode[] = ["UPI", "Cash", "Card", "Bank Transfer"];

export const ExpensesModule: React.FC<ExpensesModuleProps> = ({
  state,
  onSaveExpense,
  onDeleteExpense,
  onExportCsv,
}) => {
  const t = I18N[state.lang];
  const today = new Date().toISOString().split("T")[0];

  const [editId, setEditId] = useState("");
  const [desc, setDesc] = useState("");
  const [amount, setAmount] = useState("");
  const [category, setCategory] = useState<Category>("Food");
  const [date, setDate] = useState(today);
  const [mode, setMode] = useState<PaymentMode>("UPI");

  const [search, setSearch] = useState("");
  const [filterCat, setFilterCat] = useState("ALL");
  const [filterMode, setFilterMode] = useState("ALL");
  const [sortBy, setSortBy] = useState<"newest" | "oldest" | "highest" | "lowest">("newest");

  const resetForm = () => {
    setEditId("");
    setDesc("");
    setAmount("");
    setCategory("Food");
    setDate(new Date().toISOString().split("T")[0]);
    setMode("UPI");
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!desc.trim() || !amount) return;
    const obj: Expense = {
      id: editId || "tx" + Date.now(),
      desc: desc.trim(),
      amount: Number(amount),
      category,
      date,
      mode,
    };
    onSaveExpense(obj, Boolean(editId));
    resetForm();
  };

  const handleEdit = (tx: Expense) => {
    setEditId(tx.id);
    setDesc(tx.desc);
    setAmount(String(tx.amount));
    setCategory(tx.category);
    setDate(tx.date);
    setMode(tx.mode);
  };

  const q = search.toLowerCase();
  const list = state.expenses
    .filter(
      (e) =>
        e.desc.toLowerCase().includes(q) &&
        (filterCat === "ALL" || e.category === filterCat) &&
        (filterMode === "ALL" || e.mode === filterMode)
    )
    .sort((a, b) => {
      if (sortBy === "newest") return b.date.localeCompare(a.date);
      if (sortBy === "oldest") return a.date.localeCompare(b.date);
      if (sortBy === "highest") return b.amount - a.amount;
      return a.amount - b.amount;
    });

  const tot = list.reduce((s, e) => s + Number(e.amount), 0);
  const avg = list.length ? tot / list.length : 0;
  const max = list.length ? Math.max(...list.map((e) => Number(e.amount))) : 0;

  return (
    <section className="module-panel-active space-y-5">
      {/* Add / Edit Expense Card */}
      <div className="glass-card p-5">
        <h3 className="font-display font-semibold text-[15px] mb-3.5">
          {t.addExpTitle}
        </h3>
        <form
          onSubmit={handleSubmit}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-6 gap-3 items-end"
        >
          <div className="lg:col-span-2">
            <label
              className="block text-[11.5px] font-medium mb-1"
              style={{ color: "var(--text-secondary)" }}
            >
              {t.colDesc}
            </label>
            <input
              type="text"
              required
              value={desc}
              onChange={(e) => setDesc(e.target.value)}
              className="fin-input"
              placeholder="e.g., Grocery & Supplies"
            />
          </div>
          <div>
            <label
              className="block text-[11.5px] font-medium mb-1"
              style={{ color: "var(--text-secondary)" }}
            >
              {t.colAmt}
            </label>
            <input
              type="number"
              min="1"
              step="0.01"
              required
              value={amount}
              onChange={(e) => setAmount(e.target.value)}
              className="fin-input tabular-nums"
              placeholder="500"
            />
          </div>
          <div>
            <label
              className="block text-[11.5px] font-medium mb-1"
              style={{ color: "var(--text-secondary)" }}
            >
              {t.colCat}
            </label>
            <select
              value={category}
              onChange={(e) => setCategory(e.target.value as Category)}
              className="fin-input"
            >
              {CATEGORIES.map((c) => (
                <option key={c} value={c}>
                  {getCatLabel(c, state.lang)}
                </option>
              ))}
            </select>
          </div>
          <div>
            <label
              className="block text-[11.5px] font-medium mb-1"
              style={{ color: "var(--text-secondary)" }}
            >
              {t.colDate}
            </label>
            <input
              type="date"
              required
              value={date}
              onChange={(e) => setDate(e.target.value)}
              className="fin-input tabular-nums"
            />
          </div>
          <div>
            <label
              className="block text-[11.5px] font-medium mb-1"
              style={{ color: "var(--text-secondary)" }}
            >
              {t.colMode}
            </label>
            <select
              value={mode}
              onChange={(e) => setMode(e.target.value as PaymentMode)}
              className="fin-input"
            >
              {MODES.map((m) => (
                <option key={m} value={m}>
                  {m}
                </option>
              ))}
            </select>
          </div>
          <div className="lg:col-span-6 flex justify-end gap-2 pt-1">
            {editId && (
              <button
                type="button"
                onClick={resetForm}
                className="btn-subtle px-4 py-2 text-[12.5px]"
              >
                {t.btnCancel}
              </button>
            )}
            <button type="submit" className="btn-gradient px-5 py-2 text-[13px]">
              {editId ? "Update Expense" : t.btnAddExp}
            </button>
          </div>
        </form>
      </div>

      {/* Filtered Summary Strip */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {[
          ["Count", String(list.length)],
          ["Total Spent", formatINR(tot)],
          ["Average", formatINR(avg)],
          ["Highest", formatINR(max)],
        ].map(([k, v]) => (
          <div key={k} className="glass-card p-4">
            <div
              className="text-[11px] uppercase tracking-wider font-medium"
              style={{ color: "var(--text-muted)" }}
            >
              {k}
            </div>
            <div className="font-display font-bold text-xl tabular-nums mt-1">
              {v}
            </div>
          </div>
        ))}
      </div>

      {/* Search, Filter, Sort & Table */}
      <div className="glass-card p-5">
        <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
          <div className="flex flex-wrap items-center gap-2 flex-1">
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="fin-input max-w-[220px]"
              placeholder="Search description..."
            />
            <select
              value={filterCat}
              onChange={(e) => setFilterCat(e.target.value)}
              className="fin-input max-w-[160px]"
            >
              <option value="ALL">All Categories</option>
              {CATEGORIES.map((c) => (
                <option key={c} value={c}>
                  {getCatLabel(c, state.lang)}
                </option>
              ))}
            </select>
            <select
              value={filterMode}
              onChange={(e) => setFilterMode(e.target.value)}
              className="fin-input max-w-[155px]"
            >
              <option value="ALL">All Modes</option>
              {MODES.map((m) => (
                <option key={m} value={m}>
                  {m}
                </option>
              ))}
            </select>
            <select
              value={sortBy}
              onChange={(e) =>
                setSortBy(
                  e.target.value as "newest" | "oldest" | "highest" | "lowest"
                )
              }
              className="fin-input max-w-[140px]"
            >
              <option value="newest">Newest</option>
              <option value="oldest">Oldest</option>
              <option value="highest">Highest ₹</option>
              <option value="lowest">Lowest ₹</option>
            </select>
          </div>
          <button
            onClick={onExportCsv}
            className="btn-subtle px-3.5 py-2 text-[12.5px] flex items-center gap-1.5 font-semibold"
          >
            <Download className="w-4 h-4 text-cyan-400" />
            <span>{t.btnExportCsv}</span>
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
                <th className="py-2.5 px-3">{t.colMode}</th>
                <th className="py-2.5 px-3">{t.colDate}</th>
                <th className="py-2.5 px-3 text-right">{t.colAmt}</th>
                <th className="py-2.5 pl-3 text-right">{t.colActions}</th>
              </tr>
            </thead>
            <tbody className="divide-y text-[13px]" style={{ borderColor: "var(--border)" }}>
              {list.length === 0 ? (
                <tr>
                  <td
                    colSpan={6}
                    className="py-8 text-center text-[13px]"
                    style={{ color: "var(--text-muted)" }}
                  >
                    No matching expenses found.
                  </td>
                </tr>
              ) : (
                list.map((e) => (
                  <tr key={e.id}>
                    <td className="py-3 pr-3 font-medium">{e.desc}</td>
                    <td className="py-3 px-3">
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
                      className="py-3 px-3 text-[12px] font-mono"
                      style={{ color: "var(--text-secondary)" }}
                    >
                      {e.mode}
                    </td>
                    <td
                      className="py-3 px-3 text-[12px] tabular-nums"
                      style={{ color: "var(--text-muted)" }}
                    >
                      {e.date}
                    </td>
                    <td className="py-3 px-3 text-right tabular-nums font-semibold">
                      {formatINR(e.amount)}
                    </td>
                    <td className="py-3 pl-3 text-right whitespace-nowrap">
                      <button
                        onClick={() => handleEdit(e)}
                        className="btn-subtle px-2.5 py-1 text-[11.5px] mr-1"
                      >
                        Edit
                      </button>
                      <button
                        onClick={() => onDeleteExpense(e.id)}
                        className="px-2.5 py-1 rounded-lg text-[11.5px] font-medium bg-rose-500/15 text-rose-400 border border-rose-500/30 hover:bg-rose-500/25 transition cursor-pointer"
                      >
                        Del
                      </button>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>
    </section>
  );
};
