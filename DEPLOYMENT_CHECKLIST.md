# Deployment Checklist

## ✅ Completed Steps

1. ✅ **Build test passed** - App builds successfully
2. ✅ **Environment variables set locally** - `.env.local` file created
3. ✅ **.gitignore configured** - `.env.local` is not committed to git (safe)

## 🔲 Required Steps Before Deployment

### 1. Verify Supabase Setup
- [ ] **SQL Migration Run**: Make sure you ran the SQL script in Supabase SQL Editor
  - Go to Supabase Dashboard → SQL Editor
  - Run the migration from `supabase/migrations/001_create_yoga_poses_table.sql`
  - Verify: Go to Table Editor → You should see `yoga_poses` table with 12 poses

### 2. Test Locally First
- [ ] **Test the app locally**: 
  - Open `http://localhost:3000`
  - Click "Suggest a Pose"
  - Verify it's working correctly

### 3. Choose Deployment Platform

#### Option A: Vercel (Recommended for Next.js)
1. Push your code to GitHub
2. Go to [vercel.com](https://vercel.com)
3. Import your GitHub repository
4. **Add Environment Variables** in Vercel dashboard:
   - Go to Project Settings → Environment Variables
   - Add:
     - `NEXT_PUBLIC_SUPABASE_URL` = your-supabase-url
     - `NEXT_PUBLIC_SUPABASE_ANON_KEY` = your-anon-key
5. Deploy!

#### Option B: Netlify
1. Push your code to GitHub
2. Go to [netlify.com](https://netlify.com)
3. Import your repository
4. **Add Environment Variables** in Netlify:
   - Go to Site Settings → Environment Variables
   - Add the same variables as above
5. Deploy!

#### Option C: Other Platforms
- Add the same environment variables in your platform's settings

### 4. Important: Environment Variables in Production

⚠️ **CRITICAL**: You MUST add your Supabase credentials as environment variables in your deployment platform!

The `.env.local` file only works locally. For production, you need to add:
- `NEXT_PUBLIC_SUPABASE_URL`
- `NEXT_PUBLIC_SUPABASE_ANON_KEY`

In your hosting platform's environment variables settings.

## 🚀 Deployment Steps Summary

1. ✅ Code is ready (build passes)
2. ✅ Supabase configured locally
3. ⚠️ Run SQL migration in Supabase (if not done)
4. ⚠️ Test locally
5. ⚠️ Push code to GitHub/GitLab
6. ⚠️ Deploy to Vercel/Netlify
7. ⚠️ Add environment variables in deployment platform
8. ✅ Deploy and test!

## 📝 Notes

- **Never commit `.env.local`** - It's already in `.gitignore` ✅
- The app will work without Supabase (uses hardcoded data as fallback)
- But for production, you want Supabase for scalability
- Environment variables must be set in your hosting platform for production

