'use client';

import { useState } from 'react';
import type { AnalysisResult, FormValues } from '@/types/analyzer';
import Hero from '@/components/Hero';
import AnalyzerForm from '@/components/AnalyzerForm';
import LoadingState from '@/components/LoadingState';
import ResultsDashboard from '@/components/ResultsDashboard';

type AppState = 'idle' | 'loading' | 'results' | 'error';

export default function Home() {
  const [appState, setAppState] = useState<AppState>('idle');
  const isLoading = appState === 'loading';
  const [results, setResults] = useState<AnalysisResult | null>(null);
  const [errorMessage, setErrorMessage] = useState('');

  const handleAnalyze = async (values: FormValues, file: File | null) => {
    setAppState('loading');
    setErrorMessage('');

    const formData = new FormData();
    formData.append('jobDescription', values.jobDescription);

    if (file) {
      formData.append('cvFile', file);
    } else {
      formData.append('cvText', values.cvText ?? '');
    }

    try {
      const response = await fetch('/api/analyze', {
        method: 'POST',
        body: formData,
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || 'Analysis failed. Please try again.');
      }

      setResults(data as AnalysisResult);
      setAppState('results');
    } catch (error) {
      setErrorMessage(
        error instanceof Error ? error.message : 'An unexpected error occurred.'
      );
      setAppState('error');
    }
  };

  const handleReset = () => {
    setResults(null);
    setErrorMessage('');
    setAppState('idle');
  };

  return (
    <div className="mx-auto max-w-5xl px-4 py-8">
      {appState === 'results' && results ? (
        <ResultsDashboard result={results} onReset={handleReset} />
      ) : (
        <>
          <Hero />
          <div className="rounded-2xl border border-[#1a1a1a] bg-[#111111] p-6 shadow-xl shadow-black/20 md:p-8">
            {isLoading ? (
              <LoadingState />
            ) : (
              <>
                {appState === 'error' && errorMessage && (
                  <div className="mb-6 rounded-xl border border-red-500/20 bg-red-500/10 px-4 py-3 text-sm text-red-400">
                    {errorMessage}
                    <button
                      onClick={handleReset}
                      className="ml-2 underline hover:no-underline"
                    >
                      Try again
                    </button>
                  </div>
                )}
                <AnalyzerForm
                  onSubmit={handleAnalyze}
                  isLoading={isLoading}
                />
              </>
            )}
          </div>
        </>
      )}
    </div>
  );
}
