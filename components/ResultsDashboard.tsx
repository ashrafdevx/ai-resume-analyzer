'use client';

import { useState } from 'react';
import { Copy, CheckCheck, RotateCcw } from 'lucide-react';
import type { AnalysisResult } from '@/types/analyzer';
import ScoreCircle from './ScoreCircle';
import KeywordChip from './KeywordChip';
import SuggestionCard from './SuggestionCard';

interface ResultsDashboardProps {
  result: AnalysisResult;
  onReset: () => void;
}

export default function ResultsDashboard({ result, onReset }: ResultsDashboardProps) {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    const text = `ResumeAI Analysis\nMatch Score: ${result.matchScore}%\nVerdict: ${result.verdict}\n\n${result.summary}`;
    await navigator.clipboard.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="animate-fade-up space-y-6">
      {/* Top row: score + summary */}
      <div className="grid grid-cols-1 gap-6 md:grid-cols-[auto_1fr]">
        <div className="flex items-center justify-center rounded-2xl border border-[#1a1a1a] bg-[#111111] p-8 shadow-lg shadow-black/20">
          <ScoreCircle score={result.matchScore} verdict={result.verdict} />
        </div>
        <div className="flex flex-col justify-center gap-3 rounded-2xl border border-[#1a1a1a] bg-[#111111] p-8 shadow-lg shadow-black/20">
          <h2 className="text-xl font-semibold text-white">Analysis Summary</h2>
          <p className="leading-relaxed text-gray-300">{result.summary}</p>
        </div>
      </div>

      {/* Second row: matched + missing keywords */}
      <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
        <div className="rounded-2xl border border-[#1a1a1a] bg-[#111111] p-6 shadow-lg shadow-black/20">
          <h3 className="mb-4 flex items-center gap-2 text-lg font-semibold text-white">
            <span className="text-emerald-400">✓</span> Matched Keywords
            <span className="ml-auto rounded-full bg-emerald-500/10 px-2 py-0.5 text-xs text-emerald-400">
              {result.matchedKeywords.length}
            </span>
          </h3>
          <div className="flex flex-wrap gap-2">
            {result.matchedKeywords.map((kw) => (
              <KeywordChip key={kw} keyword={kw} type="matched" />
            ))}
          </div>
        </div>
        <div className="rounded-2xl border border-[#1a1a1a] bg-[#111111] p-6 shadow-lg shadow-black/20">
          <h3 className="mb-4 flex items-center gap-2 text-lg font-semibold text-white">
            <span className="text-amber-400">⚠</span> Missing Keywords
            <span className="ml-auto rounded-full bg-amber-500/10 px-2 py-0.5 text-xs text-amber-400">
              {result.missingKeywords.length}
            </span>
          </h3>
          <div className="flex flex-wrap gap-2">
            {result.missingKeywords.map((kw) => (
              <KeywordChip key={kw} keyword={kw} type="missing" />
            ))}
          </div>
        </div>
      </div>

      {/* Third row: suggestions */}
      <div className="rounded-2xl border border-[#1a1a1a] bg-[#111111] p-6 shadow-lg shadow-black/20">
        <h3 className="mb-4 text-lg font-semibold text-white">
          💡 Improvement Suggestions
        </h3>
        <div className="space-y-3">
          {result.suggestions.map((suggestion, i) => (
            <SuggestionCard key={i} suggestion={suggestion} index={i} />
          ))}
        </div>
      </div>

      {/* Bottom actions */}
      <div className="flex flex-col gap-3 sm:flex-row">
        <button
          onClick={onReset}
          className="flex flex-1 items-center justify-center gap-2 rounded-xl border border-[#2a2a2a] bg-transparent px-6 py-3 text-sm font-medium text-gray-300 transition-all hover:border-indigo-500/50 hover:text-white"
        >
          <RotateCcw className="size-4" />
          Analyze Another Resume
        </button>
        <button
          onClick={handleCopy}
          className="flex flex-1 items-center justify-center gap-2 rounded-xl border border-[#2a2a2a] bg-transparent px-6 py-3 text-sm font-medium text-gray-300 transition-all hover:border-indigo-500/50 hover:text-white"
        >
          {copied ? (
            <>
              <CheckCheck className="size-4 text-emerald-400" />
              <span className="text-emerald-400">Copied!</span>
            </>
          ) : (
            <>
              <Copy className="size-4" />
              Copy Results
            </>
          )}
        </button>
      </div>
    </div>
  );
}
