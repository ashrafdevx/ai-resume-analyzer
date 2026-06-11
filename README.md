<div align="center">

# ✨ ResumeAI — Smart Resume Analyzer

### Match your CV to any job in seconds using AI

[![Next.js](https://img.shields.io/badge/Next.js-16-black?style=for-the-badge&logo=next.js&logoColor=white)](https://nextjs.org)
[![TypeScript](https://img.shields.io/badge/TypeScript-5-3178C6?style=for-the-badge&logo=typescript&logoColor=white)](https://www.typescriptlang.org)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-4-38B2AC?style=for-the-badge&logo=tailwind-css&logoColor=white)](https://tailwindcss.com)
[![Groq](https://img.shields.io/badge/Groq-Llama_3.1-F55036?style=for-the-badge&logo=meta&logoColor=white)](https://groq.com)

**[🚀 Live Demo](https://ai-resume-analyzer.vercel.app)** · **[📖 Report Bug](https://github.com/ashrafdevx/ai-resume-analyzer/issues)** · **[💡 Request Feature](https://github.com/ashrafdevx/ai-resume-analyzer/issues)**

![App Screenshot](public/assets/Screenshot%202026-06-11%20171329.png)

</div>

---

## 📋 Table of Contents

- [About The Project](#-about-the-project)
- [Features](#-features)
- [Tech Stack](#-tech-stack)
- [Getting Started](#-getting-started)
- [Environment Variables](#-environment-variables)
- [How It Works](#-how-it-works)
- [Project Structure](#-project-structure)
- [Deployment](#-deployment-vercel)
- [Author](#-author)

---

## 🎯 About The Project

**ResumeAI** is an AI-powered resume analyzer that compares your CV against any job description in seconds. It uses **Llama 3.1** (via Groq's free API) to act as an expert ATS analyst — giving you a match score, keyword breakdown, and specific suggestions to improve your CV for the role.

No more guessing why your application got rejected. See exactly what's missing.

---

## ✅ Features

| Feature | Description |
|---|---|
| 📊 **Match Score** | 0–100 score showing how well your CV fits the job |
| 🟢 **Matched Keywords** | Skills and tools already present in your CV |
| 🟡 **Missing Keywords** | What the JD requires that your CV lacks |
| 💡 **Improvement Tips** | 3 specific, actionable suggestions (not generic advice) |
| 📄 **PDF Upload** | Drag-and-drop your CV as a PDF (up to 5MB) |
| ✏️ **Paste Text** | Or paste your CV text directly |
| ⚡ **Instant Results** | Sub-second AI responses via Groq's inference API |
| 📋 **Copy Results** | Copy your score and verdict to clipboard |

---

## 🛠 Tech Stack

| Layer | Technology |
|---|---|
| **Framework** | Next.js 16 (App Router, TypeScript strict) |
| **Styling** | Tailwind CSS v4 + ShadCN UI (base-nova) |
| **AI Model** | Llama 3.1 8B Instant via Groq API (free) |
| **PDF Parsing** | pdf-parse v2 (class-based API) |
| **Forms** | React Hook Form v7 + Zod validation |
| **Icons** | Lucide React |
| **Deployment** | Vercel |

---

## 🚀 Getting Started

### Prerequisites

- Node.js 18+
- A free [Groq API key](https://console.groq.com) (takes 30 seconds to get)

### Installation

```bash
# 1. Clone the repo
git clone https://github.com/ashrafdevx/ai-resume-analyzer.git
cd ai-resume-analyzer

# 2. Install dependencies
npm install

# 3. Set up your environment
cp .env.local.example .env.local
```

Edit `.env.local` and add your Groq key:

```env
GROQ_API_KEY=gsk_xxxxxxxxxxxxxxxxxxxx
```

```bash
# 4. Start the dev server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

---

## 🔑 Environment Variables

| Variable | Description | Where to get it |
|---|---|---|
| `GROQ_API_KEY` | Groq API key for Llama 3.1 inference | [console.groq.com](https://console.groq.com) — free |

> **Groq free tier:** 14,400 requests/day · 500k tokens/minute — more than enough.

---

## ⚙️ How It Works

```
User pastes JD + uploads CV
         ↓
   POST /api/analyze
         ↓
  PDF parsed to text (if uploaded)
         ↓
  Prompt built → sent to Groq (Llama 3.1)
         ↓
  JSON response parsed
         ↓
  Results dashboard rendered
```

1. **Input** — Paste the job description and upload your CV (PDF or text)
2. **Analyze** — The API extracts text, builds an ATS-style prompt, and calls Llama 3.1 via Groq
3. **Results** — Match score, keyword comparison, and 3 personalized improvement tips

---

## 📁 Project Structure

```
ai-resume-analyzer/
├── app/
│   ├── globals.css          # Tailwind v4 + custom keyframe animations
│   ├── layout.tsx           # Root layout — Inter font, header, footer
│   ├── page.tsx             # Main page — state machine (idle/loading/results/error)
│   └── api/
│       └── analyze/
│           └── route.ts     # POST handler — validates, parses PDF, calls Groq
├── components/
│   ├── Hero.tsx             # Animated hero section
│   ├── AnalyzerForm.tsx     # Two-column form with drag-and-drop PDF + paste tabs
│   ├── ResultsDashboard.tsx # Full results layout
│   ├── ScoreCircle.tsx      # Animated SVG circular score indicator
│   ├── KeywordChip.tsx      # Matched (green) / missing (amber) keyword pills
│   ├── SuggestionCard.tsx   # Numbered improvement cards
│   └── LoadingState.tsx     # Pulsing animation with cycling text
├── lib/
│   ├── openai.ts            # Groq client factory
│   ├── pdfParser.ts         # PDF text extraction (PDFParse class)
│   └── prompt.ts            # ATS analysis prompt builder
├── types/
│   └── analyzer.ts          # TypeScript interfaces
└── .env.local.example       # Environment variable template
```

---

## 📦 Deployment (Vercel)

1. Push your code to GitHub
2. Go to [vercel.com](https://vercel.com) → **New Project** → import your repo
3. Framework: **Next.js** (auto-detected)
4. Add environment variable: `GROQ_API_KEY` = your key
5. Click **Deploy** 🚀

Your live URL: `https://ai-resume-analyzer-[hash].vercel.app`

---

## 👨‍💻 Author

**Ashraf Nasib**

[![GitHub](https://img.shields.io/badge/GitHub-ashrafdevx-181717?style=flat-square&logo=github)](https://github.com/ashrafdevx)

---

<div align="center">

Made with ❤️ using Next.js + Groq + Llama 3.1

⭐ Star this repo if you found it useful!

</div>
