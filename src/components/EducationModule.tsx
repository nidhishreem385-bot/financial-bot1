import React, { useState } from "react";
import { ExternalLink } from "lucide-react";
import {
  EDU_LESSONS,
  I18N,
  OFFICIAL_PORTALS,
} from "../data/constants";
import { LangCode } from "../types";

interface EducationModuleProps {
  lang: LangCode;
  onAskAiTopic: (topic: string) => void;
}

const EDU_TABS = [
  "All",
  "Budgeting",
  "Saving",
  "Emergency Funds",
  "Investing",
  "Credit & Debt",
  "Digital Safety",
];

export const EducationModule: React.FC<EducationModuleProps> = ({
  lang,
  onAskAiTopic,
}) => {
  const t = I18N[lang];
  const [activeCat, setActiveCat] = useState("All");
  const [expanded, setExpanded] = useState<Set<number>>(() => new Set([0]));

  const toggleLesson = (idx: number) => {
    setExpanded((prev) => {
      const next = new Set(prev);
      if (next.has(idx)) next.delete(idx);
      else next.add(idx);
      return next;
    });
  };

  const list =
    activeCat === "All"
      ? EDU_LESSONS
      : EDU_LESSONS.filter((l) => l.cat === activeCat);

  return (
    <section className="module-panel-active space-y-6">
      <div className="flex flex-wrap gap-2">
        {EDU_TABS.map((tab) => (
          <button
            key={tab}
            onClick={() => setActiveCat(tab)}
            className={`${
              activeCat === tab ? "btn-gradient" : "btn-subtle"
            } px-3.5 py-1.5 text-[12px]`}
          >
            {tab}
          </button>
        ))}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
        {list.map((l, idx) => {
          const isOpen = expanded.has(idx);
          const title = lang === "kn" ? l.knTitle : l.enTitle;
          const summary = lang === "kn" ? l.knSummary : l.enSummary;
          const steps = lang === "kn" ? l.knSteps : l.enSteps;
          return (
            <div
              key={l.enTitle}
              className="glass-card glass-card-hover p-5 flex flex-col justify-between gap-4"
            >
              <div>
                <span className="px-2.5 py-0.5 rounded-full text-[10.5px] font-mono font-semibold bg-cyan-500/15 text-cyan-400 border border-cyan-500/25">
                  {l.cat}
                </span>
                <h4 className="font-display font-bold text-[16px] mt-3">
                  {title}
                </h4>
                <p
                  className="text-[13px] mt-1.5 leading-relaxed"
                  style={{ color: "var(--text-secondary)" }}
                >
                  {summary}
                </p>
                {isOpen && (
                  <ul
                    className="mt-3 pt-3 border-t space-y-1.5 text-[12.5px]"
                    style={{
                      borderColor: "var(--border)",
                      color: "var(--text-primary)",
                    }}
                  >
                    {steps.map((st, i) => (
                      <li key={i} className="flex items-start gap-2">
                        <span className="text-emerald-400 font-bold">•</span>
                        <span>{st}</span>
                      </li>
                    ))}
                  </ul>
                )}
              </div>
              <div className="flex gap-2">
                <button
                  onClick={() => toggleLesson(idx)}
                  className="btn-subtle flex-1 py-1.5 text-[12px] font-medium"
                >
                  {isOpen ? "Hide Steps" : "Read Guide"}
                </button>
                <button
                  onClick={() => onAskAiTopic(title)}
                  className="btn-gradient px-3 py-1.5 text-[12px]"
                >
                  Ask AI
                </button>
              </div>
            </div>
          );
        })}
      </div>

      <div className="glass-card p-5">
        <div className="flex items-center justify-between flex-wrap gap-2 mb-4">
          <h3 className="font-display font-semibold text-[16px]">
            {t.portalsTitle}
          </h3>
          <span className="px-2.5 py-0.5 rounded-full text-[10.5px] font-mono bg-emerald-500/15 text-emerald-400 border border-emerald-500/25">
            VERIFIED
          </span>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3.5">
          {OFFICIAL_PORTALS.map((p) => (
            <a
              key={p.name}
              href={p.url}
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-xl p-4 border block no-underline transition-all hover:border-cyan-400 hover:-translate-y-0.5"
              style={{
                background: "var(--surface-subtle)",
                borderColor: "var(--border)",
              }}
            >
              <div
                className="flex justify-between items-center font-display font-semibold text-[13.5px]"
                style={{ color: "var(--text-primary)" }}
              >
                <span>{p.name}</span>
                <ExternalLink className="w-3.5 h-3.5 text-cyan-400" />
              </div>
              <div
                className="text-[12px] mt-1"
                style={{ color: "var(--text-secondary)" }}
              >
                {p.desc}
              </div>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
};
