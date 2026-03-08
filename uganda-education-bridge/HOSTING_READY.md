# Uganda Education Bridge - Hosting Ready Guide

## Summary of Fixes Applied

### 1. Environment Configuration
- Created `.env.local` file with Supabase environment variables
- You need to fill in your actual Supabase credentials

### 2. API Fixes
- Fixed admin login to use Next.js API routes instead of localhost:5000
- Updated pages to use mock data for demo mode
- Created unified API service at `/services/api.ts`

### 3. Component Fixes  
- Fixed Card component to use Next.js Image component properly
- Fixed middleware redirect URL (`/login` → `/admin/login`)

## To Complete Setup for Production

### Step 1: Configure Supabase
1. Create a project at [supabase.com](https://supabase.com)
2. Get your `NEXT_PUBLIC_SUPABASE_URL` and `NEXT_PUBLIC_SUPABASE_ANON_KEY`
3. Update `.env.local` with your credentials

### Step 2: Set Up Database
1. Go to Supabase Dashboard → SQL Editor
2. Run the SQL from `supabase/migrations/001_initial_schema.sql`
3. Optionally run `supabase/seed.sql` for sample data

### Step 3: Build for Production
```bash
cd uganda-education-bridge
npm run build
```

### Step 4: Deploy
The app can be deployed to:
- Vercel (recommended): `npm run build` works out of the box
- Netlify: `npm run build` with output directory `.next`
- Any Node.js host: `npm run start` after building

## Demo Mode
The app works in demo mode without Supabase:
- Login: `admin@ueb.ug` / `admin123`
- All pages show mock data
- Admin features work with local state

## Key Files
- `.env.local` - Environment variables (create from template)
- `middleware.ts` - Auth protection
- `app/api/auth/login/route.ts` - Authentication API
- `services/api.ts` - Unified API client
- `supabase/config.ts` - Supabase client configuration

