import React from "react";
import {
  LayoutDashboard,
  Sparkles,
  SlidersHorizontal,
  Receipt,
  TrendingUp,
  GraduationCap,
  Cpu,
  X,
} from "lucide-react";
import { I18N } from "../data/constants";
import { LangCode, ModuleId } from "../types";

interface SidebarProps {
  activeModule: ModuleId;
  lang: LangCode;
  sidebarOpen: boolean;
  onSwitchModule: (mod: ModuleId) => void;
  onCloseSidebar: () => void;
  onOpenArchModal: () => void;
}

export const Sidebar: React.FC<SidebarProps> = ({
  activeModule,
  lang,
  sidebarOpen,
  onSwitchModule,
  onCloseSidebar,
  onOpenArchModal,
}) => {
  const t = I18N[lang];

  const navItems: { id: ModuleId; label: string; Icon: React.FC<{ className?: string }> }[] = [
    { id: "dashboard", label: t.navDashboard, Icon: LayoutDashboard },
    { id: "chatbot", label: t.navChatbot, Icon: Sparkles },
    { id: "budget", label: t.navBudget, Icon: SlidersHorizontal },
    { id: "expenses", label: t.navExpenses, Icon: Receipt },
    { id: "savings", label: t.navSavings, Icon: TrendingUp },
    { id: "education", label: t.navEducation, Icon: GraduationCap },
  ];

  return (
    <>
      {sidebarOpen && (
        <div
          onClick={onCloseSidebar}
          className="fixed inset-0 bg-slate-950/65 backdrop-blur-sm z-40 lg:hidden"
        />
      )}

      <aside
        style={{
          background: "var(--bg-sidebar)",
          borderRight: "1px solid var(--border)",
        }}
        className={`fixed lg:sticky top-0 left-0 z-50 h-screen w-[268px] shrink-0 backdrop-blur-xl flex flex-col justify-between transition-transform duration-200 lg:translate-x-0 ${
          sidebarOpen ? "translate-x-0" : "-translate-x-full"
        }`}
      >
        <div className="flex flex-col h-full overflow-hidden">
          {/* Brand Logo */}
          <div
            className="px-5 py-5 flex items-center justify-between border-b"
            style={{ borderColor: "var(--border)" }}
          >
            <button
              onClick={() => onSwitchModule("dashboard")}
              className="flex items-center gap-3 text-left cursor-pointer"
            >
              <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-indigo-500 to-cyan-500 flex items-center justify-center shadow-lg shadow-cyan-500/25 shrink-0">
                <svg
                  width="22"
                  height="22"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="white"
                  strokeWidth="2.2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <path d="M3 12h3l2.5-6 4 12 2.5-6H21" />
                </svg>
              </div>
              <div>
                <div
                  className="font-display font-bold text-[15px] leading-tight tracking-tight"
                  style={{ color: "var(--text-primary)" }}
                >
                  Financial Bot
                </div>
                <div
                  className="flex items-center gap-1.5 text-[11px] font-medium mt-0.5"
                  style={{ color: "var(--text-secondary)" }}
                >
                  <span className="w-2 h-2 rounded-full bg-emerald-400 shadow-[0_0_8px_#34D399]" />
                  <span>{t.brandStatus}</span>
                </div>
              </div>
            </button>
            <button
              onClick={onCloseSidebar}
              className="lg:hidden p-1.5 rounded-lg btn-subtle"
              aria-label="Close sidebar"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          {/* Navigation Links */}
          <nav className="flex-1 overflow-y-auto p-3.5 space-y-1.5">
            <div
              className="px-3 pb-1 pt-1 text-[10.5px] font-semibold uppercase tracking-wider"
              style={{ color: "var(--text-muted)" }}
            >
              {t.navModulesLabel}
            </div>

            {navItems.map(({ id, label, Icon }) => (
              <button
                key={id}
                className={`nav-btn ${activeModule === id ? "active" : ""}`}
                onClick={() => onSwitchModule(id)}
              >
                <Icon className="w-4 h-4 shrink-0" />
                <span>{label}</span>
              </button>
            ))}

            <div
              className="px-3 pb-1 pt-5 text-[10.5px] font-semibold uppercase tracking-wider"
              style={{ color: "var(--text-muted)" }}
            >
              {t.navSystemLabel}
            </div>

            <button className="nav-btn" onClick={onOpenArchModal}>
              <Cpu className="w-4 h-4 shrink-0" />
              <span>{t.navArch}</span>
            </button>
          </nav>

          {/* Presenter Card Footer */}
          <div className="p-4 border-t" style={{ borderColor: "var(--border)" }}>
            <div
              className="rounded-xl p-3 border"
              style={{
                background: "var(--surface-subtle)",
                borderColor: "var(--border)",
              }}
            >
              <div
                className="text-[12.5px] font-semibold"
                style={{ color: "var(--text-primary)" }}
              >
                Nidhishree M | 4RA24CS077
              </div>
              <div
                className="text-[11px] mt-0.5 leading-snug"
                style={{ color: "var(--text-secondary)" }}
              >
                Artificial Intelligence (BCS515B) · 18 Dec 2026
              </div>
            </div>
          </div>
        </div>
      </aside>
    </>
  );
};
