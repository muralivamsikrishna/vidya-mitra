-- ============================================================
-- Vidya Mitra — Supabase PostgreSQL Schema with RLS & Storage
-- Run this script in your Supabase SQL Editor to enable full
-- persistent storage for students, parents, and admins.
-- ============================================================

create extension if not exists "pgcrypto";

-- 1. User Profiles (linked to auth.users)
create table if not exists public.profiles (
  id uuid primary key references auth.users (id) on delete cascade,
  display_name text not null default 'Learner',
  role text not null check (role in ('student', 'parent', 'admin')) default 'student',
  preferred_language text not null check (preferred_language in ('en', 'te')) default 'en',
  grade_level text, -- optional, e.g. 'Class 9', 'Class 10' (minimal PII)
  district text,    -- optional AP district label for aggregate insights
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

alter table public.profiles enable row level security;

create policy "Users can view own profile"
  on public.profiles for select
  using (auth.uid() = id);

create policy "Users can update own profile"
  on public.profiles for update
  using (auth.uid() = id);

create policy "Users can insert own profile"
  on public.profiles for insert
  with check (auth.uid() = id);

-- 2. Student Learning Sessions
create table if not exists public.learning_sessions (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users (id) on delete cascade,
  subject text not null default 'Mathematics',
  topic text not null,
  original_question text not null,
  language text not null check (language in ('en', 'te')) default 'en',
  status text not null check (status in ('active', 'completed')) default 'active',
  structured_response jsonb not null default '{}'::jsonb,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

alter table public.learning_sessions enable row level security;

create policy "Students manage own learning sessions"
  on public.learning_sessions for all
  using (auth.uid() = user_id)
  with check (auth.uid() = user_id);

-- 3. Student Assessments (evidence-based prerequisite checks)
create table if not exists public.student_assessments (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users (id) on delete cascade,
  session_id uuid references public.learning_sessions (id) on delete cascade,
  prerequisite_concept text not null,
  prompt_question text not null,
  student_answer text not null,
  evaluation_status text not null check (evaluation_status in ('verified', 'partial', 'gap_detected', 'insufficient_evidence')),
  confidence_note text not null,
  ai_feedback text not null,
  created_at timestamptz not null default now()
);

alter table public.student_assessments enable row level security;

create policy "Students manage own assessments"
  on public.student_assessments for all
  using (auth.uid() = user_id)
  with check (auth.uid() = user_id);

-- 4. Knowledge Gaps
create table if not exists public.knowledge_gaps (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users (id) on delete cascade,
  session_id uuid references public.learning_sessions (id) on delete set null,
  subject text not null,
  concept text not null,
  prerequisite_for text not null,
  severity text not null check (severity in ('foundational', 'moderate', 'minor')) default 'foundational',
  evidence_summary text not null,
  status text not null check (status in ('open', 'in_progress', 'resolved')) default 'open',
  created_at timestamptz not null default now(),
  resolved_at timestamptz
);

alter table public.knowledge_gaps enable row level security;

create policy "Students manage own knowledge gaps"
  on public.knowledge_gaps for all
  using (auth.uid() = user_id)
  with check (auth.uid() = user_id);

-- 5. Learning Progress
create table if not exists public.learning_progress (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users (id) on delete cascade,
  subject text not null,
  mastery_score integer not null check (mastery_score between 0 and 100) default 0,
  sessions_completed integer not null default 0,
  gaps_resolved integer not null default 0,
  practice_attempts integer not null default 0,
  practice_correct integer not null default 0,
  updated_at timestamptz not null default now(),
  unique (user_id, subject)
);

alter table public.learning_progress enable row level security;

create policy "Students manage own learning progress"
  on public.learning_progress for all
  using (auth.uid() = user_id)
  with check (auth.uid() = user_id);

-- 6. Uploaded Notices (Parent-School Communication Bridge)
create table if not exists public.uploaded_notices (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users (id) on delete cascade,
  file_name text not null,
  file_type text not null,
  storage_path text,
  extracted_text text not null,
  source_language text not null default 'en',
  created_at timestamptz not null default now()
);

alter table public.uploaded_notices enable row level security;

create policy "Parents manage own uploaded notices"
  on public.uploaded_notices for all
  using (auth.uid() = user_id)
  with check (auth.uid() = user_id);

-- 7. Notice Summaries
create table if not exists public.notice_summaries (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users (id) on delete cascade,
  notice_id uuid not null references public.uploaded_notices (id) on delete cascade,
  output_language text not null check (output_language in ('en', 'te')) default 'en',
  what_it_says text not null,
  important_info jsonb not null default '[]'::jsonb,
  what_to_do jsonb not null default '[]'::jsonb,
  important_dates jsonb not null default '[]'::jsonb,
  required_documents jsonb not null default '[]'::jsonb,
  action_checklist jsonb not null default '[]'::jsonb,
  created_at timestamptz not null default now()
);

alter table public.notice_summaries enable row level security;

create policy "Parents manage own notice summaries"
  on public.notice_summaries for all
  using (auth.uid() = user_id)
  with check (auth.uid() = user_id);

-- 8. Parent Interactions (Notice Q&A)
create table if not exists public.parent_interactions (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users (id) on delete cascade,
  notice_id uuid references public.uploaded_notices (id) on delete cascade,
  question text not null,
  answer text not null,
  language text not null check (language in ('en', 'te')) default 'en',
  grounded_in_document boolean not null default true,
  created_at timestamptz not null default now()
);

alter table public.parent_interactions enable row level security;

create policy "Parents manage own interactions"
  on public.parent_interactions for all
  using (auth.uid() = user_id)
  with check (auth.uid() = user_id);

-- 9. Private Storage Bucket for School Notices
insert into storage.buckets (id, name, public)
values ('school-notices', 'school-notices', false)
on conflict (id) do nothing;

create policy "Users upload own notice files"
  on storage.objects for insert
  with check (
    bucket_id = 'school-notices'
    and auth.uid()::text = (storage.foldername(name))[1]
  );

create policy "Users read own notice files"
  on storage.objects for select
  using (
    bucket_id = 'school-notices'
    and auth.uid()::text = (storage.foldername(name))[1]
  );

create policy "Users delete own notice files"
  on storage.objects for delete
  using (
    bucket_id = 'school-notices'
    and auth.uid()::text = (storage.foldername(name))[1]
  );

-- Indexes
create index if not exists idx_sessions_user on public.learning_sessions (user_id, created_at desc);
create index if not exists idx_gaps_user_status on public.knowledge_gaps (user_id, status);
create index if not exists idx_notices_user on public.uploaded_notices (user_id, created_at desc);
create index if not exists idx_parent_interactions_notice on public.parent_interactions (notice_id, created_at asc);
