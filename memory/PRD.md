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

## Implemented (June 2026)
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
