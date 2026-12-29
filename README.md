# Vidya Mitra (విద్యా మిత్ర)

**Voice-First, Bilingual (Telugu & English) AI Educational Support Ecosystem**  
Built for students, parents, teachers, and administrators in the **Andhra Pradesh School Education** ecosystem.

> **Core Mission:** *Every Student Deserves to Be Understood.*

---

## 1. Problem Statement

Students frequently fall behind not because they lack effort, but because advanced lessons silently rely on missing foundational prerequisites. At the same time, many parents in Telugu-speaking households receive school circulars in dense formal English—leading to missed deadlines, missing scholarship documents, and reduced family engagement.

## 2. Our Solution — Four Connected Pillars

1. **Personalized AI Student Learning Assistant (`/student` & `/tutor`)**
   - Goes beyond giving final answers.
   - Maps prerequisite concepts required to understand the student's question.
   - **Evidence-Based Diagnosis:** Never pretends to know what a student understands before they answer. Every prerequisite node begins as `Not yet checked` and updates only after the student answers a diagnostic check.
   - Teaches missing concepts with simple analogies, walks back through the original question, and generates adaptive practice questions (Easy / Medium / Challenging).
   - Tracks sessions and knowledge gaps.

2. **Parent–School Communication Bridge (`/parent`)**
   - Upload **PDF**, **DOCX**, **TXT**, or **notice photos** (`PNG`, `JPG`, `WEBP` — up to 8 MB), or paste WhatsApp circular text.
   - Extracts text via `unpdf` (PDF), `mammoth` (DOCX), and **Gemini Multimodal OCR** (images when `GEMINI_API_KEY` is configured).
   - Explains notices in simple **Telugu** or **English** with dates, deadlines, required documents, and an interactive action checklist.
   - **Document-Grounded Q&A:** Answers questions strictly from the uploaded notice and explicitly reports when information is absent from the document (never invents fees, dates, or phone numbers).

3. **Voice-First Accessibility (Across Tutor & Parent Flows)**
   - Built on a modular browser **Web Speech API** (`SpeechRecognition` / `webkitSpeechRecognition`) and **SpeechSynthesis API** service (`src/lib/voice/speech-service.ts`).
   - Supports Telugu (`te-IN`) and English (`en-IN`) with graceful text fallback when speech recognition is unsupported or microphone permission is denied.
   - Note: Uses push-to-talk speech recognition and client-side spoken synthesis (does not claim real-time full-duplex audio streaming).

4. **Government & School Education Impact Dashboard (`/admin`)**
   - Visualizes weekly learning sessions vs. resolved knowledge gaps, top foundational gap categories, language distribution, notice categories, and sample district engagement using **Recharts**.
   - **All sample metrics are explicitly labelled as Demonstration Data**, not actual government-wide statistics.

---

## 3. Technology Stack

| Layer | Technology |
|---|---|
| Frontend | Next.js 15 (App Router), React 19, TypeScript, Tailwind CSS v4 |
| UI & Motion | Radix UI primitives, Lucide React, Framer Motion, Recharts |
| Typography | `Inter` (English) + `Noto Sans Telugu` (Telugu) via `next/font/google` |
| Backend | Next.js Route Handlers, Zod validation, server-only secret handling |
| AI Engine | Google Gemini API via official `@google/genai` SDK (with transparent Demo Mode fallback) |
| Database / Auth / Storage | Supabase PostgreSQL, Supabase Auth, Supabase Storage, Row Level Security (`supabase/schema.sql`) |
| Document Processing | `unpdf` (PDF), `mammoth` (DOCX), Gemini Multimodal OCR (images) |
| Voice | Browser Web Speech API (`SpeechRecognition`) & `SpeechSynthesis` API |
| Deployment | Git, GitHub, Vercel (`bom1` Mumbai region configured) |

---

## 4. Architecture & Modular Services

```text
vidya-mitra/
├── supabase/
│   └── schema.sql                 # Full PostgreSQL schema + RLS + private Storage bucket
├── public/
│   └── favicon.svg
├── src/
│   ├── app/
│   │   ├── page.tsx               # Premium Landing Page
│   │   ├── get-started/page.tsx   # Role Onboarding (Student, Parent, Teacher/Admin)
│   │   ├── student/page.tsx       # Student Learning Hub
│   │   ├── tutor/page.tsx         # AI Diagnostic Student Tutor Workspace
│   │   ├── parent/page.tsx        # Parent Notice Communication Bridge
│   │   ├── admin/page.tsx         # Educational Impact Dashboard (Demo Data)
│   │   ├── auth/page.tsx          # Optional Supabase Auth Sign-In / Sign-Up
│   │   └── api/
│   │       ├── status/route.ts    # Live vs Demo mode status (never leaks secrets)
│   │       ├── tutor/route.ts     # Structured 7-part tutoring endpoint
│   │       ├── assessment/route.ts# Evidence-based prerequisite evaluation
│   │       ├── practice/route.ts  # Practice question generator & grader
│   │       ├── notices/route.ts   # File upload / text extraction / notice summary
│   │       ├── notices/qa/route.ts# Strictly document-grounded parent Q&A
│   │       └── voice/synthesize-hint/route.ts
│   ├── components/
│   │   ├── ui/                    # Reusable Button, Card, Badge, Input, Progress, Skeleton
│   │   ├── layout/                # Providers, BrandLogo, Navbar, Footer, DashboardShell
│   │   ├── landing/               # HeroPreview, LandingContent
│   │   ├── tutor/                 # PrerequisiteMap, StructuredTutorResponse
│   │   ├── parent/                # NoticeExplanationCard
│   │   ├── voice/                 # VoiceButton, SpeechControls
│   │   └── analytics/             # ImpactCharts (Recharts)
│   ├── lib/
│   │   ├── ai/                    # gemini-client, tutoring, assessment, gap-analysis,
│   │   │                          # explanation, practice, notice-summary, notice-qa,
│   │   │                          # action-items, demo-engine
│   │   ├── documents/extractor.ts # PDF / DOCX / TXT / Gemini OCR validation & extraction
│   │   ├── voice/speech-service.ts# Modular Web Speech & SpeechSynthesis service
│   │   ├── supabase/              # client, server, unified localStorage demo repository
│   │   ├── validations/schemas.ts # Zod schemas + file size/type restrictions
│   │   ├── data/demo-data.ts      # Synthetic AP School circulars, sessions & demo analytics
│   │   ├── env.ts                 # Safe server-only env checks
│   │   ├── i18n.ts                # Telugu & English UI dictionary
│   │   └── utils.ts
│   └── types/index.ts
├── .env.example
├── .gitignore
├── vercel.json
└── README.md
```

