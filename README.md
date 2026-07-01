# Student Management System

A simple CRUD app for managing student records, built with Next.js and Supabase. A teacher or admin can add, view, edit, and delete students. When a student is added, the app sends a real verification email (via Resend) to confirm the address is genuine.

## Features

- **Create** — add a new student through a form
- **Read** — view all students in a list
- **Update** — edit an existing student's details
- **Delete** — remove a student record
- **Validation** — checks required fields, email format, and phone format before saving
- **Email verification** — sends a confirmation email with a unique link when a student is added; clicking the link marks the student as verified

## Tech stack

| Layer | Technology |
|---|---|
| Framework | Next.js (App Router) |
| Database | Supabase (PostgreSQL) |
| Styling | Tailwind CSS |
| Email | Resend |
| Language | TypeScript |

## Project structure

```
app/
├── page.tsx                          # Home page
├── globals.css                       # Tailwind import + custom animations
├── students/
│   ├── page.tsx                      # Students list
│   ├── add/page.tsx                  # Add student form
│   └── [id]/edit/page.tsx            # Edit student form
├── verify/page.tsx                   # Email verification landing page
└── api/
    ├── students/
    │   ├── route.ts                  # GET (list) + POST (create)
    │   └── [id]/route.ts             # PATCH (update) + DELETE
    └── send-verification/route.ts    # Triggers the verification email

lib/
├── supabase.ts                       # Supabase client setup
├── validation.ts                     # Shared form validation rules
└── email.ts                          # Builds and sends the verification email

types/
└── student.ts                        # Student TypeScript types
```

## Database schema

```sql
create table students (
  id uuid default gen_random_uuid() primary key,
  name text not null,
  roll_no text not null unique,
  class text not null,
  email text,
  phone text,
  address text,
  is_verified boolean default false,
  verification_token text,
  created_at timestamp with time zone default now()
);

alter table students enable row level security;

create policy "Allow all operations for now"
on students
for all
using (true)
with check (true);
```

## Setup

1. Clone the repo and install dependencies:
   ```bash
   npm install
   ```

2. Create a Supabase project at [supabase.com](https://supabase.com), then run the SQL above in the SQL Editor.

3. Create a Resend account at [resend.com](https://resend.com) and get an API key.

4. Create a `.env.local` file in the project root:
   ```
   NEXT_PUBLIC_SUPABASE_URL=your_supabase_project_url
   NEXT_PUBLIC_SUPABASE_ANON_KEY=your_supabase_anon_key
   RESEND_API_KEY=your_resend_api_key
   NEXT_PUBLIC_SITE_URL=http://localhost:3000
   ```

5. Run the dev server:
   ```bash
   npm run dev
   ```

6. Open [http://localhost:3000](http://localhost:3000).

## How it works

- **Database first**: a single `students` table holds all records, protected by a Row Level Security policy.
- **Backend (API routes)**: each `route.ts` file under `app/api` exposes HTTP methods (`GET`, `POST`, `PATCH`, `DELETE`) that read or write to Supabase.
- **Frontend (pages)**: each `page.tsx` file becomes a route. The list page fetches data on load with `useEffect`; the add/edit forms validate input with a shared `validateStudent` function before saving.
- **Email verification**: when a student is added with an email, a random token (`crypto.randomUUID()`) is generated and saved with the record. A backend route sends an email containing a link with that token. Visiting the link looks up the matching student and sets `is_verified` to `true`.

## Possible improvements

- Add authentication so only logged-in teachers can manage records
- Add search and filtering on the students list
- Show a verified/pending badge next to each student
