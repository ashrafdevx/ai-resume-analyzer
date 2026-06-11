import { Sparkles } from 'lucide-react';

export default function Hero() {
  return (
    <div className="relative overflow-hidden py-16 text-center">
      {/* Animated background blob */}
      <div className="pointer-events-none absolute left-1/2 top-1/2 -z-10 size-[600px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-indigo-500/5 blur-3xl animate-blob" />
      <div className="pointer-events-none absolute left-1/4 top-1/3 -z-10 size-[300px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-violet-500/5 blur-2xl animate-blob [animation-delay:2s]" />

      {/* Badge */}
      <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-indigo-500/20 bg-indigo-500/10 px-4 py-1.5 text-xs font-medium text-indigo-400">
        <Sparkles className="size-3" />
        Powered by GPT-4o-mini
      </div>

      {/* Heading */}
      <h1 className="mb-4 text-5xl font-bold leading-tight tracking-tight">
        <span className="bg-gradient-to-r from-white via-gray-200 to-gray-400 bg-clip-text text-transparent">
          Analyze Your Resume
        </span>
        <br />
        <span className="bg-gradient-to-r from-indigo-400 to-violet-400 bg-clip-text text-transparent">
          with AI
        </span>
      </h1>

      {/* Subheading */}
      <p className="mx-auto mb-8 max-w-2xl text-lg leading-relaxed text-gray-400">
        Paste any job description and your CV. Get an instant match score, missing keywords,
        and improvement tips — in seconds.
      </p>

      {/* Stats */}
      <div className="flex flex-wrap items-center justify-center gap-6 text-sm text-gray-500">
        {['Instant Analysis', 'Keyword Match', 'ATS Optimized'].map((stat, i) => (
          <span key={stat} className="flex items-center gap-2">
            {i > 0 && <span className="size-1 rounded-full bg-gray-700" />}
            <span>{stat}</span>
          </span>
        ))}
      </div>
    </div>
  );
}
