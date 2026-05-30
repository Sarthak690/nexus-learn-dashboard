# Nexus Learn — Student Dashboard

A futuristic, highly animated education platform dashboard built for the Frontend Intern Challenge.

## Live Demo
> Deploy to Vercel and paste your URL here.

## Tech Stack

| Tool | Version | Purpose |
|---|---|---|
| Next.js (App Router) | 15 | Framework |
| Supabase | latest | Database / BaaS |
| Tailwind CSS | v4 | Styling |
| Framer Motion | latest | Animations |
| Lucide React | latest | Icons |
| TypeScript | 5 | Type safety |

---

## Architecture Decisions

### Server / Client Split

The most critical architectural decision was determining which components need to be Server Components (RSC) vs Client Components.

| Component | Type | Reason |
|---|---|---|
| `app/dashboard/page.tsx` | Server | Orchestrates layout, wraps Suspense |
| `CoursesGrid` | **Server** | Fetches from Supabase using RSC — zero client JS for data fetch |
| `CourseCard` | Client | Requires Framer Motion animations (browser APIs) |
| `HeroTile`, `ActivityTile`, `StatsRow` | Client | Framer Motion animations |
| `Sidebar` | Client | useState for collapse toggle + layoutId animations |

This means Supabase credentials are **never exposed to the browser** — the fetch happens entirely on the server, and only the serialized data is passed to Client Components as props.

### Suspense Boundaries

`CoursesGrid` (a Server Component) is wrapped in `<Suspense fallback={<CoursesSkeleton />}>` in the page. While the DB query runs, users see animated skeleton loaders with a shimmer effect. Once resolved, the actual course cards stagger in with spring animations.

### Animation Strategy (Zero Layout Shift)

All Framer Motion animations use **only `transform` and `opacity`** — properties that are composited on the GPU and cannot trigger browser repaints or layout recalculations:

```tsx
// ✅ GPU-composited — no layout shift
whileHover={{ scale: 1.02, opacity: 0.95 }}

// ❌ Would trigger layout — never used
whileHover={{ width: '110%', padding: '24px' }}
```

Spring physics (`type: "spring", stiffness: 300, damping: 20`) are used throughout for natural, non-linear feel.

The sidebar active indicator uses `layoutId="sidebar-active-bg"` — Framer Motion's FLIP technique — which morphs the highlight between nav items without any JS position calculations.

### Supabase Environment Variables

Variables are prefixed with `NEXT_PUBLIC_` because Supabase's anon key is designed to be public (row-level security handles authorization). For server-only secrets, use non-prefixed env vars instead.

---

## Supabase Setup

1. Create a free project at [supabase.com](https://supabase.com)
2. Run this SQL in the SQL Editor:

```sql
create table courses (
  id uuid default gen_random_uuid() primary key,
  title text not null,
  progress integer not null check (progress >= 0 and progress <= 100),
  icon_name text not null,
  created_at timestamp with time zone default now()
);

-- Enable Row Level Security
alter table courses enable row level security;

-- Allow public read (anon key access)
create policy "Allow public read" on courses for select using (true);

-- Seed data
insert into courses (title, progress, icon_name) values
  ('Advanced React Patterns', 75, 'Code2'),
  ('System Design Fundamentals', 42, 'Network'),
  ('TypeScript Deep Dive', 91, 'FileCode'),
  ('Next.js App Router Mastery', 60, 'Layers');
```

3. Copy your Project URL and Anon Key from **Settings → API**
4. Create `.env.local` (see `.env.example`)

---

## Local Development

```bash
# Install dependencies
npm install

# Create environment file
cp .env.example .env.local
# Fill in your Supabase credentials

# Run dev server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) — it redirects to `/dashboard`.

## Deployment (Vercel)

```bash
# Install Vercel CLI
npm i -g vercel

# Deploy
vercel

# Add environment variables in Vercel Dashboard:
# NEXT_PUBLIC_SUPABASE_URL
# NEXT_PUBLIC_SUPABASE_ANON_KEY
```

---

## Challenges Faced

**1. Mixing Server and Client Components with Framer Motion**  
Framer Motion requires browser APIs, so animated components must be Client Components (`'use client'`). The challenge was keeping data fetching in Server Components while passing data down to animated Client Components. Solution: `CoursesGrid` (Server) fetches data and renders `CourseCard` (Client) as children — Next.js serializes the props across the server/client boundary.

**2. Zero Layout Shift Constraint**  
Ensuring all hover states and entrance animations never trigger repaints required disciplined use of `transform` and `opacity` only. The sidebar collapse animation uses `width` (which can cause layout shift) but is applied at the flex container level so siblings reflow gracefully using CSS flex, not absolute positioning.

**3. Dynamic Icon Rendering**  
The `icon_name` field in Supabase is a string like `"Code2"`. To render the correct Lucide icon dynamically: `import * as LucideIcons from 'lucide-react'` then index into it — `LucideIcons[iconKey]`. TypeScript required a type assertion since the index signature isn't perfect.
