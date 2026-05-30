-- Run this in: supabase.com > your project > SQL Editor > New Query

create table if not exists courses (
  id uuid default gen_random_uuid() primary key,
  title text not null,
  progress integer not null check (progress >= 0 and progress <= 100),
  icon_name text not null,
  created_at timestamp with time zone default now()
);

alter table courses enable row level security;

create policy "Allow public read" on courses
  for select using (true);

insert into courses (title, progress, icon_name) values
  ('Advanced React Patterns', 75, 'Code2'),
  ('System Design Fundamentals', 42, 'Network'),
  ('TypeScript Deep Dive', 91, 'FileCode'),
  ('Next.js App Router Mastery', 60, 'Layers');
