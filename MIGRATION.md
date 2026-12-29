# Bakyson — Platform Migration Setup Guide

Your code is pushed to GitHub (`bakyson1-art/bakyson`, branch `master`) and the build passes. Here's how to provision each platform.

---

## 1. Supabase (Database + Auth)

### Create the project
1. Go to [supabase.com](https://supabase.com) → New Project
2. Choose your organization, enter project name `bakyson`, select a region
3. Wait for provisioning

### Get credentials
In the Supabase dashboard, go to **Settings → API** and copy:
- `Project URL` → `NEXT_PUBLIC_SUPABASE_URL`
- `anon public` key → `NEXT_PUBLIC_SUPABASE_ANON_KEY`
- `service_role` secret → `SUPABASE_SERVICE_ROLE_KEY` (keep this secret!)

Go to **Settings → Database** and copy the **Connection string** (URI) → `DATABASE_URL`
(Use the "Pooled" connection string for serverless/Vercel.)

### Run the schema
In the Supabase dashboard, go to **SQL Editor** and paste the contents of `database/schema.sql`, then click **Run**.

This creates: `profiles`, `projects`, `tickets`, `submissions`, `job_applications`, `newsletter_subscriptions`, `activity_logs`.

### Enable email auth
Go to **Authentication → Settings**:
- Enable email confirmations (optional, toggle off for instant access)
- Set **Site URL** to your Vercel domain (e.g., `https://bakyson.vercel.app`)
- Add **Redirect URLs**: `https://bakyson.vercel.app/portal`, `https://bakyson.vercel.app/api/auth/callback`

---

## 2. Vercel (Frontend Hosting)

### Connect GitHub
1. Go to [vercel.com](https://vercel.com) → Add New → Project
2. Import `bakyson1-art/bakyson`
3. Framework preset: Next.js (auto-detected)
4. Build command: `npm run build` (default)
5. Output directory: `.next` (default)

### Add environment variables
In Vercel project **Settings → Environment Variables**, add:

| Variable | Value |
|---|---|
| `NEXT_PUBLIC_SUPABASE_URL` | From Supabase Settings → API |
| `NEXT_PUBLIC_SUPABASE_ANON_KEY` | From Supabase Settings → API |
| `SUPABASE_SERVICE_ROLE_KEY` | From Supabase Settings → API (secret) |
| `DATABASE_URL` | Supabase pooled connection string |
| `NEXTAUTH_URL` | `https://your-vercel-domain.vercel.app` |
| `NEXTAUTH_SECRET` | Generate: `openssl rand -base64 32` |
| `RESEND_API_KEY` | From Resend (optional, for email) |
| `NEXT_PUBLIC_ADMIN_URL` | Your admin dashboard URL (optional) |
| `SENTRY_DSN` | Optional |

### Deploy
Push to `main`/`master` — Vercel auto-deploys on every push.

---

## 3. Render (Background Workers / Cron)

### Create a background service
1. Go to [render.com](https://render.com) → New → Background Worker
2. Connect the same GitHub repo (`bakyson1-art/bakyson`)
3. Runtime: Node
4. Build command: `npm install`
5. Start command: `npm run start` (or a custom worker script)

### Add environment variables
Copy the same Supabase + database vars from Vercel.

### Example cron job
If you need scheduled tasks, add a **Cron Job** in Render:
- URL: `https://your-vercel-domain.vercel.app/api/cron` (create this route if needed)
- Interval: as needed

---

## 4. Cloudflare (DNS + CDN)

### Add domain to Cloudflare
1. Go to [cloudflare.com](https://cloudflare.com) → Add Site
2. Enter your domain (e.g., `bakyson.com`)
3. Cloudflare scans existing DNS records — review and confirm
4. Update your domain registrar's nameservers to the ones Cloudflare provides

### Point to Vercel
In Cloudflare DNS:
- Create an `A` record: `@` → Vercel's IP (or use CNAME flattening)
- Create a `CNAME` record: `www` → `cname.vercel-dns.com`
- Enable **Proxy (orange cloud)** for all records for CDN + DDoS protection

### SSL/TLS
Set to **Full** or **Flexible** in Cloudflare SSL/TLS settings.

---

## 5. Environment Variable Summary

All platforms need these (from Supabase + your domain):

```
NEXT_PUBLIC_SUPABASE_URL=https://xxxxx.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=your-anon-key
SUPABASE_SERVICE_ROLE_KEY=your-service-role-key
DATABASE_URL=postgresql://postgres:xxx@xxxxx.supabase.co:5432/postgres
NEXTAUTH_URL=https://your-domain.vercel.app
NEXTAUTH_SECRET=openssl-rand-base64-32-output
RESEND_API_KEY=resend_xxx (optional)
NEXT_PUBLIC_ADMIN_URL=https://admin.your-domain.com (optional)
```

---

## What was changed in the code

| Area | Before | After |
|---|---|---|
| Auth | NextAuth (credentials + bcrypt) | Supabase Auth (email/password) |
| Database | Raw `pg` Pool → Railway Postgres | Raw `pg` Pool → Supabase Postgres |
| Auth routes | `/api/auth/[...nextauth]` | `/api/auth/signin`, `/signout`, `/callback`, `/me` |
| Middleware | `withAuth` from next-auth | Supabase server client + `getUser()` |
| Session | JWT via NextAuth | Supabase session cookies |
| Portal pages | `getServerSession` from next-auth | `createServerSupabaseClient` + `getUser()` |

## Next steps after deployment

1. **Create your first user**: In Supabase Auth → Users, invite yourself, or sign up via `/portal`
2. **Set user roles**: Update `profiles.role` to `'admin'` for staff users
3. **Test the portal**: Visit `https://your-vercel-domain.vercel.app/portal`
4. **Configure Render worker**: Set up any background jobs you need
5. **Point Cloudflare DNS**: Update your domain's nameservers
