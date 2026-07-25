# StoreLens — Marketing Homepage PRD

## Original Problem Statement
Cinematic, dark-mode marketing homepage for StoreLens (Shopify analytics SaaS) converting merchants into free-trial sign-ups. Giga-style visual direction: Onyx #0f0d0d / Obsidian #000 / Charcoal #171615 / Graphite #262828, single Ember Red #fe2c02 accent, whisper-thin display headlines, mono micro-labels, pill buttons, frosted-glass cards, no shadows, 1280px max-width. Awwwards-level motion: masked line-by-line hero reveal, parallax, lenis smooth scroll, editorial marquee, numbered chapters.

## User Choices
- AI-generated polished UI dashboard mockups (done via image_generation_tool)
- Placeholder customer logos (fictional wordmarks) & testimonial
- Full signup form (name, email, store URL) saved to MongoDB
- Email confirmation integration skipped for MVP

## Architecture
- Frontend: React (CRA + craco), Tailwind, framer-motion, lenis, react-fast-marquee, sonner
- Backend: FastAPI — POST /api/leads (409 duplicate, 422 validation), GET /api/leads
- DB: MongoDB `leads` collection (uuid id, name, email, store_url, source, created_at ISO)
- Fonts: Cormorant Garamond 300 (display), Manrope (body), Inter tabular (stats), JetBrains Mono (micro-labels)
- Components: /app/frontend/src/components/storelens/ — Nav, Hero, TrustBar, ProblemSolution, Features, Testimonial, Pricing, FinalCTA, Footer, Reveal

## Current Brand State (June 2026): DIGITAL HEROES agency homepage (user's final choice). Auth (Google + email/password) is brand-independent and unchanged. StoreLens sections (ProblemSolution, Features, Testimonial, Pricing) kept unmounted in components/storelens/.

## Implemented (June 2026)
### Authentication (dual) — Emergent Google OAuth + Email/Password
- [x] Email/password: register, login (JWT access 15m + refresh 7d httpOnly cookies), bcrypt, brute-force lockout (5 fails = 15 min, email-based identifier), refresh, logout
- [x] Emergent-managed Google OAuth: /api/auth/session exchange, session_token cookie (7d) in user_sessions collection, AuthCallback hash handling
- [x] Unified get_current_user: session_token cookie → Bearer → JWT access cookie; users collection shared (user_id uuid pattern, _id excluded)
- [x] Admin seeded on startup: admin@storelens.io / StoreLens#Admin2026 (backend/.env); Mongo indexes (users.email unique, sessions, attempts)
- [x] Frontend: AuthProvider context, /login page (email/password + Continue with Google), protected /dashboard (leads table, logout), Nav "Log in" → /login
- [x] GET /api/leads now auth-protected; POST /api/leads remains public
- [x] Tested: iteration_2 — 19 pass + lockout bug found & fixed (verified 429); regression suite at /app/backend/tests/
- Deferred: forgot/reset password endpoints (no email sending configured)
- Docs: /app/auth_testing.md, /app/memory/test_credentials.md

### PRD Workflow Applied (per uploaded "StoreLens Project Workflow" doc)
- [x] Reverted brand Digital Heroes → StoreLens (user confirmed full PRD workflow revert)
- [x] One-liner "See your real numbers — one dashboard, every channel, one source of truth" repeated in hero subhead + final CTA band
- [x] Problem/Solution renamed "Without StoreLens / With StoreLens", names actual tools replaced (Shopify Analytics, Meta Ads Manager, GA4, Triple Whale, Google Sheets)
- [x] 3 metrics-first testimonials (4.2x ROAS featured + "+38% net profit visibility" + "6 hrs saved weekly"), stats pulled out visually
- [x] Mobile hamburger nav (<768px) with ≥44px tap targets
- [x] Trust bar logos: grayscale with hover-color; qualifier "Trusted by 2,000+ Shopify merchants tracking $10K–$1M / month"
- [x] Footer low-commitment path ("Watch the 90-sec demo" link)
- Digital Heroes sections (Services/Work/Process/Story) kept as unmounted files in components/storelens/

### Digital Heroes rebrand (superseded)
### Rebrand to Digital Heroes (per user request, inspired by digitalheroesco.com)
- [x] Renamed brand StoreLens → Digital Heroes (nav, footer, page title)
- [x] Hero: "We launch brands into new orbits." + agency stats card (2,000+ brands, 55+ countries, $123M+ scaled, 4.9★)
- [x] Trust marquee: credential badges (Shopify Premier Partner, Upwork Top Rated Plus, Trustpilot, Clutch, UN Global, DUNS)
- [x] New sections: Services (8 numbered editorial rows), Work (Emani/Big Game Sports/Noble Paris case-study cards), Process (5 acts Discover→Optimize), Story (founder quote + 2017–2026 timeline)
- [x] Final CTA rebranded: "Ready for liftoff?" — same lead form → MongoDB
- [x] Removed: ProblemSolution, Features, Testimonial, Pricing sections (files kept, unmounted)

### Original StoreLens MVP
- [x] Sticky nav with smooth-scroll links + pill CTA
- [x] Kinetic hero: masked line reveal H1, parallax atmosphere bg, floating glass dashboard card (3D entrance)
- [x] Trust bar with slow editorial marquee (8 fictional merchant wordmarks)
- [x] Problem/Solution asymmetric 5/7 split with before/after cards + stats
- [x] 3 feature pillars, alternating layout, numbered chapters (02–04), AI-generated dashboard screenshots
- [x] Metrics-first testimonial (170px "4.2x" stat, grayscale portrait)
- [x] Pricing teaser ("Plans from $49/mo")
- [x] Ember Red final CTA band with working signup form → MongoDB (success state, duplicate/validation toasts)
- [x] Lean monochrome footer, grain overlay, custom selection/scrollbar
- [x] E2E tested: iteration_1 — 100% backend, 100% frontend

## Backlog
- P1: "Watch 90-sec demo" modal (currently visual only)
- P1: Full pricing page (out of scope per PRD Section 9, teaser links to signup)
- P2: Resend/SendGrid confirmation email on lead capture
- P2: Privacy-friendly analytics events on CTA clicks
- P2: MongoDB unique index on leads.email; migrate to FastAPI lifespan handler
- P2: Font self-hosting + subsetting (currently Google Fonts)

## Test Artifacts
- /app/backend/tests/test_leads.py (pytest, 6 passing)
- /app/test_reports/iteration_1.json
