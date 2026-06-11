'use client';

import { useState, useRef } from 'react';
import { useForm, type SubmitHandler } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { Upload, FileText, Loader2, ArrowRight } from 'lucide-react';
import type { FormValues } from '@/types/analyzer';

const schema = z.object({
  jobDescription: z.string().min(100, 'Job description must be at least 100 characters.'),
  cvText: z.string().optional(),
});

type SchemaValues = z.input<typeof schema>;

interface AnalyzerFormProps {
  onSubmit: (values: FormValues, file: File | null) => Promise<void>;
  isLoading: boolean;
}

type Tab = 'upload' | 'paste';

export default function AnalyzerForm({ onSubmit, isLoading }: AnalyzerFormProps) {
  const [tab, setTab] = useState<Tab>('upload');
  const [file, setFile] = useState<File | null>(null);
  const [isDragging, setIsDragging] = useState(false);
  const [fileError, setFileError] = useState('');
  const [formError, setFormError] = useState('');
  const fileInputRef = useRef<HTMLInputElement>(null);

  const {
    register,
    handleSubmit,
    watch,
    formState: { errors },
  } = useForm<SchemaValues>({
    resolver: zodResolver(schema),
  });

  const jdValue = watch('jobDescription') ?? '';
  const cvTextValue = watch('cvText') ?? '';

  const validateAndSetFile = (f: File | null) => {
    setFileError('');
    if (!f) return;
    if (f.type !== 'application/pdf') {
      setFileError('Only PDF files are accepted.');
      return;
    }
    if (f.size > 5 * 1024 * 1024) {
      setFileError('File must be under 5MB.');
      return;
    }
    setFile(f);
  };

  const handleDragOver = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    setIsDragging(true);
  };

  const handleDragLeave = () => setIsDragging(false);

  const handleDrop = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    setIsDragging(false);
    validateAndSetFile(e.dataTransfer.files[0] ?? null);
  };

  const handleFileInput = (e: React.ChangeEvent<HTMLInputElement>) => {
    validateAndSetFile(e.target.files?.[0] ?? null);
  };

  const processSubmit: SubmitHandler<SchemaValues> = async (values) => {
    setFormError('');

    if (tab === 'upload' && !file) {
      setFormError('Please upload a PDF or switch to paste text.');
      return;
    }
    if (tab === 'paste' && (!values.cvText || values.cvText.trim().length === 0)) {
      setFormError('Please paste your CV text.');
      return;
    }

    try {
      await onSubmit(
        { jobDescription: values.jobDescription, cvText: values.cvText ?? '' },
        tab === 'upload' ? file : null
      );
    } catch (err) {
      setFormError(err instanceof Error ? err.message : 'Something went wrong.');
    }
  };

  return (
    <form onSubmit={handleSubmit(processSubmit)} className="space-y-6">
      <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
        {/* Job Description */}
        <div className="space-y-2">
          <label className="block text-sm font-medium text-gray-300">
            Job Description
          </label>
          <textarea
            {...register('jobDescription')}
            rows={12}
            placeholder="Paste the full job description here..."
            className="w-full resize-none rounded-xl border border-[#2a2a2a] bg-[#0d0d0d] px-4 py-3 text-sm text-gray-200 placeholder-gray-600 outline-none transition-all focus:border-indigo-500/50 focus:ring-1 focus:ring-indigo-500/30"
          />
          <div className="flex items-center justify-between">
            {errors.jobDescription ? (
              <p className="text-xs text-red-400">{errors.jobDescription.message}</p>
            ) : (
              <span />
            )}
            <span className="ml-auto text-xs text-gray-600">
              {jdValue.length} characters
            </span>
          </div>
        </div>

        {/* CV Section */}
        <div className="space-y-2">
          <label className="block text-sm font-medium text-gray-300">Your CV</label>

          {/* Tabs */}
          <div className="flex rounded-lg border border-[#2a2a2a] bg-[#0d0d0d] p-1">
            {(['upload', 'paste'] as Tab[]).map((t) => (
              <button
                key={t}
                type="button"
                onClick={() => setTab(t)}
                className={`flex-1 rounded-md py-1.5 text-xs font-medium transition-all ${
                  tab === t
                    ? 'bg-[#1a1a1a] text-white shadow-sm'
                    : 'text-gray-500 hover:text-gray-300'
                }`}
              >
                {t === 'upload' ? 'Upload PDF' : 'Paste Text'}
              </button>
            ))}
          </div>

          {tab === 'upload' ? (
            <div
              onClick={() => fileInputRef.current?.click()}
              onDragOver={handleDragOver}
              onDragLeave={handleDragLeave}
              onDrop={handleDrop}
              className={`flex h-[calc(100%-4rem)] min-h-48 cursor-pointer flex-col items-center justify-center gap-3 rounded-xl border-2 border-dashed transition-all ${
                isDragging
                  ? 'border-indigo-500 bg-indigo-500/5'
                  : file
                  ? 'border-emerald-500/50 bg-emerald-500/5'
                  : 'border-[#2a2a2a] bg-[#0d0d0d] hover:border-indigo-500/50 hover:bg-indigo-500/5'
              }`}
            >
              <input
                ref={fileInputRef}
                type="file"
                accept="application/pdf"
                className="hidden"
                onChange={handleFileInput}
              />
              {file ? (
                <>
                  <FileText className="size-8 text-emerald-400" />
                  <div className="text-center">
                    <p className="text-sm font-medium text-emerald-400">{file.name}</p>
                    <p className="text-xs text-gray-500">
                      {(file.size / 1024).toFixed(0)} KB — click to replace
                    </p>
                  </div>
                </>
              ) : (
                <>
                  <Upload className="size-8 text-gray-500" />
                  <div className="text-center">
                    <p className="text-sm text-gray-400">Drop your PDF here or click to browse</p>
                    <p className="text-xs text-gray-600">Max 5MB · PDF only</p>
                  </div>
                </>
              )}
            </div>
          ) : (
            <div className="space-y-1">
              <textarea
                {...register('cvText')}
                rows={10}
                placeholder="Paste your full CV text here..."
                className="w-full resize-none rounded-xl border border-[#2a2a2a] bg-[#0d0d0d] px-4 py-3 text-sm text-gray-200 placeholder-gray-600 outline-none transition-all focus:border-indigo-500/50 focus:ring-1 focus:ring-indigo-500/30"
              />
              <span className="block text-right text-xs text-gray-600">
                {cvTextValue.length} characters
              </span>
            </div>
          )}

          {fileError && <p className="text-xs text-red-400">{fileError}</p>}
        </div>
      </div>

      {formError && (
        <p className="rounded-xl border border-red-500/20 bg-red-500/10 px-4 py-3 text-sm text-red-400">
          {formError}
        </p>
      )}

      <button
        type="submit"
        disabled={isLoading}
        className="flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-indigo-500 to-violet-500 py-3.5 text-sm font-semibold text-white shadow-lg shadow-indigo-500/20 transition-all hover:from-indigo-600 hover:to-violet-600 hover:shadow-indigo-500/30 disabled:cursor-not-allowed disabled:opacity-60"
      >
        {isLoading ? (
          <>
            <Loader2 className="size-4 animate-spin" />
            Analyzing...
          </>
        ) : (
          <>
            Analyze My Resume
            <ArrowRight className="size-4" />
          </>
        )}
      </button>
    </form>
  );
}
