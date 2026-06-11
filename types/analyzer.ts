export interface AnalysisResult {
  matchScore: number;
  summary: string;
  matchedKeywords: string[];
  missingKeywords: string[];
  suggestions: string[];
  verdict: 'Strong Match' | 'Good Match' | 'Partial Match' | 'Weak Match';
}

export interface AnalyzeRequest {
  jobDescription: string;
  cvText: string;
}

export interface FormValues {
  jobDescription: string;
  cvText?: string;
}