---

## 5. Honest Demonstration Mode vs. Live Mode

Vidya Mitra works cleanly out of the box **without any API keys**:
- A status bar at the top of every dashboard honestly reports **Live Gemini AI Connected** or **Demonstration Mode**.
- When `GEMINI_API_KEY` is omitted, tutoring and notice responses are produced by `src/lib/ai/demo-engine.ts` and explicitly badged as `Demo Mode Response` / `Demo Extraction`.
- When `NEXT_PUBLIC_SUPABASE_URL` / `NEXT_PUBLIC_SUPABASE_ANON_KEY` are omitted, sessions, knowledge gaps, and uploaded notices persist locally in browser `localStorage` via `src/lib/supabase/repository.ts`.

---

## 6. Environment Variables

Copy `.env.example` to `.env.local`:

```bash
# Google Gemini AI (Server-side only — obtained from https://aistudio.google.com/apikey)
# Note: A Google AI Pro consumer subscription does not automatically grant free Gemini API quota.
GEMINI_API_KEY=
GEMINI_MODEL=gemini-2.5-flash

# Supabase (Optional — run supabase/schema.sql to initialize tables & RLS)
NEXT_PUBLIC_SUPABASE_URL=
NEXT_PUBLIC_SUPABASE_ANON_KEY=
SUPABASE_SERVICE_ROLE_KEY=

# App URL
NEXT_PUBLIC_APP_URL=http://localhost:3000
```

> **Security:** Never commit `.env.local`. Server secrets are read only inside `server-only` modules and Next.js Route Handlers.

---

## 7. Local Development Instructions

```bash
# 1. Install dependencies
npm install

# 2. (Optional) Configure environment variables
cp .env.example .env.local

# 3. Run typecheck
npm run typecheck

# 4. Run development server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

To verify a production build locally:
```bash
npm run build
npm run start
```

---

## 8. GitHub Submission Instructions

```bash
git init
git add .
git commit -m "feat: initial complete Vidya Mitra full-stack platform"
git branch -M main
git remote add origin https://github.com/<your-username>/vidya-mitra.git
git push -u origin main
```

---

## 9. Vercel Deployment Instructions

1. Push this repository to GitHub.
2. Go to [vercel.com/new](https://vercel.com/new) and import your `vidya-mitra` repository.
3. Keep the detected **Next.js** framework preset (`vercel.json` is pre-configured for the Mumbai `bom1` region).
4. In **Project Settings → Environment Variables**, add:
   - `GEMINI_API_KEY` (required for Live Gemini AI & image OCR)
   - `GEMINI_MODEL` (optional, default `gemini-2.5-flash`)
   - `NEXT_PUBLIC_SUPABASE_URL` & `NEXT_PUBLIC_SUPABASE_ANON_KEY` (optional, for persistent DB/Auth)
5. Click **Deploy** to generate your live public URL.

---

## 10. Known Limitations & Future Improvements

### Known Limitations
- **Image OCR in Demo Mode:** Extracting text from uploaded notice photos (`PNG/JPG/WEBP`) requires `GEMINI_API_KEY`; in Demo Mode, users can upload `.txt`/`.pdf`/`.docx` or paste notice text.
- **Browser Telugu TTS Voices:** `SpeechSynthesis` quality for Telugu (`te-IN`) depends on voices installed on the user's OS/browser; the UI gracefully notifies when falling back to the default browser voice.
- **Web Speech Recognition Support:** Works best in Chromium browsers (Chrome, Edge); unsupported browsers fall back to text input.
- **Demo Mode Persistence:** Without Supabase credentials, student sessions, gaps, and uploaded notices stay inside the user's browser `localStorage`.

### Future Improvements
- Integrate server-side Telugu neural TTS (e.g., Bhashini / Cloud TTS) for uniform natural pronunciation across all devices.
- Wire Supabase authenticated server actions so logged-in parents and students automatically sync across mobile and desktop devices.
- Add AP SCERT textbook chapter indexing (RAG) for curriculum-aligned prerequisite maps from Class 1 to 12.
- Support teacher dashboards for class-wide foundational gap heatmaps with anonymized student IDs.

---

## 11. Screenshots

*Add screenshots of the Landing Page, Student Tutor (`Prerequisite Knowledge Map`), Parent Notice Bridge, and Admin Impact Dashboard after deploying your live preview.*
