# ResumeAI — Smart Resume Analyzer

> Match your CV to any job in seconds.

![Next.js](https://img.shields.io/badge/Next.js-16-black?style=flat-square&logo=next.js)
![TypeScript](https://img.shields.io/badge/TypeScript-5-blue?style=flat-square&logo=typescript)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-4-38B2AC?style=flat-square&logo=tailwind-css)
![OpenAI](https://img.shields.io/badge/OpenAI-GPT--4o--mini-412991?style=flat-square&logo=openai)

**Live Demo:** [https://ai-resume-analyzer.vercel.app](https://ai-resume-analyzer.vercel.app)

---

## What it does

- **Match Score** — AI compares your CV to the job description and returns a 0–100 match score
- **Keyword Analysis** — Shows matched keywords (green) and missing ones (amber) at a glance
- **Actionable Suggestions** — 3 specific, personalized improvements to make your CV stronger

---

## Tech Stack

- **Framework:** Next.js 16 (App Router, TypeScript strict mode)
- **Styling:** Tailwind CSS v4 + ShadCN UI (base-nova)
- **AI:** OpenAI SDK (gpt-4o-mini)
- **PDF Parsing:** pdf-parse
- **Forms:** React Hook Form + Zod

---

## Getting Started

```bash
# Clone the repo
git clone https://github.com/ashrafdevx/ai-resume-analyzer.git
cd ai-resume-analyzer

# Install dependencies
npm install

# Add your OpenAI key
cp .env.local.example .env.local
# Edit .env.local and set OPENAI_API_KEY

# Start the dev server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

---

## Environment Variables

Create a `.env.local` file in the root:

```
OPENAI_API_KEY=your_openai_api_key_here
```

Get your API key from [platform.openai.com](https://platform.openai.com).

---

## How it works

1. **Paste** a job description and upload your CV (PDF or text)
2. **Submit** — the app sends both to GPT-4o-mini with a structured prompt
3. **Review** your match score, keyword gaps, and personalized improvement tips

---

## Deployment (Vercel)

1. Push to GitHub: `git push origin main`
2. Go to [vercel.com](https://vercel.com) → New Project → Import your repo
3. Framework: **Next.js** (auto-detected)
4. Add environment variable: `OPENAI_API_KEY` = your key
5. Click **Deploy**

Your live URL: `https://ai-resume-analyzer-[hash].vercel.app`

---

## Author

**Ashraf Nasib** — [github.com/ashrafdevx](https://github.com/ashrafdevx)
