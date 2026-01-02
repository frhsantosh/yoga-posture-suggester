# Supabase Setup Guide

This guide will help you set up Supabase as the backend for the Yoga Posture Suggester app.

## Step 1: Create a Supabase Project

1. Go to [https://supabase.com](https://supabase.com)
2. Sign up or log in
3. Click "New Project"
4. Fill in your project details:
   - **Name**: Choose a name for your project
   - **Database Password**: Create a strong password (save this securely)
   - **Region**: Choose the region closest to you
5. Click "Create new project" and wait for it to be set up (takes ~2 minutes)

## Step 2: Get Your API Keys

1. In your Supabase project dashboard, go to **Settings** (gear icon) → **API**
2. You'll find:
   - **Project URL**: Copy this value
   - **anon/public key**: Copy this value (this is safe to use in the frontend)

## Step 3: Set Up Environment Variables

1. Create a `.env.local` file in the root of your project (if it doesn't exist)
2. Add your Supabase credentials:

```env
NEXT_PUBLIC_SUPABASE_URL=your-project-url-here
NEXT_PUBLIC_SUPABASE_ANON_KEY=your-anon-key-here
```

Replace `your-project-url-here` and `your-anon-key-here` with the values from Step 2.

## Step 4: Create the Database Table

1. In your Supabase dashboard, go to **SQL Editor** (in the left sidebar)
2. Click "New query"
3. Copy and paste the SQL from `supabase/migrations/001_create_yoga_poses_table.sql`
4. Click "Run" (or press Cmd/Ctrl + Enter)
5. You should see a success message

The SQL script will:
- Create the `yoga_poses` table
- Set up Row Level Security (RLS) policies for public read access
- Insert all 12 initial yoga poses
- Create an index for faster queries

## Step 5: Verify the Setup

1. Go to **Table Editor** in your Supabase dashboard
2. You should see the `yoga_poses` table
3. Click on it to see all the yoga poses that were inserted

## Step 6: Run Your App

1. Make sure your `.env.local` file is set up correctly
2. Restart your development server:
   ```bash
   npm run dev
   ```
3. Open your app in the browser
4. The app will automatically fetch poses from Supabase!

## Important Notes

- **Without Supabase**: The app will automatically fall back to hardcoded data if Supabase is not configured or unavailable
- **Environment Variables**: Never commit `.env.local` to git (it's already in `.gitignore`)
- **Security**: The `anon` key is safe to use in the frontend. It only allows read access to the public table due to RLS policies

## Troubleshooting

### Images still not showing?
- Make sure you've completed Step 3 (environment variables)
- Check the browser console for any errors
- Verify your Supabase project is active

### Can't see data in the table?
- Make sure you ran the SQL migration script (Step 4)
- Check if there are any errors in the SQL Editor

### App shows hardcoded data?
- Check that your `.env.local` file has the correct variable names
- Make sure you restarted the dev server after adding environment variables
- Check the browser console for connection errors

## Next Steps

Once Supabase is set up, you can:
- Add more yoga poses directly in the Supabase dashboard
- Create an admin panel to manage poses
- Add user authentication to save favorite poses
- Track which poses users have tried

