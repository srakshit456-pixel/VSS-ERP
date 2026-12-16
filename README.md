# VSS ERP

Phone-friendly ERP for Vashundra Solar Solutions. Version 1 covers PM Surya Ghar home (B2C) jobs, approvals and staff expenses.

Built with Next.js 16, Supabase (database, logins, files) and Vercel (hosting).

## What works now (module 1: Login & roles)

- Email and password login for staff
- Five roles: Director, GM, Accountant, Head Project Manager, Site Manager
- Each role sees its own home menu (later modules show as "Coming in a later module")
- Directors manage staff at **Staff**: add a person with a first password, change role, switch off a leaver, reset a password
- Security rules in the database: only active staff can read anything, and only directors can change the staff list. A director can't remove their own director access.

## First-time setup (Windows)

You need Node.js, Git and VS Code installed (see the build plan).

### 1. Supabase project

1. Go to [supabase.com](https://supabase.com), sign in, and click **New project**. Name it `vss-erp`, choose the **Mumbai** region, and save the database password somewhere safe.
2. Open **SQL Editor > New query**, paste everything from `supabase/migrations/0001_staff_and_roles.sql`, and click **Run**.
3. Open **Authentication > Users > Add user > Create new user**. Enter your email and a password, tick **Auto Confirm User**, and create it.
4. Back in **SQL Editor**, open `supabase/seed_first_director.sql`, change the name and email to yours, and run it. You are now the first director.
5. Open **Authentication > Sign In / Providers** and turn **off** "Allow new users to sign up", so only directors can create logins.
6. Open **Project Settings > API Keys** and keep this page open for the next step.

### 2. Run it on your PC

In PowerShell, inside the project folder:

```powershell
copy .env.example .env.local
notepad .env.local
```

Paste in your Project URL, publishable key and secret key from the Supabase page, then save. Then:

```powershell
npm install
npm run dev
```

Open http://localhost:3000 and log in.

### 3. Put it online (Vercel)

1. At [vercel.com](https://vercel.com), click **Add New > Project** and import the `VSS-ERP` GitHub repository.
2. Under **Environment Variables**, add the same three values from `.env.local`.
3. Click **Deploy**. Vercel gives you a web address to share with staff. They can add it to their phone's home screen.

Never share the secret key or commit `.env.local`. It's already ignored by Git.

## Project layout

| Path | What it is |
| --- | --- |
| `supabase/migrations/` | Database tables and security rules, run in order |
| `src/proxy.ts` | Sends anyone not logged in to the login page |
| `src/lib/roles.ts` | Role names and each role's home menu |
| `src/lib/auth.ts` | Looks up the logged-in person in the staff list |
| `src/app/login/` | Login screen |
| `src/app/admin/staff/` | Staff management (directors only) |

## Next modules

1. PM Surya Ghar job tracker (11 stages, documents, blocking rules)
2. Quotation maker
3. Daily expenses
4. Complaints and owner dashboard
