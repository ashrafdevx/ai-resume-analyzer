'use client';

import { useEffect, useState } from 'react';

const MESSAGES = ['Reading your CV...', 'Matching keywords...', 'Generating insights...'];

export default function LoadingState() {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setIndex((i) => (i + 1) % MESSAGES.length);
    }, 1500);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="flex flex-col items-center justify-center gap-6 py-20">
      <div className="relative flex items-center justify-center">
        <div className="size-20 animate-ping rounded-full bg-indigo-500/20" />
        <div className="absolute size-12 animate-pulse rounded-full bg-indigo-500/40" />
        <div className="absolute size-6 rounded-full bg-indigo-500" />
      </div>
      <p className="animate-shimmer bg-gradient-to-r from-gray-400 via-white to-gray-400 bg-[length:200%_auto] bg-clip-text text-lg font-medium text-transparent transition-all duration-500">
        {MESSAGES[index]}
      </p>
    </div>
  );
}
