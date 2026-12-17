import React, { useState } from "react";
import { X } from "lucide-react";

interface ArchModalProps {
  open: boolean;
  onClose: () => void;
}

export const ArchModal: React.FC<ArchModalProps> = ({ open, onClose }) => {
  const [activeTab, setActiveTab] = useState(0);

  if (!open) return null;

  return (
    <div
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
      className="fixed inset-0 z-50 bg-slate-950/75 backdrop-blur-md flex items-center justify-center p-4"
    >
      <div className="glass-card w-full max-w-4xl max-h-[90vh] overflow-y-auto p-6 sm:p-7">
        <div
          className="flex items-start justify-between gap-4 pb-4 border-b"
          style={{ borderColor: "var(--border)" }}
        >
          <div>
            <span className="text-[11px] font-mono uppercase tracking-wider text-cyan-400 font-semibold">
              Technical Blueprint
            </span>
            <h2 className="font-display font-bold text-xl sm:text-2xl mt-0.5">
              Architecture &amp; API Integration
            </h2>
          </div>
          <button
            onClick={onClose}
            className="btn-subtle p-2"
            aria-label="Close modal"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Modal Tabs */}
        <div className="flex flex-wrap gap-2 my-5">
          {[
            "Tab 1 — System Flow",
            "Tab 2 — API Integration",
            "Tab 3 — Bilingual & Voice Pipeline",
          ].map((label, idx) => (
            <button
              key={label}
              onClick={() => setActiveTab(idx)}
              className={`${
                activeTab === idx ? "btn-gradient" : "btn-subtle"
              } px-3.5 py-2 text-[12.5px]`}
            >
              {label}
            </button>
          ))}
        </div>

        {/* Tab 1: 3-Tier SVG Diagram */}
        {activeTab === 0 && (
          <div className="space-y-4">
            <div
              className="rounded-xl p-4 border overflow-x-auto"
              style={{
                background: "rgba(6, 9, 19, 0.72)",
                borderColor: "var(--border)",
              }}
            >
              <svg
                viewBox="0 0 780 185"
                className="w-full min-w-[620px]"
                fontFamily="Plus Jakarta Sans, sans-serif"
              >
                <defs>
                  <linearGradient id="tierGrad" x1="0" y1="0" x2="1" y2="0">
                    <stop offset="0%" stopColor="#6366F1" />
                    <stop offset="100%" stopColor="#06B6D4" />
                  </linearGradient>
                </defs>
                {/* Tier 1 */}
                <rect
                  x="12"
                  y="20"
                  width="222"
                  height="145"
                  rx="14"
                  fill="#0F172A"
                  stroke="#334155"
                  strokeWidth="1.5"
                />
                <rect
                  x="12"
                  y="20"
                  width="222"
                  height="34"
                  rx="14"
                  fill="url(#tierGrad)"
                />
                <rect
                  x="12"
                  y="40"
                  width="222"
                  height="14"
                  fill="url(#tierGrad)"
                />
                <text
                  x="123"
                  y="42"
                  textAnchor="middle"
                  fill="#FFFFFF"
                  fontSize="11"
                  fontWeight="700"
                >
                  TIER 1: PRESENTATION LAYER
                </text>
                <text
                  x="123"
                  y="79"
                  textAnchor="middle"
                  fill="#F8FAFC"
                  fontSize="12"
                  fontWeight="600"
                >
                  React / TypeScript / Tailwind
                </text>
                <text
                  x="123"
                  y="102"
                  textAnchor="middle"
                  fill="#94A3B8"
                  fontSize="11"
                >
                  EN / ಕನ್ನಡ Instant Toggle
                </text>
                <text
                  x="123"
                  y="124"
                  textAnchor="middle"
                  fill="#94A3B8"
                  fontSize="11"
                >
                  Web Speech API (en-IN / kn-IN)
                </text>
                <text
                  x="123"
                  y="146"
                  textAnchor="middle"
                  fill="#67E8F9"
                  fontSize="10.5"
                >
                  Chart.js · Responsive Glass UI
                </text>

                {/* Arrow 1 */}
                <line
                  x1="234"
                  y1="92"
                  x2="278"
                  y2="92"
                  stroke="#06B6D4"
                  strokeWidth="2.2"
                />
                <polygon points="278,92 269,86 269,98" fill="#06B6D4" />

                {/* Tier 2 */}
                <rect
                  x="278"
                  y="20"
                  width="224"
                  height="145"
                  rx="14"
                  fill="#0F172A"
                  stroke="#06B6D4"
                  strokeWidth="1.5"
                />
                <rect
                  x="278"
                  y="20"
                  width="224"
                  height="34"
                  rx="14"
                  fill="url(#tierGrad)"
                />
                <rect
                  x="278"
                  y="40"
                  width="224"
                  height="14"
                  fill="url(#tierGrad)"
                />
                <text
                  x="390"
                  y="42"
                  textAnchor="middle"
                  fill="#FFFFFF"
                  fontSize="11"
                  fontWeight="700"
                >
                  TIER 2: APPLICATION &amp; AI
                </text>
                <text
                  x="390"
                  y="79"
                  textAnchor="middle"
                  fill="#F8FAFC"
                  fontSize="12"
                  fontWeight="600"
                >
                  Secure Server-Side Proxy
                </text>
                <text
                  x="390"
                  y="102"
                  textAnchor="middle"
                  fill="#94A3B8"
                  fontSize="11"
                >
                  AI Gateway (@google/genai)
                </text>
                <text
                  x="390"
                  y="124"
                  textAnchor="middle"
                  fill="#94A3B8"
                  fontSize="11"
                >
                  System Prompt &amp; Guardrails
                </text>
                <text
                  x="390"
                  y="146"
                  textAnchor="middle"
                  fill="#34D399"
                  fontSize="10.5"
                >
                  Bilingual Fallback Engine
                </text>

                {/* Arrow 2 */}
                <line
                  x1="502"
                  y1="92"
                  x2="546"
                  y2="92"
                  stroke="#6366F1"
                  strokeWidth="2.2"
                />
                <polygon points="546,92 537,86 537,98" fill="#6366F1" />

                {/* Tier 3 */}
                <rect
                  x="546"
                  y="20"
                  width="222"
                  height="145"
                  rx="14"
                  fill="#0F172A"
                  stroke="#334155"
                  strokeWidth="1.5"
                />
                <rect
                  x="546"
                  y="20"
                  width="222"
                  height="34"
                  rx="14"
                  fill="url(#tierGrad)"
                />
                <rect
                  x="546"
                  y="40"
                  width="222"
                  height="14"
                  fill="url(#tierGrad)"
                />
                <text
                  x="657"
                  y="42"
                  textAnchor="middle"
                  fill="#FFFFFF"
                  fontSize="11"
                  fontWeight="700"
                >
                  TIER 3: DATA PERSISTENCE
                </text>
                <text
                  x="657"
                  y="79"
                  textAnchor="middle"
                  fill="#F8FAFC"
                  fontSize="12"
                  fontWeight="600"
                >
                  Browser LocalStorage
                </text>
                <text
                  x="657"
                  y="102"
                  textAnchor="middle"
                  fill="#94A3B8"
                  fontSize="11"
                >
                  SQL / Relational DB Ready
                </text>
                <text
                  x="657"
                  y="124"
                  textAnchor="middle"
                  fill="#94A3B8"
                  fontSize="11"
                >
                  Budgets, Expenses &amp; Goals
                </text>
                <text
                  x="657"
                  y="146"
                  textAnchor="middle"
                  fill="#818CF8"
                  fontSize="10.5"
                >
                  CSV Export &amp; Live Context
                </text>
              </svg>
            </div>
            <p className="text-[13px]" style={{ color: "var(--text-secondary)" }}>
              Separating the presentation layer from the AI proxy and persistence
              tier keeps API credentials strictly on the server while delivering
              instantaneous bilingual UI updates across all six modules.
            </p>
          </div>
        )}

        {/* Tab 2: API Integration */}
        {activeTab === 1 && (
          <div className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div
                className="rounded-xl p-4 border space-y-2"
                style={{
                  background: "var(--surface-subtle)",
                  borderColor: "var(--border)",
                }}
              >
                <div className="flex items-center justify-between">
                  <span className="font-display font-semibold text-[14px] text-cyan-400">
                    Live Gemini API Runtime
                  </span>
                  <span className="text-[10px] font-mono px-2 py-0.5 rounded-full bg-emerald-500/15 text-emerald-400">
                    ACTIVE
                  </span>
                </div>
                <p
                  className="text-[12.5px]"
                  style={{ color: "var(--text-secondary)" }}
                >
                  Used for natural bilingual replies with a strict system prompt
                  enforcing plain English or Kannada output plus live snapshot
                  context injection.
                </p>
                <pre className="rounded-lg p-3 bg-slate-950 text-cyan-300 font-mono text-[11px] overflow-x-auto leading-relaxed">
{`POST /api/chat -> ai.interactions.create
// System instruction injects active EN/KN locale
// + optional live INR Income, Budget & Spend snapshot
// Automatic offline fallback guarantees zero demo errors`}
                </pre>
              </div>

              <div
                className="rounded-xl p-4 border space-y-2"
                style={{
                  background: "var(--surface-subtle)",
                  borderColor: "var(--border)",
                }}
              >
                <div className="flex items-center justify-between">
                  <span className="font-display font-semibold text-[14px] text-indigo-400">
                    OpenAI Responses API Proxy
                  </span>
                  <span className="text-[10px] font-mono px-2 py-0.5 rounded-full bg-indigo-500/15 text-indigo-400">
                    BLUEPRINT
                  </span>
                </div>
                <div className="flex flex-wrap gap-1.5 text-[10.5px] font-mono">
                  <span className="px-2 py-0.5 rounded bg-indigo-500/15 text-indigo-300">
                    gpt-6-luna
                  </span>
                  <span className="px-2 py-0.5 rounded bg-indigo-500/15 text-indigo-300">
                    gpt-6.1-terra
                  </span>
                  <span className="px-2 py-0.5 rounded bg-indigo-500/15 text-indigo-300">
                    gpt-6.2-sol
                  </span>
                </div>
                <pre className="rounded-lg p-3 bg-slate-950 text-indigo-300 font-mono text-[11px] overflow-x-auto leading-relaxed">
{`api_key = os.environ["OPENAI_API_KEY"]  # Server .env
res = httpx.post(
  "https://api.openai.com/v1/responses",
  headers={"Authorization": f"Bearer {api_key}"},
  json={"model": "gpt-6-luna", "input": user_msg}
)`}
                </pre>
              </div>
            </div>
            <div className="rounded-xl p-3.5 border border-emerald-500/30 bg-emerald-500/10 text-[12.5px] text-emerald-300">
              <strong>Security Guarantee:</strong> Production API keys are
              strictly stored in server-side <code>.env</code> environment
              variables and are never hardcoded or exposed in browser
              JavaScript.
            </div>
          </div>
        )}

        {/* Tab 3: Bilingual & Voice Pipeline */}
        {activeTab === 2 && (
          <div className="space-y-3 text-[13px]">
            <div
              className="rounded-xl p-4 border"
              style={{
                background: "var(--surface-subtle)",
                borderColor: "var(--border)",
              }}
            >
              <div className="font-display font-semibold text-cyan-400 mb-1">
                1. State-Driven EN | ಕನ್ನಡ Localization
              </div>
              <p style={{ color: "var(--text-secondary)" }}>
                A single global language switch dynamically re-renders navigation
                labels, KPI titles, categories, suggested chips, education
                cards, placeholders, and AI system prompts using{" "}
                <strong>Noto Sans Kannada</strong> for sharp native glyph
                rendering.
              </p>
            </div>
            <div
              className="rounded-xl p-4 border"
              style={{
                background: "var(--surface-subtle)",
                borderColor: "var(--border)",
              }}
            >
              <div className="font-display font-semibold text-indigo-400 mb-1">
                2. Web Speech API STT &amp; TTS Pipeline
              </div>
              <p style={{ color: "var(--text-secondary)" }}>
                Voice Input (<code>SpeechRecognition</code> /{" "}
                <code>webkitSpeechRecognition</code>) and Read Aloud (
                <code>speechSynthesis</code>) automatically bind to{" "}
                <code>en-IN</code> (Indian English) or <code>kn-IN</code>{" "}
                (Kannada) with live visual feedback on the Neural AI Orb and
                graceful fallback notifications if permissions are denied.
              </p>
            </div>
          </div>
        )}

        <div
          className="mt-6 pt-3.5 border-t flex flex-wrap justify-between gap-2 text-[11.5px] font-mono"
          style={{
            borderColor: "var(--border)",
            color: "var(--text-secondary)",
          }}
        >
          <span>
            <strong style={{ color: "var(--text-primary)" }}>
              Nidhishree M | 4RA24CS077
            </strong>
          </span>
          <span>Artificial Intelligence (BCS515B) · 18 Dec 2026</span>
        </div>
      </div>
    </div>
  );
};
