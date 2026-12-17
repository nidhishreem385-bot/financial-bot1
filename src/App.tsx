import { useCallback, useEffect, useState } from "react";
import {
  STORAGE_KEY,
  buildOfflineReply,
  computeStats,
  createDefaultState,
  formatINR,
} from "./data/constants";
import {
  AppState,
  Category,
  Expense,
  Goal,
  LangCode,
  ModuleId,
} from "./types";
import { Sidebar } from "./components/Sidebar";
import { Header } from "./components/Header";
import { DashboardModule } from "./components/DashboardModule";
import { ChatbotModule } from "./components/ChatbotModule";
import { BudgetModule } from "./components/BudgetModule";
import { ExpensesModule } from "./components/ExpensesModule";
import { SavingsModule } from "./components/SavingsModule";
import { EducationModule } from "./components/EducationModule";
import { ArchModal } from "./components/ArchModal";

interface ToastItem {
  id: number;
  message: string;
}

export default function App() {
  const [state, setState] = useState<AppState>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      return saved ? (JSON.parse(saved) as AppState) : createDefaultState();
    } catch {
      return createDefaultState();
    }
  });

  const [activeModule, setActiveModule] = useState<ModuleId>("dashboard");
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [archModalOpen, setArchModalOpen] = useState(false);
  const [engineMode, setEngineMode] = useState("SMART ENGINE");
  const [isOrbActive, setIsOrbActive] = useState(false);
  const [toasts, setToasts] = useState<ToastItem[]>([]);

  const showToast = useCallback((message: string) => {
    const id = Date.now() + Math.random();
    setToasts((prev) => [...prev, { id, message }]);
    setTimeout(() => {
      setToasts((prev) => prev.filter((item) => item.id !== id));
    }, 3000);
  }, []);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch {
      // ignore storage quota errors
    }
  }, [state]);

  useEffect(() => {
    document.documentElement.setAttribute("data-theme", state.theme);
    document.documentElement.lang = state.lang;
  }, [state.theme, state.lang]);

  const stats = computeStats(state);

  const handleToggleTheme = () => {
    const nextTheme = state.theme === "dark" ? "light" : "dark";
    setState((prev) => ({ ...prev, theme: nextTheme }));
    showToast(
      nextTheme === "dark" ? "Obsidian Dark Mode" : "Projector Light Mode"
    );
  };

  const handleSetLanguage = (lang: LangCode) => {
    setState((prev) => ({ ...prev, lang }));
    showToast(lang === "kn" ? "ಭಾಷೆ: ಕನ್ನಡ" : "Language: English");
  };

  const handleResetDemo = () => {
    const fresh = createDefaultState();
    setState((prev) => ({
      ...fresh,
      theme: prev.theme,
      lang: prev.lang,
    }));
    showToast(
      state.lang === "kn"
        ? "ಡೆಮೊ ಡೇಟಾ ಮರುಹೊಂದಿಸಲಾಗಿದೆ"
        : "Demo data reset to defaults"
    );
  };

  const handleSwitchModule = (mod: ModuleId) => {
    setActiveModule(mod);
    setSidebarOpen(false);
  };

  const sendChatMessage = async (text: string) => {
    const now = new Date().toLocaleTimeString([], {
      hour: "2-digit",
      minute: "2-digit",
    });

    setState((prev) => ({
      ...prev,
      chat: [...prev.chat, { role: "user", text, time: now }],
    }));

    setIsOrbActive(true);

    const link = /budget|50\/30|ಬಜೆಟ್/i.test(text)
      ? { label: "Open Budget Planner", mod: "budget" as ModuleId }
      : /sav|sip|fd|goal|ಉಳಿತಾಯ|ಗುರಿ/i.test(text)
      ? { label: "Open Savings Calculator", mod: "savings" as ModuleId }
      : /edu|learn|rule|tax|upi|ಶಿಕ್ಷಣ/i.test(text)
      ? { label: "Explore Education", mod: "education" as ModuleId }
      : { label: "Log Expense", mod: "expenses" as ModuleId };

    const currentStats = computeStats(state);
    const ctx = state.includeContext
      ? `Live user INR context: Income ${formatINR(
          state.income
        )}, Planned Budget ${formatINR(
          state.plannedBudget
        )}, Total Expenses ${formatINR(
          currentStats.spent
        )}, Remaining ${formatINR(currentStats.remaining)}, Health Score ${
          currentStats.score
        }/100, Savings Rate ${currentStats.savingsRate}%, Top Category ${
          currentStats.topCat[0]
        } (${formatINR(currentStats.topCat[1])}).`
      : "";

    let replyText = "";
    let mode = "SMART FALLBACK";

    try {
      const ctrl = new AbortController();
      const timer = setTimeout(() => ctrl.abort(), 8000);
      const resp = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        signal: ctrl.signal,
        body: JSON.stringify({
          query: text,
          lang: state.lang,
          context: ctx,
        }),
      });
      clearTimeout(timer);
      if (resp.ok) {
        const data = (await resp.json()) as { text?: string; mode?: string };
        if (data.text) {
          replyText = data.text;
          mode = data.mode || "LIVE GEMINI AI";
        }
      }
    } catch {
      // Fall back smoothly to offline bilingual engine
    }

    if (!replyText) {
      replyText = buildOfflineReply(text, state, currentStats);
      mode = "SMART FALLBACK";
    }

    setIsOrbActive(false);
    setEngineMode(mode);

    setState((prev) => ({
      ...prev,
      chat: [
        ...prev.chat,
        {
          role: "bot",
          text: replyText,
          mode,
          link,
          time: new Date().toLocaleTimeString([], {
            hour: "2-digit",
            minute: "2-digit",
          }),
        },
      ],
    }));
  };

  const handleAskAiDiagnostic = () => {
    setActiveModule("chatbot");
    const q =
      state.lang === "kn"
        ? "ನನ್ನ ಆದಾಯ, ಬಜೆಟ್, ಖರ್ಚು ಮತ್ತು ಉಳಿತಾಯವನ್ನು ವಿಶ್ಲೇಷಿಸಿ ಮತ್ತು 3 ಪ್ರಮುಖ ಸಲಹೆಗಳನ್ನು ನೀಡಿ."
        : "Analyze my live income, budget, expenses, and savings health score, and give me 3 practical tips.";
    sendChatMessage(q);
  };

  const handleClearChat = () => {
    setState((prev) => ({
      ...prev,
      chat: [
        {
          role: "bot",
          mode: "SMART ENGINE",
          time: new Date().toLocaleTimeString([], {
            hour: "2-digit",
            minute: "2-digit",
          }),
          text:
            prev.lang === "kn"
              ? "ಚಾಟ್ ತೆರವುಗೊಳಿಸಲಾಗಿದೆ. ಹೊಸ ಪ್ರಶ್ನೆ ಕೇಳಿ!"
              : "Chat cleared! How can I help you manage your finances?",
        },
      ],
    }));
  };

  const handleToggleLiveContext = (checked: boolean) => {
    setState((prev) => ({ ...prev, includeContext: checked }));
    showToast(
      checked ? "Live context attached to AI prompts" : "Live context paused"
    );
  };

  const handleSaveBudgetCore = (income: number, plannedBudget: number) => {
    setState((prev) => ({ ...prev, income, plannedBudget }));
    showToast("Income & monthly budget saved");
  };

  const handleSaveCategoryCaps = (caps: Record<Category, number>) => {
    setState((prev) => ({ ...prev, caps }));
    showToast("Category spending caps updated");
  };

  const handleAiOptimizeBudget = () => {
    const b = state.plannedBudget || Math.round(state.income * 0.7);
    setState((prev) => ({
      ...prev,
      caps: {
        Food: Math.round(b * 0.2),
        Transport: Math.round(b * 0.1),
        Bills: Math.round(b * 0.32),
        Shopping: Math.round(b * 0.1),
        Education: Math.round(b * 0.1),
        Utilities: Math.round(b * 0.08),
        Health: Math.round(b * 0.05),
        Entertainment: Math.round(b * 0.05),
      },
    }));
    showToast("AI optimized category caps based on your budget");
  };

  const handleSaveExpense = (expense: Expense, isEdit: boolean) => {
    setState((prev) => {
      if (isEdit) {
        return {
          ...prev,
          expenses: prev.expenses.map((x) =>
            x.id === expense.id ? expense : x
          ),
        };
      }
      return { ...prev, expenses: [expense, ...prev.expenses] };
    });
    showToast(isEdit ? "Expense updated" : "Expense added");
  };

  const handleDeleteExpense = (id: string) => {
    setState((prev) => ({
      ...prev,
      expenses: prev.expenses.filter((e) => e.id !== id),
    }));
    showToast("Expense deleted");
  };

  const handleExportCsv = () => {
    const rows = [
      "Description,Category,Mode,Date,Amount",
      ...state.expenses.map(
        (e) => `"${e.desc}",${e.category},${e.mode},${e.date},${e.amount}`
      ),
    ];
    const blob = new Blob([rows.join("\n")], {
      type: "text/csv;charset=utf-8;",
    });
    const a = document.createElement("a");
    a.href = URL.createObjectURL(blob);
    a.download = "financial_bot_expenses.csv";
    a.click();
    showToast("CSV exported successfully");
  };

  const handleAddGoal = (goal: Goal) => {
    setState((prev) => ({ ...prev, goals: [...prev.goals, goal] }));
    showToast("Savings goal added");
  };

  const handleDepositGoal = (id: string, amt: number) => {
    const targetGoal = state.goals.find((g) => g.id === id);
    if (!targetGoal) return;
    setState((prev) => ({
      ...prev,
      goals: prev.goals.map((g) =>
        g.id === id ? { ...g, saved: g.saved + amt } : g
      ),
    }));
    showToast(`+${formatINR(amt)} added to ${targetGoal.title}`);
  };

  const handleDeleteGoal = (id: string) => {
    setState((prev) => ({
      ...prev,
      goals: prev.goals.filter((g) => g.id !== id),
    }));
  };

  const handleAskAiTopic = (topic: string) => {
    setActiveModule("chatbot");
    sendChatMessage(topic);
  };

  return (
    <>
      {/* Ambient Aurora & Subtle Perspective Grid */}
      <div className="aurora-layer">
        <div className="aurora-orb-1" />
        <div className="aurora-orb-2" />
      </div>
      <div className="bg-perspective-grid" />

      <div className="relative z-10 flex min-h-screen w-full">
        <Sidebar
          activeModule={activeModule}
          lang={state.lang}
          sidebarOpen={sidebarOpen}
          onSwitchModule={handleSwitchModule}
          onCloseSidebar={() => setSidebarOpen(false)}
          onOpenArchModal={() => setArchModalOpen(true)}
        />

        <div className="flex-1 flex flex-col min-w-0">
          <Header
            activeModule={activeModule}
            lang={state.lang}
            theme={state.theme}
            onOpenSidebar={() => setSidebarOpen(true)}
            onSetLanguage={handleSetLanguage}
            onToggleTheme={handleToggleTheme}
            onResetDemo={handleResetDemo}
            onOpenArchModal={() => setArchModalOpen(true)}
          />

          <main className="flex-1 p-4 sm:p-6 lg:p-7 max-w-[1440px] w-full mx-auto">
            {activeModule === "dashboard" && (
              <DashboardModule
                state={state}
                stats={stats}
                onSwitchModule={handleSwitchModule}
                onAskAiDiagnostic={handleAskAiDiagnostic}
                onDepositGoal={handleDepositGoal}
              />
            )}

            {activeModule === "chatbot" && (
              <ChatbotModule
                state={state}
                stats={stats}
                engineMode={engineMode}
                isOrbActive={isOrbActive}
                onSendMessage={sendChatMessage}
                onClearChat={handleClearChat}
                onToggleLiveContext={handleToggleLiveContext}
                onSwitchModule={handleSwitchModule}
                onToast={showToast}
              />
            )}

            {activeModule === "budget" && (
              <BudgetModule
                state={state}
                stats={stats}
                onSaveBudgetCore={handleSaveBudgetCore}
                onSaveCategoryCaps={handleSaveCategoryCaps}
                onAiOptimizeBudget={handleAiOptimizeBudget}
              />
            )}

            {activeModule === "expenses" && (
              <ExpensesModule
                state={state}
                onSaveExpense={handleSaveExpense}
                onDeleteExpense={handleDeleteExpense}
                onExportCsv={handleExportCsv}
              />
            )}

            {activeModule === "savings" && (
              <SavingsModule
                state={state}
                onAddGoal={handleAddGoal}
                onDepositGoal={handleDepositGoal}
                onDeleteGoal={handleDeleteGoal}
              />
            )}

            {activeModule === "education" && (
              <EducationModule
                lang={state.lang}
                onAskAiTopic={handleAskAiTopic}
              />
            )}
          </main>
        </div>
      </div>

      <ArchModal
        open={archModalOpen}
        onClose={() => setArchModalOpen(false)}
      />

      {/* Toast Container */}
      <div className="fixed bottom-5 right-5 z-50 flex flex-col gap-2">
        {toasts.map((toast) => (
          <div key={toast.id} className="toast-item">
            <span className="w-2 h-2 rounded-full bg-cyan-400 shrink-0" />
            <span>{toast.message}</span>
          </div>
        ))}
      </div>
    </>
  );
}
