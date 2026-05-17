# Campus Echo: Deployment & Production Guide

This document outlines the operational requirements for launching Campus Echo securely and reliably to a production environment.

## 🚀 Recommended Production Architecture

- **Hosting**: [Vercel](https://vercel.com) (Seamless Next.js App Router optimization)
- **Database**: [NeonDB](https://neon.tech) (Serverless PostgreSQL with connection pooling)
- **Authentication**: NextAuth.js (via Google OAuth or Magic Links)

---

## 📦 Step-by-Step Vercel Deployment

1. **Push to GitHub**: Ensure all code is committed to a `main` or `production` branch on your GitHub repository.
2. **Import Project**: Log into Vercel and click **Add New > Project**. Select your repository.
3. **Configure Settings**:
   - **Framework Preset**: Next.js (Vercel automatically detects this).
   - **Build Command**: `npm run build`
   - **Install Command**: `npm install`
4. **Environment Variables**: Add ALL production environment variables (see below) into the Vercel dashboard. **Do not skip the database URL or NextAuth secret.**
5. **Deploy**: Click Deploy. Vercel will run the build and assign you a domain.

---

## 🔑 Production Environment Variables Guide

Your production environment must have these variables defined precisely:

| Variable | Description |
|---|---|
| `DATABASE_URL` | Your production PostgreSQL connection string (must include `sslmode=require` if using NeonDB). |
| `NEXTAUTH_SECRET` | A 32-character random string. Generate via `openssl rand -base64 32`. Critical for JWT signing. |
| `NEXTAUTH_URL` | The exact fully qualified domain name of your production deployment (e.g., `https://campusecho.yourdomain.com`). |
| `GOOGLE_CLIENT_ID` | (Optional but recommended) Google OAuth Client ID for student login. |
| `GOOGLE_CLIENT_SECRET` | (Optional but recommended) Google OAuth Client Secret. |

---

## 🗄️ Database Strategy & Backups

### Initializing Production Database
Because this is a serverless application, you do NOT run `prisma migrate dev` in production. Instead, after deploying the database, you must synchronize the schema once:

If using a PaaS database like NeonDB, connect your local machine to the production URL temporarily and run:
```bash
npx prisma db push
```
*Note: Always backup data before running db push on an established production system. For long-term projects, migrate to `npx prisma migrate deploy`.*

### Connection Pooling
If deploying to Vercel and using Neon, ensure you are using the **Pooled Connection String** (usually ending in `-pooler.neon.tech`) for `DATABASE_URL`. This prevents serverless edge functions from exhausting database connections.

### Backup Recommendations
- **NeonDB**: Utilize Point-in-Time Recovery (PITR) features. Ensure daily snapshots are enabled.
- **Supabase**: Enable continuous backups in the Database settings.

---

## ✅ Final Pre-Launch Checklist

- [ ] **SEO Validation**: Update OpenGraph tags and Twitter handles in `src/app/layout.tsx` with your real domain.
- [ ] **Email Verification**: Ensure your OAuth Consent Screen in Google Cloud is published (if not restricted to an internal campus domain).
- [ ] **Admin Account Creation**: Log into the platform immediately after launch, then access your database manually to elevate your `role` to `"ADMIN"` in the `User` table.
- [ ] **Test Anonymous Pipeline**: Verify that posting and commenting successfully generates a persistent but untraceable `anonymousId`.
