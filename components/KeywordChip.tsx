import { Check, Plus } from 'lucide-react';

interface KeywordChipProps {
  keyword: string;
  type: 'matched' | 'missing';
}

export default function KeywordChip({ keyword, type }: KeywordChipProps) {
  const isMatched = type === 'matched';

  return (
    <span
      className={`inline-flex items-center gap-1 rounded-full px-3 py-1 text-xs font-medium transition-all hover:brightness-110 ${
        isMatched
          ? 'border border-emerald-500/20 bg-emerald-500/10 text-emerald-400'
          : 'border border-amber-500/20 bg-amber-500/10 text-amber-400'
      }`}
    >
      {isMatched ? <Check className="size-3" /> : <Plus className="size-3" />}
      {keyword}
    </span>
  );
}
