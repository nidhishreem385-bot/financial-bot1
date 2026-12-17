import React from "react";
import { Menu, Sun, Moon, RotateCcw, Layers } from "lucide-react";
import { I18N } from "../data/constants";
import { LangCode, ModuleId, ThemeMode } from "../types";

interface HeaderProps {
  activeModule: ModuleId;
  lang: LangCode;
  theme: ThemeMode;
  onOpenSidebar: () => void;
  onSetLanguage: (lang: LangCode) => void;
  onToggleTheme: () => void;
  onResetDemo: () => void;
  onOpenArchModal: () => void;
}

export const Header: React.FC<HeaderProps> = ({
  activeModule,
  lang,
  theme,
  onOpenSidebar,
  onSetLanguage,
  onToggleTheme,
  onResetDemo,
  onOpenArchModal,
}) => {
  const t = I18N[lang];
  const titleMap: Record<ModuleId, string> = {
    dashboard: t.navDashboard,
    chatbot: t.navChatbot,
    budget: t.navBudget,
    expenses: t.navExpenses,
    savings: t.navSavings,
    education: t.navEducation,
  };

  return (
    <header
      style={{
        background: "var(--bg-header)",
        borderBottom: "1px solid var(--border)",
      }}
      className="sticky top-0 z-30 backdrop-blur-xl h-16 px-4 sm:px-6 flex items-center justify-between gap-3"
    >
      <div className="flex items-center gap-3 min-w-0">
        <button
          onClick={onOpenSidebar}
          className="lg:hidden p-2 rounded-lg btn-subtle"
          aria-label="Open menu"
        >
          <Menu className="w-4 h-4" />
        </button>
        <div className="min-w-0">
          <h1
            className="font-display font-bold text-[17px] sm:text-[18px] truncate"
            style={{ color: "var(--text-primary)" }}
          >
            {titleMap[activeModule]}
          </h1>
        </div>
      </div>

      <div className="flex items-center gap-2 shrink-0">
        {/* Bilingual Segmented Toggle */}
        <div
          className="flex items-center p-0.5 rounded-xl border"
          style={{
            background: "var(--surface-subtle)",
            borderColor: "var(--border)",
          }}
        >
          <button
            onClick={() => onSetLanguage("en")}
            className={`px-2.5 py-1 rounded-lg text-[11.5px] font-semibold transition-all cursor-pointer ${
              lang === "en"
                ? "bg-gradient-to-r from-indigo-500 to-cyan-500 text-white shadow-sm"
                : ""
            }`}
            style={lang !== "en" ? { color: "var(--text-secondary)" } : undefined}
          >
            EN
          </button>
          <button
            onClick={() => onSetLanguage("kn")}
            className={`px-2.5 py-1 rounded-lg text-[11.5px] font-semibold transition-all cursor-pointer ${
              lang === "kn"
                ? "bg-gradient-to-r from-indigo-500 to-cyan-500 text-white shadow-sm"
                : ""
            }`}
            style={lang !== "kn" ? { color: "var(--text-secondary)" } : undefined}
          >
            ಕನ್ನಡ
          </button>
        </div>

        {/* Theme Toggle */}
        <button
          onClick={onToggleTheme}
          className="p-2 rounded-xl btn-subtle"
          title="Toggle Dark / Light Mode"
          aria-label="Toggle theme"
        >
          {theme === "dark" ? (
            <Sun className="w-4 h-4" />
          ) : (
            <Moon className="w-4 h-4" />
          )}
        </button>

        {/* Reset Demo Data */}
        <button
          onClick={onResetDemo}
          className="hidden sm:flex items-center gap-1.5 px-3 py-2 rounded-xl btn-subtle text-[12px]"
          title="Reset Demo Data"
        >
          <RotateCcw className="w-3.5 h-3.5" />
          <span>{t.btnReset}</span>
        </button>

        {/* Architecture & API CTA */}
        <button
          onClick={onOpenArchModal}
          className="btn-gradient px-3.5 py-2 text-[12.5px] flex items-center gap-1.5"
        >
          <Layers className="w-3.5 h-3.5" />
          <span className="hidden md:inline">{t.btnArchShort}</span>
        </button>
      </div>
    </header>
  );
};
