# Sisra Technologies Website — Handoff

## What this is
Official website for **Sisra Technologies Private Limited** (brand displayed as **“Sisra Technologies”** on the site per request). Built as a static Astro site and deployed to Cloudflare.

- Repo: https://github.com/sisiratechnologies/main_website.git (branch: `main`)
- Live (Workers): https://sisiratechwebsite.sisiratechnologies.workers.dev/
- Local dev (used during build): http://127.0.0.1:3001/ (`npx astro dev --host 127.0.0.1 --port 3001`)

## What was done

### 1. Research / planning (from Agent Pack)
- Read and followed `Sisira_Technologies_Website_Agent_Pack/00_MASTER_PLAN.md` as the source of truth.
- Created/updated research docs:
  - `PROJECT_STATUS.md`
  - `research/REPOSITORY_AUDIT.md`
  - `research/COMPANY_PROFILE.md`
  - `research/COMPANY_VERIFICATION.md` (verified facts, conflicts, owner questions Q1–Q10)
  - `research/AGENT_SKILLS.md`
  - `research/DESIGN_REFERENCES.md`

### 2. Brand/name change
- Changed displayed brand name across the site from “Sisira” to **“Sisra Technologies”** (per request).
- Important: MCA/domain records found during verification use **“Sisira Technologies Private Limited”** and domain `sisiratechnologies.com` (CIN `U78100TS2025PTC194763`). Legal/domain consistency should be confirmed before final launch.

### 3. Website built (Astro static)
- Stack: **Astro 7** (static output), plain CSS, no UI framework/runtime.
- Pages:
  - `/` (home)
  - `/about/`
  - `/services/`
  - `/products/` + `/products/menuai/` + `/products/flathisab/`
  - `/careers/`
  - `/contact/`
  - `/privacy/` `/terms/` `/404`
- Key source files:
  - `src/data/site.ts` — central site name/legal/contact/nav/services/products data
  - `src/layouts/BaseLayout.astro` — global layout/meta/OG
  - `src/components/Header.astro`, `src/components/Footer.astro`
  - `src/styles/global.css` — global styles/tokens
  - `src/pages/index.astro` — home page (includes hero)

### 4. Hero redesign (latest UI change)
Home hero was transformed into a **single unified interactive orbital canvas** (not a separate right-side illustration).

Design/implementation details:
- One large rectangular canvas (`.hero-canvas`) contains the full hero: eyebrow, heading, description, CTAs, orbital system, PLAN/BUILD/SHIP blocks.
- Layering:
  - **SVG scene** (`preserveAspectRatio="xMidYMid slice"`, viewBox `1200x620`): warm off-white background, subtle architectural grid, concentric orbital ellipses, central planet with pulse, orbiting markers, PLAN/BUILD/SHIP blocks.
  - **Canvas particle layer**: stars/particles distributed across the whole canvas; particles follow orbital paths; repelled by cursor and spring back.
  - **Foreground HTML content**: hero copy + CTA buttons (clickable/accessible).
- Interaction (desktop/pointer):
  - Mouse movement tracked across the entire hero canvas.
  - Nearby particles/stars move away from cursor and smoothly return (spring physics).
  - Subtle orbital proximity feedback and gentle planet pulse/shift.
  - Subtle text interaction (small parallax/glow/opacity response) while keeping text readable.
  - Magnetic CTA button hover effect.
- Technical:
  - Vanilla JS inside `src/pages/index.astro` (no React).
  - Shared scene coordinate system mapped to canvas/SVG (slice cover mapping).
  - `ResizeObserver` for resize, `requestAnimationFrame` loop, cleanup on `astro:before-swap`.
  - Respects `prefers-reduced-motion` (animations disabled / canvas hidden).
  - Pauses work when offscreen (`IntersectionObserver`).
  - Canvas/SVG are `pointer-events: none`; interactive content remains clickable.
- Visual style preserved: warm ivory/lavender background, muted purple accent (`#6D5E8E` / `#7A6A9A`), thin strokes, serif headline + sans body, minimal/premium feel.

## Build / run
```bash
npm install
npm run dev      # local dev
npm run build    # production build -> dist/
npm run preview
```

## Git / GitHub
- Git initialized locally and commits pushed to `main` on GitHub.
- Key commits:
  - `87420ff` — Initial website build (Astro static, Cloudflare-ready)
  - `38726c9` — Transform hero into unified interactive orbital canvas
  - `13abe7a` — Add wrangler config for static asset deploy
- `.opencode/` and `.commandcode/` are gitignored.

## Cloudflare deployment
- Deployed as a Cloudflare Worker static-assets deployment (Workers URL).
- Live URL: https://sisiratechwebsite.sisiratechnologies.workers.dev/
- `wrangler.jsonc` added so `npx wrangler deploy` works (required by the dashboard config used):
  ```jsonc
  {
    "name": "sisiratechwebsite",
    "compatibility_date": "2026-12-17",
    "assets": { "directory": "./dist" }
  }
  ```
- Cloudflare build settings (as used):
  - Root directory: `/`
  - Build command: `npm run build`
  - Deploy command: `npx wrangler deploy`

### Deployment issue encountered & fix
- Initial deploy log: build succeeded, but deploy failed because deploy command `npx wrangler deploy` had no wrangler config (`Missing entry-point to Worker script or to assets directory`).
- Fix: added `wrangler.jsonc` with static assets config and pushed to `main`; redeploy serves the site.

## Domain (GoDaddy -> Cloudflare)
- Domain: `sisiratechnologies.com` (GoDaddy registrar).
- Nameservers were changed in GoDaddy to Cloudflare nameservers (user confirmed).
- Next steps to complete domain hookup:
  1. Wait for Cloudflare domain status **Active**.
  2. Workers & Pages → `sisiratechwebsite` → Settings → Domains & Routes → Add Custom Domain.
  3. Add `sisiratechnologies.com` and `www.sisiratechnologies.com`.
  4. Verify SSL and DNS. Ensure any needed MX/TXT (email) records are preserved in Cloudflare.

## Important notes / pending confirmations
- **Name/legal consistency:** displayed name is “Sisra Technologies”, but verified legal/domain records found were “Sisira Technologies Private Limited” (`sisiratechnologies.com`, CIN `U78100TS2025PTC194763`). Confirm the correct public/legal spelling before launch.
- **Contact details are placeholders** pending owner confirmation (`hello@sisiratechnologies.com` / location copy). Contact form is mailto handoff (no backend).
- **No fabricated claims:** no fake clients/testimonials/metrics/certifications. MenuAI/FlatHisab are clearly labeled as concept demonstrations with sample data.
- **Owner confirmations still pending** (see `research/COMPANY_VERIFICATION.md` Q1–Q10): MCA status/filings, real services, real project proof, public contact info, logo/assets, careers reality, domain/DNS control, legal approval.
- Phases 3–6 formal artifacts (design/tech/content docs) were not fully produced before building (build was done early at user request).

## Useful commands
```bash
# run locally on port 3001
npx astro dev --host 127.0.0.1 --port 3001

# rebuild
npm run build

# deploy manually (if Wrangler is logged in)
npm run build
npx wrangler deploy
```
