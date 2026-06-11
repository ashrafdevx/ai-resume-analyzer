export const buildAnalysisPrompt = (jd: string, cv: string): string => `
You are an expert ATS (Applicant Tracking System) analyst and career coach.

Carefully analyze the CV against the Job Description below.

JOB DESCRIPTION:
"""
${jd}
"""

CANDIDATE CV:
"""
${cv}
"""

Instructions:
- Extract key required skills, tools, and experience from the JD
- Compare them against what is present in the CV
- Be specific about what is matched and what is missing
- Give actionable, specific improvement suggestions (not generic advice)
- matchScore should reflect how well the CV matches the JD (0-100)

Return ONLY a valid JSON object with this exact structure. No markdown. No explanation. No code blocks:
{
  "matchScore": 78,
  "summary": "Your CV shows strong frontend experience but lacks some backend and DevOps skills mentioned in the JD.",
  "matchedKeywords": ["React", "TypeScript", "Next.js", "REST API", "Git"],
  "missingKeywords": ["Docker", "AWS", "GraphQL", "Redis"],
  "suggestions": [
    "Add your Docker experience from Slick Networks to your CV — even 'Docker basics' counts",
    "Mention your GraphQL Apollo usage from Simplexmed more prominently",
    "Include a specific metric for your performance optimization work (e.g. reduced load time by 45%)"
  ],
  "verdict": "Good Match"
}

verdict must be exactly one of: "Strong Match", "Good Match", "Partial Match", "Weak Match"
matchScore must be a number 0-100
matchedKeywords and missingKeywords must be arrays of short strings (1-3 words each)
suggestions must be an array of exactly 3 specific, actionable strings
Return JSON only.
`;
