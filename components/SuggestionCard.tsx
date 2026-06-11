interface SuggestionCardProps {
  suggestion: string;
  index: number;
}

export default function SuggestionCard({ suggestion, index }: SuggestionCardProps) {
  return (
    <div className="flex gap-4 rounded-xl border border-[#1a1a1a] border-l-2 border-l-indigo-500 bg-[#111111] p-4 shadow-lg shadow-black/20 transition-transform hover:scale-[1.01]">
      <div className="flex size-7 shrink-0 items-center justify-center rounded-full bg-indigo-500/20 text-xs font-bold text-indigo-400">
        {index + 1}
      </div>
      <p className="text-sm leading-relaxed text-gray-300">{suggestion}</p>
    </div>
  );
}
