# The 10x SaaS Launch Kit 🚀

**The production-ready boilerplate to ship your SaaS in hours, not weeks.**

Build on a fully authenticated, payment-enabled, metrics-tracking foundation. All the boring stuff is done—focus on your unique value.

---

## ✨ What's Included

- ✅ **Magic link authentication** with Supabase Auth (zero password complexity)
- ✅ **Stripe Checkout integration** with production-ready webhook handling
- ✅ **Protected dashboard** with user metrics (revenue, users, conversion rate)
- ✅ **Professional pricing page** with two subscription tiers
- ✅ **Landing page** with hero section, ready to customize
- ✅ **Build-safe architecture** with lazy client initialization (no env var crashes)
- ✅ **Environment setup guide** for Supabase and Stripe
- ✅ **Production-ready configuration** for Vercel deployment

---

## 🛠️ Tech Stack

- **Framework:** Next.js 14 (App Router)
- **Styling:** Tailwind CSS
- **Authentication:** Supabase Auth (Magic Link)
- **Database:** Supabase PostgreSQL
- **Payments:** Stripe Checkout & Webhooks
- **Deployment:** Vercel-ready

---

## 🚀 Getting Started

### 1. Install Dependencies

```bash
npm install
```

### 2. Configure Environment Variables

Copy `.env.example` to `.env.local`:

```bash
cp .env.example .env.local
```

Then fill in your keys:

```env
# Next.js (update for production)
NEXT_PUBLIC_SITE_URL=http://localhost:3000

# Supabase
NEXT_PUBLIC_SUPABASE_URL=your_project_url
NEXT_PUBLIC_SUPABASE_ANON_KEY=your_anon_key
SUPABASE_SERVICE_ROLE_KEY=your_service_role_key

# Stripe
NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY=pk_test_...
STRIPE_SECRET_KEY=sk_test_...
STRIPE_WEBHOOK_SECRET=whsec_...
```

**Where to get these keys:**

