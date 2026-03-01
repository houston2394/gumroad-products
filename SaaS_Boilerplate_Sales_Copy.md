# The 10x SaaS Launch Kit 🚀
**Ship Your Startup in Days, Not Months.**

## 🛑 The Problem: Setting Up Boring Infrastructure.
You have a brilliant idea for a SaaS. But instead of building the features your customers actually care about, you're stuck:
* Reading Stripe documentation for the 5th time trying to get webhooks working.
* Wrestling with Next.js App Router authentication.
* Configuring Supabase magic link auth and user management.
* Figuring out how to sync user purchases between Stripe and your database.

You're wasting 60+ hours of engineering time on boilerplate infrastructure before you even write a single line of business logic.

## 💡 The Solution: A Pre-Built, Production-Ready Foundation.
**The 10x SaaS Launch Kit** is a highly opinionated, production-ready codebase built on the modern stack: Next.js 14, Supabase, and Stripe.

We've already written the boring stuff. You just clone the repo, add your API keys, and start building your actual product.

---

## 🛠️ What's Inside The Kit?

✅ **Next.js 14 (App Router) Architecture:** Clean, SEO-optimized, server-first frontend with App Router, layouts, and API routes pre-configured.
✅ **Stripe Checkout & Webhooks:** Checkout session creation, webhook handler for `checkout.session.completed`, and automatic user upgrade flow — already wired and working.
✅ **Supabase Magic Link Auth:** Passwordless authentication with magic links. Protected dashboard page with auth guard and sign-out built in.
✅ **Two-Tier Pricing Page:** Beautiful, responsive pricing UI (Starter $29/mo, Pro $79/mo) with one-click Stripe checkout integration.
✅ **Protected Dashboard:** Auth-gated dashboard with user info display, revenue/users/conversion metric cards — ready for your real data.
✅ **Tailwind CSS Styling:** Clean, minimal design system using Tailwind CSS. Every page is responsive and production-ready.
✅ **Build-Safe Architecture:** Lazy initialization pattern for Stripe and Supabase clients — builds successfully without env vars set, no runtime crashes during `next build`.

---

## 📄 Pages & Routes Included

| Page | Route | Description |
|------|-------|-------------|
| Landing Page | `/` | Hero section with CTA buttons |
| Login | `/login` | Magic link authentication |
| Pricing | `/pricing` | Two-tier pricing with Stripe checkout |
| Dashboard | `/dashboard` | Protected page with auth guard |
| Checkout API | `/api/checkout` | Creates Stripe checkout sessions |
| Stripe Webhook | `/api/webhooks/stripe` | Handles payment completion events |

---

## 💰 Choose Your License

### Single Project License ($149)
* Perfect for indie hackers launching their next big idea.
* Use the boilerplate for 1 commercial project.
* Lifetime updates to the core repository.
**[ BUY NOW - $149 ]**

### Unlimited Agency License ($299)
* Perfect for dev shops and serial entrepreneurs.
* Use the boilerplate for UNLIMITED commercial projects and client work.
* Priority email support.
**[ GET UNLIMITED ACCESS - $299 ]**

---

### Stop building infrastructure. Start building your product.
**Download the Kit and launch your MVP this weekend.**
