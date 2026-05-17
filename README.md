# 🎓 Campus Echo

![Campus Echo Banner](./public/icon.png)

**Campus Echo** is a production-grade, anonymous feedback platform designed for educational institutions. It acts as a secure, transparent, and moderated bridge between students and administration.

Engineered with a focus on privacy, high performance, and an exceptional user experience, Campus Echo provides a premium, "Linear-inspired" interface while maintaining rigorous architectural standards.

---

## 🚀 Features

- **Anonymous Identity System**: Cryptographically generated persistent anonymous identifiers (e.g., `Anon-xyz12`) that ensure privacy while allowing consistent interaction.
- **Role-Based Access Control (RBAC)**: Distinct permissions for Students, Moderators, and Administrators mapped seamlessly to NextAuth sessions.
- **Optimistic UI**: Real-time feel for upvoting/downvoting using React 19's `useOptimistic` hooks.
- **Robust Moderation Pipeline**: Admin dashboard for reviewing reports, resolving issues, deleting content, and issuing bans.
- **Edge Middleware Protection**: Cryptographically secure route protection and ban enforcement at the networking layer before pages are even rendered.
- **Premium Aesthetics**: Engineered with `@base-ui/react` primitives and bespoke `oklch` dark-mode tokens to provide a stunning interface out of the box.

---

## 🛠️ Tech Stack

- **Framework**: [Next.js 15](https://nextjs.org/) (App Router, Turbopack)
- **Language**: TypeScript (Strict Mode)
- **Database**: Serverless PostgreSQL (Optimized for [NeonDB](https://neon.tech/) / [Supabase](https://supabase.com/))
- **ORM**: [Prisma](https://www.prisma.io/)
- **Authentication**: NextAuth.js v5 ([Auth.js](https://authjs.dev/))
- **Styling**: Tailwind CSS v4 + Base UI + Radix primitives via `shadcn/ui`
- **Validation**: Zod
- **Deployment**: Vercel Ready

---

## 🏗️ Architecture & Folder Structure

We decouple core business logic from UI components via a **Service-Layer Architecture**.

```bash
campus-echo/
├── prisma/
│   ├── schema.prisma         # Complete DB schema (Users, Posts, Comments, Votes, Moderation)
│   └── seed.ts               # Demo data generator
├── src/
│   ├── actions/              # Next.js Server Actions (Controllers)
│   ├── app/                  # App Router Pages & API Routes
│   ├── components/           # UI Components (Features, Providers, Shared, UI primitives)
│   ├── lib/                  # Core Utilities & Services
│   │   ├── services/         # Business Logic Abstraction Layer
│   │   │   ├── auth.service.ts       # Anonymous ID generation
│   │   │   ├── moderation.service.ts # Banning, reports, audit logs
│   │   │   └── event.service.ts      # Pub/Sub abstraction (Ready for Pusher/WebSockets)
│   │   ├── db.ts             # Prisma Singleton Client
│   │   ├── auth.ts           # NextAuth Configuration
│   │   └── utils.ts          # Tailwind CSS merge utilities
│   └── middleware.ts         # Edge RBAC and Ban Enforcement
├── .env.example              # Environment Configuration Guide
├── DEPLOYMENT.md             # Vercel & Production Launch Guide
└── README.md                 # Project Overview
```

---

## 💻 Local Development Setup

### Prerequisites
- Node.js 18.17.0+
- A PostgreSQL Database (Local or Cloud like NeonDB)

### 1. Clone & Install
```bash
git clone https://github.com/your-username/campus-echo.git
cd campus-echo
npm install
```

### 2. Environment Configuration
Copy the `.env.example` file to create your local `.env`.
```bash
cp .env.example .env
```
Ensure you set the `DATABASE_URL` to your PostgreSQL instance.

### 3. Database Initialization
Synchronize the Prisma schema with your database and generate the client.
```bash
npx prisma db push
npx prisma generate
```

### 4. Seed Demo Data (Optional but recommended)
Populate the database with categories, an admin account, and demo posts.
```bash
npm run seed
```

### 5. Start Development Server
```bash
npm run dev
```
Navigate to `http://localhost:3000`.

---

## 🚢 Deployment

Campus Echo is built specifically for Serverless environments like **Vercel**. 
Please see [DEPLOYMENT.md](./DEPLOYMENT.md) for a comprehensive, step-by-step production launch checklist, environment variable guide, and architecture scaling notes.

---

## 🧪 Troubleshooting & Maintenance

- **Build Errors with Prisma**: If you encounter Prisma type errors during build, ensure you run `npx prisma generate` after any schema changes or `npm install`.
- **Authentication Failing**: Ensure `NEXTAUTH_SECRET` is set and `NEXTAUTH_URL` matches your local/production domain. If using Google OAuth, verify the authorized redirect URIs in Google Cloud Console (`/api/auth/callback/google`).
- **Database Connection Limits**: If hosting on a free Neon/Supabase tier, you may run into connection limits during high concurrent builds. Prisma's `db.ts` uses a global singleton pattern to mitigate this in development.

---

## 📈 Scalability Notes

- **Caching**: The feed heavily utilizes Next.js App Router Data Caching and `revalidatePath` to minimize database hits.
- **Realtime Ready**: The `event.service.ts` is an abstracted interface. You can inject Pusher or Socket.io into this layer to broadcast post creation events instantly without refactoring the core actions.
- **Storage**: Attachments and Avatars are abstracted. Connect Cloudinary or AWS S3 by injecting their respective SDKs into the server actions.

---
*Built with ❤️ for better campuses.*
