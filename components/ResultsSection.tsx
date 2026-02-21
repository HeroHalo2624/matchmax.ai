"use client";

import { GeneratedProfile } from "@/app/page";
import CopyButton from "./CopyButton";

interface ResultsSectionProps {
  results: GeneratedProfile;
  appType: string;
}

const BIO_LABELS = [
  { key: "short", label: "Short & Punchy", desc: "Under 100 chars · Max impact", emoji: "⚡" },
  { key: "medium", label: "Balanced", desc: "150-250 chars · Sweet spot", emoji: "✨" },
  { key: "bold", label: "Bold Move", desc: "Creative angle · Stands out", emoji: "🔥" },
] as const;

export default function ResultsSection({ results, appType }: ResultsSectionProps) {
  const allBios = [results.bios.short, results.bios.medium, results.bios.bold].join("\n\n---\n\n");
  const allOpeners = results.openers.join("\n\n");

  return (
    <div className="space-y-8">
      {/* Section header */}
      <div className="text-center fade-in-up">
        <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-green-900/30 border border-green-500/20 text-green-400 text-xs font-semibold uppercase tracking-widest mb-4">
          <span className="w-1.5 h-1.5 rounded-full bg-green-400 animate-pulse" />
          Profile Generated
        </div>
        <h2 className="font-display text-5xl text-white">YOUR RESULTS</h2>
        <p className="text-gray-500 text-sm mt-2">Click any Copy button to grab the text instantly</p>
      </div>

      {/* ——— Bios ——— */}
      <div className="output-card fade-in-up fade-in-up-delay-1">
        <div className="flex items-center justify-between mb-5">
          <div>
            <h3 className="text-lg font-semibold text-white">3 Bio Versions</h3>
            <p className="text-xs text-gray-500 mt-0.5">Pick your favorite or A/B test them</p>
          </div>
          <CopyButton text={allBios} />
        </div>

        <div className="space-y-4">
          {BIO_LABELS.map(({ key, label, desc, emoji }) => (
            <div key={key} className="bg-dark-900/60 rounded-xl p-4 border border-dark-500 group hover:border-brand-red/20 transition-colors">
              <div className="flex items-center justify-between mb-3">
                <div className="flex items-center gap-2">
                  <span className="text-base">{emoji}</span>
                  <div>
                    <span className="text-sm font-semibold text-white">{label}</span>
                    <span className="text-xs text-gray-600 ml-2">{desc}</span>
                  </div>
                </div>
                <CopyButton text={results.bios[key]} />
              </div>
              <p className="text-gray-300 text-sm leading-relaxed font-body">{results.bios[key]}</p>
              <div className="mt-2 text-xs text-gray-600 font-mono">{results.bios[key].length} chars</div>
            </div>
          ))}
        </div>
      </div>

      {/* ——— Openers ——— */}
      <div className="output-card fade-in-up fade-in-up-delay-2">
        <div className="flex items-center justify-between mb-5">
          <div>
            <h3 className="text-lg font-semibold text-white">5 Opening Messages</h3>
            <p className="text-xs text-gray-500 mt-0.5">Tailored for {appType} · Not generic openers</p>
          </div>
          <CopyButton text={allOpeners} />
        </div>

        <div className="space-y-3">
          {results.openers.map((opener, i) => (
            <div key={i} className="bg-dark-900/60 rounded-xl p-4 border border-dark-500 hover:border-brand-orange/20 transition-colors">
              <div className="flex items-start justify-between gap-4">
                <div className="flex items-start gap-3 flex-1 min-w-0">
                  <span className="font-mono text-xs text-brand-orange/70 mt-0.5 shrink-0">0{i + 1}</span>
                  <p className="text-gray-300 text-sm leading-relaxed">{opener}</p>
                </div>
                <CopyButton text={opener} />
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* ——— Hinge Prompts ——— */}
      {appType === "Hinge" && results.hingePrompts?.length > 0 && (
        <div className="output-card fade-in-up fade-in-up-delay-3">
          <div className="flex items-center justify-between mb-5">
            <div>
              <h3 className="text-lg font-semibold text-white">3 Hinge Prompt Answers</h3>
              <p className="text-xs text-gray-500 mt-0.5">Ready to paste into your profile</p>
            </div>
            <div className="badge bg-dark-700 border border-brand-red/20 text-brand-red text-xs px-2 py-1">
              Hinge Only
            </div>
          </div>

          <div className="space-y-4">
            {results.hingePrompts.map((item, i) => (
              <div key={i} className="bg-dark-900/60 rounded-xl p-4 border border-dark-500 hover:border-brand-gold/20 transition-colors">
                <div className="flex items-start justify-between gap-4">
                  <div className="flex-1 min-w-0">
                    <p className="text-xs text-brand-gold/80 font-semibold mb-2 uppercase tracking-wide">
                      Prompt: {item.prompt}
                    </p>
                    <p className="text-gray-300 text-sm leading-relaxed">{item.answer}</p>
                  </div>
                  <CopyButton text={item.answer} />
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* ——— Tips ——— */}
      <div className="output-card fade-in-up fade-in-up-delay-4">
        <div className="mb-5">
          <h3 className="text-lg font-semibold text-white">Quick Profile Tips</h3>
          <p className="text-xs text-gray-500 mt-0.5">Specific to your profile · Implement these for max results</p>
        </div>

        <div className="space-y-3">
          {results.tips.map((tip, i) => (
            <div key={i} className="flex items-start gap-3 p-3 rounded-lg bg-dark-900/40">
              <div className="shrink-0 w-5 h-5 rounded-full flex items-center justify-center mt-0.5"
                style={{ background: `linear-gradient(135deg, #FF2D55, #FF6B35)` }}>
                <svg className="w-3 h-3 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M5 13l4 4L19 7" />
                </svg>
              </div>
              <p className="text-gray-300 text-sm leading-relaxed">{tip}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Coffee CTA inline */}
      <div className="text-center py-4 fade-in-up">
        <p className="text-gray-600 text-sm mb-3">
          If this helped you get more matches, support the project ☕
        </p>
        <a
          href="https://buymeacoffee.com/YOURNAME"
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-[#FFDD00] text-[#000000] font-bold text-sm hover:bg-yellow-300 transition-all duration-200 hover:scale-105"
        >
          <span>☕</span> Buy Me a Coffee
        </a>
      </div>
    </div>
  );
}
