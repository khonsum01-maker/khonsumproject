# KHONSUM — Ranked Feed

A Tumblr-style ranked content feed built with **Next.js 14**, **Tailwind CSS**, and **Supabase**.

## Stack

- **Next.js 14** (App Router)
- **Tailwind CSS**
- **Supabase** (Database + Auth + Storage)
- **Framer Motion** (animations)

---

## Features

- ✅ Ranked public feed (sorted by likes - dislikes)
- ✅ Posts support: images, videos, YouTube, TikTok, X/Twitter embeds
- ✅ Like / dislike voting (localStorage per visitor)
- ✅ Admin dashboard (create, edit, delete posts)
- ✅ Supabase Auth (email/password) — admin only
- ✅ Image & video uploads to Supabase Storage
- ✅ Framer Motion animations
- ✅ Dark glass aesthetic

---

## Local Setup

### 1. Clone the repo

```bash
git clone https://github.com/khonsum01-maker/khonsumproject.git
cd khonsumproject
```

### 2. Install dependencies

```bash
npm install
```

### 3. Configure environment

Your `.env.local` is already configured with your Supabase credentials:

```
NEXT_PUBLIC_SUPABASE_URL=https://vpikgxszzyldiicrlngu.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=your_anon_key_here
```

> ⚠️ **Never commit `.env.local` to GitHub.** It's in `.gitignore` by default.

### 4. Set up Supabase

Run the SQL in `supabase-setup.sql` in your Supabase project:

1. Go to [supabase.com](https://supabase.com) → your project
2. Click **SQL Editor** → **New Query**
3. Paste the full contents of `supabase-setup.sql`
4. Click **Run**

### 5. Create your admin user

1. In Supabase Dashboard → **Authentication** → **Users**
2. Click **Add user** → enter your email + password
3. That's your admin login for `/admin`

### 6. Run locally

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000)

---

## Deploying to Vercel (recommended)

1. Push your code to GitHub:

```bash
git add .
git commit -m "Initial KHONSUM setup"
git push origin main
```

2. Go to [vercel.com](https://vercel.com) → **New Project** → import from GitHub
3. Add environment variables in Vercel:
   - `NEXT_PUBLIC_SUPABASE_URL`
   - `NEXT_PUBLIC_SUPABASE_ANON_KEY`
4. Deploy ✅

---

## Project Structure

```
khonsum-feed/
├── app/
│   ├── layout.js          # Root layout + metadata
│   ├── page.js            # Public feed (/)
│   ├── globals.css        # Global styles
│   ├── admin/
│   │   └── page.js        # Admin dashboard (/admin)
│   └── login/
│       └── page.js        # Admin login (/login)
├── components/
│   ├── PostCard.js        # Feed post card with voting
│   └── ImageUploader.js   # Drag & drop upload to Supabase Storage
├── lib/
│   └── supabase.js        # Supabase client
├── supabase-setup.sql     # DB + RLS + Storage setup
└── .env.local             # Your credentials (not committed)
```

---

## Adding Posts

1. Go to `/login` and sign in with your admin credentials
2. You'll be redirected to `/admin`
3. Fill in the form — you can add:
   - **Title** and **Content** (text)
   - **Image/Video** via drag & drop or URL
   - **YouTube Video ID** (just the ID, e.g. `dQw4w9WgXcQ`)
   - **TikTok URL** (full URL)
   - **X.com Post URL** (full URL)
4. Click **Publish Post**

---

## Customization

- **Brand name**: search & replace `KHONSUM` across the codebase
- **Colors**: edit `globals.css` — the gold accent is `#c8a84b`
- **Nav links**: edit the menu section in `app/page.js`
- **Feed sorting**: change the sort logic in `app/page.js` → `fetchPosts()`
