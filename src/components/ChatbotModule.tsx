import React, { useEffect, useRef, useState } from "react";
import {
  Sparkles,
  Trash2,
  Mic,
  Send,
  SlidersHorizontal,
  Receipt,
  TrendingUp,
  GraduationCap,
} from "lucide-react";
import {
  I18N,
  SUGGESTED_PROMPTS,
  formatINR,
} from "../data/constants";
import { AppState, ChatMessage, FinancialStats, ModuleId } from "../types";

interface ChatbotModuleProps {
  state: AppState;
  stats: FinancialStats;
  engineMode: string;
  isOrbActive: boolean;
  onSendMessage: (text: string) => void;
  onClearChat: () => void;
  onToggleLiveContext: (checked: boolean) => void;
  onSwitchModule: (mod: ModuleId) => void;
  onToast: (msg: string) => void;
}

interface SpeechRecognitionInstance {
  lang: string;
  interimResults: boolean;
  onstart: (() => void) | null;
  onresult: ((e: { results: ArrayLike<ArrayLike<{ transcript: string }>> }) => void) | null;
  onend: (() => void) | null;
  onerror: (() => void) | null;
  start: () => void;
  stop: () => void;
}

function renderFormattedText(text: string): React.ReactNode {
  const lines = text.split("\n");
  return lines.map((line, lineIdx) => {
    const parts = line.split(/\*\*(.*?)\*\*/g);
    return (
      <React.Fragment key={lineIdx}>
        {parts.map((part, pIdx) =>
          pIdx % 2 === 1 ? <strong key={pIdx}>{part}</strong> : part
        )}
        {lineIdx < lines.length - 1 && <br />}
      </React.Fragment>
    );
  });
}

