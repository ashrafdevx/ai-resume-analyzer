'use client';

import { useEffect, useState } from 'react';
import type { AnalysisResult } from '@/types/analyzer';

const RADIUS = 54;
const CIRCUMFERENCE = 2 * Math.PI * RADIUS;

interface ScoreCircleProps {
  score: number;
  verdict: AnalysisResult['verdict'];
}

const VERDICT_COLORS: Record<AnalysisResult['verdict'], string> = {
  'Strong Match': 'bg-emerald-500/10 text-emerald-400 border-emerald-500/20',
  'Good Match': 'bg-indigo-500/10 text-indigo-400 border-indigo-500/20',
  'Partial Match': 'bg-amber-500/10 text-amber-400 border-amber-500/20',
  'Weak Match': 'bg-red-500/10 text-red-400 border-red-500/20',
};

function scoreColor(score: number): string {
  if (score >= 80) return '#10b981';
  if (score >= 60) return '#6366f1';
  if (score >= 40) return '#f59e0b';
  return '#ef4444';
}

export default function ScoreCircle({ score, verdict }: ScoreCircleProps) {
  const [offset, setOffset] = useState(CIRCUMFERENCE);

  useEffect(() => {
    const timer = setTimeout(() => {
      setOffset(CIRCUMFERENCE * (1 - score / 100));
    }, 100);
    return () => clearTimeout(timer);
  }, [score]);

  const color = scoreColor(score);
  const verdictClass = VERDICT_COLORS[verdict];

  return (
    <div className="flex flex-col items-center gap-4">
      <div className="relative">
        <svg width="160" height="160" viewBox="0 0 128 128" className="-rotate-90">
          <circle
            cx="64" cy="64" r={RADIUS}
            fill="none"
            stroke="#1a1a1a"
            strokeWidth="8"
          />
          <circle
            cx="64" cy="64" r={RADIUS}
            fill="none"
            stroke={color}
            strokeWidth="8"
            strokeLinecap="round"
            strokeDasharray={CIRCUMFERENCE}
            strokeDashoffset={offset}
            style={{ transition: 'stroke-dashoffset 1.5s ease-in-out' }}
          />
        </svg>
        <div className="absolute inset-0 flex flex-col items-center justify-center">
          <span className="text-4xl font-bold text-white">{score}</span>
          <span className="text-xs text-gray-400">Match Score</span>
        </div>
      </div>
      <span className={`rounded-full border px-4 py-1 text-sm font-medium ${verdictClass}`}>
        {verdict}
      </span>
    </div>
  );
}
