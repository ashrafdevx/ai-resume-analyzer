import { NextRequest } from 'next/server';
import { getGroqClient } from '@/lib/openai';
import { buildAnalysisPrompt } from '@/lib/prompt';
import { extractTextFromPDF } from '@/lib/pdfParser';

export async function POST(request: NextRequest) {
  try {
    const formData = await request.formData();

    const jobDescription = formData.get('jobDescription') as string | null;
    const cvFile = formData.get('cvFile') as File | null;
    const cvText = formData.get('cvText') as string | null;

    if (!jobDescription || jobDescription.trim().length < 100) {
      return Response.json(
        { error: 'Job description must be at least 100 characters.' },
        { status: 400 }
      );
    }

    let resumeText = '';

    if (cvFile && cvFile.size > 0) {
      if (cvFile.size > 5 * 1024 * 1024) {
        return Response.json({ error: 'PDF file must be under 5MB.' }, { status: 400 });
      }
      const buffer = Buffer.from(await cvFile.arrayBuffer());
      resumeText = await extractTextFromPDF(buffer);
    } else if (cvText && cvText.trim().length > 0) {
      resumeText = cvText.trim();
    } else {
      return Response.json(
        { error: 'Please provide your CV as a PDF file or paste the text.' },
        { status: 400 }
      );
    }

    if (resumeText.length < 50) {
      return Response.json(
        { error: 'CV content is too short. Please provide a more complete CV.' },
        { status: 400 }
      );
    }

    const prompt = buildAnalysisPrompt(jobDescription.trim(), resumeText);

    const groq = getGroqClient();
    const completion = await groq.chat.completions.create({
      model: 'llama-3.1-8b-instant',
      messages: [{ role: 'user', content: prompt }],
      temperature: 0.3,
      max_tokens: 1000,
    });

    const rawResponse = completion.choices[0]?.message?.content ?? '';
    const clean = rawResponse.replace(/```json|```/g, '').trim();

    const result = JSON.parse(clean);

    return Response.json(result);
  } catch (error) {
    if (error instanceof SyntaxError) {
      return Response.json(
        { error: 'Failed to parse AI response. Please try again.' },
        { status: 500 }
      );
    }
    const message = error instanceof Error ? error.message : 'An unexpected error occurred.';
    return Response.json({ error: message }, { status: 500 });
  }
}