- **Supabase:** Create a project at [supabase.com](https://supabase.com), go to Settings → API, copy URL and Anon Key
- **Stripe:** Create an account at [stripe.com](https://stripe.com), go to Developers → API Keys (use test keys first)
- **Stripe Webhook Secret:** Use the Stripe CLI to forward webhooks locally during development

### 3. Run the Development Server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

---

## 📁 Project Structure

### Pages

| Page | Location | Description |
|------|----------|-------------|
| **Landing Page** | `src/app/page.tsx` | Hero section, call-to-action, introduction |
| **Login** | `src/app/login/page.tsx` | Magic link authentication form |
| **Pricing** | `src/app/pricing/page.tsx` | Two-tier pricing (Starter $29/mo, Pro $79/mo) |
| **Dashboard** | `src/app/dashboard/page.tsx` | Protected dashboard with metrics (revenue, users, conversion) |

### API Routes

| Route | Location | Description |
|-------|----------|-------------|
| **Checkout** | `src/app/api/checkout/route.ts` | Creates Stripe Checkout sessions |
| **Stripe Webhook** | `src/app/api/webhooks/stripe/route.ts` | Handles `checkout.session.completed` → updates user subscription in Supabase |

### Core Files

| File | Location | Purpose |
|------|----------|---------|
| **Root Layout** | `src/app/layout.tsx` | Global layout, CSS imports, metadata |
| **Global CSS** | `src/app/globals.css` | Tailwind base imports and global styles |
| **Supabase Client** | `src/lib/supabase.ts` | Supabase client initialization (lazy-loaded, safe for build) |
| **Stripe Client** | `src/lib/stripe.ts` | Stripe server-side client initialization (lazy-loaded, safe for build) |

### Components

| Component | Location | Purpose |
|-----------|----------|---------|
| **LoginForm** | `src/components/auth/LoginForm.tsx` | Reusable magic link login form |

---

## 🔧 Environment Variables Reference

See `.env.example` for the complete list. Key variables:

| Variable | Type | Required | Example |
|----------|------|----------|---------|
| `NEXT_PUBLIC_SITE_URL` | Public | Yes | `http://localhost:3000` |
| `NEXT_PUBLIC_SUPABASE_URL` | Public | Yes | `https://xyz.supabase.co` |
| `NEXT_PUBLIC_SUPABASE_ANON_KEY` | Public | Yes | `eyJhbG...` |
| `SUPABASE_SERVICE_ROLE_KEY` | Secret | Yes | `eyJhbG...` |
| `NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY` | Public | Yes | `pk_test_...` |
| `STRIPE_SECRET_KEY` | Secret | Yes | `sk_test_...` |
| `STRIPE_WEBHOOK_SECRET` | Secret | Yes | `whsec_...` |

---

## ⚙️ Customization

### Update Stripe Price IDs

In `src/app/pricing/page.tsx`, replace the placeholder price IDs with your actual Stripe product prices:

```typescript
// Find these lines and update them:
const STARTER_PRICE_ID = 'price_STARTER_ID';  // Update this
const PRO_PRICE_ID = 'price_PRO_ID';          // Update this
```

Get your Price IDs from the Stripe Dashboard: **Products → [Your Product] → Pricing**

### Add Supabase Tables

Your database starts with a basic schema. To extend it:

1. Go to **Supabase Dashboard → SQL Editor**
2. Create new tables using SQL
3. Use the Supabase client in `src/lib/supabase.ts` to query them

Example query in your components:

```typescript
import { supabase as getSupabase } from '@/lib/supabase';

const { data, error } = await getSupabase()
  .from('your_table')
  .select('*');
```

### Customize Copy & Branding

- **Landing Page:** Edit `src/app/page.tsx` to change hero copy, images, colors
- **Pricing Tiers:** Update tier names, descriptions, and features in `src/app/pricing/page.tsx`
- **Dashboard Metrics:** Modify calculations in `src/app/dashboard/page.tsx`
- **Global Styles:** Edit `src/app/globals.css` or `tailwind.config.js` for branding

---

## 🚢 Deployment

### Deploy to Vercel

The kit is optimized for [Vercel](https://vercel.com). Steps:

1. **Push to GitHub**
   ```bash
   git init
   git add .
   git commit -m "Initial commit"
   git remote add origin https://github.com/YOUR_USERNAME/YOUR_REPO
   git push -u origin main
   ```

2. **Connect to Vercel**
   - Visit [vercel.com](https://vercel.com)
   - Import your GitHub repository
   - Vercel auto-detects Next.js

3. **Set Environment Variables**
   - In Vercel Dashboard: **Settings → Environment Variables**
   - Add all variables from `.env.local` (both public and secret)

4. **Configure Stripe Webhooks**
   - In Stripe Dashboard: **Developers → Webhooks**
   - Add endpoint: `https://your-domain.vercel.app/api/webhooks/stripe`
   - Copy the new webhook secret to Vercel as `STRIPE_WEBHOOK_SECRET`

5. **Deploy**
   - Merge to `main` branch, Vercel auto-deploys

---

## 📝 Notes

- **Magic Link Auth:** Users receive login links via email. No passwords to manage.
- **Lazy-Loaded Clients:** Stripe and Supabase clients use lazy initialization to avoid build-time errors.
- **Webhook Signature Verification:** All Stripe webhooks are cryptographically verified for security.
- **Protected Routes:** The dashboard requires authentication—unauthenticated users are redirected to login.
- **Test Mode:** Start with Stripe test keys (`pk_test_`, `sk_test_`) before switching to live keys in production.

---

## 🤝 Support

For issues or questions:
- Check the `.env.example` file for required variables
- Verify Supabase project is active and keys are correct
- Ensure Stripe webhook is configured and secret is accurate
- Review browser console for client-side errors
- Check server logs in terminal for API errors

---

## 📄 License

This boilerplate is provided as-is. Use it to build amazing SaaS products.

**Happy shipping! 🚀**