export const ChatbotModule: React.FC<ChatbotModuleProps> = ({
  state,
  stats,
  engineMode,
  isOrbActive,
  onSendMessage,
  onClearChat,
  onToggleLiveContext,
  onSwitchModule,
  onToast,
}) => {
  const t = I18N[state.lang];
  const [composerValue, setComposerValue] = useState("");
  const [isListening, setIsListening] = useState(false);
  const [voiceStatusText, setVoiceStatusText] = useState("Listening (en-IN)...");
  const feedRef = useRef<HTMLDivElement | null>(null);
  const recognitionRef = useRef<SpeechRecognitionInstance | null>(null);

  useEffect(() => {
    if (feedRef.current) {
      feedRef.current.scrollTop = feedRef.current.scrollHeight;
    }
  }, [state.chat]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = composerValue.trim();
    if (!trimmed) return;
    setComposerValue("");
    onSendMessage(trimmed);
  };

  const handleCopy = (msg: ChatMessage) => {
    const clean = (msg.text || "").replace(/\*\*/g, "");
    if (navigator.clipboard?.writeText) {
      navigator.clipboard.writeText(clean).then(
        () => onToast("Copied to clipboard"),
        () => onToast("Copied to clipboard")
      );
    } else {
      const ta = document.createElement("textarea");
      ta.value = clean;
      document.body.appendChild(ta);
      ta.select();
      document.execCommand("copy");
      ta.remove();
      onToast("Copied to clipboard");
    }
  };

  const handleSpeak = (msg: ChatMessage) => {
    if (!("speechSynthesis" in window)) {
      onToast("Read Aloud not supported in this browser");
      return;
    }
    window.speechSynthesis.cancel();
    const u = new SpeechSynthesisUtterance((msg.text || "").replace(/\*\*/g, ""));
    u.lang = state.lang === "kn" ? "kn-IN" : "en-IN";
    window.speechSynthesis.speak(u);
  };

  const handleSimplify = (msg: ChatMessage) => {
    const base = (msg.text || "").slice(0, 70);
    const prefix =
      state.lang === "kn" ? "ಸರಳವಾಗಿ ವಿವರಿಸಿ: " : "Simplify in 2 short bullets: ";
    onSendMessage(prefix + base);
  };

  const stopVoiceRecognition = () => {
    if (recognitionRef.current && isListening) {
      recognitionRef.current.stop();
    }
    setIsListening(false);
  };

  const toggleVoiceRecognition = () => {
    const win = window as unknown as {
      SpeechRecognition?: new () => SpeechRecognitionInstance;
      webkitSpeechRecognition?: new () => SpeechRecognitionInstance;
    };
    const SR = win.SpeechRecognition || win.webkitSpeechRecognition;
    if (!SR) {
      onToast("Voice input requires Chrome or Edge.");
      return;
    }
    if (isListening && recognitionRef.current) {
      recognitionRef.current.stop();
      return;
    }
    const rec = new SR();
    rec.lang = state.lang === "kn" ? "kn-IN" : "en-IN";
    rec.interimResults = true;
    rec.onstart = () => {
      setIsListening(true);
      setVoiceStatusText(`Listening (${rec.lang})...`);
    };
    rec.onresult = (e) => {
      const transcript = Array.from(e.results)
        .map((r) => r[0].transcript)
        .join("");
      setComposerValue(transcript);
      setVoiceStatusText(transcript || `Listening (${rec.lang})...`);
    };
    rec.onend = () => {
      setIsListening(false);
    };
    rec.onerror = () => {
      setIsListening(false);
      onToast("Microphone permission denied or unavailable");
    };
    recognitionRef.current = rec;
    rec.start();
  };

  const snapshotRows: [string, string, string][] = [
    [
      state.lang === "kn" ? "ಮಾಸಿಕ ಆದಾಯ" : "Monthly Income",
      formatINR(state.income),
      "text-indigo-400",
    ],
    [
      state.lang === "kn" ? "ಯೋಜಿತ ಬಜೆಟ್" : "Planned Budget",
      formatINR(state.plannedBudget),
      "text-cyan-400",
    ],
    [
      state.lang === "kn" ? "ಒಟ್ಟು ಖರ್ಚು" : "Total Expenses",
      formatINR(stats.spent),
      "text-rose-400",
    ],
    [
      state.lang === "kn" ? "ಉಳಿದ ಮೊತ್ತ" : "Remaining Spend",
      formatINR(stats.remaining),
      "text-emerald-400",
    ],
    [
      state.lang === "kn" ? "ಆರೋಗ್ಯ ಅಂಕ" : "Health Score",
      `${stats.score}/100`,
      "text-cyan-400",
    ],
  ];

  return (
    <section className="module-panel-active">
      <div className="grid grid-cols-1 xl:grid-cols-12 gap-5">
        {/* Left Main Chat Column */}
        <div className="glass-card xl:col-span-8 flex flex-col h-[calc(100vh-128px)] min-h-[560px]">
          {/* Chat Header with Neural AI Orb */}
          <div
            className="px-5 py-4 border-b flex items-center justify-between gap-3"
            style={{
              borderColor: "var(--border)",
              background: "var(--surface-subtle)",
            }}
          >
            <div className="flex items-center gap-3.5">
              <div className={`neural-orb ${isOrbActive || isListening ? "active" : ""}`}>
                <Sparkles className="w-5 h-5 text-white" />
              </div>
              <div>
                <div className="flex items-center gap-2 flex-wrap">
                  <span className="font-display font-bold text-[15px]">
                    {t.chatTitle}
                  </span>
                  <span className="px-2 py-0.5 rounded-full text-[10px] font-mono font-semibold bg-cyan-500/15 text-cyan-400 border border-cyan-500/30">
                    {engineMode}
                  </span>
                </div>
                <div
                  className="text-[11.5px]"
                  style={{ color: "var(--text-secondary)" }}
                >
                  {t.chatSubtitle}
                </div>
              </div>
            </div>
            <button
              onClick={onClearChat}
              className="btn-subtle px-3 py-1.5 text-[12px] flex items-center gap-1.5"
            >
              <Trash2 className="w-3.5 h-3.5" />
              <span>{t.btnClearChat}</span>
            </button>
          </div>

          {/* Live Voice Listening Banner */}
          {isListening && (
            <div className="px-5 py-2.5 bg-cyan-500/15 border-b border-cyan-500/30 flex items-center justify-between text-[12.5px]">
              <span className="flex items-center gap-2.5 text-cyan-300 font-medium">
                <span className="w-2.5 h-2.5 rounded-full bg-rose-500 animate-pulse" />
                <span>{voiceStatusText}</span>
              </span>
              <button
                onClick={stopVoiceRecognition}
                className="text-xs font-semibold underline text-cyan-300 cursor-pointer"
              >
                Stop
              </button>
            </div>
          )}

          {/* Messages Feed */}
          <div ref={feedRef} className="flex-1 overflow-y-auto p-5 space-y-4">
            {state.chat.map((m, idx) =>
              m.role === "user" ? (
                <div key={idx} className="flex justify-end">
                  <div className="max-w-[82%] bg-gradient-to-br from-indigo-600 to-cyan-600 text-white px-4 py-2.5 rounded-2xl rounded-br-sm text-[13.5px] shadow-md">
                    <div>{m.text}</div>
                    <div className="text-[10px] opacity-75 text-right mt-1 font-mono">
                      {m.time || ""}
                    </div>
                  </div>
                </div>
              ) : (
                <div key={idx} className="flex items-start gap-3 max-w-[92%]">
                  <div className="w-8 h-8 rounded-full bg-gradient-to-br from-indigo-500 to-cyan-500 flex items-center justify-center shrink-0 text-white text-[11px] font-bold shadow">
                    AI
                  </div>
                  <div className="min-w-0">
                    <div
                      className="px-4 py-3 rounded-2xl rounded-tl-sm border text-[13.5px] leading-relaxed"
                      style={{
                        background: "var(--surface-subtle)",
                        borderColor: "var(--border)",
                        color: "var(--text-primary)",
                      }}
                    >
                      {renderFormattedText(m.text)}
                    </div>
                    <div className="flex flex-wrap items-center gap-1.5 mt-2">
                      <button
                        onClick={() => handleCopy(m)}
                        className="btn-subtle px-2.5 py-1 text-[11px]"
                      >
                        Copy
                      </button>
                      <button
                        onClick={() => handleSpeak(m)}
                        className="btn-subtle px-2.5 py-1 text-[11px]"
                      >
                        Read Aloud
                      </button>
                      <button
                        onClick={() => handleSimplify(m)}
                        className="btn-subtle px-2.5 py-1 text-[11px]"
                      >
                        Simplify
                      </button>
                      {m.link && (
                        <button
                          onClick={() => onSwitchModule(m.link!.mod)}
                          className="px-2.5 py-1 rounded-lg text-[11px] font-semibold bg-cyan-500/15 text-cyan-400 border border-cyan-500/30 hover:bg-cyan-500/25 transition cursor-pointer"
                        >
                          {m.link.label} →
                        </button>
                      )}
                    </div>
                    <div
                      className="text-[10px] font-mono mt-1"
                      style={{ color: "var(--text-muted)" }}
                    >
                      {m.mode || "AI"} · {m.time || ""}
                    </div>
                  </div>
                </div>
              )
            )}
          </div>

          {/* Suggested Chips */}
          <div
            className="px-4 py-2.5 border-t flex items-center gap-2 overflow-x-auto"
            style={{
              borderColor: "var(--border)",
              background: "var(--surface-subtle)",
            }}
          >
            {SUGGESTED_PROMPTS[state.lang].map((q) => (
              <button
                key={q}
                onClick={() => onSendMessage(q)}
                className="shrink-0 px-3 py-1.5 rounded-full text-[12px] font-medium border transition-colors hover:border-cyan-400 hover:text-cyan-400 cursor-pointer"
                style={{
                  background: "var(--card-bg)",
                  borderColor: "var(--border)",
                  color: "var(--text-primary)",
                }}
              >
                {q}
              </button>
            ))}
          </div>

          {/* Composer */}
          <form
            onSubmit={handleSubmit}
            className="p-3.5 border-t flex items-center gap-2.5"
            style={{ borderColor: "var(--border)" }}
          >
            <button
              type="button"
              onClick={toggleVoiceRecognition}
              className="btn-subtle p-2.5 shrink-0"
              title="Voice Input (en-IN / kn-IN)"
              aria-label="Voice Input"
            >
              <Mic className="w-4 h-4 text-cyan-400" />
            </button>
            <input
              type="text"
              value={composerValue}
              onChange={(e) => setComposerValue(e.target.value)}
              className="fin-input flex-1"
              placeholder={
                state.lang === "kn"
                  ? "ಬಜೆಟ್, ಖರ್ಚು, SIP ಅಥವಾ ಉಳಿತಾಯದ ಬಗ್ಗೆ ಕೇಳಿ..."
                  : "Ask about your budget, expenses, SIP, or savings..."
              }
              autoComplete="off"
            />
            <button
              type="submit"
              className="btn-gradient px-4 py-2.5 text-[13px] flex items-center gap-1.5 shrink-0"
            >
              <span>{t.btnSend}</span>
              <Send className="w-3.5 h-3.5" />
            </button>
          </form>
        </div>

        {/* Right-Hand Live Financial Snapshot Panel */}
        <div className="xl:col-span-4 space-y-4">
          <div className="glass-card p-5 space-y-4">
            <div className="flex items-center justify-between gap-2">
              <h3 className="font-display font-semibold text-[14.5px]">
                {t.liveSnapTitle}
              </h3>
              <label
                className="flex items-center gap-2 cursor-pointer text-[11.5px] font-medium"
                style={{ color: "var(--text-secondary)" }}
              >
                <input
                  type="checkbox"
                  checked={state.includeContext !== false}
                  onChange={(e) => onToggleLiveContext(e.target.checked)}
                  className="accent-cyan-500 w-3.5 h-3.5"
                />
                <span>{t.includeCtxLbl}</span>
              </label>
            </div>
            <div className="space-y-2.5 text-[13px]">
              {snapshotRows.map(([k, v, col]) => (
                <div
                  key={k}
                  className="flex justify-between items-center py-2 border-b"
                  style={{ borderColor: "var(--border)" }}
                >
                  <span style={{ color: "var(--text-secondary)" }}>{k}</span>
                  <span className={`tabular-nums font-semibold ${col}`}>{v}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="glass-card p-5">
            <h3 className="font-display font-semibold text-[14px] mb-3">
              {t.quickNavTitle}
            </h3>
            <div className="grid grid-cols-2 gap-2.5">
              <button
                onClick={() => onSwitchModule("budget")}
                className="btn-subtle px-3 py-2 text-[12px] flex items-center gap-2 justify-center"
              >
                <SlidersHorizontal className="w-3.5 h-3.5 text-cyan-400" />
                <span>{t.navBudget}</span>
              </button>
              <button
                onClick={() => onSwitchModule("expenses")}
                className="btn-subtle px-3 py-2 text-[12px] flex items-center gap-2 justify-center"
              >
                <Receipt className="w-3.5 h-3.5 text-indigo-400" />
                <span>{t.navExpenses}</span>
              </button>
              <button
                onClick={() => onSwitchModule("savings")}
                className="btn-subtle px-3 py-2 text-[12px] flex items-center gap-2 justify-center"
              >
                <TrendingUp className="w-3.5 h-3.5 text-emerald-400" />
                <span>{t.navSavings}</span>
              </button>
              <button
                onClick={() => onSwitchModule("education")}
                className="btn-subtle px-3 py-2 text-[12px] flex items-center gap-2 justify-center"
              >
                <GraduationCap className="w-3.5 h-3.5 text-amber-400" />
                <span>{t.navEducation}</span>
              </button>
            </div>
          </div>

          <div
            className="glass-card p-4 border-indigo-500/25 text-[12px] leading-relaxed"
            style={{ color: "var(--text-secondary)" }}
          >
            <div className="font-semibold text-indigo-400 mb-1">
              {t.voiceTipTitle}
            </div>
            <span>{t.voiceTipBody}</span>
          </div>
        </div>
      </div>
    </section>
  );
};
