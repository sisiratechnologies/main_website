# Sisra Technologies Website — Full Project Review

Generated for lead review. Contains the full project source/config/docs (excluding `.git/`, `.opencode/`, `.commandcode/` local tooling).

**Total files included:** 50

## File index

- `.gitignore`
- `.vscode/extensions.json`
- `.vscode/launch.json`
- `AGENTS.md`
- `HANDOFF.md`
- `PROJECT_STATUS.md`
- `README.md`
- `Sisira_Technologies_Website_Agent_Pack/00_MASTER_PLAN.md`
- `Sisira_Technologies_Website_Agent_Pack/01_REPOSITORY_AND_COMPANY_RESEARCH.md`
- `Sisira_Technologies_Website_Agent_Pack/02_AGENT_SKILLS_AND_REFERENCE_RESEARCH.md`
- `Sisira_Technologies_Website_Agent_Pack/03_BRAND_AND_DESIGN_EXPLORATION.md`
- `Sisira_Technologies_Website_Agent_Pack/04_DESIGN_SYSTEM_AND_SITE_BLUEPRINT.md`
- `Sisira_Technologies_Website_Agent_Pack/05_TECHNICAL_ARCHITECTURE_CLOUDFLARE.md`
- `Sisira_Technologies_Website_Agent_Pack/06_CONTENT_AND_PRODUCT_CONCEPTS.md`
- `Sisira_Technologies_Website_Agent_Pack/07_IMPLEMENTATION.md`
- `Sisira_Technologies_Website_Agent_Pack/08_TESTING_AND_VISUAL_QA.md`
- `Sisira_Technologies_Website_Agent_Pack/09_DEPLOYMENT_AND_HANDOFF.md`
- `Sisira_Technologies_Website_Agent_Pack/PROJECT_STATUS_TEMPLATE.md`
- `Sisira_Technologies_Website_Agent_Pack/README_FIRST.md`
- `astro.config.mjs`
- `package-lock.json`
- `package.json`
- `public/favicon.ico`
- `public/favicon.svg`
- `public/og-default.svg`
- `public/robots.txt`
- `public/sitemap.xml`
- `research/AGENT_SKILLS.md`
- `research/COMPANY_PROFILE.md`
- `research/COMPANY_VERIFICATION.md`
- `research/DESIGN_REFERENCES.md`
- `research/REPOSITORY_AUDIT.md`
- `src/components/Footer.astro`
- `src/components/Header.astro`
- `src/data/site.ts`
- `src/layouts/BaseLayout.astro`
- `src/pages/404.astro`
- `src/pages/about.astro`
- `src/pages/careers.astro`
- `src/pages/contact.astro`
- `src/pages/index.astro`
- `src/pages/privacy.astro`
- `src/pages/products/flathisab.astro`
- `src/pages/products/index.astro`
- `src/pages/products/menuai.astro`
- `src/pages/services/index.astro`
- `src/pages/terms.astro`
- `src/styles/global.css`
- `tsconfig.json`
- `wrangler.jsonc`

---


## `.gitignore`

```
# build output
dist/
# generated types
.astro/

# dependencies
node_modules/

# logs
npm-debug.log*
yarn-debug.log*
yarn-error.log*
pnpm-debug.log*


# environment variables
.env
.env.production

# macOS-specific files
.DS_Store

# jetbrains setting folder
.idea/

# local tooling
.opencode/
.commandcode/

# wrangler
.wrangler/

```


## `.vscode/extensions.json`

```json
{
  "recommendations": ["astro-build.astro-vscode"],
  "unwantedRecommendations": []
}

```


## `.vscode/launch.json`

```json
{
  "version": "0.2.0",
  "configurations": [
    {
      "command": "./node_modules/.bin/astro dev",
      "name": "Development server",
      "request": "launch",
      "type": "node-terminal"
    }
  ]
}

```


## `AGENTS.md`

````md
## Development

When starting the dev server, use background mode:

```
astro dev --background
```

Manage the background server with `astro dev stop`, `astro dev status`, and `astro dev logs`.

## Documentation

Full documentation: https://docs.astro.build

Consult these guides before working on related tasks:

- [Adding pages, dynamic routes, or middleware](https://docs.astro.build/en/guides/routing/)
- [Working with Astro components](https://docs.astro.build/en/basics/astro-components/)
- [Using React, Vue, Svelte, or other framework components](https://docs.astro.build/en/guides/framework-components/)
- [Adding or managing content](https://docs.astro.build/en/guides/content-collections/)
- [Adding styles or using Tailwind](https://docs.astro.build/en/guides/styling/)
- [Supporting multiple languages](https://docs.astro.build/en/guides/internationalization/)

````


## `HANDOFF.md`

````md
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

````


## `PROJECT_STATUS.md`

```md
# Project Status — Sisira Technologies Website

- Last updated: 17 Dec 2026 (Phase 2 complete; initial working site built at owner request ahead of Gates B/C — no fake claims, concepts labelled)

## Current phase

**Implementation started early at owner request** (local review build). Phases 3–6 design/architecture/content artifacts are still pending formalisation; the built site follows Phase 1 facts + pack guardrails but should be reviewed and then brought into phase alignment (design system/blueprint/architecture/content docs) before being called production-ready.

## Completed phases

- [x] Phase 1 — Repository and company research
- [x] Phase 2 — Skills and design references
- [~] Phase 3 — Brand and design exploration (direction chosen implicitly in build; formal `design/` docs pending)
- [~] Phase 4 — Design system and website blueprint (implemented in code; docs pending)
- [~] Phase 5 — Technical architecture and Cloudflare (Astro static, Cloudflare-ready; docs pending)
- [~] Phase 6 — Content and product concepts (honest draft content; owner confirmation pending)
- [~] Phase 7 — Implementation (initial working build complete, local)
- [ ] Phase 8 — Testing and visual QA
- [ ] Phase 9 — Deployment and handoff

## Completed phases

- [x] Phase 1 — Repository and company research
- [x] Phase 2 — Skills and design references
- [ ] Phase 3 — Brand and design exploration
- [ ] Phase 4 — Design system and website blueprint
- [ ] Phase 5 — Technical architecture and Cloudflare
- [ ] Phase 6 — Content and product concepts
- [ ] Phase 7 — Implementation
- [ ] Phase 8 — Testing and visual QA
- [ ] Phase 9 — Deployment and handoff

## Deliverables created

- `PROJECT_STATUS.md` — this file (created from `Sisira_Technologies_Website_Agent_Pack/PROJECT_STATUS_TEMPLATE.md`).
- `research/REPOSITORY_AUDIT.md` — repo is greenfield (doc pack + one taste note only, no code/assets/git); audit of the live Netlify/Vite/React site (routes, EmailJS form, stale sitemap, broken deep links, Firebase logo, default favicon) and reuse verdicts.
- `research/COMPANY_PROFILE.md` — evidence-separated positioning (live-site claims vs. corroborated facts vs. proposed capabilities vs. unknowns), NIC 78100 explanation, audiences, and forbidden-claims list.
- `research/COMPANY_VERIFICATION.md` — per-fact ledger (value, source URL, source type, date checked, confidence, publish-safety) for 20 items; status conflict analysis; inaccessible sources recorded; 10 owner questions (Q1–Q10).
- `.opencode/skills/` — UI UX Pro Max installed project-locally via documented CLI (`npx ui-ux-pro-max-cli init --ai opencode`, v2.15.0; 172 files, 7 skills). Verified discoverable/loadable in OpenCode and its `search.py` runs (Python 3 stdlib only).
- `research/AGENT_SKILLS.md` — environment determination, mandatory-skill verification (repo, `skill.json` v2.15.0, HEAD `b8120d2…`, MIT), install evidence, bundled-companion evaluation, evaluation of all 5 additional candidates with verdicts, and the recommended minimal skill set.
- `research/DESIGN_REFERENCES.md` — HTTP fetch log for all 25 pack reference URLs (17 Dec 2026; SiteInspire 429 and Coolors 403 recorded; godly.website now redirects to recent.design; no screenshots claimed) plus per-reference pattern/use/do-not-copy/licensing analysis grouped by corporate sites, galleries, component libraries, and type/colour/motion tooling.

## Decisions made

- **Phase 1 only, no implementation** — per master plan and user instruction. No website files were created, edited, or deployed.
- **Agent Pack governs over `.commandcode/taste/taste.md`** where they conflict (Cloudflare Free target vs. remembered Supabase/Netlify preference). The taste preferences (human-made feel; client-generation aim) are retained as design/content considerations, but the hosting conflict is escalated to the owner for Phase 5 rather than silently overridden.
- **No company fact is treated as publish-ready from aggregators alone.** Registered address, Gmail address, `sisira.com` mailboxes, social profiles, and company status are all held as “do not publish until owner confirms”.
- **No director personal details reproduced** in any deliverable (names/DINs seen on third-party pages were deliberately omitted).
- **Current live site treated as a claims inventory, not a source of truth.** Its copy (talent solutions + digital transformation + skill development + software approach cards + one stale-looking job) is recorded verbatim in the audit for owner confirm/correct decisions.
- **Minimal skill set adopted (Phase 2):** `ui-ux-pro-max` v2.15.0 as primary (project-local `.opencode/skills/`, not global); bundled `design-system` and `brand` on demand; bundled `ui-styling` only if Phase 5 picks React+Tailwind. Bundled `design`/`banner-design`/`slides` will not be used to generate brand assets or imagery (would fabricate identity/proof). All 5 pack-listed additional candidates evaluated and **none installed**: vercel-labs/agent-eval is an eval harness, not a skill (pack label misleading — nested `frontend-design` sample noted as reference only); aladicf/better-react-web-ui has a custom non-MIT licence and premature React lock-in; hueyexe design-systems skill is a named Phase 4 fallback (documented install command recorded, overlaps bundled `design-system`); PyModel React skills deferred until Phase 5 stack choice; vesviet frontend-testing reduced to Phase 8 checklist concepts. Rationale in `research/AGENT_SKILLS.md` §4–5.
- **Skill output is advisory, never adopted raw:** the `ui-ux-pro-max` smoke test returned a generic blue/orange corporate system; per the skill's own contract and the pack, Phase 3 must verify/fold such output into three deliberately distinct directions rather than shipping the default.
- **Reference patterns selected for Phase 3:** Stripe (proposition → by-need section structure), Linear (workflow chapters + UI-in-context for concept pages), Vercel (services triptych), Apple (premium restraint). Aceternity/Magic UI/React Bits/21st patterns rejected by default as the generic-AI aesthetic the pack forbids; shadcn/Radix/Motion conditional on Phase 5 stack, licences to verify at adoption.

## Assumptions requiring confirmation

See `research/COMPANY_VERIFICATION.md` §5 (Q1–Q10). Load-bearing assumptions **not** made: that any listed service is currently delivered; that any project/client proof exists; that the careers opening is live; that any social profile is owned/monitored; that the registered address should be public. Preliminary site structure (for Phase 4 to formalise, not yet decided): Home, About, Services (detail pages only for confirmed offerings), Products/Concepts (MenuAI + FlatHisab prioritised, all labelled concepts), Careers (verified openings or speculative route), Contact, Privacy, Terms, 404.

## Blockers

- **B1 — MCA primary verification unavailable in this environment** (mca.gov.in unreachable; The Company Check bot-walled). Legal facts are corroborated across ZaubaCorp/InstaFinancials/VerifyVista but need an owner/CA-supplied MCA master-data extract. Blocks legal/status copy (Phase 7), not Phase 2.
- **B2 — Company status conflict:** “Active” (ZaubaCorp as on 2026-07-13; InstaFinancials, May 2025) vs. “Inactive For E-Filing” + no financial statements filed (VerifyVista/MCA21 record, Sep 2025). Needs CA confirmation (Q1).
- **B3 — No publishable proof points found:** no clients, projects, testimonials, metrics, or certifications in any public source. “Showcase projects already done” (taste.md) vs. pack rule against invented case studies — owner must supply real showable work or accept labelled concepts (Q5). Blocks Phase 6 content finalisation, not Phase 2–5.
- **B4 — No brand assets locally:** logo exists only as a tokenised JPG in an unrelated Firebase bucket; no source files, colours, or photography owned by the repo. Owner to supply originals (Q6). Blocks faithful Phase 4/7 branding, not Phase 2 research.
- **B5 — Public contact channels unverified:** three different email candidates (Gmail via aggregator; `privacy@`/`legal@sisira.com` on live site), no phone anywhere, domain control for `sisiratechnologies.com` unconfirmed (Q3, Q9). Blocks contact/legal publishing and Phase 9 DNS/hosting migration decisions.
- **B6 — Live site source code not in this repo:** the running Netlify site cannot be patched or migrated from here. If the owner expects migration/reuse, they must provide the source repo or access (see `REPOSITORY_AUDIT.md` §4).

## Next action

Owner review of Gate A (Phases 1–2 summary) + answers to Q1–Q10 (prioritise Q1–Q5), then **Phase 3** (`03_BRAND_AND_DESIGN_EXPLORATION.md`): brand positioning from verified facts only, three distinct visual directions scored on the pack's 10 criteria, producing `design/DESIGN_EXPLORATION.md` and `design/DESIGN_STRATEGY.md`. Do not start implementation until Gates B–C are complete.

```


## `README.md`

````md
# Astro Starter Kit: Minimal

```sh
npm create astro@latest -- --template minimal
```

> 🧑‍🚀 **Seasoned astronaut?** Delete this file. Have fun!

## 🚀 Project Structure

Inside of your Astro project, you'll see the following folders and files:

```text
/
├── public/
├── src/
│   └── pages/
│       └── index.astro
└── package.json
```

Astro looks for `.astro` or `.md` files in the `src/pages/` directory. Each page is exposed as a route based on its file name.

There's nothing special about `src/components/`, but that's where we like to put any Astro/React/Vue/Svelte/Preact components.

Any static assets, like images, can be placed in the `public/` directory.

## 🧞 Commands

All commands are run from the root of the project, from a terminal:

| Command                   | Action                                           |
| :------------------------ | :----------------------------------------------- |
| `npm install`             | Installs dependencies                            |
| `npm run dev`             | Starts local dev server at `localhost:4321`      |
| `npm run build`           | Build your production site to `./dist/`          |
| `npm run preview`         | Preview your build locally, before deploying     |
| `npm run astro ...`       | Run CLI commands like `astro add`, `astro check` |
| `npm run astro -- --help` | Get help using the Astro CLI                     |

## 👀 Want to learn more?

Feel free to check [our documentation](https://docs.astro.build) or jump into our [Discord server](https://astro.build/chat).

````


## `Sisira_Technologies_Website_Agent_Pack/00_MASTER_PLAN.md`

```md
# Sisira Technologies Website — Master Execution Plan

## Mission
Research, design, build, test, and prepare a premium corporate website for **Sisira Technologies Private Limited**. The result should feel like the work of a thoughtful digital agency: distinctive, credible, fast, accessible, and useful to prospective clients and candidates.

This repository contains a sequenced set of Markdown instructions. **Follow the sequence; do not attempt every phase in one pass.**

## How the agent must work
1. Read this file completely.
2. Inspect the repository and current branch before changing anything.
3. Read the next numbered phase file in sequence.
4. Complete its tasks and create/update its named deliverables.
5. Record completed work, decisions, assumptions, blockers, and next steps in `PROJECT_STATUS.md`.
6. Do not start a later phase until its prerequisites are complete.
7. Preserve useful existing code and configuration. Avoid wholesale rewrites without a documented reason.
8. Never claim research, installation, testing, deployment, or form submission succeeded unless it was actually verified.
9. Do not fabricate company facts, clients, testimonials, projects, awards, employees, metrics, open jobs, or credentials.
10. When context is running low, reread this file, `PROJECT_STATUS.md`, and the next incomplete phase file. Continue from the next incomplete task without repeating completed work.

## Execution sequence

| Order | File | Goal | Required output |
|---|---|---|---|
| 0 | `00_MASTER_PLAN.md` | Overall orchestration and guardrails | `PROJECT_STATUS.md` |
| 1 | `01_REPOSITORY_AND_COMPANY_RESEARCH.md` | Inspect repo and research real company details | `research/COMPANY_PROFILE.md`, `research/COMPANY_VERIFICATION.md` |
| 2 | `02_AGENT_SKILLS_AND_REFERENCE_RESEARCH.md` | Inspect/install relevant skills and study references | `research/AGENT_SKILLS.md`, `research/DESIGN_REFERENCES.md` |
| 3 | `03_BRAND_AND_DESIGN_EXPLORATION.md` | Positioning and three visual directions | `design/DESIGN_EXPLORATION.md`, `design/DESIGN_STRATEGY.md` |
| 4 | `04_DESIGN_SYSTEM_AND_SITE_BLUEPRINT.md` | Tokens, components, page architecture | `design/DESIGN_SYSTEM.md`, `design/WEBSITE_BLUEPRINT.md` |
| 5 | `05_TECHNICAL_ARCHITECTURE_CLOUDFLARE.md` | Choose stack and free-tier-compatible architecture | `technical/TECHNICAL_ARCHITECTURE.md`, `technical/CLOUDFLARE_DEPLOYMENT.md` |
| 6 | `06_CONTENT_AND_PRODUCT_CONCEPTS.md` | Create credible copy and concept-project briefs | `content/CONTENT_PLAN.md`, `content/PRODUCT_CONCEPTS.md` |
| 7 | `07_IMPLEMENTATION.md` | Build the complete site | Working application |
| 8 | `08_TESTING_AND_VISUAL_QA.md` | Browser, responsive, functional, accessibility QA | `qa/TEST_REPORT.md`, screenshots if supported |
| 9 | `09_DEPLOYMENT_AND_HANDOFF.md` | Prepare and optionally deploy | `DEPLOYMENT.md`, handoff notes |

## Phase gates

### Gate A — Research approval
After phases 1–2, summarize verified facts, unknowns, skill compatibility, and references. Do not invent missing facts.

### Gate B — Design approval
After phases 3–4, summarize the selected design direction, design system, sitemap, and key page layouts. Do not begin full implementation until the design artifacts are complete.

### Gate C — Architecture approval
After phase 5, explain the chosen Cloudflare architecture, limitations, and any external service dependencies.

### Gate D — Build
Implement according to the approved documents. Keep the site functional, responsive, and maintainable.

### Gate E — Quality and handoff
Do not call the work complete until phase 8 is complete and deployment instructions are documented.

## Initial instruction to the agent
Start with phase 1 only. Inspect the repository and research the company. Do not begin visual implementation. When phase 1 is complete, update `PROJECT_STATUS.md` and report the findings, evidence links, uncertainties, and next phase.

## Global quality bar
- Original, coherent design; not a generic AI template.
- Strong typography, intentional whitespace, clear hierarchy, restrained motion.
- Mobile-first responsive behavior.
- Accessible interactions and forms.
- Fast loading and sensible SEO.
- Real product demonstrations for concept work, clearly labelled as concepts.
- Cloudflare Free compatibility verified against current official documentation.
- No fake proof points or unsupported business claims.

## Suggested status file format
Create `PROJECT_STATUS.md` with:
- Current phase
- Completed phases
- Deliverables created
- Decisions made
- Assumptions requiring confirmation
- Blockers
- Next action

```


## `Sisira_Technologies_Website_Agent_Pack/01_REPOSITORY_AND_COMPANY_RESEARCH.md`

```md
# Phase 1 — Repository and Company Research

## Objective
Understand the existing codebase and gather accurate, attributable information about Sisira Technologies before proposing a new website.

## A. Repository inspection
1. Inspect the repository structure, README, package manifests, framework, build scripts, routes, assets, environment files, and deployment configuration.
2. Identify what can be reused and what is broken or obsolete.
3. Do not delete or replace dependencies before understanding their purpose.
4. Never print secrets or copy credentials into documentation.
5. Record the existing stack, build command, test command, and current deployment assumptions.

Create `research/REPOSITORY_AUDIT.md`.

## B. Company research sources
Start with these references:
- Existing website: https://sisiratechnologies.com/
- ZaubaCorp profile: https://www.zaubacorp.com/SISIRA-TECHNOLOGIES-PRIVATE-LIMITED-U78100TS2025PTC194763
- MCA: https://www.mca.gov.in/
- The Company Check: https://www.thecompanycheck.com/company/sisira-technologies-private-limited/U78100TS2025PTC194763
- InstaFinancials: https://www.instafinancials.com/company/sisira-technologies-private-limited-U78100TS2025PTC194763/company-overview

Third-party company databases are leads, not the final authority. Verify legal facts against MCA master data or other authoritative records where possible. If the source is inaccessible, say so.

## C. Initial company details to verify
The following are preliminary research leads from earlier review, **not automatically approved website copy**:
- Legal name: SISIRA TECHNOLOGIES PRIVATE LIMITED
- CIN: U78100TS2025PTC194763
- Registration number: 194763
- Reported incorporation date: 27 February 2025
- Reported ROC: Hyderabad
- Reported company type: Private limited, non-government
- Reported authorised capital: ₹10,00,000
- Reported paid-up capital: ₹1,00,000
- Reported NIC code: 78100
- Reported registered office: H.NO.11-20-43/212, Rajarajeswari Apartments, Hyderabad, Telangana 500035, India
- Publicly listed email to verify: sisiratechnologies@gmail.com

For every item, record:
- Exact value found
- Source URL
- Source type (official / third-party / company website)
- Date checked
- Confidence / verification status
- Whether safe and appropriate to publish

Do not publish a registered address or email merely because an aggregator lists it. Confirm it is current and intended for public contact.

## D. Business positioning research
Review the existing website and record what it actually says about:
- Technology solutions
- Talent solutions / recruitment
- Digital transformation
- Skill development
- Rapid prototyping
- Startup support
- Other services or products

Separate:
1. Claims explicitly present on the current company website.
2. Claims independently verified elsewhere.
3. Proposed future positioning.
4. Unknowns requiring company confirmation.

NIC 78100 is associated with employment placement activities. Do not infer that the company is legally limited to that activity, nor imply that every proposed technology service is a registered activity. Explain the distinction carefully.

## E. Deliverables
Create:
- `research/REPOSITORY_AUDIT.md`
- `research/COMPANY_PROFILE.md`
- `research/COMPANY_VERIFICATION.md`

## Completion criteria
- Every material company fact has a source or is marked unverified.
- No director personal details are unnecessarily reproduced.
- No invented clients, revenue, employee counts, certifications, awards, or case studies.
- A clear list of questions requiring company-owner confirmation is included.

At the end, update `PROJECT_STATUS.md` and stop. Do not start design or implementation in this phase.

```


## `Sisira_Technologies_Website_Agent_Pack/02_AGENT_SKILLS_AND_REFERENCE_RESEARCH.md`

```md
# Phase 2 — Agent Skills and Design Reference Research

## Objective
Equip the coding agent with relevant design and frontend guidance without installing a large collection of redundant or incompatible skills.

## A. Mandatory skill: UI UX Pro Max
Repository: https://github.com/nextlevelbuilder/ui-ux-pro-max-skill

Actions:
1. Read the current installation instructions and `SKILL.md`.
2. Determine the actual agent environment and supported skill location.
3. Install using the repository's documented method, if compatible.
4. Verify that the skill is discoverable by this agent.
5. Read relevant design-system, style, typography, UX, and accessibility guidance.
6. Record the exact version/commit if available and how the skill will be applied.

Do not claim installation succeeded without checking the installed files or agent discovery mechanism.

A possible Skills CLI command is:
`npx skills add https://github.com/nextlevelbuilder/ui-ux-pro-max-skill --skill ui-ux-pro-max`

Use it only if the current repository instructions confirm it is appropriate.

## B. Additional skills to evaluate
Evaluate these; do not install blindly:
- Frontend Design / Vercel: https://github.com/vercel-labs/agent-eval
- Better React Web UI: https://github.com/aladicf/better-react-web-ui
- Design Systems & Frontend Architecture: https://www.skills.sh/hueyexe/frontend-agent-skills/design-systems-frontend-architecture
- React Frontend Skills: https://github.com/PyModel/react-frontend-skills
- Frontend Testing: https://www.skills.sh/vesviet/agent-skills/frontend-testing

Important: verify the exact skill name, repository contents, installation instructions, maintenance status, and compatibility. Do not assume a repository's name is also its skill identifier. If a reference is unavailable or misleading, record that and do not substitute an invented installation command.

Choose only skills that add distinct value. Avoid conflicting instructions and excessive context overhead.

## C. Website galleries and visual references
Research examples from:
- https://www.awwwards.com/
- https://godly.website/
- https://www.siteinspire.com/
- https://land-book.com/
- https://onepagelove.com/
- https://httpster.net/

Study corporate and technology websites:
- https://www.apple.com/
- https://stripe.com/
- https://linear.app/
- https://vercel.com/
- https://www.raycast.com/
- https://www.framer.com/

Component and implementation references:
- https://21st.dev/
- https://ui.aceternity.com/
- https://magicui.design/
- https://ui.shadcn.com/
- https://www.radix-ui.com/
- https://reactbits.dev/

Typography, color, motion:
- https://fonts.google.com/
- https://www.fontshare.com/
- https://www.realtimecolors.com/
- https://coolors.co/
- https://huemint.com/
- https://motion.dev/
- https://gsap.com/
- https://lottiefiles.com/

## D. Research method
Do not merely list websites. For each useful reference, record:
- What pattern is worth learning from it?
- Which page or component could use that pattern?
- Why is it appropriate for Sisira?
- What should not be copied?
- Any implementation or licensing concerns?

Use screenshots or browser inspection where available. Never claim to have inspected a page if only its URL was seen.

## E. Deliverables
Create:
- `research/AGENT_SKILLS.md`
- `research/DESIGN_REFERENCES.md`

Include a recommended minimal skill set and explain how each skill contributes.

At the end, update `PROJECT_STATUS.md` and report the research. Do not begin implementation.

```


## `Sisira_Technologies_Website_Agent_Pack/03_BRAND_AND_DESIGN_EXPLORATION.md`

```md
# Phase 3 — Brand Positioning and Design Exploration

## Objective
Develop a credible brand position and compare three genuinely different visual directions before selecting one.

## A. Brand positioning
Use verified company research and existing website content. Position Sisira in a way that can accommodate its actual services and future product work without making unsupported claims.

Potential positioning territory:
- Digital product engineering
- Custom software and web applications
- AI-enabled business solutions
- Cloud and data solutions
- Digital transformation
- Technology talent solutions

These are proposed categories. Mark each as:
- Confirmed current offering
- Existing website claim requiring confirmation
- Proposed capability / future offering

Do not claim all categories are currently delivered until the company confirms them.

Create a concise:
- Brand purpose
- Positioning statement
- Audience segments
- Value proposition
- Brand personality
- Tone of voice
- Messaging pillars
- Proof points available today
- Claims to avoid

## B. Explore three visual directions

### Direction A — Modern Technology Enterprise
- Calm, structured, business-first.
- Strong typography and clear information hierarchy.
- Neutral palette with a restrained accent.
- Confident, credible and practical.

### Direction B — Creative Digital Studio
- Expressive editorial typography.
- Asymmetric compositions and distinctive visual storytelling.
- Custom graphics and carefully controlled motion.
- More expressive, but still professional.

### Direction C — Premium Minimalist Technology Brand
- Generous whitespace.
- Refined typography.
- Precise layouts and restrained color.
- Subtle, purposeful interactions.
- Premium and understated.

These are starting points, not templates. The agent may propose a better direction if research supports it.

## C. Evaluate
Score each direction on:
- Credibility for a young company
- Distinctiveness
- Fit for business decision-makers
- Fit for candidates
- Readability
- Accessibility
- Mobile behavior
- Performance
- Ease of maintaining consistency
- Suitability for product showcases

Choose one direction and explain why. Do not combine all three into an incoherent hybrid.

## D. Design principles
Avoid:
- Generic AI landing-page layouts
- Purple gradients by default
- Glassmorphism everywhere
- Repeated identical rounded cards
- Random floating shapes
- Decorative motion without purpose
- Fake dashboards presented as live products
- Stock handshake/team imagery with no relevance
- Excessive oversized headings

Prefer:
- Strong composition
- Excellent typography
- Intentional whitespace
- Meaningful visual hierarchy
- Distinctive but restrained color
- Custom SVG or CSS visuals where appropriate
- Realistic product interface previews
- Clear calls to action
- Consistent responsive behavior

## E. Deliverables
Create:
- `design/DESIGN_EXPLORATION.md`
- `design/DESIGN_STRATEGY.md`

Include a short rationale for the chosen direction, a sample homepage narrative, and representative page layouts.

Update `PROJECT_STATUS.md`. Stop before implementation.

```


## `Sisira_Technologies_Website_Agent_Pack/04_DESIGN_SYSTEM_AND_SITE_BLUEPRINT.md`

```md
# Phase 4 — Design System and Website Blueprint

## Objective
Translate the selected design direction into a reusable system and a clear multi-page website plan.

## A. Design system
Create `design/DESIGN_SYSTEM.md` documenting:

### Foundations
- Brand colors and semantic color tokens
- Typography families, weights and scale
- Spacing scale
- Content/container widths
- Grid rules
- Breakpoints
- Border and radius rules
- Shadows and elevation
- Icon style
- Image and illustration direction
- Motion principles
- Reduced-motion behavior

Use a maximum of two primary font families unless there is a strong documented reason.

### Components
Define patterns for:
- Header and desktop navigation
- Mobile navigation
- Buttons and links
- Page hero
- Section heading
- Service presentation
- Product showcase
- Feature list
- CTA
- Forms and validation
- Careers/job listing
- Footer
- Breadcrumbs
- Empty, loading, success and error states

Avoid making every section a card. Use layout variety while retaining consistent tokens.

## B. Sitemap
Recommended navigation:
- Home
- About
- Services
- Products
- Careers
- Contact

Potential subpages:
- `/services/software-development`
- `/services/ai-automation`
- `/services/cloud-solutions`
- `/services/digital-transformation`
- `/services/talent-solutions`
- `/services/product-engineering`
- `/products/menuai`
- `/products/flathisab`
- `/products/talentmatch-ai`
- `/products/bizflow`
- `/products/cloudpulse`
- `/privacy-policy`
- `/terms`
- `/404`

Only create individual service pages for confirmed offerings or clearly marked proposed capabilities. Do not create thin pages just to increase page count.

## C. Page requirements

### Home
- Memorable introduction and clear value proposition
- Services overview
- Product/concept showcase
- Why work with Sisira, using credible proof points
- Working approach
- Careers preview
- Contact CTA

### About
- Company overview
- Mission and vision only if approved
- Values and approach
- Verified corporate information
- No invented history or team claims

### Services
- Clear problem/solution framing
- Capabilities and target audience
- Relevant technology examples
- CTA
- Distinguish confirmed from proposed services

### Products
- Product concepts and demonstrations
- Clear concept/prototype labels
- Product detail pages with realistic interface previews
- CTA for clients interested in similar solutions

### Careers
- Company introduction
- Culture and growth philosophy, without unverified benefit claims
- Actual open positions only
- Speculative application option if no verified vacancies
- Resume submission instructions

### Contact
- Verified contact information
- Enquiry form
- Service/project interest
- Clear submission feedback

### Legal and utility pages
- Privacy policy and terms require company/legal approval
- 404 page should match the brand

## D. Content architecture
Keep services, products, job openings, navigation, and company facts in maintainable data files or content modules rather than scattering them through components.

## E. Deliverables
Create:
- `design/DESIGN_SYSTEM.md`
- `design/WEBSITE_BLUEPRINT.md`

Update `PROJECT_STATUS.md`. Do not start full implementation until the design system and blueprint are complete.

```


## `Sisira_Technologies_Website_Agent_Pack/05_TECHNICAL_ARCHITECTURE_CLOUDFLARE.md`

```md
# Phase 5 — Technical Architecture and Cloudflare Free Plan

## Objective
Select a maintainable architecture that can be deployed on Cloudflare with minimal or no recurring infrastructure cost.

## A. Inspect before choosing
Use the existing repository and framework as the starting point. Do not migrate frameworks without a strong reason.

Evaluate:
- Current framework and version
- Static generation support
- Cloudflare adapter/runtime support
- Routing strategy
- Forms and file-upload needs
- Image/font strategy
- Build output
- Test tooling

## B. Cloudflare target
Evaluate current official documentation and current Free Plan limits for:
- Cloudflare Pages
- Cloudflare Workers
- Pages Functions
- Workers Static Assets
- D1
- R2
- Turnstile
- DNS and custom domains

Official documentation:
- https://developers.cloudflare.com/
- https://www.cloudflare.com/plans/developer-platform/

Do not rely on old blog posts for pricing or quotas. Record the date checked and link to official documentation.

Prefer static generation for public marketing pages. Add server-side functionality only where required.

## C. Forms
Contact and careers forms must not be fake.

Evaluate a minimal solution:
- Cloudflare Worker/Pages Function for form endpoint
- Turnstile for abuse mitigation where suitable
- D1 only if submissions need to be stored
- R2 only if resume uploads are genuinely required
- Email delivery provider only if necessary

For external services, document:
- Free tier availability
- Quotas and limitations
- Data handling/privacy implications
- Required secrets
- A no-cost or manual fallback

Never expose secrets in frontend code. Validate all fields server-side. Validate file type and size. Add rate limiting or appropriate abuse controls within available platform capabilities.

Do not promise a form submission unless the backend accepts it. If no email integration is configured, provide a clearly explained mailto or manual submission fallback.

## D. Performance and security
- Minimize JavaScript.
- Optimize and size images.
- Use modern formats where practical.
- Avoid heavy dependencies.
- Use secure headers where supported.
- Validate and sanitize user input.
- Avoid storing unnecessary personal information.
- Provide privacy-conscious analytics only if needed and approved.

## E. Deliverables
Create:
- `technical/TECHNICAL_ARCHITECTURE.md`
- `technical/CLOUDFLARE_DEPLOYMENT.md`

Include exact framework adapter, build command, output directory, deploy command, bindings, secrets, and any platform limitations.

Update `PROJECT_STATUS.md` and wait for architecture approval before major implementation.

```


## `Sisira_Technologies_Website_Agent_Pack/06_CONTENT_AND_PRODUCT_CONCEPTS.md`

```md
# Phase 6 — Content Plan and Product Concepts

## Objective
Create credible website content and compelling product demonstrations that show what Sisira can build.

## A. Content rules
- Use verified company facts only.
- Do not invent customers, client logos, testimonials, awards, employee counts, revenue, years of experience, case studies, or project outcomes.
- Do not present proposed services as confirmed offerings without approval.
- Keep copy specific, concise, and human.
- Avoid empty phrases such as “world-class”, “revolutionary”, and “industry-leading” unless substantiated.
- Clearly label content that needs owner approval.

Create `content/CONTENT_PLAN.md` with page-by-page copy requirements and a list of approval questions.

## B. Product showcase strategy
Create a “Products & Concepts” or “Selected Product Concepts” area. These are illustrative product concepts, not verified deployed products or client projects.

Every concept must carry a visible label such as:
- Concept Project
- Product Demonstration
- Internal Prototype

Do not imply customers use these products unless verified.

### Concept 1 — MenuAI: AI Restaurant Menu
A proposed digital menu and restaurant operations concept.

Potential features:
- QR-code menu
- Multilingual menu
- AI-assisted dish discovery/recommendations
- Dietary preference filters
- Menu and category management
- Order management
- Restaurant dashboard
- Basic analytics

Audience:
- Restaurants
- Cafes
- Hotels
- Cloud kitchens

Visual direction:
Premium hospitality-tech UI, mobile-first guest menu, appetizing but carefully art-directed food imagery, clear ordering flow, and a separate restaurant admin dashboard.

Important: Do not imply AI recommendations are clinically safe or guarantee allergen suitability. Show clear allergen confirmation and restaurant-provided ingredient information.

### Concept 2 — FlatHisab
Confirm the final product spelling and name with the company owner before publishing.

A proposed apartment/community financial management platform.

Potential features:
- Flat/unit directory
- Monthly maintenance tracking
- Income and expense records
- Outstanding dues
- Payment history
- Digital receipts
- Financial summaries
- Admin and resident views

Audience:
- Apartment associations
- Residential communities
- Property managers

Visual direction:
Trustworthy property-management SaaS interface with clear financial summaries, payment status, expense records, and resident-friendly mobile screens.

Do not imply real banking/payment integrations unless implemented and verified.

### Concept 3 — TalentMatch AI
A proposed recruitment workflow concept.

Potential features:
- Candidate profile management
- Resume parsing demonstration
- Job/candidate matching
- Skills overview
- Applicant pipeline
- Interview tracking

Audience:
- Recruitment agencies
- HR teams
- Growing businesses

Avoid claiming algorithmic fairness or hiring accuracy without evidence. Clearly explain that matching is decision support, not an automated hiring decision.

### Concept 4 — BizFlow
A proposed small-business operations concept.

Potential features:
- Customer records
- Invoice tracking
- Task management
- Workflow overview
- Business reporting

Audience:
- Small businesses
- Service businesses
- Startups

### Concept 5 — CloudPulse
A proposed cloud monitoring/visibility concept.

Potential features:
- Service health overview
- Usage visualizations
- Cost visibility mock data
- Alert history
- Operational reports

Audience:
- Startups
- Technology teams

Use synthetic demo data and label it clearly. Do not connect to real infrastructure or imply live monitoring unless implemented.

## C. Product detail page template
Each concept page should include:
1. Concept status label
2. Short positioning statement
3. Business problem
4. Proposed solution
5. Target audience
6. Feature overview
7. Realistic product UI preview
8. Example workflow
9. Technology approach only if meaningful
10. CTA: “Discuss a similar product”

Use original UI mockups or actual working prototypes. Do not use generic stock imagery as a substitute for product UI.

## D. Prioritization
Prioritize MenuAI and FlatHisab for detailed demonstrations. The remaining concepts may have smaller previews unless there is sufficient time and product design quality can be maintained.

## E. Deliverables
Create:
- `content/CONTENT_PLAN.md`
- `content/PRODUCT_CONCEPTS.md`

Update `PROJECT_STATUS.md`.

```


## `Sisira_Technologies_Website_Agent_Pack/07_IMPLEMENTATION.md`

```md
# Phase 7 — Website Implementation

## Objective
Implement the approved design and architecture as a complete, production-quality website.

## A. Before coding
Read:
- `PROJECT_STATUS.md`
- `research/COMPANY_PROFILE.md`
- `research/COMPANY_VERIFICATION.md`
- `design/DESIGN_STRATEGY.md`
- `design/DESIGN_SYSTEM.md`
- `design/WEBSITE_BLUEPRINT.md`
- `technical/TECHNICAL_ARCHITECTURE.md`
- `content/CONTENT_PLAN.md`
- `content/PRODUCT_CONCEPTS.md`

Check the repository's current state and approved decisions.

## B. Implementation principles
- Preserve useful existing code.
- Use reusable, maintainable components.
- Keep content/data separate from presentation.
- Follow the design tokens.
- Build responsive layouts from the start.
- Use semantic HTML.
- Ensure accessible controls and forms.
- Avoid unnecessary dependencies.
- Keep the JavaScript bundle lean.
- Do not introduce paid services without explicit approval.
- Do not use unverified company facts in visible content.

## C. Required implementation
Build:
1. Home
2. About
3. Services
4. Product/concept index
5. MenuAI concept detail
6. FlatHisab concept detail
7. Other concept detail pages as justified
8. Careers
9. Contact
10. Privacy Policy
11. Terms
12. 404

Add individual service pages only where they contain useful, approved content.

## D. Product demonstrations
MenuAI and FlatHisab should include convincing product UI previews. Prefer actual interactive front-end prototypes or carefully crafted interface mockups over a static generic illustration.

Clearly mark synthetic data and concept status.

## E. Functional behavior
- Navigation and mobile menu work.
- All links and CTAs have meaningful destinations.
- Forms validate correctly.
- Form submission has a real backend or honest fallback.
- Careers application flow is understandable.
- Loading, success, and error states are implemented.
- No dead buttons.
- No fake integrations.
- No broken images.

## F. SEO
Implement:
- Unique page titles and descriptions
- Canonical URLs
- Open Graph metadata
- Sitemap
- Robots.txt
- Structured data only for accurate entities
- Semantic headings and landmarks
- Descriptive alt text

## G. Keep progress visible
Update `PROJECT_STATUS.md` as work progresses. Break implementation into sensible sub-tasks and avoid replacing working pages with incomplete placeholders.

At the end, proceed to phase 8.

```


## `Sisira_Technologies_Website_Agent_Pack/08_TESTING_AND_VISUAL_QA.md`

```md
# Phase 8 — Testing and Visual Quality Assurance

## Objective
Audit the actual running website, not just the source code.

## A. Build and code checks
Run the repository's relevant:
- Install/lockfile validation
- Lint
- Type checks
- Unit tests
- Production build

Record commands and results. Fix errors rather than hiding them.

## B. Browser-based testing
Use the available browser automation tooling. Inspect all important pages and interactions.

Test viewports:
- 1440px desktop
- 1024px tablet
- 768px tablet
- 390px mobile
- 360px mobile

Capture screenshots if the environment supports it.

## C. Visual audit
Review:
- Brand consistency
- Typography and hierarchy
- Spacing and alignment
- Navigation
- Responsive behavior
- Image quality and crop
- Section composition
- CTA visibility
- Product preview credibility
- Footer
- Legal pages
- Empty/error states

Look specifically for generic AI design patterns:
- Repeated cards
- Random gradients
- Excessive glass effects
- Decorative elements without meaning
- Repetitive section layouts
- Inconsistent radii and shadows
- Unnecessary motion

Fix visual issues and repeat the inspection.

## D. Functional tests
Test:
- All navigation links
- All CTA links
- Mobile menu open/close and keyboard use
- Contact form validation and actual submission/fallback
- Careers form and resume flow
- File validation
- Error and success states
- 404 route
- External links
- Keyboard focus
- Reduced-motion behavior

Never submit real personal data during tests. Use synthetic test data.

## E. Accessibility and performance
Run appropriate accessibility checks and inspect:
- Color contrast
- Keyboard navigation
- Focus visibility
- Labels and accessible names
- Heading hierarchy
- Alt text
- Reduced motion
- Layout shifts
- Image optimization
- Unnecessary JavaScript

Use Lighthouse or equivalent tooling if available. Report actual results, not estimated scores.

## F. Deliverable
Create `qa/TEST_REPORT.md` with:
- Environment and browser
- Viewports tested
- Commands run
- Pass/fail results
- Known issues
- Screenshots or references
- Fixes completed
- Remaining limitations

Update `PROJECT_STATUS.md`. Proceed to phase 9 only when critical issues are resolved.

```


## `Sisira_Technologies_Website_Agent_Pack/09_DEPLOYMENT_AND_HANDOFF.md`

```md
# Phase 9 — Deployment Preparation and Handoff

## Objective
Prepare a reliable Cloudflare deployment and provide clear handoff instructions.

## A. Recheck Cloudflare compatibility
Use current official Cloudflare documentation. Confirm:
- Framework adapter
- Build command
- Build output directory
- Pages or Workers deployment method
- Static asset handling
- Runtime compatibility
- Environment variables
- Bindings
- Free-tier quotas and limits

Do not rely on outdated tutorials.

## B. Deployment documentation
Create or update root `DEPLOYMENT.md` with:
1. Prerequisites
2. Cloudflare account setup
3. Project creation
4. Build configuration
5. Environment variables
6. Secrets configuration
7. D1/R2/Turnstile setup if used
8. Domain and DNS configuration
9. Deploy commands
10. Preview deployment process
11. Production deployment process
12. Rollback guidance
13. Free-tier limitations
14. Troubleshooting

Never include actual secret values.

## C. Pre-deployment checklist
- Production build passes.
- Environment variables are documented.
- Forms are tested in the target environment.
- No test data or credentials are exposed.
- Metadata and domain URLs are correct.
- Sitemap and robots configuration are correct.
- Legal content has owner approval.
- Contact information is verified.
- Concept projects are labelled correctly.
- No fake client claims or testimonials.
- Mobile and desktop checks pass.

## D. Deployment authorization
Do not publish to a live domain, change DNS, or incur charges without explicit authorization from the user.

If deployment credentials or account access are unavailable, provide exact steps rather than claiming deployment succeeded.

## E. Final handoff
Provide:
- Summary of completed pages
- Stack and architecture
- Skills used
- Research and design documents
- Build/test results
- Cloudflare deployment instructions
- Required owner approvals
- Known limitations
- Recommended next steps

Update `PROJECT_STATUS.md` to mark the project complete only when all applicable checks are verified.

```


## `Sisira_Technologies_Website_Agent_Pack/PROJECT_STATUS_TEMPLATE.md`

```md
# Project Status — Sisira Technologies Website

## Current phase
Not started

## Completed phases
- [ ] Phase 1 — Repository and company research
- [ ] Phase 2 — Skills and design references
- [ ] Phase 3 — Brand and design exploration
- [ ] Phase 4 — Design system and website blueprint
- [ ] Phase 5 — Technical architecture and Cloudflare
- [ ] Phase 6 — Content and product concepts
- [ ] Phase 7 — Implementation
- [ ] Phase 8 — Testing and visual QA
- [ ] Phase 9 — Deployment and handoff

## Deliverables created
List paths and brief descriptions.

## Decisions made
Record decisions and the rationale.

## Assumptions requiring confirmation
List company facts, service claims, product names, contact details, legal content, and other owner approvals.

## Blockers
List blockers and what is needed to resolve them.

## Next action
State the next incomplete task from the sequence.

```


## `Sisira_Technologies_Website_Agent_Pack/README_FIRST.md`

```md
# Start Here

1. Extract this ZIP into the root of the Sisira Technologies repository.
2. Keep the numbered phase files together in the repository.
3. Copy `PROJECT_STATUS_TEMPLATE.md` to `PROJECT_STATUS.md`.
4. Open `00_MASTER_PLAN.md`.
5. Give your coding agent the instruction below.

## First message to your agent

Read `00_MASTER_PLAN.md` completely. It defines the execution sequence and project guardrails.

Start with phase 1 only. Inspect the existing repository and research Sisira Technologies using the sources listed in `01_REPOSITORY_AND_COMPANY_RESEARCH.md`.

Do not start design implementation or modify the website yet. Create the phase 1 deliverables, update `PROJECT_STATUS.md`, and report verified facts, sources, uncertainties, and the next step.

Follow the phase sequence strictly. Do not skip ahead. Do not fabricate company facts, client work, testimonials, awards, metrics, job openings, or deployment/testing results. When context is running low, reread `00_MASTER_PLAN.md` and `PROJECT_STATUS.md` and continue from the next incomplete task.

## Files included
- `00_MASTER_PLAN.md` — master sequence and orchestration
- `01_REPOSITORY_AND_COMPANY_RESEARCH.md` — repository and company facts
- `02_AGENT_SKILLS_AND_REFERENCE_RESEARCH.md` — skills and design references
- `03_BRAND_AND_DESIGN_EXPLORATION.md` — positioning and visual directions
- `04_DESIGN_SYSTEM_AND_SITE_BLUEPRINT.md` — tokens, pages and components
- `05_TECHNICAL_ARCHITECTURE_CLOUDFLARE.md` — technical and hosting plan
- `06_CONTENT_AND_PRODUCT_CONCEPTS.md` — content, MenuAI, FlatHisab and more
- `07_IMPLEMENTATION.md` — development instructions
- `08_TESTING_AND_VISUAL_QA.md` — visual and functional QA
- `09_DEPLOYMENT_AND_HANDOFF.md` — Cloudflare preparation and handoff
- `PROJECT_STATUS_TEMPLATE.md` — progress tracking template

```


## `astro.config.mjs`

```js
// @ts-check
import { defineConfig } from 'astro/config';

// https://astro.build/config
export default defineConfig({});

```


## `package-lock.json`

```json
{
  "name": "site-scaffold",
  "version": "0.0.1",
  "lockfileVersion": 3,
  "requires": true,
  "packages": {
    "": {
      "name": "site-scaffold",
      "version": "0.0.1",
      "dependencies": {
        "astro": "^7.5.2"
      },
      "engines": {
        "node": ">=22.23.4"
      }
    },
    "node_modules/@astrojs/compiler-binding": {
      "version": "0.6.0",
      "resolved": "https://registry.npmjs.org/@astrojs/compiler-binding/-/compiler-binding-0.6.0.tgz",
      "integrity": "sha512-csYKhihkwCtFzFO6K26sGWUYSCogtvfsIX0L19gh8JiESFXI3iZS1ePF8z9ZJBfWBMDP8eXvASqHysRzM4rvOg==",
      "license": "MIT",
      "engines": {
        "node": "^20.19.0 || >=22.12.0"
      },
      "optionalDependencies": {
        "@astrojs/compiler-binding-android-arm64": "0.6.0",
        "@astrojs/compiler-binding-darwin-arm64": "0.6.0",
        "@astrojs/compiler-binding-darwin-x64": "0.6.0",
        "@astrojs/compiler-binding-linux-arm64-gnu": "0.6.0",
        "@astrojs/compiler-binding-linux-arm64-musl": "0.6.0",
        "@astrojs/compiler-binding-linux-x64-gnu": "0.6.0",
        "@astrojs/compiler-binding-linux-x64-musl": "0.6.0",
        "@astrojs/compiler-binding-wasm32-wasi": "0.6.0",
        "@astrojs/compiler-binding-win32-arm64-msvc": "0.6.0",
        "@astrojs/compiler-binding-win32-x64-msvc": "0.6.0"
      }
    },
    "node_modules/@astrojs/compiler-binding-android-arm64": {
      "version": "0.6.0",
      "resolved": "https://registry.npmjs.org/@astrojs/compiler-binding-android-arm64/-/compiler-binding-android-arm64-0.6.0.tgz",
      "integrity": "sha512-XfQpz6vYNVytUXYpb5J+dTl466cG5B6I7azuifccZT41DQwkDBoYgZW5Z1J2qmmYsU8FZR1d7RT6EGJV+5YM8w==",
      "cpu": [
        "arm64"
      ],
      "license": "MIT",
      "optional": true,
      "os": [
        "android"
      ],
      "engines": {
        "node": "^20.19.0 || >=22.12.0"
      }
    },
    "node_modules/@astrojs/compiler-binding-darwin-arm64": {
      "version": "0.6.0",
      "resolved": "https://registry.npmjs.org/@astrojs/compiler-binding-darwin-arm64/-/compiler-binding-darwin-arm64-0.6.0.tgz",
      "integrity": "sha512-YcbQzYsvJWDoQx0cwgvcXwup2BOilbZQryK6kblGKkHScv5OsEpcwfb5or79dM86ZsQQ6DgFFh44jO0ZRG59Fg==",
      "cpu": [
        "arm64"
      ],
      "license": "MIT",
      "optional": true,
      "os": [
        "darwin"
      ],
      "engines": {
        "node": "^20.19.0 || >=22.12.0"
      }
    },
    "node_modules/@astrojs/compiler-binding-darwin-x64": {
      "version": "0.6.0",
      "resolved": "https://registry.npmjs.org/@astrojs/compiler-binding-darwin-x64/-/compiler-binding-darwin-x64-0.6.0.tgz",
      "integrity": "sha512-KeKMS3Fav5Ypyrazcib8bBYp97H2KfM0Cf6z41z0n5qjRb7d9twQHyVDwtOQt3bbgDPxtRDRUvNaFhrTYqihEQ==",
      "cpu": [
        "x64"
      ],
      "license": "MIT",
      "optional": true,
      "os": [
        "darwin"
      ],
      "engines": {
        "node": "^20.19.0 || >=22.12.0"
      }
    },
    "node_modules/@astrojs/compiler-binding-linux-arm64-gnu": {
      "version": "0.6.0",
      "resolved": "https://registry.npmjs.org/@astrojs/compiler-binding-linux-arm64-gnu/-/compiler-binding-linux-arm64-gnu-0.6.0.tgz",
      "integrity": "sha512-3ql2a0O1A3G5kMv6kUFbnsJM9+8cyTsF3UBuQAunkpyoLWchj/FMvUB/3dAo99oNq1n1LJfmv8lIF8f8BN+/Jw==",
      "cpu": [
        "arm64"
      ],
      "libc": [
        "glibc"
      ],
      "license": "MIT",
      "optional": true,
      "os": [
        "linux"
      ],
      "engines": {
        "node": "^20.19.0 || >=22.12.0"
      }
    },
    "node_modules/@astrojs/compiler-binding-linux-arm64-musl": {
      "version": "0.6.0",
      "resolved": "https://registry.npmjs.org/@astrojs/compiler-binding-linux-arm64-musl/-/compiler-binding-linux-arm64-musl-0.6.0.tgz",
      "integrity": "sha512-62mGLMlggEzMb9uQttHkmjlH/HjAOt0QesVcyEm2HKc94TLld/g2qMw02weS13B2BwND+3NZvCmFoeyS6YPE9w==",
      "cpu": [
        "arm64"
      ],
      "libc": [
        "musl"
      ],
      "license": "MIT",
      "optional": true,
      "os": [
        "linux"
      ],
      "engines": {
        "node": "^20.19.0 || >=22.12.0"
      }
    },
    "node_modules/@astrojs/compiler-binding-linux-x64-gnu": {
      "version": "0.6.0",
      "resolved": "https://registry.npmjs.org/@astrojs/compiler-binding-linux-x64-gnu/-/compiler-binding-linux-x64-gnu-0.6.0.tgz",
      "integrity": "sha512-yI+dy3T4m8CJciUbRR4yhEIQdUI6VmZDFbm1dinpF4zNwFHmXTI9JoDxD/OOkVS2HbTVtfVOJtaJ6buueH0ogg==",
      "cpu": [
        "x64"
      ],
      "libc": [
        "glibc"
      ],
      "license": "MIT",
      "optional": true,
      "os": [
        "linux"
      ],
      "engines": {
        "node": "^20.19.0 || >=22.12.0"
      }
    },
    "node_modules/@astrojs/compiler-binding-linux-x64-musl": {
      "version": "0.6.0",
      "resolved": "https://registry.npmjs.org/@astrojs/compiler-binding-linux-x64-musl/-/compiler-binding-linux-x64-musl-0.6.0.tgz",
      "integrity": "sha512-ycEVLThm0K8WnSG8x4drNK3oPjZ/N3eGOX3Wk+5LMSt0azSnhTqOehmISIsH9q+Ske6mUWL/Fw7ZGzQVZXOkGw==",
      "cpu": [
        "x64"
      ],
      "libc": [
        "musl"
      ],
      "license": "MIT",
      "optional": true,
      "os": [
        "linux"
      ],
      "engines": {
        "node": "^20.19.0 || >=22.12.0"
      }
    },
    "node_modules/@astrojs/compiler-binding-wasm32-wasi": {
      "version": "0.6.0",
      "resolved": "https://registry.npmjs.org/@astrojs/compiler-binding-wasm32-wasi/-/compiler-binding-wasm32-wasi-0.6.0.tgz",
      "integrity": "sha512-1koROT2WxgTgPkw/EHeiJrNRJsJEBM0UirQgct0GUa2mlE6ze40sL3ESTmFdXLiMrQKqkE3u/zeOyh0aTn8jNw==",
      "cpu": [
        "wasm32"
      ],
      "license": "MIT",
      "optional": true,
      "dependencies": {
        "@emnapi/core": "2.0.0-beta.3",
        "@emnapi/runtime": "2.0.0-beta.3",
        "@napi-rs/wasm-runtime": "~1.3.0"
      },
      "engines": {
        "node": "^20.19.0 || ^22.13.0 || >=23.5.0"
      }
    },
    "node_modules/@astrojs/compiler-binding-win32-arm64-msvc": {
      "version": "0.6.0",
      "resolved": "https://registry.npmjs.org/@astrojs/compiler-binding-win32-arm64-msvc/-/compiler-binding-win32-arm64-msvc-0.6.0.tgz",
      "integrity": "sha512-vb9/uxDdMJWYRJ8SdpF+p800aFSyNmwmYwcK5lnEjC2fGBgoz716LI7uKOEhhFwn4C6X6XAcUFA2K67ssJWenA==",
      "cpu": [
        "arm64"
      ],
      "license": "MIT",
      "optional": true,
      "os": [
        "win32"
      ],
      "engines": {
        "node": "^20.19.0 || >=22.12.0"
      }
    },
    "node_modules/@astrojs/compiler-binding-win32-x64-msvc": {
      "version": "0.6.0",
      "resolved": "https://registry.npmjs.org/@astrojs/compiler-binding-win32-x64-msvc/-/compiler-binding-win32-x64-msvc-0.6.0.tgz",
      "integrity": "sha512-r9jq16WQyz82zHdwcqrMEt9J0U3M31ds5k/78/gVyw6DKraYYKWDSDwkR4h4hCmcVCM7GkfFR+wjGJuwRt+hwA==",
      "cpu": [
        "x64"
      ],
      "license": "MIT",
      "optional": true,
      "os": [
        "win32"
      ],
      "engines": {
        "node": "^20.19.0 || >=22.12.0"
      }
    },
    "node_modules/@astrojs/compiler-rs": {
      "version": "0.6.0",
      "resolved": "https://registry.npmjs.org/@astrojs/compiler-rs/-/compiler-rs-0.6.0.tgz",
      "integrity": "sha512-OB7vQEBJeSg0qDokeIoDw46FZel383uu8HWC165zhZnEzD/id2fLrIlL7L57KIasGSKmNlTeiKixoWVoRvgVKg==",
      "license": "MIT",
      "dependencies": {
        "@astrojs/compiler-binding": "0.6.0",
        "esrap": "^2.4.2"
      },
      "engines": {
        "node": ">=22.12.0"
      }
    },
    "node_modules/@astrojs/internal-helpers": {
      "version": "0.14.0",
      "resolved": "https://registry.npmjs.org/@astrojs/internal-helpers/-/internal-helpers-0.14.0.tgz",
      "integrity": "sha512-dI8WAjgANroxzmKlAXR33I5TC4vQHy9cwEVvLX92skUE5R8319v/5s2w09dzs/9gF/ygBIixQtycGuLZlqYy2A==",
      "license": "MIT",
      "dependencies": {
        "@types/hast": "^3.0.5",
        "@types/mdast": "^4.0.4",
        "picomatch": "^4.0.7",
        "retext-smartypants": "^6.2.0",
        "shiki": "^4.6.0",
        "smol-toml": "^1.9.1",
        "unified": "^11.0.5",
        "yaml": "^2.9.1"
      }
    },
    "node_modules/@astrojs/markdown-satteri": {
      "version": "0.5.0",
      "resolved": "https://registry.npmjs.org/@astrojs/markdown-satteri/-/markdown-satteri-0.5.0.tgz",
      "integrity": "sha512-8uLrQ2oQABeQRyX12y3nGNhcsKb8VTw6y82v3WA4M/AD6yRYrs1eDako7DpTKS0V1Vi4MfC4SwTxQEhBsOCmbQ==",
      "license": "MIT",
      "dependencies": {
        "@astrojs/internal-helpers": "^0.14.0",
        "@astrojs/prism": "^4.1.2",
        "github-slugger": "^2.0.0",
        "satteri": "^0.11.7"
      }
    },
    "node_modules/@astrojs/prism": {
      "version": "4.1.2",
      "resolved": "https://registry.npmjs.org/@astrojs/prism/-/prism-4.1.2.tgz",
      "integrity": "sha512-jMrUEpFDarDO1KWPvVc9eSa8DSfwBlwEOHwX+8zvZQpiqXRGDxFnOXHsYqV6DP7w+0qIgTr98gS1GdQlm8ypWg==",
      "license": "MIT",
      "dependencies": {
        "prismjs": "^1.30.0"
      },
      "engines": {
        "node": ">=22.23.4"
      }
    },
    "node_modules/@astrojs/runtime": {
      "version": "0.1.4",
      "resolved": "https://registry.npmjs.org/@astrojs/runtime/-/runtime-0.1.4.tgz",
      "integrity": "sha512-4ZeG5sIkDbEOss5b++TBTv1nm8Fo6Pal1UWJkyuPQdWrzCdBy0N6A2Am8dGJDXNw0fuGlTWRbdY8N7D99r5Dvw==",
      "license": "MIT",
      "dependencies": {
        "@oslojs/encoding": "^1.1.0",
        "clsx": "^2.1.1"
      }
    },
    "node_modules/@astrojs/telemetry": {
      "version": "3.4.2",
      "resolved": "https://registry.npmjs.org/@astrojs/telemetry/-/telemetry-3.4.2.tgz",
      "integrity": "sha512-2JOMRUxJrBSfiVDfeKLv1wBmvSIx1Y6u2YEO8awZ9qSq3u/rNAiUyFdOYi8dHv91kHrmYEQX7pRDw0J4xyj3UA==",
      "license": "MIT",
      "dependencies": {
        "ci-info": "^4.4.0",
        "dset": "^3.1.4",
        "is-docker": "^4.0.0",
        "package-manager-detector": "^1.9.0"
      },
      "engines": {
        "node": ">=22.23.4"
      }
    },
    "node_modules/@astrojs/vite-plugin-astro": {
      "version": "0.1.6",
      "resolved": "https://registry.npmjs.org/@astrojs/vite-plugin-astro/-/vite-plugin-astro-0.1.6.tgz",
      "integrity": "sha512-9laWQl3bdFA9+toRDiETUiYIggNZvWy3GeP0Jf6tIpuueHo6DBvuZ1ss2Azsnhpgx7YYh4cdH/lwWXttbcdwXw==",
      "license": "MIT",
      "dependencies": {
        "@astrojs/compiler-rs": "^0.6.0",
        "@astrojs/internal-helpers": "^0.14.0",
        "@astrojs/runtime": "^0.1.4",
        "common-ancestor-path": "^2.0.0",
        "devalue": "^6.0.4",
        "magic-string": "^1.4.5",
        "rolldown": "~1.4.0",
        "smol-toml": "^1.9.1",
        "zod": "^4.6.7"
      },
      "peerDependencies": {
        "vite": "^8.3.3"
      }
    },
    "node_modules/@astrojs/vite-plugin-astro/node_modules/@oxc-project/types": {
      "version": "0.161.0",
      "resolved": "https://registry.npmjs.org/@oxc-project/types/-/types-0.161.0.tgz",
      "integrity": "sha512-9vJdwWhmlmA/bqykS4fdREI7aDvCjoYucXAB8ARsIZWFLx/1NeNXhTPgQab6ZuDp99exJXBlY1mY/oJf7rXYqg==",
      "license": "MIT",
      "funding": {
        "url": "https://github.com/sponsors/oxc-project"
      }
    },
    "node_modules/@astrojs/vite-plugin-astro/node_modules/@rolldown/binding-android-arm-eabi": {
      "version": "1.4.0",
      "resolved": "https://registry.npmjs.org/@rolldown/binding-android-arm-eabi/-/binding-android-arm-eabi-1.4.0.tgz",
      "integrity": "sha512-XvouOmCwiV6erLhn4u3gtzT3RE/tXmtG+0HS4r7t1sbUmSLzK4ZUsi8/dexfb/jGEgmjdh+9vWjsOz6pjpHw0Q==",
      "cpu": [
        "arm"
      ],
      "license": "MIT",
      "optional": true,
      "os": [
        "android"
      ],
      "engines": {
        "node": "^20.19.0 || >=22.12.0"
      }
    },
    "node_modules/@astrojs/vite-plugin-astro/node_modules/@rolldown/binding-android-arm64": {
      "version": "1.4.0",
      "resolved": "https://registry.npmjs.org/@rolldown/binding-android-arm64/-/binding-android-arm64-1.4.0.tgz",
      "integrity": "sha512-Yp+iVZ3jPyljcLjH+0uJvcWZ4Gn92+hSoWyEJ76YL7LlPT1D5jxIdhi7tFdAJcszVVHn0bE3XnjWtoeMrQnGjA==",
      "cpu": [
        "arm64"
      ],
      "license": "MIT",
      "optional": true,
      "os": [
        "android"
      ],
      "engines": {
        "node": "^20.19.0 || >=22.12.0"
      }
    },
    "node_modules/@astrojs/vite-plugin-astro/node_modules/@rolldown/binding-darwin-arm64": {
      "version": "1.4.0",
      "resolved": "https://registry.npmjs.org/@rolldown/binding-darwin-arm64/-/binding-darwin-arm64-1.4.0.tgz",
      "integrity": "sha512-vROGxLbehwpEJznzoVmAt6unArrRCBVTXAaBnldxHCASDhenMULoPjqZzkWwnQ3/20C/pERj/adTTr9PQynl6w==",
      "cpu": [
        "arm64"
      ],
      "license": "MIT",
      "optional": true,
      "os": [
        "darwin"
      ],
      "engines": {
        "node": "^20.19.0 || >=22.12.0"
      }
    },
    "node_modules/@astrojs/vite-plugin-astro/node_modules/@rolldown/binding-darwin-x64": {
      "version": "1.4.0",
      "resolved": "https://registry.npmjs.org/@rolldown/binding-darwin-x64/-/binding-darwin-x64-1.4.0.tgz",
      "integrity": "sha512-A12NhHpNYUBQn6zyQ3Di58VvGdcJID2Knd0+fjOiEA9AnOYl/A4D61skc/J/2DNU4XUB6v59ALhuJQwPUFxXXw==",
      "cpu": [
        "x64"
      ],
      "license": "MIT",
      "optional": true,
      "os": [
        "darwin"
      ],
      "engines": {
        "node": "^20.19.0 || >=22.12.0"
      }
    },
    "node_modules/@astrojs/vite-plugin-astro/node_modules/@rolldown/binding-freebsd-x64": {
      "version": "1.4.0",
      "resolved": "https://registry.npmjs.org/@rolldown/binding-freebsd-x64/-/binding-freebsd-x64-1.4.0.tgz",
      "integrity": "sha512-JQEGbCIyh3JiOZwWd4R4AJUSo0g6f4jdsJIkgFizVqw/57rc8j4a3VAw8gJUehSXTH0ZDPSUJWTvuexqZj63lQ==",
      "cpu": [
        "x64"
      ],
      "license": "MIT",
      "optional": true,
      "os": [
        "freebsd"
      ],
      "engines": {
        "node": "^20.19.0 || >=22.12.0"
      }
    },
    "node_modules/@astrojs/vite-plugin-astro/node_modules/@rolldown/binding-linux-arm-gnueabihf": {
      "version": "1.4.0",
      "resolved": "https://registry.npmjs.org/@rolldown/binding-linux-arm-gnueabihf/-/binding-linux-arm-gnueabihf-1.4.0.tgz",
      "integrity": "sha512-uIqIOaVL+fXepn9456vCfc6kd1Vej9juCiQHP55tifjtKOvl6k4zVTeEUNcJUHXCSSmDgcTuvMtQU8o9SaDQrQ==",
      "cpu": [
        "arm"
      ],
      "license": "MIT",
      "optional": true,
      "os": [
        "linux"
      ],
      "engines": {
        "node": "^20.19.0 || >=22.12.0"
      }
    },
    "node_modules/@astrojs/vite-plugin-astro/node_modules/@rolldown/binding-linux-arm64-gnu": {
      "version": "1.4.0",
      "resolved": "https://registry.npmjs.org/@rolldown/binding-linux-arm64-gnu/-/binding-linux-arm64-gnu-1.4.0.tgz",
      "integrity": "sha512-OLLIjbthXdV25tvt0t/Jg1lOQb3BIIBRd3FwBpIR8w5pLJW5RkWwEEU6izcmh8kTBFOz79MKukqNrt5BNuYLCw==",
      "cpu": [
        "arm64"
      ],
      "libc": [
        "glibc"
      ],
      "license": "MIT",
      "optional": true,
      "os": [
        "linux"
      ],
      "engines": {
        "node": "^20.19.0 || >=22.12.0"
      }
    },
    "node_modules/@astrojs/vite-plugin-astro/node_modules/@rolldown/binding-linux-arm64-musl": {
      "version": "1.4.0",
      "resolved": "https://registry.npmjs.org/@rolldown/binding-linux-arm64-musl/-/binding-linux-arm64-musl-1.4.0.tgz",
      "integrity": "sha512-m82cq/8eVjEwNHiqY50PWlMUH7H41PJVuj4B5i6oHjRLvst5uelqfE4ssd+pOcRW0bFn4cyzZ50gXimZghlwSg==",
      "cpu": [
        "arm64"
      ],
      "libc": [
        "musl"
      ],
      "license": "MIT",
      "optional": true,
      "os": [
        "linux"
      ],
      "engines": {
        "node": "^20.19.0 || >=22.12.0"
      }
    },
    "node_modules/@astrojs/vite-plugin-astro/node_modules/@rolldown/binding-linux-ppc64-gnu": {
      "version": "1.4.0",
      "resolved": "https://registry.npmjs.org/@rolldown/binding-linux-ppc64-gnu/-/binding-linux-ppc64-gnu-1.4.0.tgz",
      "integrity": "sha512-PE0c4F0YSFEu8Ce0QnCoI63gtFQqT2WrJM2PGN3lcR0iXL6CNLMx9h2NrGf4nOWurIvjKBUx8SJ0ol11jNvj+Q==",
      "cpu": [
        "ppc64"
      ],
      "libc": [
        "glibc"
      ],
      "license": "MIT",
      "optional": true,
      "os": [
        "linux"
      ],
      "engines": {
        "node": "^20.19.0 || >=22.12.0"
      }
    },
    "node_modules/@astrojs/vite-plugin-astro/node_modules/@rolldown/binding-linux-s390x-gnu": {
      "version": "1.4.0",
      "resolved": "https://registry.npmjs.org/@rolldown/binding-linux-s390x-gnu/-/binding-linux-s390x-gnu-1.4.0.tgz",
      "integrity": "sha512-dZdyz6Jopus+HPoGUnFu+y2zJoBdueWw+WV1B3nOaKi//sUnxp6gjLNYlb/srfPnFR/aSX4n3JbdhclzZgDRDA==",
      "cpu": [
        "s390x"
      ],
      "libc": [
        "glibc"
      ],
      "license": "MIT",
      "optional": true,
      "os": [
        "linux"
      ],
      "engines": {
        "node": "^20.19.0 || >=22.12.0"
      }
    },
    "node_modules/@astrojs/vite-plugin-astro/node_modules/@rolldown/binding-linux-x64-gnu": {
      "version": "1.4.0",
      "resolved": "https://registry.npmjs.org/@rolldown/binding-linux-x64-gnu/-/binding-linux-x64-gnu-1.4.0.tgz",
      "integrity": "sha512-ORhO42q6+vHmpu9jns2WB3WoBYGLJLJYqtFJLRow0J+WqdGls0W6WTfYIPS6U0/j4JRzkcdH/KEAi1Pa83mcjQ==",
      "cpu": [
        "x64"
      ],
      "libc": [
        "glibc"
      ],
      "license": "MIT",
      "optional": true,
      "os": [
        "linux"
      ],
      "engines": {
        "node": "^20.19.0 || >=22.12.0"
      }
    },
    "node_modules/@astrojs/vite-plugin-astro/node_modules/@rolldown/binding-linux-x64-musl": {
      "version": "1.4.0",
      "resolved": "https://registry.npmjs.org/@rolldown/binding-linux-x64-musl/-/binding-linux-x64-musl-1.4.0.tgz",
      "integrity": "sha512-7vfFdVAExGFf2Kh9RDJKtID/M/p/BDohXjWXHonANmFu+cPgYqpTFjsm7KgBkKnBo1LYcz4yTn1QISl+W9GGzw==",
      "cpu": [
        "x64"
      ],
      "libc": [
        "musl"
      ],
      "license": "MIT",
      "optional": true,
      "os": [
        "linux"
      ],
      "engines": {
        "node": "^20.19.0 || >=22.12.0"
      }
    },
    "node_modules/@astrojs/vite-plugin-astro/node_modules/@rolldown/binding-openharmony-arm64": {
      "version": "1.4.0",
      "resolved": "https://registry.npmjs.org/@rolldown/binding-openharmony-arm64/-/binding-openharmony-arm64-1.4.0.tgz",
      "integrity": "sha512-xR9cPk5OrPYlvVfbnI9VdomeeGweeuVAlcZ+KepplkhRkmG3+ySWW7tAvdPCfH0qXprZUSYUrK5zeGH8/YsyEw==",
      "cpu": [
        "arm64"
      ],
      "license": "MIT",
      "optional": true,
      "os": [
        "openharmony"
      ],
      "engines": {
        "node": "^20.19.0 || >=22.12.0"
      }
    },
    "node_modules/@astrojs/vite-plugin-astro/node_modules/@rolldown/binding-wasm32-wasi": {
      "version": "1.4.0",
      "resolved": "https://registry.npmjs.org/@rolldown/binding-wasm32-wasi/-/binding-wasm32-wasi-1.4.0.tgz",
      "integrity": "sha512-Bi7qc/VJz4duyeXTJ1nI0HO/D+maonNcInrCFx3llXWWVJvZWRWpWUPNnGcdmf9X+cZtX0vJaFWC7dVUKFGpvw==",
      "cpu": [
        "wasm32"
      ],
      "license": "MIT",
      "optional": true,
      "dependencies": {
        "@oxc-project/types": "0.161.0"
      },
      "engines": {
        "node": "^20.19.0 || ^22.13.0 || >=23.5.0"
      }
    },
    "node_modules/@astrojs/vite-plugin-astro/node_modules/@rolldown/binding-win32-arm64-msvc": {
      "version": "1.4.0",
      "resolved": "https://registry.npmjs.org/@rolldown/binding-win32-arm64-msvc/-/binding-win32-arm64-msvc-1.4.0.tgz",
      "integrity": "sha512-/MMbq8Mi+juPmbS28EBuGF9ehP3iN2ExyxuZFae8msWHV0bOsxGD4/9GS/awOTy351CakTPUMBWRHFXdKYjFgw==",
      "cpu": [
        "arm64"
      ],
      "license": "MIT",
      "optional": true,
      "os": [
        "win32"
      ],
      "engines": {
        "node": "^20.19.0 || >=22.12.0"
      }
    },
    "node_modules/@astrojs/vite-plugin-astro/node_modules/@rolldown/binding-win32-x64-msvc": {
      "version": "1.4.0",
      "resolved": "https://registry.npmjs.org/@rolldown/binding-win32-x64-msvc/-/binding-win32-x64-msvc-1.4.0.tgz",
      "integrity": "sha512-5o9rlhYacTJjg6lmW/FxDNzVUhXja0OIsEZ0eexT5aauCaFlWu4bv5zCt2ZcXq3Wq2C6RWSEHjBemldmwIOj4A==",
      "cpu": [
        "x64"
      ],
      "license": "MIT",
      "optional": true,
      "os": [
        "win32"
      ],
      "engines": {
        "node": "^20.19.0 || >=22.12.0"
      }
    },
    "node_modules/@astrojs/vite-plugin-astro/node_modules/rolldown": {
      "version": "1.4.0",
      "resolved": "https://registry.npmjs.org/rolldown/-/rolldown-1.4.0.tgz",
      "integrity": "sha512-Ta8smLdthVphb6Zmlyv4YisqDiIYDEbBq1YredOKKeZ2BiA20iQNdXH2Ox6k8y0g+sqH3JOu46rvnaU2MmO8nQ==",
      "license": "MIT",
      "dependencies": {
        "@oxc-project/types": "=0.161.0",
        "@rolldown/pluginutils": "^1.0.0"
      },
      "bin": {
        "rolldown": "bin/cli.mjs"
      },
      "engines": {
        "node": "^20.19.0 || >=22.12.0"
      },
      "optionalDependencies": {
        "@rolldown/binding-android-arm-eabi": "1.4.0",
        "@rolldown/binding-android-arm64": "1.4.0",
        "@rolldown/binding-darwin-arm64": "1.4.0",
        "@rolldown/binding-darwin-x64": "1.4.0",
        "@rolldown/binding-freebsd-x64": "1.4.0",
        "@rolldown/binding-linux-arm-gnueabihf": "1.4.0",
        "@rolldown/binding-linux-arm64-gnu": "1.4.0",
        "@rolldown/binding-linux-arm64-musl": "1.4.0",
        "@rolldown/binding-linux-ppc64-gnu": "1.4.0",
        "@rolldown/binding-linux-s390x-gnu": "1.4.0",
        "@rolldown/binding-linux-x64-gnu": "1.4.0",
        "@rolldown/binding-linux-x64-musl": "1.4.0",
        "@rolldown/binding-openharmony-arm64": "1.4.0",
        "@rolldown/binding-wasm32-wasi": "1.4.0",
        "@rolldown/binding-win32-arm64-msvc": "1.4.0",
        "@rolldown/binding-win32-x64-msvc": "1.4.0"
      }
    },
    "node_modules/@babel/helper-string-parser": {
      "version": "7.29.20",
      "resolved": "https://registry.npmjs.org/@babel/helper-string-parser/-/helper-string-parser-7.29.20.tgz",
      "integrity": "sha512-sPRQqeKNPZPktD7DhGmytVyH0Ay2SSAMww5db18ElaHSYjeQAJU6sDteBQSNRK9lJyOMPReVD5AzsFDAE2vhew==",
      "license": "MIT",
      "engines": {
        "node": ">=6.9.0"
      }
    },
    "node_modules/@babel/helper-validator-identifier": {
      "version": "7.29.20",
      "resolved": "https://registry.npmjs.org/@babel/helper-validator-identifier/-/helper-validator-identifier-7.29.20.tgz",
      "integrity": "sha512-k1kpe/n+l8pQW3pgxjRZQbnesfk1DSQpVV7pQ98VEe0EtK4LD79cFg576z6epzA/5WsKv5Gm866TD2tkH2+kvA==",
      "license": "MIT",
      "engines": {
        "node": ">=6.9.0"
      }
    },
    "node_modules/@babel/parser": {
      "version": "7.29.20",
      "resolved": "https://registry.npmjs.org/@babel/parser/-/parser-7.29.20.tgz",
      "integrity": "sha512-hp/uLQa2Si2A8J2gOh0q6rWHuJq3krhqPS9NiTUKj4VNZrnvNd+Dicy+Ot0uJTVKc63XLZnny0Rg9KdUZLvHKQ==",
      "license": "MIT",
      "dependencies": {
        "@babel/types": "^7.29.20"
      },
      "bin": {
        "parser": "bin/babel-parser.js"
      },
      "engines": {
        "node": ">=6.0.0"
      }
    },
    "node_modules/@babel/types": {
      "version": "7.29.20",
      "resolved": "https://registry.npmjs.org/@babel/types/-/types-7.29.20.tgz",
      "integrity": "sha512-Ba/6lOf3owPUZdMZL2e28M8VRCJ9MTC8Kni0sIdTAneihvp+frPRIuVDBMktmpx2Wpk74ZH7OYQ+SZq+KN58Kg==",
      "license": "MIT",
      "dependencies": {
        "@babel/helper-string-parser": "^7.29.20",
        "@babel/helper-validator-identifier": "^7.29.20"
      },
      "engines": {
        "node": ">=6.9.0"
      }
    },
    "node_modules/@bruits/satteri-android-arm64": {
      "version": "0.11.7",
      "resolved": "https://registry.npmjs.org/@bruits/satteri-android-arm64/-/satteri-android-arm64-0.11.7.tgz",
      "integrity": "sha512-ej+1rIKs+yb6/OtcIe1SO22OXjJV0qqUopl5VNZF8Sqc/Pj4m1DXoqBQsPxW5OUYYiDUymIy6hnnn8M78VYk2w==",
      "cpu": [
        "arm64"
      ],
      "license": "MIT",
      "optional": true,
      "os": [
        "android"
      ]
    },
    "node_modules/@bruits/satteri-darwin-arm64": {
      "version": "0.11.7",
      "resolved": "https://registry.npmjs.org/@bruits/satteri-darwin-arm64/-/satteri-darwin-arm64-0.11.7.tgz",
      "integrity": "sha512-yllQOX1kVWrwqL7tamQlp4NP0loIb4KuadjuNrAe4JEOerHpgYISPRDb8DqLipgvP7Ks4e87LydZpdakMR1rhQ==",
      "cpu": [
        "arm64"
      ],
      "license": "MIT",
      "optional": true,
      "os": [
        "darwin"
      ]
    },
    "node_modules/@bruits/satteri-darwin-x64": {
      "version": "0.11.7",
      "resolved": "https://registry.npmjs.org/@bruits/satteri-darwin-x64/-/satteri-darwin-x64-0.11.7.tgz",
      "integrity": "sha512-RMQrKzEZRZSiYyLFifiSuk0nBH6uAY1TVMNR/h/aE4rr2OS6l82e4MJTpC6H/tqSMoE+3CwbkUKBQGLHIweYlg==",
      "cpu": [
        "x64"
      ],
      "license": "MIT",
      "optional": true,
      "os": [
        "darwin"
      ]
    },
    "node_modules/@bruits/satteri-freebsd-x64": {
      "version": "0.11.7",
      "resolved": "https://registry.npmjs.org/@bruits/satteri-freebsd-x64/-/satteri-freebsd-x64-0.11.7.tgz",
      "integrity": "sha512-EFlqw+RDRo3wYdy1ZSR/dNYhfWjuZL86PYwRcpLWWEZskjfpNnhIdxS13Xw2QJE1hSjTGVq4aZaVvlUjoj8p5A==",
      "cpu": [
        "x64"
      ],
      "license": "MIT",
      "optional": true,
      "os": [
        "freebsd"
      ]
    },
    "node_modules/@bruits/satteri-linux-arm64-gnu": {
      "version": "0.11.7",
      "resolved": "https://registry.npmjs.org/@bruits/satteri-linux-arm64-gnu/-/satteri-linux-arm64-gnu-0.11.7.tgz",
      "integrity": "sha512-aeH365GHaqv01wRSiHaGUlpL28U8e9UnV9LxjIF6BOyTj71/M5bop4HKomcis4VxFZjd68fDqNyU22yFkF/h7A==",
      "cpu": [
        "arm64"
      ],
      "libc": [
        "glibc"
      ],
      "license": "MIT",
      "optional": true,
      "os": [
        "linux"
      ]
    },
    "node_modules/@bruits/satteri-linux-arm64-musl": {
      "version": "0.11.7",
      "resolved": "https://registry.npmjs.org/@bruits/satteri-linux-arm64-musl/-/satteri-linux-arm64-musl-0.11.7.tgz",
      "integrity": "sha512-72WlBhuwOHm+2Nv4Qf1WzfS75PHOLz81sYkDJnmj0Rm2C4Xax5faSiTDt7vWo1IcK6rDlkuRDNnWIw8uIKWuVQ==",
      "cpu": [
        "arm64"
      ],
      "libc": [
        "musl"
      ],
      "license": "MIT",
      "optional": true,
      "os": [
        "linux"
      ]
    },
    "node_modules/@bruits/satteri-linux-x64-gnu": {
      "version": "0.11.7",
      "resolved": "https://registry.npmjs.org/@bruits/satteri-linux-x64-gnu/-/satteri-linux-x64-gnu-0.11.7.tgz",
      "integrity": "sha512-gDp4v1jjckeNCetLtrMUfDV4CKGYL6fayDPdoaQq09nkDCSrclxEFK7kAmRuHhoalgsao4bZMFqQr3HQtN2NEQ==",
      "cpu": [
        "x64"
      ],
      "libc": [
        "glibc"
      ],
      "license": "MIT",
      "optional": true,
      "os": [
        "linux"
      ]
    },
    "node_modules/@bruits/satteri-linux-x64-musl": {
      "version": "0.11.7",
      "resolved": "https://registry.npmjs.org/@bruits/satteri-linux-x64-musl/-/satteri-linux-x64-musl-0.11.7.tgz",
      "integrity": "sha512-zqzSpQLA6V3J/TO2Vjuc1VRQPIQQdoSYmzKKFL+3GwGlbXiFQP2ZUDSLw9xlm0tTKXkCM9ANr4jMiDASZ+JGUw==",
      "cpu": [
        "x64"
      ],
      "libc": [
        "musl"
      ],
      "license": "MIT",
      "optional": true,
      "os": [
        "linux"
      ]
    },
    "node_modules/@bruits/satteri-wasm32-wasi": {
      "version": "0.11.7",
      "resolved": "https://registry.npmjs.org/@bruits/satteri-wasm32-wasi/-/satteri-wasm32-wasi-0.11.7.tgz",
      "integrity": "sha512-L46f6rtlaBR4fsTWGCTFcXtbtka2GyM3l9TsmE0FgTxjXGq+sndYg5X3hzlhWDkNvJpRtCHCmgTRJ5+cIi4o3A==",
      "cpu": [
        "wasm32"
      ],
      "license": "MIT",
      "optional": true,
      "dependencies": {
        "@emnapi/core": "1.11.1",
        "@emnapi/runtime": "1.11.1",
        "@napi-rs/wasm-runtime": "^1.2.7"
      },
      "engines": {
        "node": ">=14.0.0"
      }
    },
    "node_modules/@bruits/satteri-wasm32-wasi/node_modules/@emnapi/core": {
      "version": "1.11.1",
      "resolved": "https://registry.npmjs.org/@emnapi/core/-/core-1.11.1.tgz",
      "integrity": "sha512-RSvbQmHzdKzNsLYa/wHrbc3KN4sYLKAdPZxqiM2HATqv/SBk2/ENSHpvXGaLOMcsAyz0poEGqkmmKYG3OWiJEQ==",
      "license": "MIT",
      "optional": true,
      "dependencies": {
        "@emnapi/wasi-threads": "1.2.2",
        "tslib": "^2.4.0"
      }
    },
    "node_modules/@bruits/satteri-wasm32-wasi/node_modules/@emnapi/runtime": {
      "version": "1.11.1",
      "resolved": "https://registry.npmjs.org/@emnapi/runtime/-/runtime-1.11.1.tgz",
      "integrity": "sha512-vgj7R3y3Wgx24IQaGPA/R6YFXLHVMOZ0uVEyIQPaWs+rd1AzfEMXlAC22FYwO1XkKR6NPsq7mUandH8oIRdZFw==",
      "license": "MIT",
      "optional": true,
      "dependencies": {
        "tslib": "^2.4.0"
      }
    },
    "node_modules/@bruits/satteri-wasm32-wasi/node_modules/@emnapi/wasi-threads": {
      "version": "1.2.2",
      "resolved": "https://registry.npmjs.org/@emnapi/wasi-threads/-/wasi-threads-1.2.2.tgz",
      "integrity": "sha512-c95qOXkHdydNKhscBTebqEC1CVAZpyqOfVfBzQ1qgzyl3gfeldUjIggDbIZgDKsHLgnsM+igH7TJ/eAasaVuMA==",
      "license": "MIT",
      "optional": true,
      "dependencies": {
        "tslib": "^2.4.0"
      }
    },
    "node_modules/@bruits/satteri-win32-arm64-msvc": {
      "version": "0.11.7",
      "resolved": "https://registry.npmjs.org/@bruits/satteri-win32-arm64-msvc/-/satteri-win32-arm64-msvc-0.11.7.tgz",
      "integrity": "sha512-R2+o6EbJK4pqbd086H9BGUVYAyZ5F6FnShfoyRIu0Zu9DTE3H6EU/Z+ua7p9dmYf6JQQbE9DCwwavi4xiaGAhQ==",
      "cpu": [
        "arm64"
      ],
      "license": "MIT",
      "optional": true,
      "os": [
        "win32"
      ]
    },
    "node_modules/@bruits/satteri-win32-x64-msvc": {
      "version": "0.11.7",
      "resolved": "https://registry.npmjs.org/@bruits/satteri-win32-x64-msvc/-/satteri-win32-x64-msvc-0.11.7.tgz",
      "integrity": "sha512-OIyBFJ35uMu5CH5RWnIR3bKsZwScKZ7vXmhCohZ+qonT1SkxmHCEf4H8YRWThRL2EXdVDjkjhfOsaiA4O24Vvw==",
      "cpu": [
        "x64"
      ],
      "license": "MIT",
      "optional": true,
      "os": [
        "win32"
      ]
    },
    "node_modules/@capsizecss/unpack": {
      "version": "4.0.1",
      "resolved": "https://registry.npmjs.org/@capsizecss/unpack/-/unpack-4.0.1.tgz",
      "integrity": "sha512-CuNiSqg7+e1cO/GjffyMOm5Tt2jUF9CWHHnvQ/UkqvtkGfHdgwEC0wpmq7fkN3gxwpRnrAN0WzO3vREKmNolMQ==",
      "license": "MIT",
      "dependencies": {
        "fontkitten": "^1.0.3"
      },
      "engines": {
        "node": ">=18"
      }
    },
    "node_modules/@clack/core": {
      "version": "1.6.0",
      "resolved": "https://registry.npmjs.org/@clack/core/-/core-1.6.0.tgz",
      "integrity": "sha512-4GZynIB2IIe431odxesswvWTCP6orvqd6e2b07b3VFWBQRqUqIHc/EPIZwFoKS692QBp+ooPuXKaJV8g4kXuYA==",
      "license": "MIT",
      "dependencies": {
        "fast-string-width": "^3.0.2",
        "fast-wrap-ansi": "^0.2.0",
        "sisteransi": "^2.0.0"
      },
      "engines": {
        "node": ">= 20.12.0"
      }
    },
    "node_modules/@clack/prompts": {
      "version": "1.9.0",
      "resolved": "https://registry.npmjs.org/@clack/prompts/-/prompts-1.9.0.tgz",
      "integrity": "sha512-tEj8X2No2A1c9NDnZECxiiJ8TP3vmFlN9tLlLeSaMqVW4tUmVG2R4qpv/eP4zymWxnymYLkLcIYVV0VcWj3RCQ==",
      "license": "MIT",
      "dependencies": {
        "@clack/core": "1.6.0",
        "fast-string-width": "^3.0.2",
        "fast-wrap-ansi": "^0.2.0",
        "sisteransi": "^2.0.0"
      },
      "engines": {
        "node": ">= 20.12.0"
      }
    },
    "node_modules/@emnapi/core": {
      "version": "2.0.0-beta.3",
      "resolved": "https://registry.npmjs.org/@emnapi/core/-/core-2.0.0-beta.3.tgz",
      "integrity": "sha512-KA+gOBtbifRATmUa/Gpf5C2B2EJ0r4brHUT3XSgACeHREcuiObXH56xd+B3fFsEFbUT04VBEe6MuZiCtMp0tQg==",
      "license": "MIT",
      "optional": true,
      "dependencies": {
        "@emnapi/wasi-threads": "2.2.0",
        "tslib": "^2.4.0"
      }
    },
    "node_modules/@emnapi/runtime": {
      "version": "2.0.0-beta.3",
      "resolved": "https://registry.npmjs.org/@emnapi/runtime/-/runtime-2.0.0-beta.3.tgz",
      "integrity": "sha512-ayb/PyyLzpwRyFVxeC0uoEHu59QlB1iWGcGsOpXQcaB/Dc+uGfBmNmpCHp3HmTT0t8lSsMmg3j7+tdJW/TlHjQ==",
      "license": "MIT",
      "optional": true,
      "dependencies": {
        "tslib": "^2.4.0"
      }
    },
    "node_modules/@emnapi/wasi-threads": {
      "version": "2.2.0",
      "resolved": "https://registry.npmjs.org/@emnapi/wasi-threads/-/wasi-threads-2.2.0.tgz",
      "integrity": "sha512-JP7OYH38Q7+pyTAe14raZHLQIK7BDKbdwji+Xi3pcd/6QkJYQH3SX4wu6EplGrGJWRepoNzedfm0G3B9Z4e9Rw==",
      "license": "MIT",
      "optional": true,
      "dependencies": {
        "tslib": "^2.4.0"
      }
    },
    "node_modules/@img/colour": {
      "version": "1.1.0",
      "resolved": "https://registry.npmjs.org/@img/colour/-/colour-1.1.0.tgz",
      "integrity": "sha512-Td76q7j57o/tLVdgS746cYARfSyxk8iEfRxewL9h4OMzYhbW4TAcppl0mT4eyqXddh6L/jwoM75mo7ixa/pCeQ==",
      "license": "MIT",
      "optional": true,
      "engines": {
        "node": ">=18"
      }
    },
    "node_modules/@img/sharp-darwin-arm64": {
      "version": "0.35.6",
      "resolved": "https://registry.npmjs.org/@img/sharp-darwin-arm64/-/sharp-darwin-arm64-0.35.6.tgz",
      "integrity": "sha512-KYADSb7k/uEBsH4qROTt7d3Kyw/6EhJ7U3cfAnS3lNLahelMWpLkCNkkYQEcC0fvo2B5v4zbRS+iNvcARKS57A==",
      "cpu": [
        "arm64"
      ],
      "license": "Apache-2.0",
      "optional": true,
      "os": [
        "darwin"
      ],
      "engines": {
        "node": ">=20.9.0"
      },
      "funding": {
        "url": "https://opencollective.com/libvips"
      },
      "optionalDependencies": {
        "@img/sharp-libvips-darwin-arm64": "1.3.5"
      }
    },
    "node_modules/@img/sharp-darwin-x64": {
      "version": "0.35.6",
      "resolved": "https://registry.npmjs.org/@img/sharp-darwin-x64/-/sharp-darwin-x64-0.35.6.tgz",
      "integrity": "sha512-JmPryNzWaIMVgJp0wtGH9Cnzg2y9iZBCh0ZpydpjX81GrrJ6TV5fdZ2iqY/41dzXZNi7zUfNCrOEO/gyxb9WzA==",
      "cpu": [
        "x64"
      ],
      "license": "Apache-2.0",
      "optional": true,
      "os": [
        "darwin"
      ],
      "engines": {
        "node": ">=20.9.0"
      },
      "funding": {
        "url": "https://opencollective.com/libvips"
      },
      "optionalDependencies": {
        "@img/sharp-libvips-darwin-x64": "1.3.5"
      }
    },
    "node_modules/@img/sharp-freebsd-wasm32": {
      "version": "0.35.6",
      "resolved": "https://registry.npmjs.org/@img/sharp-freebsd-wasm32/-/sharp-freebsd-wasm32-0.35.6.tgz",
      "integrity": "sha512-LJKJXPzEEodPm/sxojGM3Hyw+ZRLEyiGWb7kbFSKp45Myu5z6Nz8AtXvPxRPYLqrovf57fVx2vMJjp8QpyK1kw==",
      "license": "Apache-2.0",
      "optional": true,
      "os": [
        "freebsd"
      ],
      "dependencies": {
        "@img/sharp-wasm32": "0.35.6"
      },
      "engines": {
        "node": ">=20.9.0"
      },
      "funding": {
        "url": "https://opencollective.com/libvips"
      }
    },
    "node_modules/@img/sharp-libvips-darwin-arm64": {
      "version": "1.3.5",
      "resolved": "https://registry.npmjs.org/@img/sharp-libvips-darwin-arm64/-/sharp-libvips-darwin-arm64-1.3.5.tgz",
      "integrity": "sha512-MJiGpG6czDeMzK6UdnrrCLYJEouGtLtsqiZZK8MOk0i+GPuKQ+lcpt7Hdi28h5Q0PLGpgTSm1AdWtAxSn6CD+A==",
      "cpu": [
        "arm64"
      ],
      "license": "LGPL-3.0-or-later",
      "optional": true,
      "os": [
        "darwin"
      ],
      "funding": {
        "url": "https://opencollective.com/libvips"
      }
    },
    "node_modules/@img/sharp-libvips-darwin-x64": {
      "version": "1.3.5",
      "resolved": "https://registry.npmjs.org/@img/sharp-libvips-darwin-x64/-/sharp-libvips-darwin-x64-1.3.5.tgz",
      "integrity": "sha512-jFJxbGYWkY2heVwjNBMGq0C3p/iXO185mnTXXHmMsSU++/gUJRKRaeyEkNXAMq4/G5S+0wgI9cgJi6uPI+N1xw==",
      "cpu": [
        "x64"
      ],
      "license": "LGPL-3.0-or-later",
      "optional": true,
      "os": [
        "darwin"
      ],
      "funding": {
        "url": "https://opencollective.com/libvips"
      }
    },
    "node_modules/@img/sharp-libvips-linux-arm": {
      "version": "1.3.5",
      "resolved": "https://registry.npmjs.org/@img/sharp-libvips-linux-arm/-/sharp-libvips-linux-arm-1.3.5.tgz",
      "integrity": "sha512-rxz62CIW3nu8nVQtjNzLsxU3I590vF3KyD5WIlGAxkFRAF8SRgCxuwJDxMUDFoRXDohHFuBO9l3KNOBY4FfPzQ==",
      "cpu": [
        "arm"
      ],
      "libc": [
        "glibc"
      ],
      "license": "LGPL-3.0-or-later",
      "optional": true,
      "os": [
        "linux"
      ],
      "funding": {
        "url": "https://opencollective.com/libvips"
      }
    },
    "node_modules/@img/sharp-libvips-linux-arm64": {
      "version": "1.3.5",
      "resolved": "https://registry.npmjs.org/@img/sharp-libvips-linux-arm64/-/sharp-libvips-linux-arm64-1.3.5.tgz",
      "integrity": "sha512-uobFASVW42cKPBb+Vzk/ISzq9POzJ2BurZFvZqamTctzBxcAHc8mOBg3m+kxywHoDaOFziZeTg6uCcMv3s3vkA==",
      "cpu": [
        "arm64"
      ],
      "libc": [
        "glibc"
      ],
      "license": "LGPL-3.0-or-later",
      "optional": true,
      "os": [
        "linux"
      ],
      "funding": {
        "url": "https://opencollective.com/libvips"
      }
    },
    "node_modules/@img/sharp-libvips-linux-ppc64": {
      "version": "1.3.5",
      "resolved": "https://registry.npmjs.org/@img/sharp-libvips-linux-ppc64/-/sharp-libvips-linux-ppc64-1.3.5.tgz",
      "integrity": "sha512-GGNQrxW1GlzSrAYU1s0e6Uf8w24xefGnqxdeC5nebMq/3vG5zhn1nejvUOEmCP97K2W8OnE3jkz+mJiYZonR9g==",
      "cpu": [
        "ppc64"
      ],
      "libc": [
        "glibc"
      ],
      "license": "LGPL-3.0-or-later",
      "optional": true,
      "os": [
        "linux"
      ],
      "funding": {
        "url": "https://opencollective.com/libvips"
      }
    },
    "node_modules/@img/sharp-libvips-linux-riscv64": {
      "version": "1.3.5",
      "resolved": "https://registry.npmjs.org/@img/sharp-libvips-linux-riscv64/-/sharp-libvips-linux-riscv64-1.3.5.tgz",
      "integrity": "sha512-GPkVkpYZ0SUIntq4rVW5rdw9MDYCMHnRk4rk7jUb9kyBHaK4hZIyzaco5c4scbcOrihrx00ju2moYIVwaQb76g==",
      "cpu": [
        "riscv64"
      ],
      "libc": [
        "glibc"
      ],
      "license": "LGPL-3.0-or-later",
      "optional": true,
      "os": [
        "linux"
      ],
      "funding": {
        "url": "https://opencollective.com/libvips"
      }
    },
    "node_modules/@img/sharp-libvips-linux-s390x": {
      "version": "1.3.5",
      "resolved": "https://registry.npmjs.org/@img/sharp-libvips-linux-s390x/-/sharp-libvips-linux-s390x-1.3.5.tgz",
      "integrity": "sha512-euEyiYAiYzQsQaMiD2ozdHIhv6z7zpQAQ/+DF4U+rK+WX5O/HOtoUG4gzE9RDG3SnH14fjmb0doIETOmSXIXnQ==",
      "cpu": [
        "s390x"
      ],
      "libc": [
        "glibc"
      ],
      "license": "LGPL-3.0-or-later",
      "optional": true,
      "os": [
        "linux"
      ],
      "funding": {
        "url": "https://opencollective.com/libvips"
      }
    },
    "node_modules/@img/sharp-libvips-linux-x64": {
      "version": "1.3.5",
      "resolved": "https://registry.npmjs.org/@img/sharp-libvips-linux-x64/-/sharp-libvips-linux-x64-1.3.5.tgz",
      "integrity": "sha512-3VGDsRGFGVidz6AIeLWYxNlo6yZizVkEr0O3dgex6rsNHtCm6jgIj6bseSfOamn8Nq/Hcw6JZ9TxTT5ASjy+Sg==",
      "cpu": [
        "x64"
      ],
      "libc": [
        "glibc"
      ],
      "license": "LGPL-3.0-or-later",
      "optional": true,
      "os": [
        "linux"
      ],
      "funding": {
        "url": "https://opencollective.com/libvips"
      }
    },
    "node_modules/@img/sharp-libvips-linuxmusl-arm64": {
      "version": "1.3.5",
      "resolved": "https://registry.npmjs.org/@img/sharp-libvips-linuxmusl-arm64/-/sharp-libvips-linuxmusl-arm64-1.3.5.tgz",
      "integrity": "sha512-9HL8D3phclHet2O7tYDc2iCvXWwK53K2Aq8vAhyRP0sGlaaPkNrjPSIHB0Zv70OV/k2XEOfM/R/TOQZf5YqTuA==",
      "cpu": [
        "arm64"
      ],
      "libc": [
        "musl"
      ],
      "license": "LGPL-3.0-or-later",
      "optional": true,
      "os": [
        "linux"
      ],
      "funding": {
        "url": "https://opencollective.com/libvips"
      }
    },
    "node_modules/@img/sharp-libvips-linuxmusl-x64": {
      "version": "1.3.5",
      "resolved": "https://registry.npmjs.org/@img/sharp-libvips-linuxmusl-x64/-/sharp-libvips-linuxmusl-x64-1.3.5.tgz",
      "integrity": "sha512-jqKulDPZucLJvnGhItA8h48eIiV8NbN5pPhYfv2KOYAA7JhuKSLIyrkhXcSoOpeTGpp6M9ALEPWR3WSD1lWTFg==",
      "cpu": [
        "x64"
      ],
      "libc": [
        "musl"
      ],
      "license": "LGPL-3.0-or-later",
      "optional": true,
      "os": [
        "linux"
      ],
      "funding": {
        "url": "https://opencollective.com/libvips"
      }
    },
    "node_modules/@img/sharp-linux-arm": {
      "version": "0.35.6",
      "resolved": "https://registry.npmjs.org/@img/sharp-linux-arm/-/sharp-linux-arm-0.35.6.tgz",
      "integrity": "sha512-Bt+upJ9wz8U77LRFAX+Js8m4YV77rSJzQaproiujWp+iuGixrb5K7fiB45r4z6Ggr2bNKtwOTAAYz/QwfLtGjw==",
      "cpu": [
        "arm"
      ],
      "libc": [
        "glibc"
      ],
      "license": "Apache-2.0",
      "optional": true,
      "os": [
        "linux"
      ],
      "engines": {
        "node": ">=20.9.0"
      },
      "funding": {
        "url": "https://opencollective.com/libvips"
      },
      "optionalDependencies": {
        "@img/sharp-libvips-linux-arm": "1.3.5"
      }
    },
    "node_modules/@img/sharp-linux-arm64": {
      "version": "0.35.6",
      "resolved": "https://registry.npmjs.org/@img/sharp-linux-arm64/-/sharp-linux-arm64-0.35.6.tgz",
      "integrity": "sha512-XcdFuf3VFqBnbe6GzK2HJVrm4qxZFjvVt7MUO3+kIY2vVVt92/6RgnFlyYPr2jIMMYh2L0u3y6Cu51W+vlDeXg==",
      "cpu": [
        "arm64"
      ],
      "libc": [
        "glibc"
      ],
      "license": "Apache-2.0",
      "optional": true,
      "os": [
        "linux"
      ],
      "engines": {
        "node": ">=20.9.0"
      },
      "funding": {
        "url": "https://opencollective.com/libvips"
      },
      "optionalDependencies": {
        "@img/sharp-libvips-linux-arm64": "1.3.5"
      }
    },
    "node_modules/@img/sharp-linux-ppc64": {
      "version": "0.35.6",
      "resolved": "https://registry.npmjs.org/@img/sharp-linux-ppc64/-/sharp-linux-ppc64-0.35.6.tgz",
      "integrity": "sha512-kjOL3DyNNtMZp/yMMNjak5F0LrAB0tdkI23mq5vLBqKBbT/z4+Xm3BIt588j/1OIuj2/zT37B6HuuL65KLDUJQ==",
      "cpu": [
        "ppc64"
      ],
      "libc": [
        "glibc"
      ],
      "license": "Apache-2.0",
      "optional": true,
      "os": [
        "linux"
      ],
      "engines": {
        "node": ">=20.9.0"
      },
      "funding": {
        "url": "https://opencollective.com/libvips"
      },
      "optionalDependencies": {
        "@img/sharp-libvips-linux-ppc64": "1.3.5"
      }
    },
    "node_modules/@img/sharp-linux-riscv64": {
      "version": "0.35.6",
      "resolved": "https://registry.npmjs.org/@img/sharp-linux-riscv64/-/sharp-linux-riscv64-0.35.6.tgz",
      "integrity": "sha512-Py3xmzx9Kdfon125Y8mhUxty+8HT002EZvXpO/5ChlBUssL7/wTsdioqe90ssgcKUacBIY6XPWDCNy3ga3vO7g==",
      "cpu": [
        "riscv64"
      ],
      "libc": [
        "glibc"
      ],
      "license": "Apache-2.0",
      "optional": true,
      "os": [
        "linux"
      ],
      "engines": {
        "node": ">=20.9.0"
      },
      "funding": {
        "url": "https://opencollective.com/libvips"
      },
      "optionalDependencies": {
        "@img/sharp-libvips-linux-riscv64": "1.3.5"
      }
    },
    "node_modules/@img/sharp-linux-s390x": {
      "version": "0.35.6",
      "resolved": "https://registry.npmjs.org/@img/sharp-linux-s390x/-/sharp-linux-s390x-0.35.6.tgz",
      "integrity": "sha512-zaUowlVkx7BNhLh4FwTiR3rPK24BzgdS31V2FBdYZPVPqCjevlWj+UyoEvAjUEsaVAIBBWvJ3ykExLgMAIz/rQ==",
      "cpu": [
        "s390x"
      ],
      "libc": [
        "glibc"
      ],
      "license": "Apache-2.0",
      "optional": true,
      "os": [
        "linux"
      ],
      "engines": {
        "node": ">=20.9.0"
      },
      "funding": {
        "url": "https://opencollective.com/libvips"
      },
      "optionalDependencies": {
        "@img/sharp-libvips-linux-s390x": "1.3.5"
      }
    },
    "node_modules/@img/sharp-linux-x64": {
      "version": "0.35.6",
      "resolved": "https://registry.npmjs.org/@img/sharp-linux-x64/-/sharp-linux-x64-0.35.6.tgz",
      "integrity": "sha512-z3/TzV7HWy04uyYKJwZPoUIbiKeFhDZCfDbnSs8QidcXNT+EIWm5TqveYCRqcpN3prdZsG4rp58ImdPZXmeKQQ==",
      "cpu": [
        "x64"
      ],
      "libc": [
        "glibc"
      ],
      "license": "Apache-2.0",
      "optional": true,
      "os": [
        "linux"
      ],
      "engines": {
        "node": ">=20.9.0"
      },
      "funding": {
        "url": "https://opencollective.com/libvips"
      },
      "optionalDependencies": {
        "@img/sharp-libvips-linux-x64": "1.3.5"
      }
    },
    "node_modules/@img/sharp-linuxmusl-arm64": {
      "version": "0.35.6",
      "resolved": "https://registry.npmjs.org/@img/sharp-linuxmusl-arm64/-/sharp-linuxmusl-arm64-0.35.6.tgz",
      "integrity": "sha512-1Zm1Fls7MArY5PYUDb9NXjm12oKCmhMoT0gd2u+gIzzXURtEe00Z7iBOYmgHmeSOk2vnQt1mQ73wvnRoWLT5Ag==",
      "cpu": [
        "arm64"
      ],
      "libc": [
        "musl"
      ],
      "license": "Apache-2.0",
      "optional": true,
      "os": [
        "linux"
      ],
      "engines": {
        "node": ">=20.9.0"
      },
      "funding": {
        "url": "https://opencollective.com/libvips"
      },
      "optionalDependencies": {
        "@img/sharp-libvips-linuxmusl-arm64": "1.3.5"
      }
    },
    "node_modules/@img/sharp-linuxmusl-x64": {
      "version": "0.35.6",
      "resolved": "https://registry.npmjs.org/@img/sharp-linuxmusl-x64/-/sharp-linuxmusl-x64-0.35.6.tgz",
      "integrity": "sha512-PW4giS1EckJ9xRssMaqByoapbipIlHqeisneFxzyMfe6DzWm7l0n7P/6pYXisNKVG0YCLpGi2O7SHlap0qn7Fg==",
      "cpu": [
        "x64"
      ],
      "libc": [
        "musl"
      ],
      "license": "Apache-2.0",
      "optional": true,
      "os": [
        "linux"
      ],
      "engines": {
        "node": ">=20.9.0"
      },
      "funding": {
        "url": "https://opencollective.com/libvips"
      },
      "optionalDependencies": {
        "@img/sharp-libvips-linuxmusl-x64": "1.3.5"
      }
    },
    "node_modules/@img/sharp-wasm32": {
      "version": "0.35.6",
      "resolved": "https://registry.npmjs.org/@img/sharp-wasm32/-/sharp-wasm32-0.35.6.tgz",
      "integrity": "sha512-rHnklXQRJbyqcbSXK6mKSep9M9XM70xtiYQfwmlgzlWDgXutzvDXRL8Si2lYleuypW1VENqZoupsiKJEaS0kjg==",
      "license": "Apache-2.0 AND LGPL-3.0-or-later AND MIT",
      "optional": true,
      "dependencies": {
        "@emnapi/runtime": "^1.11.3"
      },
      "engines": {
        "node": ">=20.9.0"
      },
      "funding": {
        "url": "https://opencollective.com/libvips"
      }
    },
    "node_modules/@img/sharp-wasm32/node_modules/@emnapi/runtime": {
      "version": "1.11.3",
      "resolved": "https://registry.npmjs.org/@emnapi/runtime/-/runtime-1.11.3.tgz",
      "integrity": "sha512-Xz4Tpyki7XyrpbUK1jR1AhdAdaXyhhY4lZ3neLodmhpuWfy2PAQN5B46sAiU4liOXGLkHypn/qU+jvfWSCYYLA==",
      "license": "MIT",
      "optional": true,
      "dependencies": {
        "tslib": "^2.4.0"
      }
    },
    "node_modules/@img/sharp-webcontainers-wasm32": {
      "version": "0.35.6",
      "resolved": "https://registry.npmjs.org/@img/sharp-webcontainers-wasm32/-/sharp-webcontainers-wasm32-0.35.6.tgz",
      "integrity": "sha512-N7Bw58M1wpNGLdW7i0PQ79Mrp9btFePJEee68kD1ucxBcMbEwbQHGrzClqDZ1S7eNDK5LuSqs661VwW9LilAlA==",
      "cpu": [
        "wasm32"
      ],
      "license": "Apache-2.0",
      "optional": true,
      "dependencies": {
        "@img/sharp-wasm32": "0.35.6"
      },
      "engines": {
        "node": ">=20.9.0"
      },
      "funding": {
        "url": "https://opencollective.com/libvips"
      }
    },
    "node_modules/@img/sharp-win32-arm64": {
      "version": "0.35.6",
      "resolved": "https://registry.npmjs.org/@img/sharp-win32-arm64/-/sharp-win32-arm64-0.35.6.tgz",
      "integrity": "sha512-KpzGhqW+gri4DQI2qWNSWFluXyX6Ads+9I+zAvfTzBJGPV77M8fx7pNSrt/U9LiYpgQwLFxINl0QpKckYD5h3A==",
      "cpu": [
        "arm64"
      ],
      "license": "Apache-2.0 AND LGPL-3.0-or-later",
      "optional": true,
      "os": [
        "win32"
      ],
      "engines": {
        "node": ">=20.9.0"
      },
      "funding": {
        "url": "https://opencollective.com/libvips"
      }
    },
    "node_modules/@img/sharp-win32-ia32": {
      "version": "0.35.6",
      "resolved": "https://registry.npmjs.org/@img/sharp-win32-ia32/-/sharp-win32-ia32-0.35.6.tgz",
      "integrity": "sha512-c/6yly6sQDY0C4f95WJ798K6pkzVETMrxCoWeaZAS7G/GKdQAgJXZZ410KhTle0xsmVYn1APJgiuSERRIgX4FQ==",
      "cpu": [
        "ia32"
      ],
      "license": "Apache-2.0 AND LGPL-3.0-or-later",
      "optional": true,
      "os": [
        "win32"
      ],
      "engines": {
        "node": "^20.9.0"
      },
      "funding": {
        "url": "https://opencollective.com/libvips"
      }
    },
    "node_modules/@img/sharp-win32-x64": {
      "version": "0.35.6",
      "resolved": "https://registry.npmjs.org/@img/sharp-win32-x64/-/sharp-win32-x64-0.35.6.tgz",
      "integrity": "sha512-EUgDbmorr4LYwGXHxhioVad3HkCu3kFVuuDzIQqEKrk6XwOCxXEIgqQchMdZpzfb1rnWLa/jDlC2ZLU5hz6zNQ==",
      "cpu": [
        "x64"
      ],
      "license": "Apache-2.0 AND LGPL-3.0-or-later",
      "optional": true,
      "os": [
        "win32"
      ],
      "engines": {
        "node": ">=20.9.0"
      },
      "funding": {
        "url": "https://opencollective.com/libvips"
      }
    },
    "node_modules/@jridgewell/sourcemap-codec": {
      "version": "1.6.0",
      "resolved": "https://registry.npmjs.org/@jridgewell/sourcemap-codec/-/sourcemap-codec-1.6.0.tgz",
      "integrity": "sha512-T7jf+5zgsZHwNJ4lvQ7/aezbyk0nNX+zJVWpmHA7VYsEx7a7qr5Rg5IbtJFqkgze5Y2sruq1RUY8Q837Od7iFw==",
      "license": "MIT"
    },
    "node_modules/@napi-rs/wasm-runtime": {
      "version": "1.3.0",
      "resolved": "https://registry.npmjs.org/@napi-rs/wasm-runtime/-/wasm-runtime-1.3.0.tgz",
      "integrity": "sha512-S3gO1nTb64lybyfaHQ4MCRqCvNK34ikSCjkd56vZfSYbOpAHJ+C8Word1j98tZ2J0U8Ao8tG/d4uhSusnNbjNA==",
      "license": "MIT",
      "optional": true,
      "dependencies": {
        "@tybys/wasm-util": "^0.10.3"
      },
      "engines": {
        "node": "^20.19.0 || ^22.13.0 || >=23.5.0"
      },
      "funding": {
        "type": "github",
        "url": "https://github.com/sponsors/Brooooooklyn"
      },
      "peerDependencies": {
        "@emnapi/core": "^1.7.1 || 2.0.0-beta.2 || 2.0.0-beta.3 || 2.0.0-beta.4 || 2.0.0-beta.5 || 2.0.0-beta.6",
        "@emnapi/runtime": "^1.7.1 || 2.0.0-beta.2 || 2.0.0-beta.3 || 2.0.0-beta.4 || 2.0.0-beta.5 || 2.0.0-beta.6"
      }
    },
    "node_modules/@oslojs/encoding": {
      "version": "1.1.0",
      "resolved": "https://registry.npmjs.org/@oslojs/encoding/-/encoding-1.1.0.tgz",
      "integrity": "sha512-70wQhgYmndg4GCPxPPxPGevRKqTIJ2Nh4OkiMWmDAVYsTQ+Ta7Sq+rPevXyXGdzr30/qZBnyOalCszoMxlyldQ==",
      "license": "MIT"
    },
    "node_modules/@oxc-project/types": {
      "version": "0.163.0",
      "resolved": "https://registry.npmjs.org/@oxc-project/types/-/types-0.163.0.tgz",
      "integrity": "sha512-qhrnX/CaAe5hmDfzReWpZifJ7hJ7hfR4ChsDF355GjyoQAJjB2wXy5aFvJqpNCu1sEevUO45REl7JgtF1X+y8w==",
      "license": "MIT",
      "funding": {
        "url": "https://github.com/sponsors/oxc-project"
      }
    },
    "node_modules/@rolldown/binding-android-arm-eabi": {
      "version": "1.5.1",
      "resolved": "https://registry.npmjs.org/@rolldown/binding-android-arm-eabi/-/binding-android-arm-eabi-1.5.1.tgz",
      "integrity": "sha512-ZGJ1GJMeVhFHiNbnHbct7YzanG2lBXfP1hiKVck278QOe2jQhPttXQ+euA1UbwrR9QgL057bMzJZVICpFnbXAQ==",
      "cpu": [
        "arm"
      ],
      "license": "MIT",
      "optional": true,
      "os": [
        "android"
      ],
      "engines": {
        "node": "^20.19.0 || >=22.12.0"
      }
    },
    "node_modules/@rolldown/binding-android-arm64": {
      "version": "1.5.1",
      "resolved": "https://registry.npmjs.org/@rolldown/binding-android-arm64/-/binding-android-arm64-1.5.1.tgz",
      "integrity": "sha512-ZGDeOW5VTJjqNGBccaRLQ2xCU8FmeZ/7uKLGt8ud2CrhCtOf77ejZvVqifZPfKDtVd3DLC+zRYuRj3VDpFcGbw==",
      "cpu": [
        "arm64"
      ],
      "license": "MIT",
      "optional": true,
      "os": [
        "android"
      ],
      "engines": {
        "node": "^20.19.0 || >=22.12.0"
      }
    },
    "node_modules/@rolldown/binding-darwin-arm64": {
      "version": "1.5.1",
      "resolved": "https://registry.npmjs.org/@rolldown/binding-darwin-arm64/-/binding-darwin-arm64-1.5.1.tgz",
      "integrity": "sha512-rLXMSLD/YiQp+rvjB8lQZXILCLvt1fXTUkHF72tkCo0YaKA4zHD/L3KltDIWybiiFCixlfFeZxcC/wNnTNRzuA==",
      "cpu": [
        "arm64"
      ],
      "license": "MIT",
      "optional": true,
      "os": [
        "darwin"
      ],
      "engines": {
        "node": "^20.19.0 || >=22.12.0"
      }
    },
    "node_modules/@rolldown/binding-darwin-x64": {
      "version": "1.5.1",
      "resolved": "https://registry.npmjs.org/@rolldown/binding-darwin-x64/-/binding-darwin-x64-1.5.1.tgz",
      "integrity": "sha512-0jj1HVC0M+ofl/6/URm/LtD3YvOhyUsVjBtVvJyaNE4OAY8xLTz7M0+25YxHTPV/ryiAyEvGOSv1HTnUNd2DXQ==",
      "cpu": [
        "x64"
      ],
      "license": "MIT",
      "optional": true,
      "os": [
        "darwin"
      ],
      "engines": {
        "node": "^20.19.0 || >=22.12.0"
      }
    },
    "node_modules/@rolldown/binding-freebsd-x64": {
      "version": "1.5.1",
      "resolved": "https://registry.npmjs.org/@rolldown/binding-freebsd-x64/-/binding-freebsd-x64-1.5.1.tgz",
      "integrity": "sha512-pkyga8EVQe6g6JlPm8Qsx1UQSPKKV56b3FsZi7Gwm6ojrZYgsuxiqLsFlFmTT3yy3IqIJKgG+NHfUwocCtODxg==",
      "cpu": [
        "x64"
      ],
      "license": "MIT",
      "optional": true,
      "os": [
        "freebsd"
      ],
      "engines": {
        "node": "^20.19.0 || >=22.12.0"
      }
    },
    "node_modules/@rolldown/binding-linux-arm-gnueabihf": {
      "version": "1.5.1",
      "resolved": "https://registry.npmjs.org/@rolldown/binding-linux-arm-gnueabihf/-/binding-linux-arm-gnueabihf-1.5.1.tgz",
      "integrity": "sha512-rZmS50ekyXBRBIiVCIV1PJT/JBnaON/5wTHJprgz1vXGo8c+MsFviaR0BV9oveelE+uc1pg3cW/nPBrTAk7lgQ==",
      "cpu": [
        "arm"
      ],
      "license": "MIT",
      "optional": true,
      "os": [
        "linux"
      ],
      "engines": {
        "node": "^20.19.0 || >=22.12.0"
      }
    },
    "node_modules/@rolldown/binding-linux-arm64-gnu": {
      "version": "1.5.1",
      "resolved": "https://registry.npmjs.org/@rolldown/binding-linux-arm64-gnu/-/binding-linux-arm64-gnu-1.5.1.tgz",
      "integrity": "sha512-vvm+sVfYdnlvOS4dnwQcbb073UofKXT/zKkexXfOpo1JvYfLjQZypfQoKNLCmuft1+T4uvcNvmJKVAPox2gXbQ==",
      "cpu": [
        "arm64"
      ],
      "libc": [
        "glibc"
      ],
      "license": "MIT",
      "optional": true,
      "os": [
        "linux"
      ],
      "engines": {
        "node": "^20.19.0 || >=22.12.0"
      }
    },
    "node_modules/@rolldown/binding-linux-arm64-musl": {
      "version": "1.5.1",
      "resolved": "https://registry.npmjs.org/@rolldown/binding-linux-arm64-musl/-/binding-linux-arm64-musl-1.5.1.tgz",
      "integrity": "sha512-JSgb8j4QgWrgy7jAahyXi9rzDO7NBWVcUsuQXm+D7EDMii26mmUzPgHdEHkHuSioRPMr294zYw6lE7biBM70wQ==",
      "cpu": [
        "arm64"
      ],
      "libc": [
        "musl"
      ],
      "license": "MIT",
      "optional": true,
      "os": [
        "linux"
      ],
      "engines": {
        "node": "^20.19.0 || >=22.12.0"
      }
    },
    "node_modules/@rolldown/binding-linux-ppc64-gnu": {
      "version": "1.5.1",
      "resolved": "https://registry.npmjs.org/@rolldown/binding-linux-ppc64-gnu/-/binding-linux-ppc64-gnu-1.5.1.tgz",
      "integrity": "sha512-czYIoOm19bvWk25s7SANOyC7qVQsOXY53jB9qS2T78cR01JtuK4L0XITSatoc+/35HnigrKFIA/aIhzhm/TvTA==",
      "cpu": [
        "ppc64"
      ],
      "libc": [
        "glibc"
      ],
      "license": "MIT",
      "optional": true,
      "os": [
        "linux"
      ],
      "engines": {
        "node": "^20.19.0 || >=22.12.0"
      }
    },
    "node_modules/@rolldown/binding-linux-s390x-gnu": {
      "version": "1.5.1",
      "resolved": "https://registry.npmjs.org/@rolldown/binding-linux-s390x-gnu/-/binding-linux-s390x-gnu-1.5.1.tgz",
      "integrity": "sha512-RIlcvgIY44YYm+BpfnMjA8q99+5mXB+ZCmD51hQgva4Hvly1sGxsMEvfYdW+dVlxlvw2xkW7u2LrxSK1MP/ofA==",
      "cpu": [
        "s390x"
      ],
      "libc": [
        "glibc"
      ],
      "license": "MIT",
      "optional": true,
      "os": [
        "linux"
      ],
      "engines": {
        "node": "^20.19.0 || >=22.12.0"
      }
    },
    "node_modules/@rolldown/binding-linux-x64-gnu": {
      "version": "1.5.1",
      "resolved": "https://registry.npmjs.org/@rolldown/binding-linux-x64-gnu/-/binding-linux-x64-gnu-1.5.1.tgz",
      "integrity": "sha512-yzBS3zezW2JNz2r7yaMNafe5A6bJ+Tno/ZaKPsNDF6Kocor7Km+Hom+OBOw00FwtwfFT7d0uIlT+7S8yT+D45Q==",
      "cpu": [
        "x64"
      ],
      "libc": [
        "glibc"
      ],
      "license": "MIT",
      "optional": true,
      "os": [
        "linux"
      ],
      "engines": {
        "node": "^20.19.0 || >=22.12.0"
      }
    },
    "node_modules/@rolldown/binding-linux-x64-musl": {
      "version": "1.5.1",
      "resolved": "https://registry.npmjs.org/@rolldown/binding-linux-x64-musl/-/binding-linux-x64-musl-1.5.1.tgz",
      "integrity": "sha512-kdjVQjMca17YQINBABfgA8VTjD+T99DEtIqvRfb7RSOuzNu1L0X7SqPJ05uAVkMX9U3TddfWB4dGiBhNwZo1jg==",
      "cpu": [
        "x64"
      ],
      "libc": [
        "musl"
      ],
      "license": "MIT",
      "optional": true,
      "os": [
        "linux"
      ],
      "engines": {
        "node": "^20.19.0 || >=22.12.0"
      }
    },
    "node_modules/@rolldown/binding-openharmony-arm64": {
      "version": "1.5.1",
      "resolved": "https://registry.npmjs.org/@rolldown/binding-openharmony-arm64/-/binding-openharmony-arm64-1.5.1.tgz",
      "integrity": "sha512-MuRe65OibGqW1SaXKIZHnnVqMYlbXeSWZyHs5eKjCDVtY/iQGNsK8Tuz2DphcZI9XXBKccpEPQXw2tFwoPmgHQ==",
      "cpu": [
        "arm64"
      ],
      "license": "MIT",
      "optional": true,
      "os": [
        "openharmony"
      ],
      "engines": {
        "node": "^20.19.0 || >=22.12.0"
      }
    },
    "node_modules/@rolldown/binding-wasm32-wasi": {
      "version": "1.5.1",
      "resolved": "https://registry.npmjs.org/@rolldown/binding-wasm32-wasi/-/binding-wasm32-wasi-1.5.1.tgz",
      "integrity": "sha512-Uo9BtMJVVStHrMSkvo2Q2vzPt5lfpUyQe1QYP9qBQhJP2uYmJNrCY+uZjoc79qSJS3b7zDZKgXAWjS0nbqrQqg==",
      "cpu": [
        "wasm32"
      ],
      "license": "MIT",
      "optional": true,
      "dependencies": {
        "@oxc-project/types": "0.163.0"
      },
      "engines": {
        "node": "^20.19.0 || ^22.13.0 || >=23.5.0"
      }
    },
    "node_modules/@rolldown/binding-win32-arm64-msvc": {
      "version": "1.5.1",
      "resolved": "https://registry.npmjs.org/@rolldown/binding-win32-arm64-msvc/-/binding-win32-arm64-msvc-1.5.1.tgz",
      "integrity": "sha512-69FF2FOqQQRH/HOyqBmhYrjc9bm4nJC78xT4dd+CBtulJR7Srzo1wDAzonfR3aPR9F1BMINQPI4ktAZ9genu7A==",
      "cpu": [
        "arm64"
      ],
      "license": "MIT",
      "optional": true,
      "os": [
        "win32"
      ],
      "engines": {
        "node": "^20.19.0 || >=22.12.0"
      }
    },
    "node_modules/@rolldown/binding-win32-x64-msvc": {
      "version": "1.5.1",
      "resolved": "https://registry.npmjs.org/@rolldown/binding-win32-x64-msvc/-/binding-win32-x64-msvc-1.5.1.tgz",
      "integrity": "sha512-I2xXFSIQL7tWyHfSSlDvzPH/wi9dF4vUNtMjKwQHQxCenDcRKeOjPNquunqPk6hbHDMkMp5nsz3laQ6WXU0Kig==",
      "cpu": [
        "x64"
      ],
      "license": "MIT",
      "optional": true,
      "os": [
        "win32"
      ],
      "engines": {
        "node": "^20.19.0 || >=22.12.0"
      }
    },
    "node_modules/@rolldown/pluginutils": {
      "version": "1.1.2",
      "resolved": "https://registry.npmjs.org/@rolldown/pluginutils/-/pluginutils-1.1.2.tgz",
      "integrity": "sha512-9r1cDtD0TxNBF9lVoW3Xj29xy+K+6581w4SN++wpqCDp+PG7i6hL1iU6H3pxy0ULkApALahn4s8uvN/AsKAIWA==",
      "license": "MIT"
    },
    "node_modules/@shikijs/core": {
      "version": "4.6.1",
      "resolved": "https://registry.npmjs.org/@shikijs/core/-/core-4.6.1.tgz",
      "integrity": "sha512-uYEPnOiM5pR40dS6J1GpG3iL36M3VW884FTArGwI9rDqo9rYcEVyHhNHxiXVh/z0K3kcUC/m3cBVlQtzGCO/Ig==",
      "license": "MIT",
      "dependencies": {
        "@shikijs/primitive": "4.6.1",
        "@shikijs/types": "4.6.1",
        "@shikijs/vscode-textmate": "^10.1.0",
        "@types/hast": "^3.0.5",
        "hast-util-to-html": "^9.0.6"
      },
      "engines": {
        "node": ">=20"
      }
    },
    "node_modules/@shikijs/engine-javascript": {
      "version": "4.6.1",
      "resolved": "https://registry.npmjs.org/@shikijs/engine-javascript/-/engine-javascript-4.6.1.tgz",
      "integrity": "sha512-d7Vncc6tOchNie/VwtPpGZwQkG3JObZssJW0Hx9/0aPYYxmYCHznV5nwr8UkYOIDqBcPgAluLQyVlvPnJCSpaQ==",
      "license": "MIT",
      "dependencies": {
        "@shikijs/types": "4.6.1",
        "@shikijs/vscode-textmate": "^10.1.0",
        "oniguruma-to-es": "^4.3.6"
      },
      "engines": {
        "node": ">=20"
      }
    },
    "node_modules/@shikijs/engine-oniguruma": {
      "version": "4.6.1",
      "resolved": "https://registry.npmjs.org/@shikijs/engine-oniguruma/-/engine-oniguruma-4.6.1.tgz",
      "integrity": "sha512-wunjYWBE9BPCWoGzS/kKFBJ9u0sX1a9nnxngZVXqvkF4/VwYwNmeBGxGKh329jNW6Y1U1B5mNyySedWVMPIPbA==",
      "license": "MIT",
      "dependencies": {
        "@shikijs/types": "4.6.1",
        "@shikijs/vscode-textmate": "^10.1.0"
      },
      "engines": {
        "node": ">=20"
      }
    },
    "node_modules/@shikijs/langs": {
      "version": "4.6.1",
      "resolved": "https://registry.npmjs.org/@shikijs/langs/-/langs-4.6.1.tgz",
      "integrity": "sha512-i03/MF+GCF4BlafJuojpJEcq6oDXNSRJ3BECJbts/C+s/EZG7m/T76RVxzOZloiKgxLyEt4pmfOvXgl2fJno7Q==",
      "license": "MIT",
      "dependencies": {
        "@shikijs/types": "4.6.1"
      },
      "engines": {
        "node": ">=20"
      }
    },
    "node_modules/@shikijs/primitive": {
      "version": "4.6.1",
      "resolved": "https://registry.npmjs.org/@shikijs/primitive/-/primitive-4.6.1.tgz",
      "integrity": "sha512-iOKuil68JfiDNmdbPojpOCv0tuznlJVy2vQJv5RBrREw7mpQIedcvzMLjk+kWoHzIor80Xqq2BEv30QFnhc4fQ==",
      "license": "MIT",
      "dependencies": {
        "@shikijs/types": "4.6.1",
        "@shikijs/vscode-textmate": "^10.1.0",
        "@types/hast": "^3.0.5"
      },
      "engines": {
        "node": ">=20"
      }
    },
    "node_modules/@shikijs/themes": {
      "version": "4.6.1",
      "resolved": "https://registry.npmjs.org/@shikijs/themes/-/themes-4.6.1.tgz",
      "integrity": "sha512-o2HwYlLvvxmVug8UGrCTrMhgRhNSya393fgH5gZR2KKthhAUCmTHmUdME/qIGtSKlmWCtyoi8CCTjtpFEdTJJA==",
      "license": "MIT",
      "dependencies": {
        "@shikijs/types": "4.6.1"
      },
      "engines": {
        "node": ">=20"
      }
    },
    "node_modules/@shikijs/types": {
      "version": "4.6.1",
      "resolved": "https://registry.npmjs.org/@shikijs/types/-/types-4.6.1.tgz",
      "integrity": "sha512-0YTw9HSOBrPd+z8JzPr/z5HUWd8MqDDnud3zPtovcjtn+qxdEr03eWNRIN63PFDPZHfWeDEsi1J8r15LuENaPA==",
      "license": "MIT",
      "dependencies": {
        "@shikijs/vscode-textmate": "^10.1.0",
        "@types/hast": "^3.0.5"
      },
      "engines": {
        "node": ">=20"
      }
    },
    "node_modules/@shikijs/vscode-textmate": {
      "version": "10.1.0",
      "resolved": "https://registry.npmjs.org/@shikijs/vscode-textmate/-/vscode-textmate-10.1.0.tgz",
      "integrity": "sha512-cVBuhDQjBZaNMTwBquYfPydrUP+E3hE6oYGasx8h6ZrODIM7/r+gxLDXdd66oszbrggZHEntdE6j+5gYIVyMWQ==",
      "license": "MIT"
    },
    "node_modules/@tybys/wasm-util": {
      "version": "0.10.5",
      "resolved": "https://registry.npmjs.org/@tybys/wasm-util/-/wasm-util-0.10.5.tgz",
      "integrity": "sha512-dOGOPxlaNV+G046mZzN+9C0dAcQZeSKcXiVaM0TYy/LM4ttTmgSBDxYfovcYI8Em3+eAbiAYpvWLOv8+ZVRJKA==",
      "license": "MIT",
      "optional": true,
      "dependencies": {
        "tslib": "^2.4.0"
      }
    },
    "node_modules/@types/estree": {
      "version": "1.0.11",
      "resolved": "https://registry.npmjs.org/@types/estree/-/estree-1.0.11.tgz",
      "integrity": "sha512-YBdNe5JcjYR0sPhJW1QIeRCmI11YhYvaRuGCs9+WCeTTb+Yhb2BE2XMe5/wAqF10FK5g3+q1PDhQABfT7aX0gg==",
      "license": "MIT"
    },
    "node_modules/@types/estree-jsx": {
      "version": "1.0.5",
      "resolved": "https://registry.npmjs.org/@types/estree-jsx/-/estree-jsx-1.0.5.tgz",
      "integrity": "sha512-52CcUVNFyfb1A2ALocQw/Dd1BQFNmSdkuC3BkZ6iqhdMfQz7JWOFRuJFloOzjk+6WijU56m9oKXFAXc7o3Towg==",
      "license": "MIT",
      "dependencies": {
        "@types/estree": "*"
      }
    },
    "node_modules/@types/hast": {
      "version": "3.0.5",
      "resolved": "https://registry.npmjs.org/@types/hast/-/hast-3.0.5.tgz",
      "integrity": "sha512-rp/ezSWaD1m44dPKICGhiskI13nVr7qTloFwDa/IYkhhf5nzwP+zIQcIJh3WIFSBOy/H1PzB40jPjMDksN4F+g==",
      "license": "MIT",
      "dependencies": {
        "@types/unist": "*"
      }
    },
    "node_modules/@types/mdast": {
      "version": "4.0.4",
      "resolved": "https://registry.npmjs.org/@types/mdast/-/mdast-4.0.4.tgz",
      "integrity": "sha512-kGaNbPh1k7AFzgpud/gMdvIm5xuECykRR+JnWKQno9TAXVa6WIVCGTPvYGekIDL4uwCZQSYbUxNBSb1aUo79oA==",
      "license": "MIT",
      "dependencies": {
        "@types/unist": "*"
      }
    },
    "node_modules/@types/nlcst": {
      "version": "2.0.3",
      "resolved": "https://registry.npmjs.org/@types/nlcst/-/nlcst-2.0.3.tgz",
      "integrity": "sha512-vSYNSDe6Ix3q+6Z7ri9lyWqgGhJTmzRjZRqyq15N0Z/1/UnVsno9G/N40NBijoYx2seFDIl0+B2mgAb9mezUCA==",
      "license": "MIT",
      "dependencies": {
        "@types/unist": "*"
      }
    },
    "node_modules/@types/unist": {
      "version": "3.0.3",
      "resolved": "https://registry.npmjs.org/@types/unist/-/unist-3.0.3.tgz",
      "integrity": "sha512-ko/gIFJRv177XgZsZcBwnqJN5x/Gien8qNOn0D5bQU/zAzVf9Zt3BlcUiLqhV9y4ARk0GbT3tnUiPNgnTXzc/Q==",
      "license": "MIT"
    },
    "node_modules/@ungap/structured-clone": {
      "version": "1.4.0",
      "resolved": "https://registry.npmjs.org/@ungap/structured-clone/-/structured-clone-1.4.0.tgz",
      "integrity": "sha512-1mEZtMKPM09vDmQt5y7YvmN2+DFTP7Tg0EWXdic8/C6VRnpb33e4ghisCIE3WZjsE2N8mf+QV1Zqh7ZFYLWInQ==",
      "license": "ISC"
    },
    "node_modules/am-i-vibing": {
      "version": "0.5.0",
      "resolved": "https://registry.npmjs.org/am-i-vibing/-/am-i-vibing-0.5.0.tgz",
      "integrity": "sha512-KLcsDhqf1XRrJmJr+9I/C0EX2K+sGrAGZFgkmd84c8TJO9zJBu+/kFInjazu1KfJWFhWDKdRWkpBzEs7s35DVA==",
      "license": "MIT",
      "dependencies": {
        "process-ancestry": "^0.1.0"
      },
      "bin": {
        "am-i-vibing": "dist/cli.mjs"
      }
    },
    "node_modules/anymatch": {
      "version": "3.1.3",
      "resolved": "https://registry.npmjs.org/anymatch/-/anymatch-3.1.3.tgz",
      "integrity": "sha512-KMReFUr0B4t+D+OBkjR3KYqvocp2XaSzO55UcB6mgQMd3KbcE+mWTyvVV7D/zsdEbNnV6acZUutkiHQXvTr1Rw==",
      "license": "ISC",
      "dependencies": {
        "normalize-path": "^3.0.0",
        "picomatch": "^2.0.4"
      },
      "engines": {
        "node": ">= 8"
      }
    },
    "node_modules/anymatch/node_modules/picomatch": {
      "version": "2.3.2",
      "resolved": "https://registry.npmjs.org/picomatch/-/picomatch-2.3.2.tgz",
      "integrity": "sha512-V7+vQEJ06Z+c5tSye8S+nHUfI51xoXIXjHQ99cQtKUkQqqO1kO/KCJUfZXuB47h/YBlDhah2H3hdUGXn8ie0oA==",
      "license": "MIT",
      "engines": {
        "node": ">=8.6"
      },
      "funding": {
        "url": "https://github.com/sponsors/jonschlinkert"
      }
    },
    "node_modules/aria-query": {
      "version": "5.3.2",
      "resolved": "https://registry.npmjs.org/aria-query/-/aria-query-5.3.2.tgz",
      "integrity": "sha512-COROpnaoap1E2F000S62r6A60uHZnmlvomhfyT2DlTcrY1OrBKn2UhH7qn5wTC9zMvD0AY7csdPSNwKP+7WiQw==",
      "license": "Apache-2.0",
      "engines": {
        "node": ">= 0.4"
      }
    },
    "node_modules/astro": {
      "version": "7.5.2",
      "resolved": "https://registry.npmjs.org/astro/-/astro-7.5.2.tgz",
      "integrity": "sha512-LqQvANKB4lwqc3mJc45R5flT/8P0djALYpJoZTnmb+8SNDgJHkvhB4NeMSjESDy3Pnk4T0LcshjbFYHcnst62g==",
      "license": "MIT",
      "dependencies": {
        "@astrojs/compiler-rs": "^0.6.0",
        "@astrojs/internal-helpers": "^0.14.0",
        "@astrojs/markdown-satteri": "^0.5.0",
        "@astrojs/runtime": "^0.1.4",
        "@astrojs/telemetry": "^3.4.2",
        "@astrojs/vite-plugin-astro": "^0.1.6",
        "@capsizecss/unpack": "^4.0.1",
        "@clack/prompts": "^1.9.0",
        "@oslojs/encoding": "^1.1.0",
        "am-i-vibing": "^0.5.0",
        "aria-query": "^5.3.2",
        "axobject-query": "^4.1.0",
        "ci-info": "^4.5.0",
        "cookie": "^2.0.2",
        "devalue": "^6.0.4",
        "diff": "^9.0.0",
        "dset": "^3.1.4",
        "es-module-lexer": "^3.0.5",
        "flattie": "^1.1.1",
        "fontace": "~0.4.1",
        "get-tsconfig": "5.0.0-beta.7",
        "github-slugger": "^2.0.0",
        "html-escaper": "3.0.3",
        "http-cache-semantics": "^4.3.0",
        "jsonc-parser": "^3.3.1",
        "magic-string": "^1.4.5",
        "magicast": "^0.5.5",
        "mri": "^1.2.0",
        "mrmime": "^2.0.1",
        "neotraverse": "^1.0.2",
        "obug": "^3.0.0",
        "p-limit": "^7.3.3",
        "p-queue": "^10.0.0",
        "package-manager-detector": "^1.10.0",
        "piccolore": "^0.1.3",
        "picomatch": "^4.0.7",
        "rolldown": "~1.5.0",
        "shiki": "^4.6.1",
        "smol-toml": "^1.9.1",
        "svgo": "^4.1.0",
        "tinyclip": "^1.0.3",
        "tinyexec": "^1.5.1",
        "tinyglobby": "^0.2.17",
        "tinyps": "^0.5.2",
        "ultrahtml": "^1.7.0",
        "unifont": "^1.1.0",
        "unstorage": "^1.17.6",
        "verkit": "^0.5.0",
        "vite": "^8.4.2",
        "vitefu": "^1.1.4",
        "xxhash-wasm": "^1.1.0",
        "zod": "^4.6.7"
      },
      "bin": {
        "astro": "bin/astro.mjs"
      },
      "engines": {
        "node": ">=22.23.4",
        "npm": ">=9.6.5",
        "pnpm": ">=7.1.0"
      },
      "funding": {
        "type": "opencollective",
        "url": "https://opencollective.com/astrodotbuild"
      },
      "optionalDependencies": {
        "sharp": "^0.35.4"
      },
      "peerDependencies": {
        "@astrojs/markdown-remark": "^7.3.0"
      },
      "peerDependenciesMeta": {
        "@astrojs/markdown-remark": {
          "optional": true
        }
      }
    },
    "node_modules/axobject-query": {
      "version": "4.1.0",
      "resolved": "https://registry.npmjs.org/axobject-query/-/axobject-query-4.1.0.tgz",
      "integrity": "sha512-qIj0G9wZbMGNLjLmg1PT6v2mE9AH2zlnADJD/2tC6E00hgmhUOfEB6greHPAfLRSufHqROIUTkw6E+M3lH0PTQ==",
      "license": "Apache-2.0",
      "engines": {
        "node": ">= 0.4"
      }
    },
    "node_modules/bail": {
      "version": "2.0.2",
      "resolved": "https://registry.npmjs.org/bail/-/bail-2.0.2.tgz",
      "integrity": "sha512-0xO6mYd7JB2YesxDKplafRpsiOzPt9V02ddPCLbY1xYGPOX24NTyN50qnUxgCPcSoYMhKpAuBTjQoRZCAkUDRw==",
      "license": "MIT",
      "funding": {
        "type": "github",
        "url": "https://github.com/sponsors/wooorm"
      }
    },
    "node_modules/boolbase": {
      "version": "1.0.0",
      "resolved": "https://registry.npmjs.org/boolbase/-/boolbase-1.0.0.tgz",
      "integrity": "sha512-JZOSA7Mo9sNGB8+UjSgzdLtokWAky1zbztM3WRLCbZ70/3cTANmQmOdR7y2g+J0e2WXywy1yS468tY+IruqEww==",
      "license": "ISC"
    },
    "node_modules/ccount": {
      "version": "2.0.1",
      "resolved": "https://registry.npmjs.org/ccount/-/ccount-2.0.1.tgz",
      "integrity": "sha512-eyrF0jiFpY+3drT6383f1qhkbGsLSifNAjA61IUjZjmLCWjItY6LB9ft9YhoDgwfmclB2zhu51Lc7+95b8NRAg==",
      "license": "MIT",
      "funding": {
        "type": "github",
        "url": "https://github.com/sponsors/wooorm"
      }
    },
    "node_modules/character-entities-html4": {
      "version": "2.1.0",
      "resolved": "https://registry.npmjs.org/character-entities-html4/-/character-entities-html4-2.1.0.tgz",
      "integrity": "sha512-1v7fgQRj6hnSwFpq1Eu0ynr/CDEw0rXo2B61qXrLNdHZmPKgb7fqS1a2JwF0rISo9q77jDI8VMEHoApn8qDoZA==",
      "license": "MIT",
      "funding": {
        "type": "github",
        "url": "https://github.com/sponsors/wooorm"
      }
    },
    "node_modules/character-entities-legacy": {
      "version": "3.0.0",
      "resolved": "https://registry.npmjs.org/character-entities-legacy/-/character-entities-legacy-3.0.0.tgz",
      "integrity": "sha512-RpPp0asT/6ufRm//AJVwpViZbGM/MkjQFxJccQRHmISF/22NBtsHqAWmL+/pmkPWoIUJdWyeVleTl1wydHATVQ==",
      "license": "MIT",
      "funding": {
        "type": "github",
        "url": "https://github.com/sponsors/wooorm"
      }
    },
    "node_modules/chokidar": {
      "version": "5.0.0",
      "resolved": "https://registry.npmjs.org/chokidar/-/chokidar-5.0.0.tgz",
      "integrity": "sha512-TQMmc3w+5AxjpL8iIiwebF73dRDF4fBIieAqGn9RGCWaEVwQ6Fb2cGe31Yns0RRIzii5goJ1Y7xbMwo1TxMplw==",
      "license": "MIT",
      "dependencies": {
        "readdirp": "^5.0.0"
      },
      "engines": {
        "node": ">= 20.19.0"
      },
      "funding": {
        "url": "https://paulmillr.com/funding/"
      }
    },
    "node_modules/ci-info": {
      "version": "4.5.0",
      "resolved": "https://registry.npmjs.org/ci-info/-/ci-info-4.5.0.tgz",
      "integrity": "sha512-d1uM8k5UZEyPza1n/MG3ko8nKupKN0KJpFsipgPcgaCCvV+IqIfJ+NzTjetlLM+UcXZx3+cLrNr76+eAO7G1Mw==",
      "funding": [
        {
          "type": "github",
          "url": "https://github.com/sponsors/sibiraj-s"
        }
      ],
      "license": "MIT",
      "engines": {
        "node": ">=8"
      }
    },
    "node_modules/clsx": {
      "version": "2.1.1",
      "resolved": "https://registry.npmjs.org/clsx/-/clsx-2.1.1.tgz",
      "integrity": "sha512-eYm0QWBtUrBWZWG0d386OGAw16Z995PiOVo2B7bjWSbHedGl5e0ZWaq65kOGgUSNesEIDkB9ISbTg/JK9dhCZA==",
      "license": "MIT",
      "engines": {
        "node": ">=6"
      }
    },
    "node_modules/comma-separated-tokens": {
      "version": "2.0.3",
      "resolved": "https://registry.npmjs.org/comma-separated-tokens/-/comma-separated-tokens-2.0.3.tgz",
      "integrity": "sha512-Fu4hJdvzeylCfQPp9SGWidpzrMs7tTrlu6Vb8XGaRGck8QSNZJJp538Wrb60Lax4fPwR64ViY468OIUTbRlGZg==",
      "license": "MIT",
      "funding": {
        "type": "github",
        "url": "https://github.com/sponsors/wooorm"
      }
    },
    "node_modules/commander": {
      "version": "11.1.0",
      "resolved": "https://registry.npmjs.org/commander/-/commander-11.1.0.tgz",
      "integrity": "sha512-yPVavfyCcRhmorC7rWlkHn15b4wDVgVmBA7kV4QVBsF7kv/9TKJAbAXVTxvTnwP8HHKjRCJDClKbciiYS7p0DQ==",
      "license": "MIT",
      "engines": {
        "node": ">=16"
      }
    },
    "node_modules/common-ancestor-path": {
      "version": "2.0.0",
      "resolved": "https://registry.npmjs.org/common-ancestor-path/-/common-ancestor-path-2.0.0.tgz",
      "integrity": "sha512-dnN3ibLeoRf2HNC+OlCiNc5d2zxbLJXOtiZUudNFSXZrNSydxcCsSpRzXwfu7BBWCIfHPw+xTayeBvJCP/D8Ng==",
      "license": "BlueOak-1.0.0",
      "engines": {
        "node": ">= 18"
      }
    },
    "node_modules/cookie": {
      "version": "2.0.2",
      "resolved": "https://registry.npmjs.org/cookie/-/cookie-2.0.2.tgz",
      "integrity": "sha512-SL0cVuEdETEp7pN0FuZb01toc3vnODEfVUCooxG1SJN0yIirh7JMb9X9bvfCFf0vzzbT68RdbKDHYTiWy7a7iw==",
      "license": "MIT",
      "engines": {
        "node": ">=22"
      },
      "funding": {
        "type": "opencollective",
        "url": "https://opencollective.com/express"
      }
    },
    "node_modules/cookie-es": {
      "version": "1.2.3",
      "resolved": "https://registry.npmjs.org/cookie-es/-/cookie-es-1.2.3.tgz",
      "integrity": "sha512-lXVyvUvrNXblMqzIRrxHb57UUVmqsSWlxqt3XIjCkUP0wDAf6uicO6KMbEgYrMNtEvWgWHwe42CKxPu9MYAnWw==",
      "license": "MIT"
    },
    "node_modules/crossws": {
      "version": "0.3.5",
      "resolved": "https://registry.npmjs.org/crossws/-/crossws-0.3.5.tgz",
      "integrity": "sha512-ojKiDvcmByhwa8YYqbQI/hg7MEU0NC03+pSdEq4ZUnZR9xXpwk7E43SMNGkn+JxJGPFtNvQ48+vV2p+P1ml5PA==",
      "license": "MIT",
      "dependencies": {
        "uncrypto": "^0.1.3"
      }
    },
    "node_modules/css-select": {
      "version": "6.0.0",
      "resolved": "https://registry.npmjs.org/css-select/-/css-select-6.0.0.tgz",
      "integrity": "sha512-rZZVSLle8v0+EY8QAkDWrKhpgt6SA5OtHsgBnsj6ZaLb5dmDVOWUDtQitd9ydxxvEjhewNudS6eTVU7uOyzvXw==",
      "license": "BSD-2-Clause",
      "dependencies": {
        "boolbase": "^1.0.0",
        "css-what": "^7.0.0",
        "domhandler": "^5.0.3",
        "domutils": "^3.2.2",
        "nth-check": "^2.1.1"
      },
      "funding": {
        "url": "https://github.com/sponsors/fb55"
      }
    },
    "node_modules/css-tree": {
      "version": "3.2.1",
      "resolved": "https://registry.npmjs.org/css-tree/-/css-tree-3.2.1.tgz",
      "integrity": "sha512-X7sjQzceUhu1u7Y/ylrRZFU2FS6LRiFVp6rKLPg23y3x3c3DOKAwuXGDp+PAGjh6CSnCjYeAul8pcT8bAl+lSA==",
      "license": "MIT",
      "dependencies": {
        "mdn-data": "2.27.1",
        "source-map-js": "^1.2.1"
      },
      "engines": {
        "node": "^10 || ^12.20.0 || ^14.13.0 || >=15.0.0"
      }
    },
    "node_modules/css-what": {
      "version": "7.0.0",
      "resolved": "https://registry.npmjs.org/css-what/-/css-what-7.0.0.tgz",
      "integrity": "sha512-wD5oz5xibMOPHzy13CyGmogB3phdvcDaB5t0W/Nr5Z2O/agcB8YwOz6e2Lsp10pNDzBoDO9nVa3RGs/2BttpHQ==",
      "license": "BSD-2-Clause",
      "engines": {
        "node": ">= 6"
      },
      "funding": {
        "url": "https://github.com/sponsors/fb55"
      }
    },
    "node_modules/csso": {
      "version": "5.0.5",
      "resolved": "https://registry.npmjs.org/csso/-/csso-5.0.5.tgz",
      "integrity": "sha512-0LrrStPOdJj+SPCCrGhzryycLjwcgUSHBtxNA8aIDxf0GLsRh1cKYhB00Gd1lDOS4yGH69+SNn13+TWbVHETFQ==",
      "license": "MIT",
      "dependencies": {
        "css-tree": "~2.2.0"
      },
      "engines": {
        "node": "^10 || ^12.20.0 || ^14.13.0 || >=15.0.0",
        "npm": ">=7.0.0"
      }
    },
    "node_modules/csso/node_modules/css-tree": {
      "version": "2.2.1",
      "resolved": "https://registry.npmjs.org/css-tree/-/css-tree-2.2.1.tgz",
      "integrity": "sha512-OA0mILzGc1kCOCSJerOeqDxDQ4HOh+G8NbOJFOTgOCzpw7fCBubk0fEyxp8AgOL/jvLgYA/uV0cMbe43ElF1JA==",
      "license": "MIT",
      "dependencies": {
        "mdn-data": "2.0.28",
        "source-map-js": "^1.0.1"
      },
      "engines": {
        "node": "^10 || ^12.20.0 || ^14.13.0 || >=15.0.0",
        "npm": ">=7.0.0"
      }
    },
    "node_modules/csso/node_modules/mdn-data": {
      "version": "2.0.28",
      "resolved": "https://registry.npmjs.org/mdn-data/-/mdn-data-2.0.28.tgz",
      "integrity": "sha512-aylIc7Z9y4yzHYAJNuESG3hfhC+0Ibp/MAMiaOZgNv4pmEdFyfZhhhny4MNiAfWdBQ1RQ2mfDWmM1x8SvGyp8g==",
      "license": "CC0-1.0"
    },
    "node_modules/defu": {
      "version": "6.1.7",
      "resolved": "https://registry.npmjs.org/defu/-/defu-6.1.7.tgz",
      "integrity": "sha512-7z22QmUWiQ/2d0KkdYmANbRUVABpZ9SNYyH5vx6PZ+nE5bcC0l7uFvEfHlyld/HcGBFTL536ClDt3DEcSlEJAQ==",
      "license": "MIT"
    },
    "node_modules/dequal": {
      "version": "2.0.3",
      "resolved": "https://registry.npmjs.org/dequal/-/dequal-2.0.3.tgz",
      "integrity": "sha512-0je+qPKHEMohvfRTCEo3CrPG6cAzAYgmzKyxRiYSSDkS6eGJdyVJm7WaYA5ECaAD9wLB2T4EEeymA5aFVcYXCA==",
      "license": "MIT",
      "engines": {
        "node": ">=6"
      }
    },
    "node_modules/destr": {
      "version": "2.0.5",
      "resolved": "https://registry.npmjs.org/destr/-/destr-2.0.5.tgz",
      "integrity": "sha512-ugFTXCtDZunbzasqBxrK93Ik/DRYsO6S/fedkWEMKqt04xZ4csmnmwGDBAb07QWNaGMAmnTIemsYZCksjATwsA==",
      "license": "MIT"
    },
    "node_modules/detect-libc": {
      "version": "2.1.2",
      "resolved": "https://registry.npmjs.org/detect-libc/-/detect-libc-2.1.2.tgz",
      "integrity": "sha512-Btj2BOOO83o3WyH59e8MgXsxEQVcarkUOpEYrubB0urwnN10yQ364rsiByU11nZlqWYZm05i/of7io4mzihBtQ==",
      "license": "Apache-2.0",
      "engines": {
        "node": ">=8"
      }
    },
    "node_modules/devalue": {
      "version": "6.0.4",
      "resolved": "https://registry.npmjs.org/devalue/-/devalue-6.0.4.tgz",
      "integrity": "sha512-8L3d5HaKt6/wnWKRtwmJu7qrLM6YiGb6mxktIFfgjQzQzIAR5vAZdHioZv/252Pp4SN/xu47oxe7RlwoZzWTTA==",
      "license": "MIT",
      "engines": {
        "node": ">=18"
      }
    },
    "node_modules/devlop": {
      "version": "1.1.0",
      "resolved": "https://registry.npmjs.org/devlop/-/devlop-1.1.0.tgz",
      "integrity": "sha512-RWmIqhcFf1lRYBvNmr7qTNuyCt/7/ns2jbpp1+PalgE/rDQcBT0fioSMUpJ93irlUhC5hrg4cYqe6U+0ImW0rA==",
      "license": "MIT",
      "dependencies": {
        "dequal": "^2.0.0"
      },
      "funding": {
        "type": "github",
        "url": "https://github.com/sponsors/wooorm"
      }
    },
    "node_modules/diff": {
      "version": "9.0.0",
      "resolved": "https://registry.npmjs.org/diff/-/diff-9.0.0.tgz",
      "integrity": "sha512-svtcdpS8CgJyqAjEQIXdb3OjhFVVYjzGAPO8WGCmRbrml64SPw/jJD4GoE98aR7r25A0XcgrK3F02yw9R/vhQw==",
      "license": "BSD-3-Clause",
      "engines": {
        "node": ">=0.3.1"
      }
    },
    "node_modules/dom-serializer": {
      "version": "2.0.0",
      "resolved": "https://registry.npmjs.org/dom-serializer/-/dom-serializer-2.0.0.tgz",
      "integrity": "sha512-wIkAryiqt/nV5EQKqQpo3SToSOV9J0DnbJqwK7Wv/Trc92zIAYZ4FlMu+JPFW1DfGFt81ZTCGgDEabffXeLyJg==",
      "license": "MIT",
      "dependencies": {
        "domelementtype": "^2.3.0",
        "domhandler": "^5.0.2",
        "entities": "^4.2.0"
      },
      "funding": {
        "url": "https://github.com/cheeriojs/dom-serializer?sponsor=1"
      }
    },
    "node_modules/domelementtype": {
      "version": "2.3.0",
      "resolved": "https://registry.npmjs.org/domelementtype/-/domelementtype-2.3.0.tgz",
      "integrity": "sha512-OLETBj6w0OsagBwdXnPdN0cnMfF9opN69co+7ZrbfPGrdpPVNBUj02spi6B1N7wChLQiPn4CSH/zJvXw56gmHw==",
      "funding": [
        {
          "type": "github",
          "url": "https://github.com/sponsors/fb55"
        }
      ],
      "license": "BSD-2-Clause"
    },
    "node_modules/domhandler": {
      "version": "5.0.3",
      "resolved": "https://registry.npmjs.org/domhandler/-/domhandler-5.0.3.tgz",
      "integrity": "sha512-cgwlv/1iFQiFnU96XXgROh8xTeetsnJiDsTc7TYCLFd9+/WNkIqPTxiM/8pSd8VIrhXGTf1Ny1q1hquVqDJB5w==",
      "license": "BSD-2-Clause",
      "dependencies": {
        "domelementtype": "^2.3.0"
      },
      "engines": {
        "node": ">= 4"
      },
      "funding": {
        "url": "https://github.com/fb55/domhandler?sponsor=1"
      }
    },
    "node_modules/domutils": {
      "version": "3.2.2",
      "resolved": "https://registry.npmjs.org/domutils/-/domutils-3.2.2.tgz",
      "integrity": "sha512-6kZKyUajlDuqlHKVX1w7gyslj9MPIXzIFiz/rGu35uC1wMi+kMhQwGhl4lt9unC9Vb9INnY9Z3/ZA3+FhASLaw==",
      "license": "BSD-2-Clause",
      "dependencies": {
        "dom-serializer": "^2.0.0",
        "domelementtype": "^2.3.0",
        "domhandler": "^5.0.3"
      },
      "funding": {
        "url": "https://github.com/fb55/domutils?sponsor=1"
      }
    },
    "node_modules/dset": {
      "version": "3.1.4",
      "resolved": "https://registry.npmjs.org/dset/-/dset-3.1.4.tgz",
      "integrity": "sha512-2QF/g9/zTaPDc3BjNcVTGoBbXBgYfMTTceLaYcFJ/W9kggFUkhxD/hMEeuLKbugyef9SqAx8cpgwlIP/jinUTA==",
      "license": "MIT",
      "engines": {
        "node": ">=4"
      }
    },
    "node_modules/entities": {
      "version": "4.5.0",
      "resolved": "https://registry.npmjs.org/entities/-/entities-4.5.0.tgz",
      "integrity": "sha512-V0hjH4dGPh9Ao5p0MoRY6BVqtwCjhz6vI5LT8AJ55H+4g9/4vbHx1I54fS0XuclLhDHArPQCiMjDxjaL8fPxhw==",
      "license": "BSD-2-Clause",
      "engines": {
        "node": ">=0.12"
      },
      "funding": {
        "url": "https://github.com/fb55/entities?sponsor=1"
      }
    },
    "node_modules/es-module-lexer": {
      "version": "3.0.6",
      "resolved": "https://registry.npmjs.org/es-module-lexer/-/es-module-lexer-3.0.6.tgz",
      "integrity": "sha512-dxejjGGOnn4W1HOwgTTXHJS6aFcjtxe78wgC5RqzukY/OtlU7xkXmWN0EwNfYvMO1obVaWVrghLsyqm8ego/qw==",
      "license": "MIT"
    },
    "node_modules/esrap": {
      "version": "2.4.2",
      "resolved": "https://registry.npmjs.org/esrap/-/esrap-2.4.2.tgz",
      "integrity": "sha512-WpVZsWnSheHBy+fGrO/0duwnbe6ODZH1QyBbjupreSCJGojaBWRncrq+HVeIJ8eHQjEwSJg9hC4yPJyNVOrpqg==",
      "license": "MIT",
      "dependencies": {
        "@jridgewell/sourcemap-codec": "^1.4.15"
      },
      "peerDependencies": {
        "@typescript-eslint/types": "^8.2.0"
      },
      "peerDependenciesMeta": {
        "@typescript-eslint/types": {
          "optional": true
        }
      }
    },
    "node_modules/extend": {
      "version": "3.0.2",
      "resolved": "https://registry.npmjs.org/extend/-/extend-3.0.2.tgz",
      "integrity": "sha512-fjquC59cD7CyW6urNXK0FBufkZcoiGG80wTuPujX590cB5Ttln20E2UB4S/WARVqhXffZl2LNgS+gQdPIIim/g==",
      "license": "MIT"
    },
    "node_modules/fast-string-truncated-width": {
      "version": "3.0.3",
      "resolved": "https://registry.npmjs.org/fast-string-truncated-width/-/fast-string-truncated-width-3.0.3.tgz",
      "integrity": "sha512-0jjjIEL6+0jag3l2XWWizO64/aZVtpiGE3t0Zgqxv0DPuxiMjvB3M24fCyhZUO4KomJQPj3LTSUnDP3GpdwC0g==",
      "license": "MIT"
    },
    "node_modules/fast-string-width": {
      "version": "3.0.2",
      "resolved": "https://registry.npmjs.org/fast-string-width/-/fast-string-width-3.0.2.tgz",
      "integrity": "sha512-gX8LrtNEI5hq8DVUfRQMbr5lpaS4nMIWV+7XEbXk2b8kiQIizgnlr12B4dA3ZEx3308ze0O4Q1R+cHts8kyUJg==",
      "license": "MIT",
      "dependencies": {
        "fast-string-truncated-width": "^3.0.2"
      }
    },
    "node_modules/fast-wrap-ansi": {
      "version": "0.2.4",
      "resolved": "https://registry.npmjs.org/fast-wrap-ansi/-/fast-wrap-ansi-0.2.4.tgz",
      "integrity": "sha512-JOeD2reFcbgF7Qz7OXH6wZ+BQUGGJYvMBjYl6wGJHhAe2sLahOawXXMYdoV37pGZnjp/RY5d5XFijOgO20CWMw==",
      "license": "MIT",
      "dependencies": {
        "fast-string-width": "^3.0.2"
      }
    },
    "node_modules/fdir": {
      "version": "6.5.0",
      "resolved": "https://registry.npmjs.org/fdir/-/fdir-6.5.0.tgz",
      "integrity": "sha512-tIbYtZbucOs0BRGqPJkshJUYdL+SDH7dVM8gjy+ERp3WAUjLEFJE+02kanyHtwjWOnwrKYBiwAmM0p4kLJAnXg==",
      "license": "MIT",
      "engines": {
        "node": ">=12.0.0"
      },
      "peerDependencies": {
        "picomatch": "^3 || ^4"
      },
      "peerDependenciesMeta": {
        "picomatch": {
          "optional": true
        }
      }
    },
    "node_modules/flattie": {
      "version": "1.1.1",
      "resolved": "https://registry.npmjs.org/flattie/-/flattie-1.1.1.tgz",
      "integrity": "sha512-9UbaD6XdAL97+k/n+N7JwX46K/M6Zc6KcFYskrYL8wbBV/Uyk0CTAMY0VT+qiK5PM7AIc9aTWYtq65U7T+aCNQ==",
      "license": "MIT",
      "engines": {
        "node": ">=8"
      }
    },
    "node_modules/fnv1a-64": {
      "version": "0.1.2",
      "resolved": "https://registry.npmjs.org/fnv1a-64/-/fnv1a-64-0.1.2.tgz",
      "integrity": "sha512-mJbcILTPybAR1jdOwt/lVv8N2cffeJFFP+gVbSAwLEx1ujXH27RpPd8Rokec/KX9c76UYIB6Co+H4lQzxPnJfA==",
      "license": "MIT"
    },
    "node_modules/fontace": {
      "version": "0.4.1",
      "resolved": "https://registry.npmjs.org/fontace/-/fontace-0.4.1.tgz",
      "integrity": "sha512-lDMvbAzSnHmbYMTEld5qdtvNH2/pWpICOqpean9IgC7vUbUJc3k+k5Dokp85CegamqQpFbXf0rAVkbzpyTA8aw==",
      "license": "MIT",
      "dependencies": {
        "fontkitten": "^1.0.2"
      }
    },
    "node_modules/fontkitten": {
      "version": "1.0.3",
      "resolved": "https://registry.npmjs.org/fontkitten/-/fontkitten-1.0.3.tgz",
      "integrity": "sha512-Wp1zXWPVUPBmfoa3Cqc9ctaKuzKAV6uLstRqlR56kSjplf5uAce+qeyYym7F+PHbGTk+tCEdkCW6RD7DX/gBZw==",
      "license": "MIT",
      "dependencies": {
        "tiny-inflate": "^1.0.3"
      },
      "engines": {
        "node": ">=20"
      }
    },
    "node_modules/fsevents": {
      "version": "2.3.3",
      "resolved": "https://registry.npmjs.org/fsevents/-/fsevents-2.3.3.tgz",
      "integrity": "sha512-5xoDfX+fL7faATnagmWPpbFtwh/R77WmMMqqHGS65C3vvB0YHrgF+B1YmZ3441tMj5n63k0212XNoJwzlhffQw==",
      "hasInstallScript": true,
      "license": "MIT",
      "optional": true,
      "os": [
        "darwin"
      ],
      "engines": {
        "node": "^8.16.0 || ^10.6.0 || >=11.0.0"
      }
    },
    "node_modules/get-tsconfig": {
      "version": "5.0.0-beta.7",
      "resolved": "https://registry.npmjs.org/get-tsconfig/-/get-tsconfig-5.0.0-beta.7.tgz",
      "integrity": "sha512-GJFyXMzBJ0PsoY25fwFlo/M8emO5n0w5U6GO3bCFD/5mwuxxOwptAacGM4seBPEe3A7pATofYDbdjB/xNtXTFw==",
      "license": "MIT",
      "dependencies": {
        "resolve-pkg-maps": "^1.0.0"
      },
      "engines": {
        "node": ">=20.20.0"
      },
      "funding": {
        "url": "https://github.com/privatenumber/get-tsconfig?sponsor=1"
      }
    },
    "node_modules/github-slugger": {
      "version": "2.0.0",
      "resolved": "https://registry.npmjs.org/github-slugger/-/github-slugger-2.0.0.tgz",
      "integrity": "sha512-IaOQ9puYtjrkq7Y0Ygl9KDZnrf/aiUJYUpVf89y8kyaxbRG7Y1SrX/jaumrv81vc61+kiMempujsM3Yw7w5qcw==",
      "license": "ISC"
    },
    "node_modules/h3": {
      "version": "1.15.11",
      "resolved": "https://registry.npmjs.org/h3/-/h3-1.15.11.tgz",
      "integrity": "sha512-L3THSe2MPeBwgIZVSH5zLdBBU90TOxarvhK9d04IDY2AmVS8j2Jz2LIWtwsGOU3lu2I5jCN7FNvVfY2+XyF+mg==",
      "license": "MIT",
      "dependencies": {
        "cookie-es": "^1.2.3",
        "crossws": "^0.3.5",
        "defu": "^6.1.6",
        "destr": "^2.0.5",
        "iron-webcrypto": "^1.2.1",
        "node-mock-http": "^1.0.4",
        "radix3": "^1.1.2",
        "ufo": "^1.6.3",
        "uncrypto": "^0.1.3"
      }
    },
    "node_modules/hast-util-to-html": {
      "version": "9.0.7",
      "resolved": "https://registry.npmjs.org/hast-util-to-html/-/hast-util-to-html-9.0.7.tgz",
      "integrity": "sha512-HYNDA3qdnzUPitY/LcQm1nWs8z0cWFNH1Nz09jdI/tXifAqF7h3+jrLl4S/b9Mi4VSjn0Dsn54ctuTV6zhBthA==",
      "license": "MIT",
      "dependencies": {
        "@types/hast": "^3.0.0",
        "@types/unist": "^3.0.0",
        "ccount": "^2.0.0",
        "comma-separated-tokens": "^2.0.0",
        "hast-util-whitespace": "^3.0.0",
        "html-void-elements": "^3.0.0",
        "mdast-util-to-hast": "^13.0.0",
        "property-information": "^7.0.0",
        "space-separated-tokens": "^2.0.0",
        "stringify-entities": "^4.0.0",
        "zwitch": "^2.0.4"
      },
      "funding": {
        "type": "opencollective",
        "url": "https://opencollective.com/unified"
      }
    },
    "node_modules/hast-util-whitespace": {
      "version": "3.0.0",
      "resolved": "https://registry.npmjs.org/hast-util-whitespace/-/hast-util-whitespace-3.0.0.tgz",
      "integrity": "sha512-88JUN06ipLwsnv+dVn+OIYOvAuvBMy/Qoi6O7mQHxdPXpjy+Cd6xRkWwux7DKO+4sYILtLBRIKgsdpS2gQc7qw==",
      "license": "MIT",
      "dependencies": {
        "@types/hast": "^3.0.0"
      },
      "funding": {
        "type": "opencollective",
        "url": "https://opencollective.com/unified"
      }
    },
    "node_modules/html-escaper": {
      "version": "3.0.3",
      "resolved": "https://registry.npmjs.org/html-escaper/-/html-escaper-3.0.3.tgz",
      "integrity": "sha512-RuMffC89BOWQoY0WKGpIhn5gX3iI54O6nRA0yC124NYVtzjmFWBIiFd8M0x+ZdX0P9R4lADg1mgP8C7PxGOWuQ==",
      "license": "MIT"
    },
    "node_modules/html-void-elements": {
      "version": "3.0.0",
      "resolved": "https://registry.npmjs.org/html-void-elements/-/html-void-elements-3.0.0.tgz",
      "integrity": "sha512-bEqo66MRXsUGxWHV5IP0PUiAWwoEjba4VCzg0LjFJBpchPaTfyfCKTG6bc5F8ucKec3q5y6qOdGyYTSBEvhCrg==",
      "license": "MIT",
      "funding": {
        "type": "github",
        "url": "https://github.com/sponsors/wooorm"
      }
    },
    "node_modules/http-cache-semantics": {
      "version": "4.3.0",
      "resolved": "https://registry.npmjs.org/http-cache-semantics/-/http-cache-semantics-4.3.0.tgz",
      "integrity": "sha512-M5t5LlJpS1UHMjvwRQVdFHvPISGeLAxNcrWuJkeGh0KxsqCHZ1O3NXZU/8x7cD0BDcGW8kapxMKTvwlqrNkHkA==",
      "license": "BSD-2-Clause"
    },
    "node_modules/iron-webcrypto": {
      "version": "1.2.1",
      "resolved": "https://registry.npmjs.org/iron-webcrypto/-/iron-webcrypto-1.2.1.tgz",
      "integrity": "sha512-feOM6FaSr6rEABp/eDfVseKyTMDt+KGpeB35SkVn9Tyn0CqvVsY3EwI0v5i8nMHyJnzCIQf7nsy3p41TPkJZhg==",
      "license": "MIT",
      "funding": {
        "url": "https://github.com/sponsors/brc-dd"
      }
    },
    "node_modules/is-docker": {
      "version": "4.0.0",
      "resolved": "https://registry.npmjs.org/is-docker/-/is-docker-4.0.0.tgz",
      "integrity": "sha512-LHE+wROyG/Y/0ZnbktRCoTix2c1RhgWaZraMZ8o1Q7zCh0VSrICJQO5oqIIISrcSBtrXv0o233w1IYwsWCjTzA==",
      "license": "MIT",
      "bin": {
        "is-docker": "cli.js"
      },
      "engines": {
        "node": ">=20"
      },
      "funding": {
        "url": "https://github.com/sponsors/sindresorhus"
      }
    },
    "node_modules/is-plain-obj": {
      "version": "4.1.0",
      "resolved": "https://registry.npmjs.org/is-plain-obj/-/is-plain-obj-4.1.0.tgz",
      "integrity": "sha512-+Pgi+vMuUNkJyExiMBt5IlFoMyKnr5zhJ4Uspz58WOhBF5QoIZkFyNHIbBAtHwzVAgk5RtndVNsDRN61/mmDqg==",
      "license": "MIT",
      "engines": {
        "node": ">=12"
      },
      "funding": {
        "url": "https://github.com/sponsors/sindresorhus"
      }
    },
    "node_modules/jsonc-parser": {
      "version": "3.3.1",
      "resolved": "https://registry.npmjs.org/jsonc-parser/-/jsonc-parser-3.3.1.tgz",
      "integrity": "sha512-HUgH65KyejrUFPvHFPbqOY0rsFip3Bo5wb4ngvdi1EpCYWUQDC5V+Y7mZws+DLkr4M//zQJoanu1SP+87Dv1oQ==",
      "license": "MIT"
    },
    "node_modules/lightningcss": {
      "version": "1.33.0",
      "resolved": "https://registry.npmjs.org/lightningcss/-/lightningcss-1.33.0.tgz",
      "integrity": "sha512-WkUDrojuJs0xkgGf2udWxa3yGBRxPtxUkB79i6aCZLRgc7PM8fZe9TosfPDcvEpQZbuFASnHYmRLBLUbmLOIIA==",
      "license": "MPL-2.0",
      "dependencies": {
        "detect-libc": "^2.0.3"
      },
      "engines": {
        "node": ">= 12.0.0"
      },
      "funding": {
        "type": "opencollective",
        "url": "https://opencollective.com/parcel"
      },
      "optionalDependencies": {
        "lightningcss-android-arm64": "1.33.0",
        "lightningcss-darwin-arm64": "1.33.0",
        "lightningcss-darwin-x64": "1.33.0",
        "lightningcss-freebsd-x64": "1.33.0",
        "lightningcss-linux-arm-gnueabihf": "1.33.0",
        "lightningcss-linux-arm64-gnu": "1.33.0",
        "lightningcss-linux-arm64-musl": "1.33.0",
        "lightningcss-linux-x64-gnu": "1.33.0",
        "lightningcss-linux-x64-musl": "1.33.0",
        "lightningcss-win32-arm64-msvc": "1.33.0",
        "lightningcss-win32-x64-msvc": "1.33.0"
      }
    },
    "node_modules/lightningcss-android-arm64": {
      "version": "1.33.0",
      "resolved": "https://registry.npmjs.org/lightningcss-android-arm64/-/lightningcss-android-arm64-1.33.0.tgz",
      "integrity": "sha512-gEpRTalKdosp4Bb8qWtc2iOgE5SeIHlpS1up9bFq2wAyYhl1UdTObYiHe98zEM9SQvSoqQZ1IQD0JNpg3Ml5pg==",
      "cpu": [
        "arm64"
      ],
      "license": "MPL-2.0",
      "optional": true,
      "os": [
        "android"
      ],
      "engines": {
        "node": ">= 12.0.0"
      },
      "funding": {
        "type": "opencollective",
        "url": "https://opencollective.com/parcel"
      }
    },
    "node_modules/lightningcss-darwin-arm64": {
      "version": "1.33.0",
      "resolved": "https://registry.npmjs.org/lightningcss-darwin-arm64/-/lightningcss-darwin-arm64-1.33.0.tgz",
      "integrity": "sha512-Sciaz8eenNTKn9b3t7+xr0ipTp9YxKQY4npwQ3mrRuL0BAVHBLyZxofhaKBAVtzmtRZ/zTyo0/to4B1uWG/Djg==",
      "cpu": [
        "arm64"
      ],
      "license": "MPL-2.0",
      "optional": true,
      "os": [
        "darwin"
      ],
      "engines": {
        "node": ">= 12.0.0"
      },
      "funding": {
        "type": "opencollective",
        "url": "https://opencollective.com/parcel"
      }
    },
    "node_modules/lightningcss-darwin-x64": {
      "version": "1.33.0",
      "resolved": "https://registry.npmjs.org/lightningcss-darwin-x64/-/lightningcss-darwin-x64-1.33.0.tgz",
      "integrity": "sha512-Z5UPAxzrjlWNNyGy6i65cJzzvgJ5D3T6wMvs+gWpY9d7qRhANrxqAp6LhxIgZhWEw18RfJTGcRxjuLIBr+m8XQ==",
      "cpu": [
        "x64"
      ],
      "license": "MPL-2.0",
      "optional": true,
      "os": [
        "darwin"
      ],
      "engines": {
        "node": ">= 12.0.0"
      },
      "funding": {
        "type": "opencollective",
        "url": "https://opencollective.com/parcel"
      }
    },
    "node_modules/lightningcss-freebsd-x64": {
      "version": "1.33.0",
      "resolved": "https://registry.npmjs.org/lightningcss-freebsd-x64/-/lightningcss-freebsd-x64-1.33.0.tgz",
      "integrity": "sha512-QQM/Ti/hQajJwCY+RiWuCZ9sdtI/XQk7nDK5vC8kkdwixezOlDgvDx7+RT+QjK6FcFT4MpsuoBnHIo/O3StRRg==",
      "cpu": [
        "x64"
      ],
      "license": "MPL-2.0",
      "optional": true,
      "os": [
        "freebsd"
      ],
      "engines": {
        "node": ">= 12.0.0"
      },
      "funding": {
        "type": "opencollective",
        "url": "https://opencollective.com/parcel"
      }
    },
    "node_modules/lightningcss-linux-arm-gnueabihf": {
      "version": "1.33.0",
      "resolved": "https://registry.npmjs.org/lightningcss-linux-arm-gnueabihf/-/lightningcss-linux-arm-gnueabihf-1.33.0.tgz",
      "integrity": "sha512-N7FVBe6iS24MlM6R/4RBTxGhQheZGs7tiQ9U32UtF75NzP5Q7xWPRqLBCKxlRQRk3rY1jCIPLzx7WzOhuUIRLQ==",
      "cpu": [
        "arm"
      ],
      "license": "MPL-2.0",
      "optional": true,
      "os": [
        "linux"
      ],
      "engines": {
        "node": ">= 12.0.0"
      },
      "funding": {
        "type": "opencollective",
        "url": "https://opencollective.com/parcel"
      }
    },
    "node_modules/lightningcss-linux-arm64-gnu": {
      "version": "1.33.0",
      "resolved": "https://registry.npmjs.org/lightningcss-linux-arm64-gnu/-/lightningcss-linux-arm64-gnu-1.33.0.tgz",
      "integrity": "sha512-j2v/itmy4HlNxlc6voKXYgBqNi0Ng2LShg4z7GufpEgs05P+2suBVyi9I6YHq5uoVFx9ETin3eCEhLVyXGQnKg==",
      "cpu": [
        "arm64"
      ],
      "libc": [
        "glibc"
      ],
      "license": "MPL-2.0",
      "optional": true,
      "os": [
        "linux"
      ],
      "engines": {
        "node": ">= 12.0.0"
      },
      "funding": {
        "type": "opencollective",
        "url": "https://opencollective.com/parcel"
      }
    },
    "node_modules/lightningcss-linux-arm64-musl": {
      "version": "1.33.0",
      "resolved": "https://registry.npmjs.org/lightningcss-linux-arm64-musl/-/lightningcss-linux-arm64-musl-1.33.0.tgz",
      "integrity": "sha512-yiO5ROMuYQgXbC60yjZU5CYSFZGKXL0HFATXt9mHJn1+zW55oCtMI9NfcVhYLMFDL7gV7oBPon/EmMMGg2OvtQ==",
      "cpu": [
        "arm64"
      ],
      "libc": [
        "musl"
      ],
      "license": "MPL-2.0",
      "optional": true,
      "os": [
        "linux"
      ],
      "engines": {
        "node": ">= 12.0.0"
      },
      "funding": {
        "type": "opencollective",
        "url": "https://opencollective.com/parcel"
      }
    },
    "node_modules/lightningcss-linux-x64-gnu": {
      "version": "1.33.0",
      "resolved": "https://registry.npmjs.org/lightningcss-linux-x64-gnu/-/lightningcss-linux-x64-gnu-1.33.0.tgz",
      "integrity": "sha512-ar+Ju7LmcN0Jo4FpL4hpFybwNG9/3A/Br5KW2n2jyODg3MEZXaDYADdemoNS+BDNfMgKvylJLj4S5tyRActuAg==",
      "cpu": [
        "x64"
      ],
      "libc": [
        "glibc"
      ],
      "license": "MPL-2.0",
      "optional": true,
      "os": [
        "linux"
      ],
      "engines": {
        "node": ">= 12.0.0"
      },
      "funding": {
        "type": "opencollective",
        "url": "https://opencollective.com/parcel"
      }
    },
    "node_modules/lightningcss-linux-x64-musl": {
      "version": "1.33.0",
      "resolved": "https://registry.npmjs.org/lightningcss-linux-x64-musl/-/lightningcss-linux-x64-musl-1.33.0.tgz",
      "integrity": "sha512-RYiYbkokw0trfKqqzfF55lginwEPrD3OJDfTuJzFs1MK6iFnDenaz1fqLLtX4ITG3OktJQXOeTaw1awrBAlZPw==",
      "cpu": [
        "x64"
      ],
      "libc": [
        "musl"
      ],
      "license": "MPL-2.0",
      "optional": true,
      "os": [
        "linux"
      ],
      "engines": {
        "node": ">= 12.0.0"
      },
      "funding": {
        "type": "opencollective",
        "url": "https://opencollective.com/parcel"
      }
    },
    "node_modules/lightningcss-win32-arm64-msvc": {
      "version": "1.33.0",
      "resolved": "https://registry.npmjs.org/lightningcss-win32-arm64-msvc/-/lightningcss-win32-arm64-msvc-1.33.0.tgz",
      "integrity": "sha512-1K+MPfLSFVpphzpdbfkhlWk6wBrTObBzS2T6db10PNOZgR9GoVsAWzwNyuhUYYbTp23j+4RrncfujZ4uAzXvwA==",
      "cpu": [
        "arm64"
      ],
      "license": "MPL-2.0",
      "optional": true,
      "os": [
        "win32"
      ],
      "engines": {
        "node": ">= 12.0.0"
      },
      "funding": {
        "type": "opencollective",
        "url": "https://opencollective.com/parcel"
      }
    },
    "node_modules/lightningcss-win32-x64-msvc": {
      "version": "1.33.0",
      "resolved": "https://registry.npmjs.org/lightningcss-win32-x64-msvc/-/lightningcss-win32-x64-msvc-1.33.0.tgz",
      "integrity": "sha512-OlEICDx/Xl0FqSp4bry8zFnCvGpig3Gl4gCquvYwHuqJKEC1+n9NgDniFvqHGmMv1ZkqDJrDqKKSykTDX+ehuA==",
      "cpu": [
        "x64"
      ],
      "license": "MPL-2.0",
      "optional": true,
      "os": [
        "win32"
      ],
      "engines": {
        "node": ">= 12.0.0"
      },
      "funding": {
        "type": "opencollective",
        "url": "https://opencollective.com/parcel"
      }
    },
    "node_modules/lru-cache": {
      "version": "11.6.0",
      "resolved": "https://registry.npmjs.org/lru-cache/-/lru-cache-11.6.0.tgz",
      "integrity": "sha512-YkzBl7mf6lJnQyG73hQg/cP4ScPVne3glI5MWlBRdHawpugolNHSQE6hQQ98JhSLldiMpC0JC38DUgZsKqXrDQ==",
      "license": "BlueOak-1.0.0",
      "engines": {
        "node": "20 || >=22"
      }
    },
    "node_modules/magic-string": {
      "version": "1.5.1",
      "resolved": "https://registry.npmjs.org/magic-string/-/magic-string-1.5.1.tgz",
      "integrity": "sha512-moag5MKy0yEu7j9XCuhob2sKCCnflNEAS3hIDi1Pra8zmU+V+A2rLXYzIvibdYWyAXW6ZPhYBMcgGsweR+uEWA==",
      "license": "MIT",
      "dependencies": {
        "@jridgewell/sourcemap-codec": "^1.6.0"
      }
    },
    "node_modules/magicast": {
      "version": "0.5.5",
      "resolved": "https://registry.npmjs.org/magicast/-/magicast-0.5.5.tgz",
      "integrity": "sha512-UicdXN8zQ3JHlxVq+28afMXPr1z7WNY6+7EJnzTdQWkTAlMLF5fNCCKxJHBQwGaNGR11581EiQmQzx73+MvszA==",
      "license": "MIT",
      "dependencies": {
        "@babel/parser": "^7.29.7",
        "@babel/types": "^7.29.7",
        "source-map-js": "^1.2.1"
      }
    },
    "node_modules/mdast-util-to-hast": {
      "version": "13.2.2",
      "resolved": "https://registry.npmjs.org/mdast-util-to-hast/-/mdast-util-to-hast-13.2.2.tgz",
      "integrity": "sha512-l2pnmOuqs+SGLVpTVXnRLQu5v1AzvDe181404fbXzzqObVxrAnnVxapAP27pUwzLBL/ABIkgUhGlPVU7QSvIFg==",
      "license": "MIT",
      "dependencies": {
        "@types/hast": "^3.0.0",
        "@types/mdast": "^4.0.0",
        "@ungap/structured-clone": "^1.0.0",
        "devlop": "^1.0.0",
        "micromark-util-sanitize-uri": "^2.0.0",
        "trim-lines": "^3.0.0",
        "unist-util-position": "^5.0.0",
        "unist-util-visit": "^5.0.0",
        "vfile": "^6.0.0"
      },
      "funding": {
        "type": "opencollective",
        "url": "https://opencollective.com/unified"
      }
    },
    "node_modules/mdn-data": {
      "version": "2.27.1",
      "resolved": "https://registry.npmjs.org/mdn-data/-/mdn-data-2.27.1.tgz",
      "integrity": "sha512-9Yubnt3e8A0OKwxYSXyhLymGW4sCufcLG6VdiDdUGVkPhpqLxlvP5vl1983gQjJl3tqbrM731mjaZaP68AgosQ==",
      "license": "CC0-1.0"
    },
    "node_modules/micromark-util-character": {
      "version": "2.1.1",
      "resolved": "https://registry.npmjs.org/micromark-util-character/-/micromark-util-character-2.1.1.tgz",
      "integrity": "sha512-wv8tdUTJ3thSFFFJKtpYKOYiGP2+v96Hvk4Tu8KpCAsTMs6yi+nVmGh1syvSCsaxz45J6Jbw+9DD6g97+NV67Q==",
      "funding": [
        {
          "type": "GitHub Sponsors",
          "url": "https://github.com/sponsors/unifiedjs"
        },
        {
          "type": "OpenCollective",
          "url": "https://opencollective.com/unified"
        }
      ],
      "license": "MIT",
      "dependencies": {
        "micromark-util-symbol": "^2.0.0",
        "micromark-util-types": "^2.0.0"
      }
    },
    "node_modules/micromark-util-encode": {
      "version": "2.0.1",
      "resolved": "https://registry.npmjs.org/micromark-util-encode/-/micromark-util-encode-2.0.1.tgz",
      "integrity": "sha512-c3cVx2y4KqUnwopcO9b/SCdo2O67LwJJ/UyqGfbigahfegL9myoEFoDYZgkT7f36T0bLrM9hZTAaAyH+PCAXjw==",
      "funding": [
        {
          "type": "GitHub Sponsors",
          "url": "https://github.com/sponsors/unifiedjs"
        },
        {
          "type": "OpenCollective",
          "url": "https://opencollective.com/unified"
        }
      ],
      "license": "MIT"
    },
    "node_modules/micromark-util-sanitize-uri": {
      "version": "2.0.1",
      "resolved": "https://registry.npmjs.org/micromark-util-sanitize-uri/-/micromark-util-sanitize-uri-2.0.1.tgz",
      "integrity": "sha512-9N9IomZ/YuGGZZmQec1MbgxtlgougxTodVwDzzEouPKo3qFWvymFHWcnDi2vzV1ff6kas9ucW+o3yzJK9YB1AQ==",
      "funding": [
        {
          "type": "GitHub Sponsors",
          "url": "https://github.com/sponsors/unifiedjs"
        },
        {
          "type": "OpenCollective",
          "url": "https://opencollective.com/unified"
        }
      ],
      "license": "MIT",
      "dependencies": {
        "micromark-util-character": "^2.0.0",
        "micromark-util-encode": "^2.0.0",
        "micromark-util-symbol": "^2.0.0"
      }
    },
    "node_modules/micromark-util-symbol": {
      "version": "2.0.1",
      "resolved": "https://registry.npmjs.org/micromark-util-symbol/-/micromark-util-symbol-2.0.1.tgz",
      "integrity": "sha512-vs5t8Apaud9N28kgCrRUdEed4UJ+wWNvicHLPxCa9ENlYuAY31M0ETy5y1vA33YoNPDFTghEbnh6efaE8h4x0Q==",
      "funding": [
        {
          "type": "GitHub Sponsors",
          "url": "https://github.com/sponsors/unifiedjs"
        },
        {
          "type": "OpenCollective",
          "url": "https://opencollective.com/unified"
        }
      ],
      "license": "MIT"
    },
    "node_modules/micromark-util-types": {
      "version": "2.0.3",
      "resolved": "https://registry.npmjs.org/micromark-util-types/-/micromark-util-types-2.0.3.tgz",
      "integrity": "sha512-oxB2Ik03hI0gv+VNn9tnh1t1YEe9MDPptViAEgfdf3YQHsn0pzGTgCdlSCJXcwhqm8phaEuM7zeEu3QQzVBrPg==",
      "funding": [
        {
          "type": "GitHub Sponsors",
          "url": "https://github.com/sponsors/unifiedjs"
        },
        {
          "type": "OpenCollective",
          "url": "https://opencollective.com/unified"
        }
      ],
      "license": "MIT"
    },
    "node_modules/mri": {
      "version": "1.2.0",
      "resolved": "https://registry.npmjs.org/mri/-/mri-1.2.0.tgz",
      "integrity": "sha512-tzzskb3bG8LvYGFF/mDTpq3jpI6Q9wc3LEmBaghu+DdCssd1FakN7Bc0hVNmEyGq1bq3RgfkCb3cmQLpNPOroA==",
      "license": "MIT",
      "engines": {
        "node": ">=4"
      }
    },
    "node_modules/mrmime": {
      "version": "2.0.1",
      "resolved": "https://registry.npmjs.org/mrmime/-/mrmime-2.0.1.tgz",
      "integrity": "sha512-Y3wQdFg2Va6etvQ5I82yUhGdsKrcYox6p7FfL1LbK2J4V01F9TGlepTIhnK24t7koZibmg82KGglhA1XK5IsLQ==",
      "license": "MIT",
      "engines": {
        "node": ">=10"
      }
    },
    "node_modules/nanoid": {
      "version": "3.3.20",
      "resolved": "https://registry.npmjs.org/nanoid/-/nanoid-3.3.20.tgz",
      "integrity": "sha512-uKdg2G3GNCKQn9byYOpxbGqrT2fGO5KRt5J/8b3pok8rT6qxGWF6hxMyJiEYtAf+FVyYuD9hRaDqX5uPFYJ4ZQ==",
      "funding": [
        {
          "type": "github",
          "url": "https://github.com/sponsors/ai"
        }
      ],
      "license": "MIT",
      "bin": {
        "nanoid": "bin/nanoid.cjs"
      },
      "engines": {
        "node": "^10 || ^12 || ^13.7 || ^14 || >=15.0.1"
      }
    },
    "node_modules/napi-windows-process-start-time": {
      "version": "0.1.0",
      "resolved": "https://registry.npmjs.org/napi-windows-process-start-time/-/napi-windows-process-start-time-0.1.0.tgz",
      "integrity": "sha512-zHxhzKsIFu3elch3eFw69WEUGc79DFhbc3nD/WEOzWL/pFFLZRW13EHnuO0c+0YjncE5uCaS9ICHxOBXkb6vPw==",
      "cpu": [
        "x64",
        "arm64"
      ],
      "license": "MIT",
      "optional": true,
      "os": [
        "win32"
      ],
      "engines": {
        "node": ">=20"
      }
    },
    "node_modules/neotraverse": {
      "version": "1.0.2",
      "resolved": "https://registry.npmjs.org/neotraverse/-/neotraverse-1.0.2.tgz",
      "integrity": "sha512-DLMUFnyCrRAncRJhDC2yNbSTcpEukp+nczID/na3XdIHQFokPveK69xel642cQHgUGszctsOSeCePqPpY25W6Q==",
      "license": "MIT",
      "engines": {
        "node": ">= 10"
      }
    },
    "node_modules/nlcst-to-string": {
      "version": "4.0.0",
      "resolved": "https://registry.npmjs.org/nlcst-to-string/-/nlcst-to-string-4.0.0.tgz",
      "integrity": "sha512-YKLBCcUYKAg0FNlOBT6aI91qFmSiFKiluk655WzPF+DDMA02qIyy8uiRqI8QXtcFpEvll12LpL5MXqEmAZ+dcA==",
      "license": "MIT",
      "dependencies": {
        "@types/nlcst": "^2.0.0"
      },
      "funding": {
        "type": "opencollective",
        "url": "https://opencollective.com/unified"
      }
    },
    "node_modules/node-fetch-native": {
      "version": "1.6.7",
      "resolved": "https://registry.npmjs.org/node-fetch-native/-/node-fetch-native-1.6.7.tgz",
      "integrity": "sha512-g9yhqoedzIUm0nTnTqAQvueMPVOuIY16bqgAJJC8XOOubYFNwz6IER9qs0Gq2Xd0+CecCKFjtdDTMA4u4xG06Q==",
      "license": "MIT"
    },
    "node_modules/node-mock-http": {
      "version": "1.0.5",
      "resolved": "https://registry.npmjs.org/node-mock-http/-/node-mock-http-1.0.5.tgz",
      "integrity": "sha512-KQyt/wLjG3TAc7DOUhpqWzgd4ERxR80JOlTK5VE5R1S12IaPVN5qkj4klBce9HPG1Njuup4Sb5bljaT34lIyjw==",
      "license": "MIT"
    },
    "node_modules/normalize-path": {
      "version": "3.0.0",
      "resolved": "https://registry.npmjs.org/normalize-path/-/normalize-path-3.0.0.tgz",
      "integrity": "sha512-6eZs5Ls3WtCisHWp9S2GUy8dqkpGi4BVSz3GaqiE6ezub0512ESztXUwUB6C6IKbQkY2Pnb/mD4WYojCRwcwLA==",
      "license": "MIT",
      "engines": {
        "node": ">=0.10.0"
      }
    },
    "node_modules/nth-check": {
      "version": "2.1.1",
      "resolved": "https://registry.npmjs.org/nth-check/-/nth-check-2.1.1.tgz",
      "integrity": "sha512-lqjrjmaOoAnWfMmBPL+XNnynZh2+swxiX3WUE0s4yEHI6m+AwrK2UZOimIRl3X/4QctVqS8AiZjFqyOGrMXb/w==",
      "license": "BSD-2-Clause",
      "dependencies": {
        "boolbase": "^1.0.0"
      },
      "funding": {
        "url": "https://github.com/fb55/nth-check?sponsor=1"
      }
    },
    "node_modules/obug": {
      "version": "3.0.0",
      "resolved": "https://registry.npmjs.org/obug/-/obug-3.0.0.tgz",
      "integrity": "sha512-5vvB5+W7ePv+p3uqxi+RcW1XAzLW0/hxt3/4X4Lc4qHudzOhmBiBwOY6DRob4WnanAEGvNcLjF+KNOufrUoEQw==",
      "funding": [
        "https://github.com/sponsors/sxzz",
        "https://opencollective.com/debug"
      ],
      "license": "MIT",
      "engines": {
        "node": ">=12.20.0"
      }
    },
    "node_modules/ofetch": {
      "version": "1.5.1",
      "resolved": "https://registry.npmjs.org/ofetch/-/ofetch-1.5.1.tgz",
      "integrity": "sha512-2W4oUZlVaqAPAil6FUg/difl6YhqhUR7x2eZY4bQCko22UXg3hptq9KLQdqFClV+Wu85UX7hNtdGTngi/1BxcA==",
      "license": "MIT",
      "dependencies": {
        "destr": "^2.0.5",
        "node-fetch-native": "^1.6.7",
        "ufo": "^1.6.1"
      }
    },
    "node_modules/oniguruma-parser": {
      "version": "0.12.2",
      "resolved": "https://registry.npmjs.org/oniguruma-parser/-/oniguruma-parser-0.12.2.tgz",
      "integrity": "sha512-6HVa5oIrgMC6aA6WF6XyyqbhRPJrKR02L20+2+zpDtO5QAzGHAUGw5TKQvwi5vctNnRHkJYmjAhRVQF2EKdTQw==",
      "license": "MIT"
    },
    "node_modules/oniguruma-to-es": {
      "version": "4.3.6",
      "resolved": "https://registry.npmjs.org/oniguruma-to-es/-/oniguruma-to-es-4.3.6.tgz",
      "integrity": "sha512-csuQ9x3Yr0cEIs/Zgx/OEt9iBw9vqIunAPQkx19R/fiMq2oGVTgcMqO/V3Ybqefr1TBvosI6jU539ksaBULJyA==",
      "license": "MIT",
      "dependencies": {
        "oniguruma-parser": "^0.12.2",
        "regex": "^6.1.0",
        "regex-recursion": "^6.0.2"
      }
    },
    "node_modules/p-limit": {
      "version": "7.3.3",
      "resolved": "https://registry.npmjs.org/p-limit/-/p-limit-7.3.3.tgz",
      "integrity": "sha512-SKgVvDU5TNIxQ4r30U75BNLC6a+6GOEjngrk/ysM5+Zu3oJuk1SC5ApzIzY/7PjCEjoVPMWJ0zho/4QUiEB7TQ==",
      "license": "MIT",
      "dependencies": {
        "yocto-queue": "^1.2.1"
      },
      "engines": {
        "node": ">=20"
      },
      "funding": {
        "url": "https://github.com/sponsors/sindresorhus"
      }
    },
    "node_modules/p-queue": {
      "version": "10.0.0",
      "resolved": "https://registry.npmjs.org/p-queue/-/p-queue-10.0.0.tgz",
      "integrity": "sha512-P2wrCri3bhGLPo3kX7qYVXbo/5GvaVATU0DpO24CbeT53Y4z35t8JUWku04ERpXHUYB5rPMi3TkWE3fmJgx5rA==",
      "license": "MIT",
      "engines": {
        "node": ">=22"
      },
      "funding": {
        "url": "https://github.com/sponsors/sindresorhus"
      }
    },
    "node_modules/package-manager-detector": {
      "version": "1.10.0",
      "resolved": "https://registry.npmjs.org/package-manager-detector/-/package-manager-detector-1.10.0.tgz",
      "integrity": "sha512-FlC7wr4YYRfVyk1E3u3qwi7Vh6qVvPowYkHQSDEoSKCN0o0F7w0TzNfJSBb/1rwEQbU3c96Exx/2vMYiCIx+wQ==",
      "license": "MIT"
    },
    "node_modules/piccolore": {
      "version": "0.1.3",
      "resolved": "https://registry.npmjs.org/piccolore/-/piccolore-0.1.3.tgz",
      "integrity": "sha512-o8bTeDWjE086iwKrROaDf31K0qC/BENdm15/uH9usSC/uZjJOKb2YGiVHfLY4GhwsERiPI1jmwI2XrA7ACOxVw==",
      "license": "ISC"
    },
    "node_modules/picocolors": {
      "version": "1.1.1",
      "resolved": "https://registry.npmjs.org/picocolors/-/picocolors-1.1.1.tgz",
      "integrity": "sha512-xceH2snhtb5M9liqDsmEw56le376mTZkEX/jEb/RxNFyegNul7eNslCXP9FDj/Lcu0X8KEyMceP2ntpaHrDEVA==",
      "license": "ISC"
    },
    "node_modules/picomatch": {
      "version": "4.0.7",
      "resolved": "https://registry.npmjs.org/picomatch/-/picomatch-4.0.7.tgz",
      "integrity": "sha512-qcJu88Q2IWqJsDD529JKMdwGm/dvInW4HvQnRwiH9JtihJvzGOscDtHE3x1pBKeUOTysQ8kVmLnJ2kJu7yhcGA==",
      "license": "MIT",
      "engines": {
        "node": ">=12"
      },
      "funding": {
        "url": "https://github.com/sponsors/jonschlinkert"
      }
    },
    "node_modules/postcss": {
      "version": "8.5.35",
      "resolved": "https://registry.npmjs.org/postcss/-/postcss-8.5.35.tgz",
      "integrity": "sha512-BcO2AITrmcLMT9E6ePMePF2b8zIO3bDQrwcojnCZFncJ0V5cdITS09TOST7mj1wm/lCCMPmwkYUX3kY5zdLifA==",
      "funding": [
        {
          "type": "opencollective",
          "url": "https://opencollective.com/postcss/"
        },
        {
          "type": "tidelift",
          "url": "https://tidelift.com/funding/github/npm/postcss"
        },
        {
          "type": "github",
          "url": "https://github.com/sponsors/ai"
        }
      ],
      "license": "MIT",
      "dependencies": {
        "nanoid": "^3.3.20",
        "picocolors": "^1.1.1",
        "source-map-js": "^1.3.0"
      },
      "engines": {
        "node": "^10 || ^12 || >=14"
      }
    },
    "node_modules/prismjs": {
      "version": "1.30.0",
      "resolved": "https://registry.npmjs.org/prismjs/-/prismjs-1.30.0.tgz",
      "integrity": "sha512-DEvV2ZF2r2/63V+tK8hQvrR2ZGn10srHbXviTlcv7Kpzw8jWiNTqbVgjO3IY8RxrrOUF8VPMQQFysYYYv0YZxw==",
      "license": "MIT",
      "engines": {
        "node": ">=6"
      }
    },
    "node_modules/process-ancestry": {
      "version": "0.1.0",
      "resolved": "https://registry.npmjs.org/process-ancestry/-/process-ancestry-0.1.0.tgz",
      "integrity": "sha512-tGqJW/UnclpYASFcM6Xh8D8l/BMtaQ9+CSG0vlJSJTcdMM4lDRv4c6H0Pdcsfted+bVczdYSfk2fdukg2gQkZg==",
      "license": "MIT",
      "engines": {
        "node": ">=18.0.0"
      }
    },
    "node_modules/property-information": {
      "version": "7.2.0",
      "resolved": "https://registry.npmjs.org/property-information/-/property-information-7.2.0.tgz",
      "integrity": "sha512-IAtzIB6sUiWaJYrX9smp3V46pBGbBeLFRGdh25kg1334VcBlD8HzhPeNIWQH9zhGmo2itIe25EHt9dQP7G5hmg==",
      "license": "MIT",
      "funding": {
        "type": "github",
        "url": "https://github.com/sponsors/wooorm"
      }
    },
    "node_modules/radix3": {
      "version": "1.1.2",
      "resolved": "https://registry.npmjs.org/radix3/-/radix3-1.1.2.tgz",
      "integrity": "sha512-b484I/7b8rDEdSDKckSSBA8knMpcdsXudlE/LNL639wFoHKwLbEkQFZHWEYwDC0wa0FKUcCY+GAF73Z7wxNVFA==",
      "license": "MIT"
    },
    "node_modules/readdirp": {
      "version": "5.1.1",
      "resolved": "https://registry.npmjs.org/readdirp/-/readdirp-5.1.1.tgz",
      "integrity": "sha512-Kko+Y5XQ6fM+Ce3dq3m9YGxnacYZYl9cA1wZjaF3Vbry2L3i1qVg8+CAgNPsXRArPMUMCaOR7oa9Nqntc43JKA==",
      "license": "MIT",
      "engines": {
        "node": ">= 20.19.0"
      },
      "funding": {
        "type": "individual",
        "url": "https://paulmillr.com/funding/"
      }
    },
    "node_modules/regex": {
      "version": "6.1.0",
      "resolved": "https://registry.npmjs.org/regex/-/regex-6.1.0.tgz",
      "integrity": "sha512-6VwtthbV4o/7+OaAF9I5L5V3llLEsoPyq9P1JVXkedTP33c7MfCG0/5NOPcSJn0TzXcG9YUrR0gQSWioew3LDg==",
      "license": "MIT",
      "dependencies": {
        "regex-utilities": "^2.3.0"
      }
    },
    "node_modules/regex-recursion": {
      "version": "6.0.2",
      "resolved": "https://registry.npmjs.org/regex-recursion/-/regex-recursion-6.0.2.tgz",
      "integrity": "sha512-0YCaSCq2VRIebiaUviZNs0cBz1kg5kVS2UKUfNIx8YVs1cN3AV7NTctO5FOKBA+UT2BPJIWZauYHPqJODG50cg==",
      "license": "MIT",
      "dependencies": {
        "regex-utilities": "^2.3.0"
      }
    },
    "node_modules/regex-utilities": {
      "version": "2.3.0",
      "resolved": "https://registry.npmjs.org/regex-utilities/-/regex-utilities-2.3.0.tgz",
      "integrity": "sha512-8VhliFJAWRaUiVvREIiW2NXXTmHs4vMNnSzuJVhscgmGav3g9VDxLrQndI3dZZVVdp0ZO/5v0xmX516/7M9cng==",
      "license": "MIT"
    },
    "node_modules/resolve-pkg-maps": {
      "version": "1.0.0",
      "resolved": "https://registry.npmjs.org/resolve-pkg-maps/-/resolve-pkg-maps-1.0.0.tgz",
      "integrity": "sha512-seS2Tj26TBVOC2NIc2rOe2y2ZO7efxITtLZcGSOnHHNOQ7CkiUBfw0Iw2ck6xkIhPwLhKNLS8BO+hEpngQlqzw==",
      "license": "MIT",
      "funding": {
        "url": "https://github.com/privatenumber/resolve-pkg-maps?sponsor=1"
      }
    },
    "node_modules/retext-smartypants": {
      "version": "6.2.0",
      "resolved": "https://registry.npmjs.org/retext-smartypants/-/retext-smartypants-6.2.0.tgz",
      "integrity": "sha512-kk0jOU7+zGv//kfjXEBjdIryL1Acl4i9XNkHxtM7Tm5lFiCog576fjNC9hjoR7LTKQ0DsPWy09JummSsH1uqfQ==",
      "license": "MIT",
      "dependencies": {
        "@types/nlcst": "^2.0.0",
        "nlcst-to-string": "^4.0.0",
        "unist-util-visit": "^5.0.0"
      },
      "funding": {
        "type": "opencollective",
        "url": "https://opencollective.com/unified"
      }
    },
    "node_modules/rolldown": {
      "version": "1.5.1",
      "resolved": "https://registry.npmjs.org/rolldown/-/rolldown-1.5.1.tgz",
      "integrity": "sha512-KWyt0TfYKmhdnGQk1+fXT2KWrH6bwdBL3hbUk4or2hA5NO3pVaKSY4905CwzntZi1pXIp9tcKNazviqlm0JAwQ==",
      "license": "MIT",
      "dependencies": {
        "@oxc-project/types": "=0.163.0",
        "@rolldown/pluginutils": "^1.0.0"
      },
      "bin": {
        "rolldown": "bin/cli.mjs"
      },
      "engines": {
        "node": "^20.19.0 || >=22.12.0"
      },
      "optionalDependencies": {
        "@rolldown/binding-android-arm-eabi": "1.5.1",
        "@rolldown/binding-android-arm64": "1.5.1",
        "@rolldown/binding-darwin-arm64": "1.5.1",
        "@rolldown/binding-darwin-x64": "1.5.1",
        "@rolldown/binding-freebsd-x64": "1.5.1",
        "@rolldown/binding-linux-arm-gnueabihf": "1.5.1",
        "@rolldown/binding-linux-arm64-gnu": "1.5.1",
        "@rolldown/binding-linux-arm64-musl": "1.5.1",
        "@rolldown/binding-linux-ppc64-gnu": "1.5.1",
        "@rolldown/binding-linux-s390x-gnu": "1.5.1",
        "@rolldown/binding-linux-x64-gnu": "1.5.1",
        "@rolldown/binding-linux-x64-musl": "1.5.1",
        "@rolldown/binding-openharmony-arm64": "1.5.1",
        "@rolldown/binding-wasm32-wasi": "1.5.1",
        "@rolldown/binding-win32-arm64-msvc": "1.5.1",
        "@rolldown/binding-win32-x64-msvc": "1.5.1"
      }
    },
    "node_modules/satteri": {
      "version": "0.11.7",
      "resolved": "https://registry.npmjs.org/satteri/-/satteri-0.11.7.tgz",
      "integrity": "sha512-xDOSxkc1ew3z3IovIjmsqJaVHRXTGYJkPvx0LL/U6o90km8kSU+pmrZVvnWd5creJeE0UnvMEienlkPuYQdJaA==",
      "license": "MIT",
      "dependencies": {
        "@types/estree-jsx": "^1.0.5",
        "@types/hast": "^3.0.5",
        "@types/mdast": "^4.0.4",
        "@types/unist": "^3.0.3"
      },
      "optionalDependencies": {
        "@bruits/satteri-android-arm64": "0.11.7",
        "@bruits/satteri-darwin-arm64": "0.11.7",
        "@bruits/satteri-darwin-x64": "0.11.7",
        "@bruits/satteri-freebsd-x64": "0.11.7",
        "@bruits/satteri-linux-arm64-gnu": "0.11.7",
        "@bruits/satteri-linux-arm64-musl": "0.11.7",
        "@bruits/satteri-linux-x64-gnu": "0.11.7",
        "@bruits/satteri-linux-x64-musl": "0.11.7",
        "@bruits/satteri-wasm32-wasi": "0.11.7",
        "@bruits/satteri-win32-arm64-msvc": "0.11.7",
        "@bruits/satteri-win32-x64-msvc": "0.11.7"
      }
    },
    "node_modules/sax": {
      "version": "1.6.1",
      "resolved": "https://registry.npmjs.org/sax/-/sax-1.6.1.tgz",
      "integrity": "sha512-42tBVwLWnaQvW5zc4HbZrTuWccECCZfBi92FDuwtqxasH+JbPB3/FOKb1m222K42R4WxuxzzMsTswfzgtSu64Q==",
      "license": "BlueOak-1.0.0",
      "engines": {
        "node": ">=11.0.0"
      }
    },
    "node_modules/semver": {
      "version": "7.8.6",
      "resolved": "https://registry.npmjs.org/semver/-/semver-7.8.6.tgz",
      "integrity": "sha512-9lpSSU4Mly3mrtruwLs1eLK6+gzbzqeBFwRNjIjE+9LuDpWdYctrQlQ3ej1Ilgi7gknpsTRnPoLP8DpCHqHIJw==",
      "license": "ISC",
      "optional": true,
      "bin": {
        "semver": "bin/semver.js"
      },
      "engines": {
        "node": ">=10"
      }
    },
    "node_modules/sharp": {
      "version": "0.35.6",
      "resolved": "https://registry.npmjs.org/sharp/-/sharp-0.35.6.tgz",
      "integrity": "sha512-6MTx2/BiKtKIqmYG49Rovjaw9pSk/CM8w4Dy6gMCPFKw+ZpK/icwIJQnEGlkIzCR+HS4arUBzxNM6sE9CgNyeA==",
      "license": "Apache-2.0",
      "optional": true,
      "dependencies": {
        "@img/colour": "^1.1.0",
        "detect-libc": "^2.1.2",
        "semver": "^7.8.6"
      },
      "engines": {
        "node": ">=20.9.0"
      },
      "funding": {
        "url": "https://opencollective.com/libvips"
      },
      "optionalDependencies": {
        "@img/sharp-darwin-arm64": "0.35.6",
        "@img/sharp-darwin-x64": "0.35.6",
        "@img/sharp-freebsd-wasm32": "0.35.6",
        "@img/sharp-libvips-darwin-arm64": "1.3.5",
        "@img/sharp-libvips-darwin-x64": "1.3.5",
        "@img/sharp-libvips-linux-arm": "1.3.5",
        "@img/sharp-libvips-linux-arm64": "1.3.5",
        "@img/sharp-libvips-linux-ppc64": "1.3.5",
        "@img/sharp-libvips-linux-riscv64": "1.3.5",
        "@img/sharp-libvips-linux-s390x": "1.3.5",
        "@img/sharp-libvips-linux-x64": "1.3.5",
        "@img/sharp-libvips-linuxmusl-arm64": "1.3.5",
        "@img/sharp-libvips-linuxmusl-x64": "1.3.5",
        "@img/sharp-linux-arm": "0.35.6",
        "@img/sharp-linux-arm64": "0.35.6",
        "@img/sharp-linux-ppc64": "0.35.6",
        "@img/sharp-linux-riscv64": "0.35.6",
        "@img/sharp-linux-s390x": "0.35.6",
        "@img/sharp-linux-x64": "0.35.6",
        "@img/sharp-linuxmusl-arm64": "0.35.6",
        "@img/sharp-linuxmusl-x64": "0.35.6",
        "@img/sharp-webcontainers-wasm32": "0.35.6",
        "@img/sharp-win32-arm64": "0.35.6",
        "@img/sharp-win32-ia32": "0.35.6",
        "@img/sharp-win32-x64": "0.35.6"
      },
      "peerDependenciesMeta": {
        "@types/node": {
          "optional": true
        }
      }
    },
    "node_modules/shiki": {
      "version": "4.6.1",
      "resolved": "https://registry.npmjs.org/shiki/-/shiki-4.6.1.tgz",
      "integrity": "sha512-5DTMpgkOtBExDcBueXJZ/KcJ9CJtmrlg43cRn/5NMpAHqVfArgwFWatKpG4aJw48t3lv+/8edZ/i/ieYpzaIRA==",
      "license": "MIT",
      "dependencies": {
        "@shikijs/core": "4.6.1",
        "@shikijs/engine-javascript": "4.6.1",
        "@shikijs/engine-oniguruma": "4.6.1",
        "@shikijs/langs": "4.6.1",
        "@shikijs/themes": "4.6.1",
        "@shikijs/types": "4.6.1",
        "@shikijs/vscode-textmate": "^10.1.0",
        "@types/hast": "^3.0.5"
      },
      "engines": {
        "node": ">=20"
      }
    },
    "node_modules/sisteransi": {
      "version": "2.0.1",
      "resolved": "https://registry.npmjs.org/sisteransi/-/sisteransi-2.0.1.tgz",
      "integrity": "sha512-Xeg0ma58PRiVJnAZKotI4Re8LKcjRIvle3ynYviPguyb7NVYgMqnhCf0zQxxkKj26vxL0ZPsC9cicDyRDeZbwA==",
      "license": "MIT",
      "engines": {
        "node": ">=20"
      }
    },
    "node_modules/smol-toml": {
      "version": "1.9.1",
      "resolved": "https://registry.npmjs.org/smol-toml/-/smol-toml-1.9.1.tgz",
      "integrity": "sha512-j7WyPdf0CJoutMzMoPLF/bVXHtKZIT9Rb4eGeEbWw8X2t5oirjPgpL+OpaENZrILYaXqYwnVH+qgUwVbl+pUJQ==",
      "license": "BSD-3-Clause",
      "engines": {
        "node": ">= 18"
      },
      "funding": {
        "url": "https://github.com/sponsors/cyyynthia"
      }
    },
    "node_modules/source-map-js": {
      "version": "1.3.0",
      "resolved": "https://registry.npmjs.org/source-map-js/-/source-map-js-1.3.0.tgz",
      "integrity": "sha512-pdUVfIWcK0kCgK831ibqkZDcL7I9zljjOu0TQFnA+fiQ6y1CYqYB7RkTOHHO45FGMg5P/Mvk/+4ToQ7gAYAL5Q==",
      "license": "BSD-3-Clause",
      "engines": {
        "node": ">=6.0.0"
      }
    },
    "node_modules/space-separated-tokens": {
      "version": "2.0.2",
      "resolved": "https://registry.npmjs.org/space-separated-tokens/-/space-separated-tokens-2.0.2.tgz",
      "integrity": "sha512-PEGlAwrG8yXGXRjW32fGbg66JAlOAwbObuqVoJpv/mRgoWDQfgH1wDPvtzWyUSNAXBGSk8h755YDbbcEy3SH2Q==",
      "license": "MIT",
      "funding": {
        "type": "github",
        "url": "https://github.com/sponsors/wooorm"
      }
    },
    "node_modules/stringify-entities": {
      "version": "4.0.5",
      "resolved": "https://registry.npmjs.org/stringify-entities/-/stringify-entities-4.0.5.tgz",
      "integrity": "sha512-jNuI2fNNw5ecxrWmgm90R3iH0Kc/94AQwoQWoSUYphWzvmUA2pjFG34H56Z7Z3FkvH3FpYwwewKAa97oQnPFhw==",
      "license": "MIT",
      "dependencies": {
        "character-entities-html4": "^2.0.0",
        "character-entities-legacy": "^3.0.0"
      },
      "funding": {
        "type": "github",
        "url": "https://github.com/sponsors/wooorm"
      }
    },
    "node_modules/svgo": {
      "version": "4.1.0",
      "resolved": "https://registry.npmjs.org/svgo/-/svgo-4.1.0.tgz",
      "integrity": "sha512-bkxnTg1kSU0guhIBmibA6UUhrQmPVA1XsQLN+ylCd+UWzbnLkySOcXpyk1mrl05f+pcaCx2eHb+sp6BgMZWX+Q==",
      "license": "MIT",
      "dependencies": {
        "commander": "^11.1.0",
        "css-select": "^6.0.0",
        "css-tree": "^3.0.1",
        "css-what": "^7.0.0",
        "csso": "^5.0.5",
        "picocolors": "^1.1.1",
        "sax": "1.6.1"
      },
      "bin": {
        "svgo": "bin/svgo.js"
      },
      "engines": {
        "node": ">=16"
      },
      "funding": {
        "type": "opencollective",
        "url": "https://opencollective.com/svgo"
      }
    },
    "node_modules/tiny-inflate": {
      "version": "1.0.3",
      "resolved": "https://registry.npmjs.org/tiny-inflate/-/tiny-inflate-1.0.3.tgz",
      "integrity": "sha512-pkY1fj1cKHb2seWDy0B16HeWyczlJA9/WW3u3c4z/NiWDsO3DOU5D7nhTLE9CF0yXv/QZFY7sEJmj24dK+Rrqw==",
      "license": "MIT"
    },
    "node_modules/tinyclip": {
      "version": "1.0.3",
      "resolved": "https://registry.npmjs.org/tinyclip/-/tinyclip-1.0.3.tgz",
      "integrity": "sha512-nTv2raKFMzGG6JJp0lpNDsRPdfFE6UHlu2rVEjXo8vkx1ZS3LW2CVXqIaLu8xZlu+6tbFs9V58Qc/Jmk/Ii7wA==",
      "license": "MIT",
      "engines": {
        "node": "^16.14.0 || >= 17.3.0"
      }
    },
    "node_modules/tinyexec": {
      "version": "1.5.1",
      "resolved": "https://registry.npmjs.org/tinyexec/-/tinyexec-1.5.1.tgz",
      "integrity": "sha512-ncVVchJeBcLMSNzA59tp8kx2Z6KYoQxMexzwWxBAA5NctPBN2iJxAlfRAgIGAnnTCevY3MPO0MA2aPE070LYfw==",
      "license": "MIT",
      "engines": {
        "node": ">=18"
      }
    },
    "node_modules/tinyglobby": {
      "version": "0.2.17",
      "resolved": "https://registry.npmjs.org/tinyglobby/-/tinyglobby-0.2.17.tgz",
      "integrity": "sha512-wXR/dYpcqKmfWpEdZjiKJOwCNFndD0DMnrW/cYjVGttEkBfVgcLFHoNrlj47mjOVic9yyNu65alsgF4NQyTa2g==",
      "license": "MIT",
      "dependencies": {
        "fdir": "^6.5.0",
        "picomatch": "^4.0.4"
      },
      "engines": {
        "node": ">=12.0.0"
      },
      "funding": {
        "url": "https://github.com/sponsors/SuperchupuDev"
      }
    },
    "node_modules/tinyps": {
      "version": "0.5.2",
      "resolved": "https://registry.npmjs.org/tinyps/-/tinyps-0.5.2.tgz",
      "integrity": "sha512-sYhvdbpuo2rGE7u/jPUMiZz4H2LCaOodUtRD9ot4DLNFQbr884g9zozoJnxLI+1r4hXqWkmdHUl8Yig2Rllxxw==",
      "license": "MIT"
    },
    "node_modules/trim-lines": {
      "version": "3.0.1",
      "resolved": "https://registry.npmjs.org/trim-lines/-/trim-lines-3.0.1.tgz",
      "integrity": "sha512-kRj8B+YHZCc9kQYdWfJB2/oUl9rA99qbowYYBtr4ui4mZyAQ2JpvVBd/6U2YloATfqBhBTSMhTpgBHtU0Mf3Rg==",
      "license": "MIT",
      "funding": {
        "type": "github",
        "url": "https://github.com/sponsors/wooorm"
      }
    },
    "node_modules/trough": {
      "version": "2.2.0",
      "resolved": "https://registry.npmjs.org/trough/-/trough-2.2.0.tgz",
      "integrity": "sha512-tmMpK00BjZiUyVyvrBK7knerNgmgvcV/KLVyuma/SC+TQN167GrMRciANTz09+k3zW8L8t60jWO1GpfkZdjTaw==",
      "license": "MIT",
      "funding": {
        "type": "github",
        "url": "https://github.com/sponsors/wooorm"
      }
    },
    "node_modules/tslib": {
      "version": "2.9.1",
      "resolved": "https://registry.npmjs.org/tslib/-/tslib-2.9.1.tgz",
      "integrity": "sha512-a4Ux9VKuIMHsOS7ENbEq6hK2ZGYIT27Rtl0E4eD9KqwxhKiQeMZE/9xb3IdYwWaSOyIBQLExhQgXDTYoiCxnWA==",
      "license": "0BSD",
      "optional": true
    },
    "node_modules/ufo": {
      "version": "1.6.4",
      "resolved": "https://registry.npmjs.org/ufo/-/ufo-1.6.4.tgz",
      "integrity": "sha512-JFNbkD1Svwe0KvGi8GOeLcP4kAWQ609twvCdcHxq1oSL8svv39ZuSvajcD8B+5D0eL4+s1Is2D/O6KN3qcTeRA==",
      "license": "MIT"
    },
    "node_modules/ultrahtml": {
      "version": "1.7.0",
      "resolved": "https://registry.npmjs.org/ultrahtml/-/ultrahtml-1.7.0.tgz",
      "integrity": "sha512-2xRd0VHoAQE4M+vF/DvFFB7pUV0ZxTW1TLi7lHQWnF/Sb5TPeEUV/l+hxcNnGO00ZXGnR0voCMmYRKQf+rvJ2g==",
      "license": "MIT"
    },
    "node_modules/uncrypto": {
      "version": "0.1.3",
      "resolved": "https://registry.npmjs.org/uncrypto/-/uncrypto-0.1.3.tgz",
      "integrity": "sha512-Ql87qFHB3s/De2ClA9e0gsnS6zXG27SkTiSJwjCc9MebbfapQfuPzumMIUMi38ezPZVNFcHI9sUIepeQfw8J8Q==",
      "license": "MIT"
    },
    "node_modules/undici": {
      "version": "8.14.1",
      "resolved": "https://registry.npmjs.org/undici/-/undici-8.14.1.tgz",
      "integrity": "sha512-mZ8eZekRw1Cv94xAigmXNwZJqvLz8VSt4w61TYkf61twqjTMog818vNzOIbnnuUeyWE5VrKQHG3607WVwRHEGQ==",
      "license": "MIT",
      "engines": {
        "node": ">=22.19.0"
      }
    },
    "node_modules/unified": {
      "version": "11.0.5",
      "resolved": "https://registry.npmjs.org/unified/-/unified-11.0.5.tgz",
      "integrity": "sha512-xKvGhPWw3k84Qjh8bI3ZeJjqnyadK+GEFtazSfZv/rKeTkTjOJho6mFqh2SM96iIcZokxiOpg78GazTSg8+KHA==",
      "license": "MIT",
      "dependencies": {
        "@types/unist": "^3.0.0",
        "bail": "^2.0.0",
        "devlop": "^1.0.0",
        "extend": "^3.0.0",
        "is-plain-obj": "^4.0.0",
        "trough": "^2.0.0",
        "vfile": "^6.0.0"
      },
      "funding": {
        "type": "opencollective",
        "url": "https://opencollective.com/unified"
      }
    },
    "node_modules/unifont": {
      "version": "1.1.0",
      "resolved": "https://registry.npmjs.org/unifont/-/unifont-1.1.0.tgz",
      "integrity": "sha512-fWARrC4E8FNwJWtoWTPiJl8+xWkTaGS7FzZtBXePKe1bVg2gpNF8xVK09565lS+HznP6fWCX0l4KRg0uexD5AA==",
      "license": "MIT",
      "dependencies": {
        "css-tree": "^3.1.0",
        "fnv1a-64": "^0.1.2",
        "undici": "^8.0.0"
      }
    },
    "node_modules/unist-util-is": {
      "version": "6.0.1",
      "resolved": "https://registry.npmjs.org/unist-util-is/-/unist-util-is-6.0.1.tgz",
      "integrity": "sha512-LsiILbtBETkDz8I9p1dQ0uyRUWuaQzd/cuEeS1hoRSyW5E5XGmTzlwY1OrNzzakGowI9Dr/I8HVaw4hTtnxy8g==",
      "license": "MIT",
      "dependencies": {
        "@types/unist": "^3.0.0"
      },
      "funding": {
        "type": "opencollective",
        "url": "https://opencollective.com/unified"
      }
    },
    "node_modules/unist-util-position": {
      "version": "5.0.0",
      "resolved": "https://registry.npmjs.org/unist-util-position/-/unist-util-position-5.0.0.tgz",
      "integrity": "sha512-fucsC7HjXvkB5R3kTCO7kUjRdrS0BJt3M/FPxmHMBOm8JQi2BsHAHFsy27E0EolP8rp0NzXsJ+jNPyDWvOJZPA==",
      "license": "MIT",
      "dependencies": {
        "@types/unist": "^3.0.0"
      },
      "funding": {
        "type": "opencollective",
        "url": "https://opencollective.com/unified"
      }
    },
    "node_modules/unist-util-stringify-position": {
      "version": "4.0.0",
      "resolved": "https://registry.npmjs.org/unist-util-stringify-position/-/unist-util-stringify-position-4.0.0.tgz",
      "integrity": "sha512-0ASV06AAoKCDkS2+xw5RXJywruurpbC4JZSm7nr7MOt1ojAzvyyaO+UxZf18j8FCF6kmzCZKcAgN/yu2gm2XgQ==",
      "license": "MIT",
      "dependencies": {
        "@types/unist": "^3.0.0"
      },
      "funding": {
        "type": "opencollective",
        "url": "https://opencollective.com/unified"
      }
    },
    "node_modules/unist-util-visit": {
      "version": "5.2.0",
      "resolved": "https://registry.npmjs.org/unist-util-visit/-/unist-util-visit-5.2.0.tgz",
      "integrity": "sha512-fpsYs/VVoZxfGY9/j3FQpZmN8wdLJaV1Pt38AaJNZu9uKIHcFU3halCdBveEq1HGKO1OEfJY65w1zvoFV1b3qQ==",
      "license": "MIT",
      "dependencies": {
        "@types/unist": "^3.0.0",
        "unist-util-is": "^6.0.0",
        "unist-util-visit-parents": "^6.1.0"
      },
      "funding": {
        "type": "opencollective",
        "url": "https://opencollective.com/unified"
      }
    },
    "node_modules/unist-util-visit-parents": {
      "version": "6.1.0",
      "resolved": "https://registry.npmjs.org/unist-util-visit-parents/-/unist-util-visit-parents-6.1.0.tgz",
      "integrity": "sha512-vKXxz6O38sKDj1mtx/k2cWvkkFBuYGx6uGrlzBkVeWCRF/F8sdI0j3Wbkz/5rVNRRuVc8UrgRdbCxNhmYXgP3w==",
      "license": "MIT",
      "dependencies": {
        "@types/unist": "^3.0.0",
        "unist-util-is": "^6.0.0"
      },
      "funding": {
        "type": "opencollective",
        "url": "https://opencollective.com/unified"
      }
    },
    "node_modules/unstorage": {
      "version": "1.17.6",
      "resolved": "https://registry.npmjs.org/unstorage/-/unstorage-1.17.6.tgz",
      "integrity": "sha512-gjKtcmn/KwZuJZO9o2sc0esAQnhmTw0LviDHwevTXbJMYs0dRTp8ZEEWXHU0vTpzbN3cA0yxlTeyXssMp3zDqw==",
      "license": "MIT",
      "dependencies": {
        "anymatch": "^3.1.3",
        "chokidar": "^5.0.0",
        "destr": "^2.0.5",
        "h3": "^1.15.11",
        "lru-cache": "^11.5.3",
        "node-fetch-native": "^1.6.7",
        "ofetch": "^1.5.1",
        "ufo": "^1.6.4"
      },
      "peerDependencies": {
        "@azure/app-configuration": "^1.8.0",
        "@azure/cosmos": "^4.2.0",
        "@azure/data-tables": "^13.3.0",
        "@azure/identity": "^4.6.0",
        "@azure/keyvault-secrets": "^4.9.0",
        "@azure/storage-blob": "^12.26.0",
        "@capacitor/preferences": "^6 || ^7 || ^8",
        "@deno/kv": ">=0.9.0",
        "@netlify/blobs": "^6.5.0 || ^7.0.0 || ^8.1.0 || ^9.0.0 || ^10.0.0 || ^11.0.0",
        "@planetscale/database": "^1.19.0",
        "@upstash/redis": "^1.34.3",
        "@vercel/blob": ">=0.27.1",
        "@vercel/functions": "^2.2.12 || ^3.0.0",
        "@vercel/kv": "^1 || ^2 || ^3",
        "aws4fetch": "^1.0.20",
        "db0": ">=0.2.1",
        "idb-keyval": "^6.2.1",
        "ioredis": "^5.4.2",
        "uploadthing": "^7.4.4"
      },
      "peerDependenciesMeta": {
        "@azure/app-configuration": {
          "optional": true
        },
        "@azure/cosmos": {
          "optional": true
        },
        "@azure/data-tables": {
          "optional": true
        },
        "@azure/identity": {
          "optional": true
        },
        "@azure/keyvault-secrets": {
          "optional": true
        },
        "@azure/storage-blob": {
          "optional": true
        },
        "@capacitor/preferences": {
          "optional": true
        },
        "@deno/kv": {
          "optional": true
        },
        "@netlify/blobs": {
          "optional": true
        },
        "@planetscale/database": {
          "optional": true
        },
        "@upstash/redis": {
          "optional": true
        },
        "@vercel/blob": {
          "optional": true
        },
        "@vercel/functions": {
          "optional": true
        },
        "@vercel/kv": {
          "optional": true
        },
        "aws4fetch": {
          "optional": true
        },
        "db0": {
          "optional": true
        },
        "idb-keyval": {
          "optional": true
        },
        "ioredis": {
          "optional": true
        },
        "uploadthing": {
          "optional": true
        }
      }
    },
    "node_modules/verkit": {
      "version": "0.5.0",
      "resolved": "https://registry.npmjs.org/verkit/-/verkit-0.5.0.tgz",
      "integrity": "sha512-u4J1hr6Y+C/hit34GwL3eIcUf3wngT8TlYUjK7tk0jxydKLAq3sYvifjdTDA6U3KCKRcQCQDGf/srjxfZF3l7g==",
      "license": "MIT",
      "engines": {
        "node": ">=18.12.0"
      },
      "funding": {
        "url": "https://github.com/sponsors/sxzz"
      }
    },
    "node_modules/vfile": {
      "version": "6.0.3",
      "resolved": "https://registry.npmjs.org/vfile/-/vfile-6.0.3.tgz",
      "integrity": "sha512-KzIbH/9tXat2u30jf+smMwFCsno4wHVdNmzFyL+T/L3UGqqk6JKfVqOFOZEpZSHADH1k40ab6NUIXZq422ov3Q==",
      "license": "MIT",
      "dependencies": {
        "@types/unist": "^3.0.0",
        "vfile-message": "^4.0.0"
      },
      "funding": {
        "type": "opencollective",
        "url": "https://opencollective.com/unified"
      }
    },
    "node_modules/vfile-message": {
      "version": "4.0.4",
      "resolved": "https://registry.npmjs.org/vfile-message/-/vfile-message-4.0.4.tgz",
      "integrity": "sha512-66ycRswIkNmHH9PHku7ADtv5RVwgIrOcuv3J8Svz6h4qgGRrKVa+9/neuKyJZUXyOpYwLTvS+whZ4R2urHHgQg==",
      "license": "MIT",
      "dependencies": {
        "@types/unist": "^3.0.0",
        "unist-util-stringify-position": "^4.0.0"
      },
      "funding": {
        "type": "opencollective",
        "url": "https://opencollective.com/unified"
      }
    },
    "node_modules/vite": {
      "version": "8.4.4",
      "resolved": "https://registry.npmjs.org/vite/-/vite-8.4.4.tgz",
      "integrity": "sha512-UTXAyqEBRcwJNo562rfFirbxBDHRJg7RbYGBdSDsBp+UyZQqc3aOX39Mi0ga4gPT8T0/9w8lMTaDC/RTaJO+RQ==",
      "license": "MIT",
      "dependencies": {
        "lightningcss": "^1.33.0",
        "picomatch": "^4.0.7",
        "postcss": "^8.5.35",
        "rolldown": "~1.5.0",
        "tinyglobby": "^0.2.17"
      },
      "bin": {
        "vite": "bin/vite.js"
      },
      "engines": {
        "node": "^20.19.0 || >=22.12.0"
      },
      "funding": {
        "url": "https://github.com/vitejs/vite?sponsor=1"
      },
      "optionalDependencies": {
        "fsevents": "~2.3.3",
        "napi-windows-process-start-time": "^0.1.0"
      },
      "peerDependencies": {
        "@types/node": "^20.19.0 || >=22.12.0",
        "@vitejs/devtools": "^0.7.1 || ^0.8.0 || ^0.9.0",
        "esbuild": "^0.27.0 || ^0.28.0",
        "jiti": ">=1.21.0",
        "less": "^4.0.0",
        "sass": "^1.70.0",
        "sass-embedded": "^1.70.0",
        "stylus": ">=0.54.8",
        "sugarss": "^5.0.0",
        "terser": "^5.16.0",
        "tsx": "^4.8.1",
        "yaml": "^2.4.2"
      },
      "peerDependenciesMeta": {
        "@types/node": {
          "optional": true
        },
        "@vitejs/devtools": {
          "optional": true
        },
        "esbuild": {
          "optional": true
        },
        "jiti": {
          "optional": true
        },
        "less": {
          "optional": true
        },
        "sass": {
          "optional": true
        },
        "sass-embedded": {
          "optional": true
        },
        "stylus": {
          "optional": true
        },
        "sugarss": {
          "optional": true
        },
        "terser": {
          "optional": true
        },
        "tsx": {
          "optional": true
        },
        "yaml": {
          "optional": true
        }
      }
    },
    "node_modules/vitefu": {
      "version": "1.1.4",
      "resolved": "https://registry.npmjs.org/vitefu/-/vitefu-1.1.4.tgz",
      "integrity": "sha512-qbEIDswfXH3x3IYRMScl/bf1AVW0dn7Z8qkr7g7nohkusfuC7tcFa7t5EoTOz60AunosLM9sDrDjHxsX+Up+CQ==",
      "license": "MIT",
      "workspaces": [
        "tests/deps/*",
        "tests/projects/*",
        "tests/projects/workspace/packages/*"
      ],
      "peerDependencies": {
        "vite": "^3.0.0 || ^4.0.0 || ^5.0.0 || ^6.0.0 || ^7.0.0 || ^8.0.0"
      },
      "peerDependenciesMeta": {
        "vite": {
          "optional": true
        }
      }
    },
    "node_modules/xxhash-wasm": {
      "version": "1.1.0",
      "resolved": "https://registry.npmjs.org/xxhash-wasm/-/xxhash-wasm-1.1.0.tgz",
      "integrity": "sha512-147y/6YNh+tlp6nd/2pWq38i9h6mz/EuQ6njIrmW8D1BS5nCqs0P6DG+m6zTGnNz5I+uhZ0SHxBs9BsPrwcKDA==",
      "license": "MIT"
    },
    "node_modules/yaml": {
      "version": "2.9.1",
      "resolved": "https://registry.npmjs.org/yaml/-/yaml-2.9.1.tgz",
      "integrity": "sha512-3NxN8+78OdzbT7C/WjGsyfPAtJaN3FNDsWxv7Y7mcDsT/oOmgW8BpyQQFFBnvZE3j9Y2Sdz1ULFLezL7Eb2yFw==",
      "license": "ISC",
      "bin": {
        "yaml": "bin.mjs"
      },
      "engines": {
        "node": ">= 14.6"
      },
      "funding": {
        "url": "https://github.com/sponsors/eemeli"
      }
    },
    "node_modules/yocto-queue": {
      "version": "1.2.2",
      "resolved": "https://registry.npmjs.org/yocto-queue/-/yocto-queue-1.2.2.tgz",
      "integrity": "sha512-4LCcse/U2MHZ63HAJVE+v71o7yOdIe4cZ70Wpf8D/IyjDKYQLV5GD46B+hSTjJsvV5PztjvHoU580EftxjDZFQ==",
      "license": "MIT",
      "engines": {
        "node": ">=12.20"
      },
      "funding": {
        "url": "https://github.com/sponsors/sindresorhus"
      }
    },
    "node_modules/zod": {
      "version": "4.6.7",
      "resolved": "https://registry.npmjs.org/zod/-/zod-4.6.7.tgz",
      "integrity": "sha512-g8W2D2kU6a8untc053fX1uVBKzM7yqAxW/3zwk83+6RyF2+SKOuV+c0wBDhUwzV1PaGapmZH+rmcUzPf+3CGwg==",
      "license": "MIT",
      "funding": {
        "url": "https://github.com/sponsors/colinhacks"
      }
    },
    "node_modules/zwitch": {
      "version": "2.0.4",
      "resolved": "https://registry.npmjs.org/zwitch/-/zwitch-2.0.4.tgz",
      "integrity": "sha512-bXE4cR/kVZhKZX/RjPEflHaKVhUVl85noU3v6b8apfQEc1x4A+zBxjZ4lN8LqGd6WZ3dl98pY4o717VFmoPp+A==",
      "license": "MIT",
      "funding": {
        "type": "github",
        "url": "https://github.com/sponsors/wooorm"
      }
    }
  }
}

```


## `package.json`

```json
{
  "name": "site-scaffold",
  "type": "module",
  "version": "0.0.1",
  "engines": {
    "node": ">=22.23.4"
  },
  "scripts": {
    "dev": "astro dev",
    "build": "astro build",
    "preview": "astro preview",
    "astro": "astro"
  },
  "dependencies": {
    "astro": "^7.5.2"
  }
}
```


## `public/favicon.ico`

_Binary file (655 bytes). Base64:_

```text
iVBORw0KGgoAAAANSUhEUgAAACAAAAAgCAMAAABEpIrGAAAA/FBMVEUAAAAAAACHh4dFRUUSEhIjIyPi4uIAAADExMQAAAAAAAAAAADw8PA0NDS1tbUAAAClpaVmZmYAAADx8fEAAABmZmaWlpZWVlZ2dnYSEhK2trZ3d3empqYuDBdnZ2dBEUF1HT3HMnCUJV1qG0k9DxxdGUuJJXmXl5chCSIfCA3ROMnRM125Ll6gJ118IXRKEiAfCA6FIlN6IGh3HUfLNI4/EDBaFjNMFDMPBAnHM3QgCBNcGEYfCBMuCxy2MKr////kOpjmO6fkOpnmO6jnPLfnPLbpPcbjOpLrPtbuQOzfN3HiOYviOYneN2rjOpHlO6DnPK/oPL7qPc7gOHk0vSv5AAAAP3RSTlPlAPLr5uj8rPg511b+6ver9e5y/XPv9O3w5/fw9eru6/L89fDr7vPz6Oj8/vr38u3o9PLy/Ovv7ef86O7o6vhIdwIeAAABA0lEQVR42n3T124DIRAF0DvLFm+PHSd2eu+995Dee/7/XyIttrOsB84DQozQZUYCRGEQgRfERKAmLJqEGFYhAljp5dRRPPREKPOlUgNPyC4XrHHZ5YAzkkhpzRiS/wQYtaKUFesS+nlFZUC1MmhMqMMxZfidBoVKQlVanI8CnQyXH0IdwHCxG+MTPACCHUWrdJqo1xgSehlOZQhJ1m556pabinaW+HoPwkXFpIeqiWkoU+DNv8zMzp0tLF4+L4O18v77dnV9//C0CoO19Y2Pz6/vn00YbG1j5+b2bhcWe4/7B9BE0By+Hll/Bo5PTlGWI4Tu/AJlMagBiwaBKM7Bi/KQ6A82EjDunK7k5QAAAABJRU5ErkJggg==
```


## `public/favicon.svg`

```xml
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 32 32">
  <rect width="32" height="32" rx="6" fill="#1F1D24"/>
  <circle cx="11.5" cy="16" r="5.25" stroke="#F4F2F8" stroke-width="1.4" fill="none"/>
  <circle cx="20.5" cy="16" r="5.25" stroke="#B8AECF" stroke-width="1.4" fill="none"/>
</svg>

```


## `public/og-default.svg`

```xml
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1200 630">
  <defs>
    <style>
      .serif { font-family: Georgia, 'Times New Roman', serif; }
      .sans { font-family: Arial, Helvetica, sans-serif; }
    </style>
  </defs>
  <rect width="1200" height="630" fill="#F1EFF6"/>
  <rect x="72" y="72" width="1056" height="486" fill="none" stroke="#D8D8D2" stroke-width="1"/>
  <circle cx="960" cy="300" r="170" fill="none" stroke="#6D5E8E" stroke-width="1" opacity="0.35"/>
  <circle cx="960" cy="300" r="110" fill="none" stroke="#1C1F1D" stroke-width="1" opacity="0.15"/>
  <circle cx="960" cy="300" r="6" fill="#6D5E8E"/>
  <text x="110" y="150" class="sans" font-size="18" fill="#6D5E8E" letter-spacing="6">SISRA TECHNOLOGIES</text>
  <text x="110" y="290" class="serif" font-size="86" fill="#1C1F1D">Technology that fits</text>
  <text x="110" y="385" class="serif" font-size="86" fill="#6E6878" font-style="italic">the way you work.</text>
  <text x="110" y="470" class="sans" font-size="24" fill="#5E5968">Software, digital products &amp; talent solutions — Hyderabad, India</text>
  <line x1="110" y1="520" x2="210" y2="520" stroke="#6D5E8E" stroke-width="2"/>
</svg>

```


## `public/robots.txt`

```text
User-agent: *
Allow: /

Sitemap: https://sisiratechnologies.com/sitemap.xml

```


## `public/sitemap.xml`

```xml
<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
  <url><loc>https://sisiratechnologies.com/</loc></url>
  <url><loc>https://sisiratechnologies.com/about/</loc></url>
  <url><loc>https://sisiratechnologies.com/services/</loc></url>
  <url><loc>https://sisiratechnologies.com/products/</loc></url>
  <url><loc>https://sisiratechnologies.com/products/menuai/</loc></url>
  <url><loc>https://sisiratechnologies.com/products/flathisab/</loc></url>
  <url><loc>https://sisiratechnologies.com/careers/</loc></url>
  <url><loc>https://sisiratechnologies.com/contact/</loc></url>
  <url><loc>https://sisiratechnologies.com/privacy/</loc></url>
  <url><loc>https://sisiratechnologies.com/terms/</loc></url>
</urlset>

```


## `research/AGENT_SKILLS.md`

```md
# Phase 2 — Agent Skills Evaluation

- Checked: 17 Dec 2026
- Deliverable for `02_AGENT_SKILLS_AND_REFERENCE_RESEARCH.md` §A–B, E.

## 1. Agent environment (determined before installing anything)

- Agent: OpenCode **v2.6.1** (`/Users/ktvramanujam/.opencode/bin/opencode`).
- Skill discovery (per official docs fetched at https://opencode.ai/docs/skills): global `~/.config/opencode/skills` (+ compatibility `~/.claude/skills`, `~/.agents/skills`); project `.opencode/skills` (+ `.claude/skills`, `.agents/skills`). A skill is a directory containing `SKILL.md`; the directory name is the skill ID.
- Pre-existing global skills lived in `~/.config/opencode/skills/` (trading-related) and `~/.claude/skills/` (`material-3`, `material-thinking`, `paperclip`). **UI UX Pro Max was not installed** in any location before Phase 2.
- No project `.opencode/skills/` existed. Python 3.14.8 and Node v26.8.1 / npm 11.19.0 are available.

## 2. Mandatory skill — UI UX Pro Max: verified and installed

| Item | Evidence (checked 17 Dec 2026) |
|---|---|
| Repository | https://github.com/nextlevelbuilder/ui-ux-pro-max-skill — public, MIT license, default branch `main`, actively maintained (latest push 17 Dec 2026; 164,826 stars, 17.3k forks as returned by the GitHub API). |
| Skill identity | `skill.json`: name `ui-ux-pro-max`, version **2.15.0**, MIT, author NextLevelBuilder. Repo `SKILL.md` lives at `.claude/skills/ui-ux-pro-max/SKILL.md` (frontmatter description present — required for OpenCode discovery/autoinvoke listing). |
| Version pin | Latest GitHub release **v2.15.0** (2026-08-13). Repo HEAD at check time: `b8120d26abb98dd435d8fdc47f780e44475b357b` (“docs(swiftui): update two dead Apple documentation links”), 2026-12-17. |
| Documented install methods | README documents: Claude marketplace plugin; `gh skill install … .claude/skills/ui-ux-pro-max`; and CLI (recommended): `npm install -g ui-ux-pro-max-cli` then `uipro init --ai <platform>` — with **`opencode` explicitly listed** as supported in both Skill Mode and the CLI platform list. `skill.json` install field: `npx ui-ux-pro-max-cli init --ai {{platform}}`. |
| Method used | Project-local (not global): `npx -y ui-ux-pro-max-cli init --ai opencode` run in the repo root on 17 Dec 2026. Installer output: “Installing for: OpenCode (.opencode/skills/) … UI/UX Pro Max installed successfully!” Exit code 0. No global packages installed; `npx` cache only. |
| Installed result | `.opencode/skills/` — **172 files, ~4.8 MB**, containing 7 skills (see §3). CLI reported version **2.15.0** (`ui-ux-pro-max-cli --version`; `versions` lists v2.15.0 as latest). |
| Discovery verified | After install, OpenCode listed the new skills as available (system-confirmed: `ui-ux-pro-max`, `brand`, `design-system`, `ui-styling`, `design`, `banner-design`, `slides`). The `skill` tool then loaded `ui-ux-pro-max` successfully, returning its full `SKILL.md` and base directory `.opencode/skills/ui-ux-pro-max`. |
| Function verified | `python3 .opencode/skills/ui-ux-pro-max/scripts/search.py` executed successfully (Python 3 stdlib only, no network): (1) `--design-system` smoke query “corporate technology company website” returned a complete pattern/style/color/typography output; (2) `--domain ux` queries “error summary validation” and “mobile-first responsive layout” returned on-topic, implementation-ready guidance. The smoke-test design output was **not persisted or adopted** — it is a generic corporate-blue/orange suggestion used only to prove the tool runs (see §5 warning). |
| Discrepancies recorded | (a) README lists `uipro init --dry-run`, but CLI v2.15.0 `init --help` has no dry-run flag (unknown-option error confirmed) — so no dry run was possible. (b) Installed template counts (79 styles/50 active, 192 palettes, 119 UX guidelines, 22 stacks) lag repo `main`/`skill.json` counts (80/51, 194, 141). Runtime truth is the installed v2.15.0 copy; recorded here so later phases do not cite main-branch numbers. |

### How the skill will be applied (per its `SKILL.md` workflow)

- **Phase 3:** Step 2 `--design-system` searches to inform (not dictate) each of the three visual directions; targeted `--domain` searches for style/typography/color per direction. Skill's own Query Contract applies: one dominant intent, 2–5 terms, verify fit, retry once if off-topic, never persist unverified output.
- **Phase 4:** Design-token and component guidance via the bundled `design-system` skill (§3) plus `ui-ux-pro-max` Quick Reference §§1–10 (priority: accessibility → touch → performance → style → layout → typography/color → animation → forms → navigation → charts).
- **Phases 7–8:** Pre-delivery checklist (contrast 4.5:1, visible focus, ≥44px touch targets, reduced-motion, 375/768/1024/1440px checks, no emoji icons) and focused `ux` searches for form error handling, focus management, and responsive pitfalls.

## 3. Bundled companion skills installed alongside (evaluated, on-demand only)

The documented OpenCode installer installs a bundle of 7 skills, not just `ui-ux-pro-max`. They are already on disk; no separate install decision was needed. To control context overhead, none should be loaded unless a phase specifically needs it:

| Skill ID | Distinct value | Verdict for this project |
|---|---|---|
| `ui-ux-pro-max` | Searchable styles/palettes/typography/UX rules + design-system generator + stack guidance (incl. `html-tailwind`, `react`, `astro`, `shadcn`). | **Primary. Use in Phases 3, 4, 7, 8.** |
| `design-system` | Three-layer token architecture (primitive→semantic→component), component specs, Tailwind integration. | **Use on demand in Phase 4** for token structure. Overlaps with hueyexe candidate (§4) — prefer this one (already installed). |
| `brand` | Voice framework, messaging, visual-identity and consistency checklists, asset organisation. | **Use on demand in Phase 3** (positioning/tone) and Phase 4 (identity consistency). Checklists only; it must not invent brand facts about Sisira. |
| `ui-styling` | shadcn/ui (Radix + Tailwind) component/theming/accessibility guidance. | **Conditional:** load only if Phase 5 chooses React + Tailwind/shadcn. Irrelevant if the stack is Astro/static HTML. |
| `design` | Logo/CIP/icon/banner generation, largely via external AI image services (Gemini). | **Do not use to generate Sisira's logo, icons-as-brand-assets, or imagery.** Fabricated/generated brand assets would violate the pack's truthfulness rules and the owner-asset blocker (B4). Reference reading only, if at all. |
| `banner-design` | Social/ad/hero banners with AI-generated visuals. | Not needed for the corporate website scope. Skip. |
| `slides` | HTML presentation generation. | Not needed. Skip. |

## 4. Additional candidate skills — evaluated, none installed blindly

| Candidate (as listed in pack) | Verification performed | Findings | Verdict |
|---|---|---|---|
| Frontend Design / Vercel — https://github.com/vercel-labs/agent-eval | GitHub API + README + tree listing; read nested `frontend-design/SKILL.md` head. | **The pack's label is misleading:** this repo is `@vercel/agent-eval`, an agent-evaluation harness (Node 22+, needs `AI_GATEWAY_API_KEY`/`VERCEL_TOKEN`), not an installable frontend-design skill. It merely contains a playground sample skill `frontend-design` (“avoid generic AI aesthetics… commit to a BOLD aesthetic direction”) with license deferred to a `LICENSE.txt`, plus `vercel-react-best-practices` and `web-design-guidelines` samples. 284 stars, pushed 14 Dec 2026, no repo-level license detected via API. | **Do not install.** Its anti-generic-AI guidance aligns with the pack and is noted as reading residue only. No invented install command substituted. |
| Better React Web UI — https://github.com/aladicf/better-react-web-ui | GitHub API + tree (796 files) + LICENSE read. | A bundle of many micro-skills (`.agents/skills/a11y`, `adapt`, `animate`, `arrange`, `audit`, `bolder`, `clarify`, `colorize`, `critique`, `data-viz`, …). 6 stars, 0 forks, pushed Sep 2026. License is **custom non-MIT** (“based on MIT but…”): forks must remain free/public source-available and may not be sold as a proprietary product — restrictions incompatible with using it inside a client deliverable without legal review. React-specific before Phase 5 chooses any stack. | **Reject for now.** Heavy overlap with `ui-ux-pro-max`; licensing friction; premature stack lock-in. Revisit only if Phase 5 chooses React and license is re-checked. |
| Design Systems & Frontend Architecture — https://www.skills.sh/hueyexe/frontend-agent-skills/design-systems-frontend-architecture | skills.sh page fetched in full; GitHub API (MIT, 29 stars, pushed Aug 2026); repo tree confirms `design-systems-frontend-architecture/SKILL.md` + references. Page shows 843 installs and Pass audits (Gen Agent Trust Hub, Socket, Snyk). Documented install: `npx skills add https://github.com/hueyexe/frontend-agent-skills --skill design-systems-frontend-architecture`. | Legitimate, well-scoped skill: tokens, component contracts, governance, anti-patterns (`references/anti-patterns.md`, `checklists.md`, `decision-prompts.md`, `principle-cards.md`). But its core value (token architecture + component documentation) is already covered by the installed bundled `design-system` skill and will be governed by pack Phase 4 deliverables. | **Do not install now** (avoid duplicate/conflicting token guidance). Named fallback: install in Phase 4 only if governance depth beyond the bundled skill is needed, via the documented command above. |
| React Frontend Skills — https://github.com/PyModel/react-frontend-skills | GitHub API + tree (840 files, 15+ skills: `react`, `nextjs`, `shadcn`, `tailwind`, `typescript`, `playwright`, `tdd`, `ui-design`, `msw`, …). MIT, 63 stars, pushed 2 Dec 2026. | Maintained and React 19 / Next.js 16 / TypeScript 7 flavoured, with an MCP server and release tooling. Valuable **iff** Phase 5 selects React/Next.js — which is undecided (a static/Astro build may better fit Cloudflare Free + performance). Installing now would pre-empt the architecture decision and add large context surface. | **Defer.** Re-evaluate after Phase 5; if React is chosen, consider only the `playwright` and `tdd` skills for Phase 8, not the whole pack. |
| Frontend Testing — https://www.skills.sh/vesviet/agent-skills/frontend-testing | skills.sh page fetched; audit badges Pass ×3. Page: only **5 installs**, repo 6 stars, first seen Oct 2026. | Content mandates Playwright v1.48+ web-first automation, MSW v2 interception, WCAG 2.2 AA zero-violation CI gates, font-stabilised visual regression, pairwise viewport/theme matrices, 4-phase flake debugging. Sound ideas, but disproportionate process for a mostly-static marketing site, and tied to a client-heavy app model. | **Do not install.** Borrow its Phase 8 concepts (multi-viewport checks, accessibility gate, visual review) as a manual checklist in `qa/TEST_REPORT.md` instead. |

## 5. Recommended minimal skill set

1. **`ui-ux-pro-max` (installed, v2.15.0, project-local)** — primary design intelligence for Phases 3–4 and QA checklists in 7–8. *Caution recorded from the smoke test:* its default corporate query returned a generic blue-primary/orange-CTA system — exactly the template look the pack forbids. Per the skill's own contract, dataset output is a recommendation to verify against Sisira's Phase 3 directions, never an instruction overriding pack guardrails.
2. **`design-system` (bundled, on-demand)** — token architecture for Phase 4.
3. **`brand` (bundled, on-demand)** — voice/consistency checklists for Phases 3–4.
4. **`ui-styling` (bundled, conditional)** — only if Phase 5 picks Tailwind/shadcn.

Everything else: reference-only (agent-eval's nested `frontend-design`, hueyexe design-systems, vesviet testing concepts) or deferred pending Phase 5 (PyModel React skills). This keeps one coherent guidance source, avoids conflicting token/component doctrines, and minimises context overhead — skills load by ID only when a phase needs them.

Update path when needed: `npx ui-ux-pro-max-cli update` (project) — re-verify counts/version after any update and amend this file.

```


## `research/COMPANY_PROFILE.md`

```md
# Phase 1 — Company Profile (what can credibly be said today)

- Checked: 17 Dec 2026
- Evidence detail: see `COMPANY_VERIFICATION.md`. Nothing in this profile invents clients, revenue, employees, certifications, awards, or case studies — none were found.

## 1. Identity in one paragraph

**Sisira Technologies Private Limited** is a young private limited company incorporated on **27 February 2025** with the Registrar of Companies (ROC), Hyderabad, Telangana. Its registered classification is NIC 78100 (employment activities / employment placement agencies), with authorised capital of ₹10,00,000 and paid-up capital of ₹1,00,000. Its public website has, since before incorporation paperwork was finalised, presented it as a talent-solutions startup that also offers software-flavoured services (digital transformation, rapid prototyping, skill development). A credible new website must reconcile those two stories — registered employment-placement activity vs. technology-services ambition — with the owner, rather than papering over the gap.

## 2. Positioning — separated by evidence level

### A. Claims explicitly present on the current company website (unverified beyond the site itself)

| Claim area | What the live site says |
|---|---|
| Talent solutions | Recruitment, staffing, professional development; “connecting organizations with top-tier talent”; AI-powered talent matching, skill assessment, culture-fit evaluation, rapid deployment. |
| Digital transformation | Cloud migration strategy, agile implementation, DevOps practices, digital workflow optimization; “Modern technology integration”. |
| Skill development | Customized training programs, emerging-technology focus, hands-on workshops, continuous learning. |
| Software/product-flavoured approach | Modern Development, Startup Solutions, Rapid Prototyping (MVP), Creative Solutions, Innovation Lab; “strong technical background with modern tech stack expertise”. |
| Engagement claims | “Risk-Free Partnership” with flexible/performance-based agreements; fresh perspective of a young startup; results-focused. |
| Careers | Junior HR Associate opening (Hyderabad/Remote) and generic culture/benefits claims. Existence/currency unverified; ID predates incorporation. |
| Proof points | **None.** No clients, logos, testimonials, metrics, employee counts, awards, or certifications appear on the site. |

### B. Claims independently corroborated outside the website

- Legal registration facts (name, CIN, incorporation date, ROC, capital, NIC 78100, Hyderabad registered office) are consistent across multiple MCA-derived third-party databases (ZaubaCorp, InstaFinancials, VerifyVista and others). See `COMPANY_VERIFICATION.md` for per-item confidence.
- NIC 78100 is described as “Employment Activities” / employment placement agencies by InstaFinancials and VerifyVista. This matches the website's talent-solutions emphasis.

### C. Proposed future positioning (from the Agent Pack — NOT confirmed offerings)

Per `03_BRAND_AND_DESIGN_EXPLORATION.md` and `06_CONTENT_AND_PRODUCT_CONCEPTS.md`, candidate territories include digital product engineering, custom software/web applications, AI-enabled business solutions, cloud/data solutions, digital transformation, and technology talent solutions — plus five labelled **product concepts**: MenuAI, FlatHisab, TalentMatch AI, BizFlow, and CloudPulse. Each must be marked “Confirmed current offering”, “Existing website claim requiring confirmation”, or “Proposed capability / future offering” in Phase 3. None may be presented as a deployed product or client project.

### D. Unknowns requiring company confirmation

See the numbered owner-question list in `COMPANY_VERIFICATION.md` §5. The load-bearing ones: which services are actually delivered today; whether any real client projects can be shown; current MCA filing/status position; which email/phone/address are public and monitored; whether the social profiles and the careers opening are real; and whether the company operates from the registered address or elsewhere.

## 3. The NIC 78100 question (read carefully)

NIC 78100 covers employment placement activities. That is the activity recorded at incorporation; it is **not** proof that the company is legally confined to placement work, and equally it is **not** proof that software development, cloud, or AI services are within its registered objects. The Memorandum/Articles objects clause was not retrieved in Phase 1 (no MCA master-data document was obtained). The website must therefore:

- describe talent/recruitment services confidently only after owner confirmation;
- describe technology services as the owner's confirmed offerings (or proposed capabilities) — never imply a registration, certification, or licence that has not been evidenced; and
- have the owner/CA confirm the objects clause before any service page makes a regulated-sounding claim.

## 4. Audiences the site must serve

1. **Prospective clients** commissioning software/talent work — need credible services, a believable way of working, and a real contact path. This is the primary aim per the instruction pack and the recorded preference in `.commandcode/taste/taste.md` (“attracting clients to commission projects”).
2. **Candidates** — need honest careers information: real openings only, or a clearly-labelled speculative application route.
3. **Partners/diligence checkers** — will cross-check CIN/status/contact details; the site should not contradict the registry.

## 5. What the new website must never claim without new evidence

Client relationships or logos; testimonials; revenue, growth, or adoption numbers; employee/team size; years of experience (the company is incorporated in 2025 — any “years” claim based on pre-incorporation activity needs owner explanation); certifications/partnerships; live product users; hiring volumes; or awards. “AI-powered” claims (e.g., talent matching) from the current site must be re-confirmed or reframed as concepts/decision-support.

## 6. Tone/assets today

- **Voice on the live site:** enthusiastic startup (“fresh”, “new is our strength”); acceptable raw material, but the pack requires specific, concise, human copy without empty superlatives.
- **Visual identity today:** blue/purple gradient Tailwind theme, Inter font, glass/blur cards, Unsplash stock photography, Firebase-hosted JPG logo, default Vite favicon. This is precisely the generic look the pack says to avoid. Nothing visual should be carried over except possibly the logo artwork itself — and only once the owner supplies the original file and confirms rights.

```


## `research/COMPANY_VERIFICATION.md`

```md
# Phase 1 — Company Verification Ledger

- Checked: 17 Dec 2026 (all web checks performed this date unless a source's own “as on” date is noted)
- Rule applied (per `01_REPOSITORY_AND_COMPANY_RESEARCH.md`): third-party databases are leads, not authority. MCA's own site could not be retrieved in this environment (see §4), so legal facts below are **corroborated across independent MCA-derived sources** but are not yet verified against a primary MCA master-data pull. Director personal details are intentionally omitted.

## 1. Source inventory (attempted)

| Source | URL | Result |
|---|---|---|
| Company website | https://sisiratechnologies.com/ | **Retrieved directly.** Live, HTTP 200 via Netlify. Content extracted from served bundles (see `REPOSITORY_AUDIT.md` §3). |
| ZaubaCorp | https://www.zaubacorp.com/SISIRA-TECHNOLOGIES-PRIVATE-LIMITED-U78100TS2025PTC194763 | **Retrieved.** Page states “As on: 2026-07-13”. Financials/directors/charges locked behind paid report. |
| InstaFinancials | https://www.instafinancials.com/company/sisira-technologies-private-limited-U78100TS2025PTC194763/company-overview | **Retrieved.** “Last Updated: 16-May-2025”. Financial summaries subscription-locked. |
| VerifyVista (additional MCA-derived source found via search) | https://verifyvista.com/company/sisira-technologies-private-limited/U78100TS2025PTC194763 | **Retrieved.** Cites MCA21; registry record date 6 Sep 2025; page updated 17 Dec 2026. Reports a different status label (see §3). |
| The Company Check | https://www.thecompanycheck.com/company/sisira-technologies-private-limited/U78100TS2025PTC194763 | **Inaccessible to the fetcher** — returns a Cloudflare browser-check page. Search snippet only: active private limited company, established 27 Feb 2025, Hyderabad. Snippet-level evidence only; do not cite as verified. |
| MCA (Ministry of Corporate Affairs) | https://www.mca.gov.in/ | **Could not be retrieved** in this environment. No primary MCA master data was obtained in Phase 1. Owner/CA should supply a current master-data extract (see §5). |
| LinkedIn company page (claimed on live site) | https://www.linkedin.com/company/sisira-technologies | **Could not be retrieved** (fetch failed). Existence not independently verified. |
| Other MCA-derived aggregators (search snippets) | finexo.in, compfilings.com, corporatedir.com, sparkzont.com, falconebiz.com, rectopages.com | Snippets consistent on name/CIN/date/capital. Used only as concordance, not as primary citations. |

## 2. Verified / corroborated facts

“Safe to publish?” means safe for the new website **subject to owner confirmation in §5** where stated. Aggregator agreement raises confidence but does not replace an MCA pull.

| # | Item | Exact value found | Sources (type) | Confidence | Safe to publish? |
|---|---|---|---|---|---|
| 1 | Legal name | SISIRA TECHNOLOGIES PRIVATE LIMITED | ZaubaCorp (3rd-party, MCA-derived); InstaFinancials (3rd-party); VerifyVista (3rd-party, citing MCA21) | High — unanimous concordance | Yes, as legal name — owner to confirm trading style (“Sisira Technologies”) |
| 2 | CIN | U78100TS2025PTC194763 | All three retrieved sources + search concordance | High | Yes (footer/legal pages), owner-confirmed |
| 3 | Registration number | 194763 (final segment of CIN) | ZaubaCorp; InstaFinancials | High | Only if needed; normally cite CIN, not registration no. alone |
| 4 | Incorporation date | 27 February 2025 | ZaubaCorp; InstaFinancials; VerifyVista | High | Yes — “Incorporated 2025” is credible for About/legal; avoid implying longer history |
| 5 | ROC / jurisdiction | ROC Hyderabad; CIN “TS” = Telangana | ZaubaCorp; InstaFinancials; VerifyVista | High | Yes, city/state level |
| 6 | Company type | Private limited, non-government, company limited by shares, unlisted | ZaubaCorp; InstaFinancials | High | Yes |
| 7 | Authorised capital | ₹10,00,000 (₹10 lakh) | ZaubaCorp; InstaFinancials; VerifyVista | High | **Not recommended** as marketing copy. Capital ≠ revenue. Only if owner wants it in legal footer. |
| 8 | Paid-up capital | ₹1,00,000 (₹1 lakh) | ZaubaCorp; InstaFinancials; VerifyVista | High | As above — do not headline. Never present as turnover/funding. |
| 9 | NIC code / activity | 78100 — “Employment Activities” / employment placement agencies | InstaFinancials (“main line of business is Employment Activities”); VerifyVista (NIC 78100); ZaubaCorp activity field blank in free view | Medium-high for the code; **low for current actual business mix** | Publish nothing about NIC on marketing pages. Use only to scope services honestly (see `COMPANY_PROFILE.md` §3). Objects clause still unseen. |
| 10 | Registered office | H.NO.11-20-43/212, Rajarajeswari Apartments, Hyderabad, Telangana 500035, India | ZaubaCorp; InstaFinancials (identical) | High that this is the **registered** address on record; unknown whether current/intended-public | **No — not without explicit owner confirmation.** It is a residential apartment address. Default for the new site: “Hyderabad, Telangana” only, until owner confirms in writing (see §5 Q4). |
| 11 | Company status | **Conflicting** — see §3 | ZaubaCorp: Active (as on 2026-07-13). InstaFinancials: Active (updated 16-May-2025). VerifyVista: “Inactive For E-Filing” (registry record 6 Sep 2025) | **Unresolved** | **No status claim until resolved** with MCA master data / CA (see §5 Q1). |
| 12 | Previous names/CINs | None | InstaFinancials | Medium | Not needed for the site |
| 13 | Directors on record | 2 current directors appointed at incorporation | VerifyVista count; aggregator snippets | Medium (count only) | **Do not publish names/DINs** and do not use as website content. Count itself is not marketing material. |
| 14 | Financials / filings | No balance-sheet date on record; no financial statements filed yet per VerifyVista (incorporated Feb 2025); ZaubaCorp/InstaFinancials figures subscription-locked | ZaubaCorp; InstaFinancials; VerifyVista | Medium | **Publish no financial claims.** Any “growth/revenue” copy would be fabrication. |
| 15 | Public email (aggregator) | sisiratechnologies@gmail.com | InstaFinancials only. ZaubaCorp email field blank; VerifyVista: “Own-domain email: no” | Low-medium | **No.** Single-source, free-mail domain. Owner must nominate the public monitored inbox (see §5 Q3). |
| 16 | Website emails (live site) | privacy@sisira.com; legal@sisira.com | Live site bundle (company website, primary for “what the site says”) | High that the site says this; **unknown** whether mailboxes exist/are monitored; domain differs from sisiratechnologies.com | **No** until owner confirms these domains/mailboxes are controlled (see §5 Q3). |
| 17 | Phone | None found anywhere | Live site (full bundle text searched); aggregators (no phone in retrieved views) | High (absence) | Publish none until owner supplies a real business number or confirms contact-form-only. Current US-style placeholder must not ship. |
| 18 | Domain/website | sisiratechnologies.com live on Netlify; www → apex 301 | Direct retrieval + response headers, 17 Dec 2026 | High | Yes. Domain control/DNS transfer for Cloudflare is a Phase 9 authorisation item. |
| 19 | Social profiles | LinkedIn /company/sisira-technologies; X @SisiraTech; Facebook /SisiraTechnologies (as listed in live site JSON-LD) | Live site only | **Low — unverified** | **No** until owner confirms each URL is theirs and monitored (see §5 Q6). |
| 20 | Clients, revenue, headcount, certifications, awards, case studies | **None found** in any source retrieved | Website (full text), all aggregators | High (absence in public record) | **Must not be claimed.** See `COMPANY_PROFILE.md` §5. |

## 3. The status conflict — why it matters and what it does not mean

- ZaubaCorp (page “As on: 2026-07-13”) and InstaFinancials (updated 16-May-2025) describe the company as **Active**.
- VerifyVista (citing MCA21, registry record date 6 Sep 2025) labels it **“Inactive For E-Filing”** and states no financial statements have been filed yet.

These labels are not necessarily contradictory: “Active” typically means the company has not been struck off/dissolved, while “inactive for e-filing” generally signals that annual filings (financial statements/annual return) are overdue or not yet recorded — common for a Feb-2025 incorporation whose first AOC-4/MGT-7 cycle may still be pending or missed. Phase 1 **does not** determine which filings are due or overdue; that is a CA/MCA-master-data question.

Website consequence: until the owner/CA confirms the current master-data status and filing position, the new site must make **no claim** about compliance status, and legal/footer copy must be reviewed against the confirmed position. This does not block Phase 2 (skills/references), but it is a blocker for publishing legal pages (Phase 7).

## 4. Sources that could not be used (recorded honestly)

- **MCA (mca.gov.in)** — fetch failed in this environment; no primary registry document obtained. All legal facts above are therefore corroborated-third-party, pending an owner-supplied MCA master-data extract.
- **The Company Check** — bot-check page only; snippet-level concordance noted, not relied upon.
- **LinkedIn / X / Facebook profiles** — not retrieved; treated as unverified claims originating from the current site's structured data.
- **Paid report contents** (ZaubaCorp/InstaFinancials financials, charges, director details) — not purchased or accessed; nothing in this ledger depends on them, and no director personal data was reproduced.

## 5. Questions requiring company-owner confirmation (blockers marked ◆)

- ◆ **Q1. MCA status & filings:** Please share a current MCA master-data extract (or CA confirmation) — company status, last AOC-4/MGT-7 filed, and whether anything is overdue. Needed before any status/legal copy.
- ◆ **Q2. Objects/services:** What is in the MOA objects clause, and which of these are genuinely delivered today: recruitment/staffing, professional development/career support, custom software/web development, digital transformation (cloud/DevOps), AI solutions, skill-development training? Which are aspirations?
- ◆ **Q3. Public contact channels:** Which single email should the website publish (confirm control of `sisira.com` mailboxes vs. the Gmail address vs. a new `sisiratechnologies.com` mailbox)? Is there a business phone to publish, or form-only contact?
- ◆ **Q4. Address:** Is the Hyderabad apartment address still the registered office, and may it be published? If not, what city-level wording (“Hyderabad, Telangana”) or other public address should be used? Where does the team actually work?
- ◆ **Q5. Projects/proof:** Is there any real client work (even anonymised/NDA-safe) that can be shown with permission? The recorded preference to “showcase projects already done” cannot be honoured with invented work — if none can be shown, the site will use clearly labelled concept demonstrations per the pack.
- **Q6. Socials & brand assets:** Confirm LinkedIn/X/Facebook URLs (or provide correct ones), and supply original logo files (SVG/PNG), any brand colours/fonts, and photo assets the company owns. Confirm who owns the current Firebase-hosted logo.
- **Q7. Careers:** Is the Junior HR Associate (`HR-2024-001`) role still open? Are there other real openings, or should Careers use a speculative-application route?
- **Q8. Product concepts:** Confirm intent/names for MenuAI, FlatHisab (exact spelling), TalentMatch AI, BizFlow, CloudPulse — which should be prioritised, and is any of them an actual working prototype we may demonstrate?
- **Q9. Domain/DNS/hosting:** Who controls `sisiratechnologies.com` registration and DNS? Is migration from Netlify to Cloudflare (per pack) authorised in Phase 9, and who approves go-live?
- **Q10. Legal:** Who approves Privacy Policy/Terms content, and is the current template text approved to reuse as a starting point? Who is the data-protection contact for form submissions/resumes?

```


## `research/DESIGN_REFERENCES.md`

```md
# Phase 2 — Design References

- Checked: 17 Dec 2026
- Deliverable for `02_AGENT_SKILLS_AND_REFERENCE_RESEARCH.md` §C–E. Companion: `AGENT_SKILLS.md`.

## Method and honesty note

Every URL in §C of the pack was fetched over HTTP on 17 Dec 2026 and its title + H1/H2 heading text extracted from the served HTML (results summarised in §1). **No screenshots and no rendered-browser visual inspection were performed in this environment** — patterns below are structural/content patterns evidenced by the fetched markup and copy, plus the well-documented public behaviour of these sites. Where a fetch failed or returned only a JS shell, that is stated and no pattern is claimed from it. Nothing may be copied pixel-for-pixel in later phases; references are for patterns, and all imagery/code must be original or properly licensed (checked again at adoption in Phases 4–7).

## 1. Fetch log (17 Dec 2026)

HTTP 200 with headings extracted: Apple, Stripe (redirects to stripe.com/in), Linear, Vercel, Raycast, Awwwards, Landbook, One Page Love, Httpster, 21st.dev, Aceternity UI, Magic UI, shadcn/ui, Radix UI, React Bits, Google Fonts, Motion, GSAP, Realtime Colors, Huemint, LottieFiles.
Limited/JS-shell only (no reliable headings): Framer (no H1/H2 in first 300 KB), Fontshare (357-byte shell).
Redirect: `godly.website` → `recent.design` (“Recent — Design Inspiration”).
Failed: SiteInspire (HTTP 429 rate-limited), Coolors (HTTP 403 forbidden). Recorded, not retried into a claim.

## 2. Corporate / technology websites — patterns worth learning

### Stripe — https://stripe.com/
- **Evidence:** H1 “Financial infrastructure to grow your revenue…”; sequenced H2s “Flexible solutions for every business model.”, “The backbone of global commerce”, “Powering businesses of all sizes.”
- **Pattern:** One unambiguous proposition in the hero, then sections organised by *customer situation/model*, not by internal org-chart. Explanatory depth without clutter.
- **Use at Sisira:** Home page narrative spine (proposition → services by client need → products/concepts → capability evidence → contact CTA) and Services index grouping.
- **Do not copy:** Any payments/financial-infrastructure claims or copy; their scale proof points (volume stats, logos) — Sisira has none verified; heavy marketing JS/animation budget.
- **Licensing/impl:** Text and visuals are Stripe's; write original copy. Their gradient/illustration art direction must not be cloned.

### Linear — https://linear.app/
- **Evidence:** H1 “Where your teams plan, build, and review software”; H2 sequence walks a workflow (“Build on a shared foundation…”, “The best place to build with AI. Start, steer, and review agent work.”, “Review more than just code…”).
- **Pattern:** Page = one workflow story told in section-sized chapters, each with a focused UI visual. Product shown *in use*, in context.
- **Use at Sisira:** Product/concept detail pages (Phase 6 template: problem → workflow → UI preview → CTA “Discuss a similar product”) and the “How we work” approach section. This is the model for making MenuAI/FlatHisab mockups feel like real product narratives.
- **Do not copy:** Dark, dense dev-tool aesthetic as the default for a B2B services firm; presenting mock UI as a live product (Linear's UI is their real product — Sisira's must be labelled concept, per pack).
- **Licensing/impl:** Screenshots/trade dress are Linear's. Build original interface mockups.

### Vercel — https://vercel.com/
- **Evidence:** H1 “Agentic Infrastructure”; capability H2s “Build agents on infrastructure that thinks like them”, “Ship apps that scale from zero to millions instantly”, “Host platforms that serve every customer”; “Recently shipped” section.
- **Pattern:** Three parallel capability statements (build / ship / host) as an instantly scannable services taxonomy, plus a freshness rail.
- **Use at Sisira:** Services overview triptych and, cautiously, a “recently” treatment only for *real* dated items (none exist yet — do not fake a changelog).
- **Do not copy:** “Agentic infrastructure” positioning (Sisira is not an infra platform); scale/performance claims.

### Raycast — https://www.raycast.com/
- **Evidence:** H1 “Your shortcut to everything.”; H2s “It's not about saving time.”, “There's an extension for that.”, “Built for professionals like you.”
- **Pattern:** Benefit-led, audience-named section headlines; ecosystem framing (“extensions”) that makes a catalogue feel like a platform.
- **Use at Sisira:** Products/Concepts index framing (a small catalogue presented coherently) and audience-named service sections (“for growing businesses”, “for hiring teams”) — only audiences the owner confirms.
- **Do not copy:** Consumer-playful tone for service pages where credibility matters; any extension-count style claims.

### Apple — https://www.apple.com/
- **Evidence:** Minimal per-tile headlines (“Last-minute gifts they'll love.”, “iPhone”, “AirPods Pro 3”, “Endless entertainment.”) over large product imagery.
- **Pattern:** Extreme restraint — one idea per viewport, generous whitespace, typography carrying hierarchy. Proof that premium ≠ more sections.
- **Use at Sisira:** Direction C (Premium Minimalist) references in Phase 3; product tiles for concepts; whitespace discipline throughout.
- **Do not copy:** Hiding explanatory content behind minimal chrome (a services firm must explain offerings); product-only storytelling with no services/contact path; any Apple asset or trade dress.

### Framer — https://www.framer.com/
- **Evidence limit:** Homepage returned HTTP 200 but no H1/H2 in fetched markup (JS-rendered). No pattern is claimed from inspection.
- **Disposition:** Not used as evidence in Phase 3. If revisited, it requires rendered-browser inspection in Phase 8 tooling, not a URL fetch.

## 3. Galleries — how to use them in Phase 3 (not as asset sources)

| Gallery | Fetched evidence | Pattern / use | Guardrail |
|---|---|---|---|
| Awwwards — https://www.awwwards.com/ | “Site of the Day … Score 7.44 of 10”, Winners/Collections structure. | Juried quality bar + category collections: useful in Phase 3 to calibrate “premium” and to browse corporate/tech winners by category. | Award-chasing aesthetics often sacrifice readability/performance; Sisira's brief forbids decorative motion without purpose. Screenshots are not reusable assets. |
| Godly → Recent — https://godly.website/ (redirects to recent.design) | Title “Recent — Design Inspiration”, Browse/Resources/Design Jobs nav. | Fresh-examples feed for Phase 3 direction boards. | Note the redirect in any citation; do not cite “godly.website” content that no longer resolves there. |
| SiteInspire — https://www.siteinspire.com/ | **Fetch failed: HTTP 429.** | No pattern claimed. May be retried in Phase 3 with browser tooling. | — |
| Landbook — https://land-book.com/ | “website design inspiration gallery” landing. | Landing-page-specific gallery: useful for hero/CTA pattern comparisons per page type. | Landing-page optimised patterns still need Sisira-original copy and proof. |
| One Page Love — https://onepagelove.com/ | “Find inspiration in websites, sections, typefaces and templates”; “Latest websites” feed. | Section- and typeface-level browsing maps well to Phase 4 component/typography decisions. | One-page conventions don't fit a multi-page corporate site; borrow sections, not structure. |
| Httpster — https://httpster.net/ | “Website Design Inspiration” index (small, curated). | Independent/small-studio examples — closest in spirit to a young firm's credible-but-human look. | Curation is opinion; cross-check against Stripe/Linear discipline before adopting expressive patterns. |

## 4. Component / implementation references

| Reference | Pattern worth learning | Sisira use | Do not copy / licensing & impl concerns |
|---|---|---|---|
| shadcn/ui — https://ui.shadcn.com/ (“The Foundation for your Design System”) | Own-the-code component model built on Radix primitives + Tailwind; accessible by default (dialogs, menus, forms). | **If** Phase 5 chooses React+Tailwind: navigation dropdowns, mobile menu, contact/careers form controls, dialog states. Pairs with installed `ui-styling` skill. | Don't adopt a component library before the stack decision. Verify license/version at adoption time (Phase 5), don't assume. Registry `npx shadcn add` pulls third-party blocks — review each. |
| Radix UI — https://www.radix-ui.com/ | Unstyled, accessible behaviour primitives (focus management, ARIA semantics) separated from visual design. | Same conditional use as above; the accessibility behaviours (focus trap, escape, aria-expanded) are the pattern, regardless of library. | Primitives alone give no visual design — tokens/styles still come from Phase 4. Verify current package/license at adoption. |
| Aceternity UI — https://ui.aceternity.com/, Magic UI — https://magicui.design/, React Bits — https://reactbits.dev/ | Copy-paste animated landing components (beams, spotlights, marquees, magnetic buttons). Fetched H1s confirm the positioning (“React component library for beautiful landing pages”, “Free Animated React Components”). | At most, isolated, purposeful effects (e.g., one restrained hero treatment) **if** Phase 3 chooses an expressive direction. Default position: avoid. | These libraries are the epicentre of the generic-AI look the pack forbids (purple gradients, glow cards, motion for its own sake). Per-component licences vary — check each before any use; several are premium-gated. Any adopted effect needs reduced-motion support and a performance budget. |
| 21st.dev — https://21st.dev/ | Component/template marketplace (“12,000+ crafted UI”, “The inspiration layer for AI agents”). | Browse-only inspiration for component *ideas* in Phase 4. | Marketplace/paid components: do not ship others' paid code as Sisira's design; licensing and provenance per item. |
| Motion — https://motion.dev/ (formerly Framer Motion) | “Small APIs. Expressive interfaces.” Lightweight, React-first animation with reduced-motion respect. | **Preferred motion option if JS animation is justified** (scroll reveals, menu transitions) instead of heavier alternatives. Current live site already uses Framer Motion lineage. | Even light motion must be purposeful; validate bundle cost in Phase 5/8. Verify license at adoption. |
| GSAP — https://gsap.com/ (“Animate Anything”) | Scroll-triggered/choreographed animation powerhouse. | Reserve for a genuinely choreographed concept prototype (e.g., MenuAI ordering flow) if ever needed. | Overkill for marketing pages; payload + complexity. Default: do not use. |
| LottieFiles — https://lottiefiles.com/ | Tiny, “dev ready” JSON animations (“Motion Tokens”, interactive variants). | Only for owner-supplied or self-authored animations, if any. | Per-file licences vary widely (many restrict commercial use); runtime + payload cost. Default: avoid stock Lotties. |

## 5. Typography, colour, motion tooling

- **Google Fonts — https://fonts.google.com/:** Primary font source. The installed `ui-ux-pro-max` datasets already pair Google Fonts (74 pairings); Phase 4 will shortlist ≤2 families from there and verify each font's OFL status. Also self-host (subset woff2) for performance/privacy rather than hotlinking where practical — decides in Phase 5.
- **Fontshare — https://www.fontshare.com/:** Fetch returned only a 357-byte JS shell; no pattern claimed. Noted as an alternative source of distinctive grotesques (e.g. General Sans class) to evaluate properly in Phase 4 with per-font licence checks.
- **Realtime Colors — https://www.realtimecolors.com/ (“Visualize Your Colors & Fonts On a Real Site”):** Use in Phase 4 to pressure-test candidate palettes on realistic page mock content before locking tokens — pairs with the skill's 4.5:1 contrast rule.
- **Coolors — https://coolors.co/ (fetch failed HTTP 403) / Huemint — https://huemint.com/ (“AI color palette generator,” fetched OK):** Palette *exploration* only. Generated palettes frequently fail contrast/accessibility; every candidate must pass Realtime Colors + `ui-ux-pro-max` contrast checks before adoption. No palette ships raw from a generator.
- **Installed skill datasets** (`ui-ux-pro-max` data CSVs: styles, colours, typography, landing patterns): searchable starting hypotheses for Phase 3 — with the recorded caution that its default “corporate technology” output (blue + orange, Lexend/Source Sans) is a generic template the pack explicitly wants designs to move beyond, not a conclusion.

## 6. Cross-cutting conclusions for Phase 3

1. **Structure models:** Stripe (proposition → by-need sections) for Home/Services; Linear (workflow chapters + UI-in-context) for concept pages; Vercel (capability triptych) for the services overview; Apple (restraint/whitespace) as the premium-minimal yardstick.
2. **Explicitly rejected patterns** (pack §03-D, confirmed across references): purple/blue gradient hero with glow glass cards (the current live site's look), identical rounded-card grids repeated per section, fake dashboards presented as live products, stock handshake/team photography, oversized headings with no hierarchy payoff, motion/beams/spotlights as decoration.
3. **Human-made signal** (owner preference, `taste.md`): editorial specificity — named audiences, workflow storytelling, original UI mockups for concepts, real typography choices — over library-component assembly. The references that achieve this (Stripe, Linear) do it with structure and copy discipline, not effects; that is the bar for Phase 3.
4. **Licensing posture:** Reference sites contribute *patterns only*. Fonts: verified OFL per family in Phase 4. Components (if any): licence verified per item at Phase 5 adoption; marketplace/premium components avoided by default. Imagery: owner-supplied or self-created; no gallery screenshots, no unlicensed stock, no AI-fabricated “client” visuals.

```


## `research/REPOSITORY_AUDIT.md`

```md
# Phase 1 — Repository Audit

- Checked: 17 Dec 2026
- Repository path: `/Users/ktvramanujam/Desktop/sisiratech/webiste`
- Scope: local folder only. No git history exists to inspect.

## 1. What is actually in this repository

| Path | Contents | Assessment |
|---|---|---|
| `Sisira_Technologies_Website_Agent_Pack/` | 12 Markdown files, ~56 KB: `README_FIRST.md`, `00_MASTER_PLAN.md`, `01_`–`09_` phase docs, `PROJECT_STATUS_TEMPLATE.md` | Complete instruction pack. Read in full for Phase 1. Keep as-is. |
| `.commandcode/taste/taste.md` | 3 lines of remembered preferences | Not source code and not brand assets. Records: free-tier preference mentioning Supabase/Netlify; "human-made, not generic AI" preference; showcasing projects done. **Conflicts with the Agent Pack's Cloudflare target** — see Risks/open decisions. Treat as unverified preference, not instruction. |
| Parent folder `../sisiratech/` | Only `webiste/` and `.DS_Store` | No other local codebase, assets, or older site source found nearby. |

**Absent — there is no website codebase here:**

- Not a git repository (`git status` → “not a git repository”); no branches, commits, or remotes.
- No `package.json`, lockfile, framework config, `src/`, routes, components, or content files.
- No build/test/lint scripts, deployment config (`netlify.toml`, `wrangler.toml`, etc.), or `.env` files.
- No local assets: no logo files, photos, fonts, icons, favicon, or brand exports.
- No secrets found in the repository (nothing to leak, because there is no code/config at all).

**Conclusion: this is a greenfield build.** Nothing in this folder can be reused as code. The only reusable material is (a) the instruction pack and (b) the copy/claims inventory of the currently live website (Section 3).

## 2. Existing live website — technical inspection

Verified directly on 17 Dec 2026: `https://sisiratechnologies.com/` returns HTTP 200 from **Netlify** (`server: Netlify`, `x-nf-request-id`, Netlify Edge cache headers); `www.` 301-redirects to the apex domain. HSTS is set.

The live site is a client-rendered single-page app. Its HTML shell is 1,337 bytes with an empty `<div id="root">`; all content is in JS bundles. Evidence from the served `index.html` and bundles (filenames as served):

- **Stack (inferred from bundles, no source available):** Vite build (`/vite.svg` favicon, `modulepreload`), React + React Router, Framer Motion (`animations-*.js` chunk), Tailwind CSS (utility classes and Tailwind CSS variables in `index-*.css`, ~41 KB), `react-helmet-async` for meta/JSON-LD, Lucide-style icons in a `ui-*.js` chunk, Inter font from Google Fonts, light/dark theme persisted in `localStorage`.
- **Routes:** `/` (one long page: hero → about → approach → mission → why-us/services → contact form), `/careers`, `/privacy`, `/terms`, `*` → branded 404.
- **Defect found:** direct requests to `/privacy`, `/careers`, and an unknown path all return **HTTP 404** from Netlify — there is no SPA fallback/rewrite rule in effect. In-app navigation works, but refresh, bookmarks, shared links, and search-engine deep links to sub-pages are broken.
- **SEO:** title “Sisira Technologies - Expert Talent Solutions”, meta description, Open Graph/Twitter tags, canonical (built client-side), and Organization JSON-LD with `sameAs` social links are present. However content is JS-rendered, `robots.txt` points to a `sitemap.xml` whose `lastmod` is **2024-03-14** — before the company was incorporated (27 Feb 2025) — so the sitemap dates are stale/template leftovers. Sitemap lists only `/`, `/careers`, `/privacy`, `/terms`.
- **Favicon is still the default Vite logo** (`/vite.svg`) — the current site was never fully finished/branded.

## 3. Existing live website — content inventory (what it actually claims)

Extracted from the served JS bundle on 17 Dec 2026; this is a record of claims, not an endorsement of them:

- **Positioning:** “Expert Talent Solutions”; meta description: “recruitment, staffing, and professional development solutions, connecting organizations with top-tier talent.” Footer: “Empowering businesses and careers with expert talent solutions.”
- **Hero:** badge “New Horizons in Tech Solutions”; heading “Your Fresh Partner in Innovation”; subtext “We're a passionate startup ready to bring fresh perspectives and innovative solutions to your technology challenges.” CTAs anchor to `#contact-us` and `#about`. Nav: Home, About, Services, Careers, Contact Us.
- **About:** “We're a young, dynamic startup with a passion for technology and innovation… fresh perspective and enthusiasm… unique solutions for modern challenges”; values cards “Innovation First”, “Passionate Team”, “Future Ready”. Closing line: “being new is our strength… desire to prove ourselves through results.”
- **Approach cards (software-flavoured):** Modern Development, Learning & Growth, Startup Solutions, Rapid Prototyping, Creative Solutions, Innovation Lab — each with 3 generic feature bullets and an Unsplash stock photo.
- **Mission:** “Delivering unparalleled excellence in talent solutions while fostering growth for businesses and professionals.” Pillars: Excellence / Innovation / Growth.
- **Why Sisira:** Fresh Perspective; “Risk-Free Partnership” (“Flexible engagement models and performance-based agreements”); “Technical Excellence” (“modern tech stack expertise”); Result-Oriented. Introduced as “Your Partner in Innovation and Growth.”
- **Detailed services (3):**
  1. *Tech Talent Solutions* — “AI-powered talent matching”, technical skill assessment, culture-fit evaluation, rapid deployment.
  2. *Digital Transformation* — cloud migration strategy, agile implementation, DevOps practices, digital workflow optimization.
  3. *Skill Development* — customized training programs, emerging-technology focus, hands-on workshops, continuous learning support.
- **Footer service list (differs from the detailed list):** Recruitment & Staffing, Professional Development, Career Support. Footer legal links: Privacy Policy, Terms of Service.
- **Careers:** one listing — “Junior HR Associate” (ID `HR-2024-001`), Full-time, “Hyderabad / Remote”, “Immediate Joining”, 0–2 years’ experience, HR responsibilities/requirements; plus generic “Why Join Us?” claims (growth, flexible hours/remote options, culture). **The job ID is dated 2024, before incorporation in Feb 2025 — treat as stale until the owner confirms it is still open.**
- **Contact form:** name, email, phone, message; for careers, resume upload (PDF/Word, ≤5 MB). Submitted via **EmailJS** (SDK 4.4.1) with the resume base64-encoded into the email payload. The EmailJS public key is embedded in the client bundle (normal for EmailJS, but it is public-facing; value intentionally not reproduced here). No captcha/Turnstile or server-side validation was found. Phone placeholder is a US-style `+1 (555) 000-0000` sample — **no real phone number appears anywhere on the site.**
- **Legal pages:** generic template Privacy Policy and Terms of Service. Contact emails given there are `privacy@sisira.com` and `legal@sisira.com` (note: domain `sisira.com`, not `sisiratechnologies.com`). Privacy policy claims sharing data with “potential employers (with your consent)” etc. No evidence these templates have had legal review.
- **Structured-data socials:** LinkedIn (`linkedin.com/company/sisira-technologies`), Twitter/X (`@SisiraTech`), Facebook (`facebook.com/SisiraTechnologies`). Existence/ownership of these accounts was **not** independently verified (see `COMPANY_VERIFICATION.md`).
- **Images/logo:** six Unsplash stock photos reused across cards (with empty `alt=""`); the logo is a JPG hosted in an unrelated Firebase Storage bucket (`newecomproject-b2b39`, “sisira logo (1).jpg”) referenced by a tokenised URL in the bundle (token not reproduced). A tokenless request to that object returned 403 — the logo is fragile and not under this repo's control. **No usable logo files exist locally; the owner must supply originals.**

## 4. What can be reused vs. what must be rebuilt

| Reuse candidate | Verdict |
|---|---|
| Agent Pack documentation | Yes — governing instructions for all phases. |
| Live site copy/claims | Only as an inventory to confirm/correct with the owner (see `COMPANY_PROFILE.md`). Do not carry over unverified claims by default. |
| Live site source code | **Not available in this repo.** If the owner wants it preserved or migrated, they must provide the source repo/access. This audit did not assume it exists. |
| Logo, photos, fonts | No — no local files. Logo source file and image rights must come from the owner (Phase 6/7 decision). |
| Hosting (Netlify) | The pack targets **Cloudflare Free**; the current site is on Netlify. Migration decision belongs to Phase 5, with owner approval. Continuity of the `sisiratechnologies.com` domain/DNS must be planned (Phase 9) — do not touch DNS without explicit authorisation. |

## 5. Risks and gaps found in Phase 1

1. **No source of truth locally.** The running site cannot be patched from this repo; any rebuild is greenfield.
2. **Stale/template artefacts live in production:** 2024 sitemap dates and job ID predating incorporation, default Vite favicon, US phone placeholder, generic legal text under a different domain (`sisira.com`).
3. **Broken deep links** on Netlify (sub-page refresh/share returns 404).
4. **Form/privacy exposure:** resumes and personal data flow through a third-party email service from the browser with no server validation or bot protection; owner must confirm data-handling expectations before Phase 5 designs the replacement.
5. **Asset fragility:** logo in an unrelated Firebase bucket; stock Unsplash imagery with no alt text.
6. **Preference conflict:** `.commandcode/taste/taste.md` mentions Supabase + Netlify; the Agent Pack (per the user's instruction, the source of truth) specifies Cloudflare Free. Recorded as an open owner decision for Phase 5 — not silently overridden.
7. **“Showcase projects already done” (taste.md) vs. zero verified projects found.** This is the single biggest content risk: the pack forbids invented case studies and requires concept work to be labelled. Owner must identify any real, publishable project evidence or accept clearly labelled concept demonstrations (Phase 6).

## 6. Commands/evidence used

- Local listing + `find`, `git status` (not a repo), file sizes.
- Read all 12 Agent Pack Markdown files in full.
- `curl -I/-sL https://sisiratechnologies.com/` (+ `www`, `/robots.txt`, `/sitemap.xml`, `/privacy`, `/careers`, unknown path) on 17 Dec 2026.
- Downloaded the served JS/CSS bundles to a temp folder and extracted routes, copy, form behaviour, image/logo URLs, and emails from the bundle text. No secrets are reproduced in Phase 1 deliverables.

```


## `src/components/Footer.astro`

```astro
---
import { site, services } from "../data/site";
const year = new Date().getFullYear();
---
<footer class="site-footer">
  <div class="container">
    <div class="footer-cta">
      <div>
        <p class="eyebrow">Work with us</p>
        <h2 class="display display-lg footer-cta-heading">Have something to build?</h2>
        <p class="footer-cta-text">Tell us what you’re working on. We’ll give you an honest view of how we can help.</p>
      </div>
      <div class="footer-cta-action">
        <a class="btn btn-accent btn-arrow" href="/contact">Start a conversation</a>
      </div>
    </div>

    <hr class="rule footer-rule" />

    <div class="footer-grid">
      <div class="footer-brand">
        <a class="footer-brand-link" href="/" aria-label={`${site.name} home`}>
          <span class="footer-mark" aria-hidden="true">
            <svg width="28" height="28" viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg">
              <circle cx="11" cy="16" r="7.25" stroke="currentColor" stroke-width="1.5"/>
              <circle cx="21" cy="16" r="7.25" stroke="currentColor" stroke-width="1.5"/>
            </svg>
          </span>
          <span class="footer-name">Sisra Technologies</span>
        </a>
        <p class="footer-tagline">Practical software and talent solutions, built with care.</p>
        <p class="footer-location">{site.location}</p>
      </div>

      <div class="footer-col">
        <p class="footer-label">Company</p>
        <ul class="footer-links">
          <li><a href="/about">About</a></li>
          <li><a href="/services">Services</a></li>
          <li><a href="/products">Products</a></li>
          <li><a href="/careers">Careers</a></li>
          <li><a href="/contact">Contact</a></li>
        </ul>
      </div>

      <div class="footer-col">
        <p class="footer-label">Services</p>
        <ul class="footer-links">
          {services.map((s) => (
            <li><a href={`/services#${s.slug}`}>{s.name}</a></li>
          ))}
        </ul>
      </div>

      <div class="footer-col">
        <p class="footer-label">Get in touch</p>
        <ul class="footer-links">
          <li><a href={`mailto:${site.email}`}>{site.email}</a></li>
          <li><a href="/contact">Contact page</a></li>
        </ul>
        <p class="footer-small-note">For projects, hiring, or a quick question — we’re happy to help.</p>
      </div>
    </div>

    <div class="footer-bottom">
      <p class="footer-copy">&copy; {year} {site.legalName}. All rights reserved.</p>
      <ul class="footer-legal">
        <li><a href="/privacy">Privacy policy</a></li>
        <li><a href="/terms">Terms</a></li>
      </ul>
    </div>
    <p class="footer-reg">CIN: {site.registered.cin} &middot; Registered in {site.registered.jurisdiction}</p>
  </div>
</footer>

<style>
  .site-footer {
    padding: 4.5rem 0 2rem;
    background: #f0efea;
    border-top: 1px solid var(--line);
  }
  .footer-cta {
    display: flex;
    justify-content: space-between;
    align-items: flex-end;
    gap: 2rem;
    padding-bottom: 2.5rem;
  }
  .footer-cta-heading {
    margin-bottom: 0.75rem;
    max-width: 12ch;
  }
  .footer-cta-text {
    color: var(--ink-muted);
    max-width: 30rem;
    font-size: 1.02rem;
  }
  .footer-cta-action { padding-bottom: 0.5rem; flex-shrink: 0; }
  .footer-rule { margin-bottom: 2.5rem; }
  .footer-grid {
    display: grid;
    grid-template-columns: minmax(0, 1.1fr) repeat(3, minmax(0, 0.55fr));
    gap: 2.5rem;
    padding-bottom: 2.5rem;
  }
  .footer-brand-link {
    display: inline-flex;
    align-items: center;
    gap: 0.65rem;
    text-decoration: none;
    color: var(--ink);
    margin-bottom: 1rem;
  }
  .footer-mark { color: var(--accent); display: flex; }
  .footer-name { font-size: 1.05rem; font-weight: 600; letter-spacing: -0.01em; }
  .footer-tagline {
    color: var(--ink-muted);
    font-size: 0.94rem;
    line-height: 1.75;
    max-width: 18rem;
    margin-bottom: 1rem;
  }
  .footer-location { font-size: 0.88rem; color: var(--ink-soft); }
  .footer-label {
    font-size: 0.76rem;
    font-weight: 600;
    letter-spacing: 0.12em;
    text-transform: uppercase;
    color: var(--ink);
    margin-bottom: 1rem;
  }
  .footer-links { list-style: none; display: flex; flex-direction: column; gap: 0.7rem; }
  .footer-links a {
    color: var(--ink-muted);
    text-decoration: none;
    font-size: 0.92rem;
    transition: color var(--transition);
  }
  .footer-links a:hover { color: var(--ink); }
  .footer-small-note {
    margin-top: 1rem;
    font-size: 0.75rem;
    line-height: 1.6;
    color: #8a8f8b;
    max-width: 16rem;
  }
  .footer-bottom {
    display: flex;
    justify-content: space-between;
    align-items: center;
    gap: 1rem;
    padding-top: 1.5rem;
    border-top: 1px solid var(--line);
    flex-wrap: wrap;
  }
  .footer-copy { font-size: 0.82rem; color: var(--ink-soft); }
  .footer-legal { list-style: none; display: flex; gap: 1.5rem; }
  .footer-legal a {
    font-size: 0.82rem;
    color: var(--ink-soft);
    text-decoration: none;
  }
  .footer-legal a:hover { color: var(--ink); }
  .footer-reg {
    margin-top: 1rem;
    font-size: 0.74rem;
    color: #948E9E;
    letter-spacing: 0.01em;
  }
  @media (max-width: 980px) {
    .footer-grid { grid-template-columns: 1fr 1fr; gap: 2rem; }
    .footer-brand { grid-column: span 2; margin-bottom: 0.5rem; }
  }
  @media (max-width: 680px) {
    .footer-cta { flex-direction: column; align-items: flex-start; }
    .footer-cta-heading { max-width: none; }
    .footer-grid { grid-template-columns: 1fr; gap: 1.75rem; }
    .footer-brand { grid-column: span 1; }
    .footer-bottom { flex-direction: column; align-items: flex-start; }
  }
</style>
```


## `src/components/Header.astro`

```astro
---
import { site } from "../data/site";
const pathname = Astro.url.pathname.replace(/\/$/, "") || "/";
const isActive = (href: string) => {
  const h = href.replace(/\/$/, "") || "/";
  if (h === "/") return pathname === "/";
  return pathname === h || pathname.startsWith(h + "/");
};
---
<header class="site-header" id="site-header">
  <div class="container header-inner">
    <a class="brand" href="/" aria-label={`${site.name} home`}>
      <span class="brand-mark" aria-hidden="true">
        <svg width="32" height="32" viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg">
          <circle cx="11" cy="16" r="7.25" stroke="currentColor" stroke-width="1.5"/>
          <circle cx="21" cy="16" r="7.25" stroke="currentColor" stroke-width="1.5"/>
        </svg>
      </span>
      <span class="brand-name">Sisra</span>
    </a>

    <button class="menu-toggle" id="menu-toggle" aria-controls="site-nav" aria-expanded="false">
      <span class="sr-only">Open menu</span>
      <span class="menu-icon" aria-hidden="true"><span></span><span></span></span>
    </button>

    <nav class="site-nav" id="site-nav" aria-label="Primary">
      <ul class="nav-list">
        {site.nav.map((item) => (
          <li>
            <a class:list={["nav-link", { "is-active": isActive(item.href) }]} href={item.href} aria-current={isActive(item.href) ? "page" : undefined}>
              {item.label}
            </a>
          </li>
        ))}
        <li class="nav-cta-wrap">
          <a class="btn btn-primary nav-cta" href="/contact">Start a conversation</a>
        </li>
      </ul>
    </nav>
  </div>
</header>

<script>
  const header = document.getElementById('site-header');
  const toggle = document.getElementById('menu-toggle');
  const nav = document.getElementById('site-nav');
  if (toggle && nav && header) {
    toggle.addEventListener('click', () => {
      const open = toggle.getAttribute('aria-expanded') === 'true';
      toggle.setAttribute('aria-expanded', String(!open));
      header.classList.toggle('menu-open', !open);
      document.body.style.overflow = !open ? 'hidden' : '';
    });
    // close on nav link click (mobile)
    nav.querySelectorAll('a').forEach((a) => {
      a.addEventListener('click', () => {
        toggle.setAttribute('aria-expanded', 'false');
        header.classList.remove('menu-open');
        document.body.style.overflow = '';
      });
    });
    // close on Escape
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && toggle.getAttribute('aria-expanded') === 'true') {
        toggle.setAttribute('aria-expanded', 'false');
        header.classList.remove('menu-open');
        document.body.style.overflow = '';
        toggle.focus();
      }
    });
    // reset on resize to desktop
    const mq = window.matchMedia('(min-width: 901px)');
    mq.addEventListener('change', (e) => {
      if (e.matches) {
        toggle.setAttribute('aria-expanded', 'false');
        header.classList.remove('menu-open');
        document.body.style.overflow = '';
      }
    });
  }
</script>

<style>
  .site-header {
    position: sticky;
    top: 0;
    z-index: 200;
    background: rgba(250, 250, 247, 0.92);
    backdrop-filter: saturate(120%) blur(14px);
    -webkit-backdrop-filter: saturate(120%) blur(14px);
    border-bottom: 1px solid rgba(28, 31, 29, 0.08);
  }
  .header-inner {
    display: flex;
    align-items: center;
    justify-content: space-between;
    min-height: 76px;
    gap: 2rem;
  }
  .brand {
    display: inline-flex;
    align-items: center;
    gap: 0.7rem;
    text-decoration: none;
    color: var(--ink);
    position: relative;
    z-index: 5;
    flex-shrink: 0;
  }
  .brand-mark { color: var(--accent); display: flex; }
  .brand-name {
    font-family: var(--sans);
    font-size: 1.25rem;
    font-weight: 600;
    letter-spacing: -0.01em;
    color: var(--ink);
  }
  .menu-toggle {
    display: none;
    width: 48px;
    height: 48px;
    align-items: center;
    justify-content: center;
    position: relative;
    z-index: 5;
    margin-right: -0.5rem;
  }
  .menu-icon {
    width: 22px;
    height: 14px;
    position: relative;
    display: flex;
    flex-direction: column;
    justify-content: space-between;
  }
  .menu-icon span {
    display: block;
    height: 1.5px;
    background: var(--ink);
    border-radius: 2px;
    transition: transform 0.25s ease, opacity 0.25s ease;
    transform-origin: center;
  }
  .site-nav { display: flex; align-items: center; }
  .nav-list {
    display: flex;
    align-items: center;
    gap: 2rem;
    list-style: none;
  }
  .nav-link {
    font-size: 0.92rem;
    color: var(--ink-muted);
    text-decoration: none;
    padding: 0.4rem 0;
    transition: color var(--transition);
    position: relative;
  }
  .nav-link:hover { color: var(--ink); }
  .nav-link.is-active {
    color: var(--ink);
  }
  .nav-link.is-active::after {
    content: "";
    position: absolute;
    left: 0; right: 0; bottom: -2px;
    height: 1.5px;
    background: var(--accent);
  }
  .nav-cta-wrap { margin-left: 0.75rem; }
  .nav-cta { padding: 0.72rem 1.25rem; font-size: 0.88rem; }

  @media (max-width: 900px) {
    .menu-toggle { display: inline-flex; }
    .site-nav {
      position: absolute;
      top: calc(100% + 1px);
      left: 0;
      right: 0;
      background: rgba(250, 250, 247, 0.98);
      border-bottom: 1px solid var(--line);
      padding: 1.25rem var(--pad-x) 2rem;
      display: none;
    }
    .site-header.menu-open .site-nav { display: block; }
    .nav-list {
      flex-direction: column;
      align-items: flex-start;
      gap: 0.25rem;
    }
    .nav-link {
      display: block;
      font-size: 1.05rem;
      padding: 0.75rem 0;
      color: var(--ink);
    }
    .nav-link.is-active::after { display: none; }
    .nav-link.is-active { color: var(--accent); }
    .nav-cta-wrap { margin-left: 0; margin-top: 1rem; width: 100%; }
    .nav-cta { width: 100%; justify-content: center; }
    /* hamburger to X */
    .site-header.menu-open .menu-icon span:nth-child(1) {
      transform: translateY(6.25px) rotate(45deg);
    }
    .site-header.menu-open .menu-icon span:nth-child(2) {
      transform: translateY(-6.25px) rotate(-45deg);
    }
  }
</style>
```


## `src/data/site.ts`

```ts
export const site = {
  name: "Sisra Technologies",
  legalName: "Sisra Technologies Private Limited",
  tagline: "Thoughtful technology, built with care.",
  description:
    "Sisra Technologies is a Hyderabad-based technology company building practical software, digital products, and talent solutions for growing businesses.",
  url: "https://sisiratechnologies.com",
  email: "info@sisiratechnologies.com",
  location: "Hyderabad, Telangana, India",
  // Registered details kept factual; full registered address is NOT published without owner confirmation (Q4).
  registered: {
    cin: "U78100TS2025PTC194763",
    incorporated: "27 February 2025",
    roc: "Registrar of Companies, Hyderabad",
    jurisdiction: "Telangana, India",
  },
  nav: [
    { label: "Services", href: "/services" },
    { label: "Products", href: "/products" },
    { label: "About", href: "/about" },
    { label: "Careers", href: "/careers" },
  ],
};

export type Service = {
  slug: string;
  name: string;
  short: string;
  description: string;
  outcomes: string[];
  forWho: string[];
  status: "confirmed-website" | "proposed";
  statusNote: string;
};

export const services: Service[] = [
  {
    slug: "product-engineering",
    name: "Product engineering",
    short: "Web and software products, built to ship and easy to maintain.",
    description:
      "We design and build web applications and digital products with a focus on clarity, performance, and long-term maintainability. From a first version to a working product, we keep the scope honest and the craft high.",
    outcomes: [
      "A working product your customers can actually use",
      "Clean, maintainable code you can build on",
      "Responsive interfaces that work on every device",
    ],
    forWho: ["Startups launching a first product", "Businesses replacing manual workflows", "Teams that need a dependable build partner"],
    status: "proposed",
    statusNote: "Service area described on the current website as technology solutions; confirm delivery scope with the owner before publishing as a core offering.",
  },
  {
    slug: "talent-solutions",
    name: "Talent solutions",
    short: "Recruitment and staffing support that connects the right people to the right work.",
    description:
      "We help organisations find and onboard capable people, and we help candidates find roles where they can do meaningful work. Our approach is practical: clear requirements, honest communication, and a focus on fit.",
    outcomes: [
      "Role definitions that attract the right candidates",
      "A structured, respectful hiring process",
      "Support from search through onboarding",
    ],
    forWho: ["Growing companies hiring their next team members", "Organisations building a technical team", "Professionals looking for their next role"],
    status: "confirmed-website",
    statusNote: "Talent/recruitment solutions are the primary offering stated on sisiratechnologies.com and align with the company's registered employment-activities classification (NIC 78100). Confirm current service details with the owner.",
  },
  {
    slug: "digital-workplace",
    name: "Digital workplace & support",
    short: "Practical help modernising the tools and workflows your team relies on.",
    description:
      "From moving everyday work to reliable cloud tools to improving the workflows around them, we help small teams work with less friction. We favour sensible, well-understood tools over complexity.",
    outcomes: [
      "Simpler day-to-day operations",
      "Tools your team can actually adopt",
      "A clear plan instead of a confusing pile of software",
    ],
    forWho: ["Small businesses modernising how they work", "Teams outgrowing spreadsheets and ad-hoc processes"],
    status: "proposed",
    statusNote: "Digital transformation / cloud support is referenced on the current website; confirm specific capabilities with the owner before publishing as a delivered service.",
  },
];

export type ProductConcept = {
  slug: string;
  name: string;
  label: string;
  tagline: string;
  summary: string;
  audience: string[];
  problem: string;
  solution: string;
  features: string[];
  status: "Concept" | "Product demonstration" | "Internal prototype";
};

export const products: ProductConcept[] = [
  {
    slug: "menuai",
    name: "MenuAI",
    label: "Concept",
    tagline: "A digital menu that helps guests choose with confidence.",
    summary:
      "A concept for restaurants and cafes: a QR-based menu with clear dish information, language support, and a simple ordering flow — designed to be easy for guests and easy for staff to keep up to date.",
    audience: ["Restaurants & cafes", "Hotels", "Cloud kitchens"],
    problem:
      "Paper menus are hard to update, hard to read on a phone, and give guests little help when they have dietary needs or questions about a dish.",
    solution:
      "MenuAI is a mobile-first digital menu concept. Guests browse a clear, photo-led menu, filter by preferences, and place an order from their table. Staff manage items and availability from a simple dashboard.",
    features: [
      "QR-code menu guests can open instantly",
      "Dish details with ingredients and dietary markers (restaurant-provided)",
      "Language-friendly menu view",
      "Simple order flow and table-side requests",
      "Menu & availability management for staff",
      "A basic view of popular items and busy hours",
    ],
    status: "Concept",
  },
  {
    slug: "flathisab",
    name: "FlatHisab",
    label: "Concept",
    tagline: "Clear, shared records for apartment communities.",
    summary:
      "A concept for resident associations: a straightforward place to track maintenance dues, expenses, and receipts so committees and residents see the same numbers.",
    audience: ["Apartment associations", "Resident welfare groups", "Property managers"],
    problem:
      "Community finances often live in spreadsheets and message threads — which makes dues, expenses, and receipts hard to track and easy to dispute.",
    solution:
      "FlatHisab is a community finance concept. A committee records income and expenses, tracks who has paid, and shares clear summaries. Residents can see their own dues and receipts in one place.",
    features: [
      "Flat/unit directory and resident view",
      "Monthly maintenance tracking & due reminders",
      "Income and expense records with categories",
      "Receipt history for residents",
      "At-a-glance monthly summaries for the committee",
      "Admin and resident roles",
    ],
    status: "Concept",
  },
];

export const conceptNote =
  "Concept demonstration — an illustrative product idea showing the kind of software Sisra Technologies can design and build. Not a live product and not in use by customers.";
```


## `src/layouts/BaseLayout.astro`

```astro
---
import "../styles/global.css";
import Header from "../components/Header.astro";
import Footer from "../components/Footer.astro";
import { site } from "../data/site";

interface Props {
  title: string;
  description?: string;
  image?: string;
  noIndex?: boolean;
}

const {
  title,
  description = site.description,
  image = "/og-default.svg",
  noIndex = false,
} = Astro.props;

const canonical = new URL(Astro.url.pathname, site.url).toString();
const fullTitle = title === site.name ? `${site.name} — ${site.tagline}` : `${title} | ${site.name}`;
const ogImage = new URL(image, site.url).toString();
---
<!doctype html>
<html lang="en">
  <head>
    <meta charset="utf-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1" />
    <meta name="description" content={description} />
    <meta name="theme-color" content="#F8F7FA" />
    <meta name="generator" content={Astro.generator} />
    {noIndex && <meta name="robots" content="noindex, nofollow" />}
    <link rel="canonical" href={canonical} />
    <link rel="icon" href="/favicon.svg" type="image/svg+xml" />
    <link rel="preconnect" href="https://fonts.googleapis.com" />
    <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
    <link
      href="https://fonts.googleapis.com/css2?family=DM+Sans:ital,opsz,wght@0,9..40,400;0,9..40,500;0,9..40,600&family=Instrument+Serif:ital@0;1&display=swap"
      rel="stylesheet"
    />
    <meta property="og:type" content="website" />
    <meta property="og:site_name" content={site.name} />
    <meta property="og:title" content={fullTitle} />
    <meta property="og:description" content={description} />
    <meta property="og:url" content={canonical} />
    <meta property="og:image" content={ogImage} />
    <meta name="twitter:card" content="summary_large_image" />
    <meta name="twitter:title" content={fullTitle} />
    <meta name="twitter:description" content={description} />
    <meta name="twitter:image" content={ogImage} />
    <title>{fullTitle}</title>
  </head>
  <body>
    <a class="skip-link" href="#main">Skip to content</a>
    <Header />
    <main id="main">
      <slot />
    </main>
    <Footer />
    <script>
      // Gentle reveal on scroll (respects reduced motion via CSS)
      const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      if (!prefersReduced && 'IntersectionObserver' in window) {
        const els = document.querySelectorAll('.reveal');
        const io = new IntersectionObserver((entries) => {
          entries.forEach((e) => {
            if (e.isIntersecting) {
              e.target.classList.add('is-visible');
              io.unobserve(e.target);
            }
          });
        }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });
        els.forEach((el) => io.observe(el));
      } else {
        document.querySelectorAll('.reveal').forEach((el) => el.classList.add('is-visible'));
      }
    </script>
  </body>
</html>

<style>
  .skip-link {
    position: absolute;
    left: -9999px;
    top: auto;
    width: 1px;
    height: 1px;
    overflow: hidden;
    z-index: 10000;
  }
  .skip-link:focus {
    position: fixed;
    left: 1rem;
    top: 1rem;
    width: auto;
    height: auto;
    padding: 0.75rem 1rem;
    background: var(--ink);
    color: #fff;
    border-radius: 3px;
    font-size: 0.9rem;
    outline: 2px solid var(--accent);
    outline-offset: 2px;
  }
</style>
```


## `src/pages/404.astro`

```astro
---
import BaseLayout from "../layouts/BaseLayout.astro";
---
<BaseLayout title="Page not found" description="The page you were looking for could not be found." noIndex={true}>
  <section class="nf">
    <div class="container nf-inner">
      <p class="eyebrow">404</p>
      <h1 class="display display-xl" style="margin-bottom: 1.25rem;">This page isn’t here.</h1>
      <p class="lead" style="margin-bottom: 2rem;">The link may be broken, or the page may have moved.</p>
      <div class="nf-actions">
        <a class="btn btn-primary btn-arrow" href="/">Go home</a>
        <a class="btn btn-ghost btn-arrow" href="/contact">Contact us</a>
      </div>
    </div>
  </section>
</BaseLayout>

<style>
  .nf { padding: clamp(5rem, 10vw, 9rem) 0; min-height: 60vh; display: flex; align-items: center; }
  .nf-actions { display: flex; gap: 0.75rem 1.25rem; flex-wrap: wrap; align-items: center; }
</style>
```


## `src/pages/about.astro`

```astro
---
import BaseLayout from "../layouts/BaseLayout.astro";
import { site } from "../data/site";
---
<BaseLayout
  title="About"
  description="Sisra Technologies is a Hyderabad-based technology company focused on practical software, digital products, and talent solutions."
>
  <section class="page-hero">
    <div class="container">
      <p class="eyebrow reveal">About</p>
      <h1 class="display display-xl reveal" style="max-width: 12ch;">Built to be useful.</h1>
      <p class="lead lead--wide reveal" style="margin-top: 1.75rem;">
        Sisra Technologies is a young company based in Hyderabad, India. We build
        software and digital products, and we help businesses find the right people.
        We care about work that is clear, well-made, and genuinely helpful.
      </p>
    </div>
  </section>

  <section class="section">
    <div class="container about-grid">
      <div class="about-col reveal">
        <p class="label" style="margin-bottom: 1rem;">Why we exist</p>
        <h2 class="display display-md" style="margin-bottom: 1.25rem;">Good work, honestly done.</h2>
        <div class="prose">
          <p>
            Too many projects get buried under jargon, bloated scopes, and promises that don’t survive contact with reality.
            We started Sisra to work differently — to listen carefully, build what matters, and be straight with the people we work with.
          </p>
          <p>
            Being a young company means we don’t carry old habits. It also means we have something to prove on every project.
            We take that seriously.
          </p>
        </div>
      </div>
      <div class="about-col reveal">
        <p class="label" style="margin-bottom: 1rem;">What guides us</p>
        <ul class="values-list">
          <li class="value-item">
            <h3 class="value-name">Clarity</h3>
            <p class="value-text">Plain language, clear scope, no surprises. You should always know what’s happening and why.</p>
          </li>
          <li class="value-item">
            <h3 class="value-name">Craft</h3>
            <p class="value-text">The details matter — in code, in design, and in the way a product feels to the person using it.</p>
          </li>
          <li class="value-item">
            <h3 class="value-name">Usefulness</h3>
            <p class="value-text">We measure our work by whether it actually helps someone do their job or run their business better.</p>
          </li>
        </ul>
      </div>
    </div>
  </section>

  <section class="section section--tint">
    <div class="container">
      <div class="section-head">
        <div>
          <p class="eyebrow reveal">The company</p>
          <h2 class="display display-lg reveal">The facts, plainly.</h2>
        </div>
        <p class="lead reveal">We believe trust starts with being specific and honest — including about who we are.</p>
      </div>
      <div class="facts-table reveal">
        <div class="fact-row">
          <p class="fact-k">Legal name</p>
          <p class="fact-v">{site.legalName}</p>
        </div>
        <div class="fact-row">
          <p class="fact-k">Incorporated</p>
          <p class="fact-v">{site.registered.incorporated}</p>
        </div>
        <div class="fact-row">
          <p class="fact-k">Registered with</p>
          <p class="fact-v">{site.registered.roc}, {site.registered.jurisdiction}</p>
        </div>
        <div class="fact-row">
          <p class="fact-k">CIN</p>
          <p class="fact-v"><span class="mono">{site.registered.cin}</span></p>
        </div>
        <div class="fact-row">
          <p class="fact-k">Based in</p>
          <p class="fact-v">{site.location}</p>
        </div>
      </div>
      <p class="facts-note reveal">Corporate details are based on public company records. For official verification, refer to the Ministry of Corporate Affairs (MCA) registry.</p>
    </div>
  </section>

  <section class="section">
    <div class="container about-cta reveal">
      <h2 class="display display-md" style="margin-bottom: 1rem;">Want to work together?</h2>
      <p class="lead" style="margin-bottom: 1.75rem;">We’re happy to talk through a project, a role, or an idea.</p>
      <a class="btn btn-primary btn-arrow" href="/contact">Get in touch</a>
    </div>
  </section>
</BaseLayout>

<style>
  .page-hero {
    padding: clamp(3.5rem, 6vw, 6rem) 0 clamp(3rem, 5vw, 4.5rem);
    border-bottom: 1px solid var(--line);
  }
  .about-grid {
    display: grid;
    grid-template-columns: minmax(0, 1fr) minmax(0, 1fr);
    gap: 3rem 5rem;
    align-items: start;
  }
  .values-list { display: flex; flex-direction: column; }
  .value-item {
    padding: 1.25rem 0;
    border-bottom: 1px solid var(--line);
  }
  .value-item:first-child { padding-top: 0; }
  .value-name {
    font-size: 1rem;
    font-weight: 600;
    color: var(--ink);
    margin-bottom: 0.35rem;
  }
  .value-text { font-size: 0.94rem; color: var(--ink-muted); line-height: 1.75; }

  .facts-table { border-top: 1px solid var(--line); max-width: 52rem; }
  .fact-row {
    display: grid;
    grid-template-columns: 220px minmax(0, 1fr);
    gap: 1.5rem;
    padding: 1rem 0;
    border-bottom: 1px solid var(--line);
    align-items: baseline;
  }
  .fact-k {
    font-size: 0.82rem;
    font-weight: 600;
    letter-spacing: 0.06em;
    text-transform: uppercase;
    color: var(--ink-soft);
  }
  .fact-v { font-size: 1rem; color: var(--ink); line-height: 1.7; }
  .mono { font-family: ui-monospace, "SF Mono", Menlo, monospace; font-size: 0.92em; }
  .facts-note {
    margin-top: 1.25rem;
    font-size: 0.82rem;
    color: var(--ink-soft);
    max-width: 40rem;
    line-height: 1.7;
  }
  .about-cta { max-width: 42rem; }
  @media (max-width: 800px) {
    .about-grid { grid-template-columns: 1fr; gap: 2.5rem; }
    .fact-row { grid-template-columns: 1fr; gap: 0.25rem; }
  }
</style>
```


## `src/pages/careers.astro`

```astro
---
import BaseLayout from "../layouts/BaseLayout.astro";
import { site } from "../data/site";
---
<BaseLayout
  title="Careers"
  description="Careers at Sisra Technologies. Join a small, thoughtful team building software and talent solutions in Hyderabad."
>
  <section class="page-hero">
    <div class="container">
      <p class="eyebrow reveal">Careers</p>
      <h1 class="display display-xl reveal" style="max-width: 12ch;">Grow with us.</h1>
      <p class="lead lead--wide reveal" style="margin-top: 1.75rem;">
        We’re a small, young team in Hyderabad. We value clear thinking, honest work,
        and people who care about getting the details right.
      </p>
    </div>
  </section>

  <section class="section">
    <div class="container careers-grid">
      <div class="reveal">
        <p class="label" style="margin-bottom: 1rem;">What it’s like here</p>
        <h2 class="display display-md" style="margin-bottom: 1.25rem;">Small team, real responsibility.</h2>
        <div class="prose">
          <p>
            At a small company, your work is visible. You won’t be a small cog in a big machine —
            you’ll help shape how things are built and how we work with clients.
          </p>
          <p>
            We’re looking for people who are curious, dependable, and comfortable figuring things out.
            If that sounds like you, we’d like to hear from you — even when there isn’t a listed opening.
          </p>
        </div>
      </div>
      <div class="reveal">
        <p class="label" style="margin-bottom: 1rem;">What we value</p>
        <ul class="values-list">
          <li class="value-item">
            <h3 class="value-name">Ownership</h3>
            <p class="value-text">Take a problem, understand it, and see it through.</p>
          </li>
          <li class="value-item">
            <h3 class="value-name">Care for craft</h3>
            <p class="value-text">Whether it’s code, design, or a message to a candidate — do it well.</p>
          </li>
          <li class="value-item">
            <h3 class="value-name">Honesty</h3>
            <p class="value-text">Say what you know, say what you don’t, and follow through.</p>
          </li>
        </ul>
      </div>
    </div>
  </section>

  <section class="section section--tint">
    <div class="container">
      <div class="section-head">
        <div>
          <p class="eyebrow reveal">Open roles</p>
          <h2 class="display display-lg reveal">Current openings.</h2>
        </div>
        <p class="lead reveal">We post roles here when we’re actively hiring. No open roles right now? You can still introduce yourself below.</p>
      </div>

      <div class="openings reveal">
        <div class="no-openings">
          <p class="no-openings-title">No specific openings listed at the moment.</p>
          <p class="no-openings-text">
            We’re always interested in meeting thoughtful people — especially in software development,
            design, and talent operations. If you’d like to be considered for future roles, send us a note.
          </p>
        </div>
      </div>
    </div>
  </section>

  <section class="section">
    <div class="container apply-grid">
      <div class="reveal">
        <p class="eyebrow">Introduce yourself</p>
        <h2 class="display display-md" style="margin-bottom: 1rem;">Send a general application.</h2>
        <p class="body-muted" style="line-height:1.85; max-width: 30rem; margin-bottom: 1.5rem;">
          Tell us a bit about yourself, what you’re good at, and the kind of work you’re looking for.
          We read every message.
        </p>
        <div class="apply-details">
          <p class="label" style="margin-bottom: 0.75rem;">What to include</p>
          <ul class="check-list">
            <li>Your name and how to reach you</li>
            <li>The role or kind of work you’re interested in</li>
            <li>A short note about your experience</li>
            <li>A link to your CV / portfolio (Google Drive, LinkedIn, etc.)</li>
          </ul>
        </div>
      </div>
      <div class="reveal">
        <div class="apply-card">
          <p class="apply-card-label">Apply by email</p>
          <p class="apply-card-text">Send your introduction and CV link to our team. We’ll get back to you if there’s a good fit.</p>
          <a class="btn btn-primary btn-arrow" href={`mailto:${site.email}?subject=${encodeURIComponent("General application — Sisra Technologies")}&body=${encodeURIComponent("Hi Sisra team,\n\nI'm interested in opportunities at Sisra Technologies.\n\nName:\nRole/area of interest:\nLocation:\nLink to CV/portfolio:\n\nA short note about me:\n")}`}>Send your application</a>
          <p class="apply-card-note">This opens your email app with a pre-filled message to {site.email}.</p>
        </div>
      </div>
    </div>
  </section>
</BaseLayout>

<style>
  .page-hero { padding: clamp(3.5rem, 6vw, 6rem) 0 clamp(3rem, 5vw, 4.5rem); border-bottom: 1px solid var(--line); }
  .careers-grid { display: grid; grid-template-columns: minmax(0,1fr) minmax(0,1fr); gap: 3rem 5rem; align-items: start; }
  .values-list { display: flex; flex-direction: column; }
  .value-item { padding: 1.25rem 0; border-bottom: 1px solid var(--line); }
  .value-item:first-child { padding-top: 0; }
  .value-name { font-size: 1rem; font-weight: 600; color: var(--ink); margin-bottom: 0.35rem; }
  .value-text { font-size: 0.94rem; color: var(--ink-muted); line-height: 1.75; }
  .no-openings { padding: 2rem 0; border-top: 1px solid var(--line); border-bottom: 1px solid var(--line); max-width: 48rem; }
  .no-openings-title { font-size: 1.1rem; font-weight: 500; color: var(--ink); margin-bottom: 0.75rem; }
  .no-openings-text { font-size: 0.96rem; color: var(--ink-muted); line-height: 1.8; }
  .apply-grid { display: grid; grid-template-columns: minmax(0,1fr) minmax(0,0.9fr); gap: 3rem 5rem; align-items: start; }
  .check-list { list-style: none; display: flex; flex-direction: column; gap: 0.7rem; }
  .check-list li { font-size: 0.92rem; color: var(--ink-muted); line-height: 1.7; padding-left: 1.1rem; position: relative; }
  .check-list li::before { content: ""; position: absolute; left: 0; top: 0.7em; width: 0.4rem; height: 1px; background: var(--accent); }
  .apply-card { background: #F1EFF6; border: 1px solid var(--line); padding: 2rem; }
  .apply-card-label { font-size: 0.76rem; font-weight: 600; letter-spacing: 0.12em; text-transform: uppercase; color: var(--ink-soft); margin-bottom: 1rem; }
  .apply-card-text { font-size: 0.96rem; color: var(--ink-muted); line-height: 1.75; margin-bottom: 1.5rem; }
  .apply-card-note { margin-top: 1.25rem; font-size: 0.78rem; color: var(--ink-soft); line-height: 1.7; }
  @media (max-width: 860px) { .careers-grid, .apply-grid { grid-template-columns: 1fr; gap: 2.5rem; } }
</style>
```


## `src/pages/contact.astro`

```astro
---
import BaseLayout from "../layouts/BaseLayout.astro";
import { site } from "../data/site";

const options = [
  {
    title: "Start a project",
    text: "Tell us what you want to build, the problem you’re solving, and any timeline you have in mind.",
    subject: "New project enquiry — Sisra Technologies",
    icon: "project",
  },
  {
    title: "Build a product concept",
    text: "Have an idea like a customer app, internal tool, or digital platform? We’ll help you shape it.",
    subject: "Product concept enquiry — Sisra Technologies",
    icon: "product",
  },
  {
    title: "Hiring & talent support",
    text: "Need help finding the right people for your team? Let’s talk about the role and the kind of fit you need.",
    subject: "Talent solutions enquiry — Sisra Technologies",
    icon: "talent",
  },
  {
    title: "General enquiry",
    text: "For anything else — partnerships, questions, or just a hello — we’re happy to hear from you.",
    subject: "General enquiry — Sisra Technologies",
    icon: "hello",
  },
];

const mail = (subject: string) =>
  `mailto:${site.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent("Hi Sisra Technologies team,\n\n")}`;
---
<BaseLayout
  title="Contact"
  description="Get in touch with Sisra Technologies. Tell us about your project, hiring need, or idea."
>
  <section class="page-hero">
    <div class="container">
      <p class="eyebrow reveal">Contact</p>
      <h1 class="display display-xl reveal" style="max-width: 12ch;">Let’s talk.</h1>
      <p class="lead lead--wide reveal" style="margin-top: 1.75rem;">
        A project, a role to fill, or an idea you want to explore — tell us a bit about it.
        We’ll reply with an honest view of how we can help.
      </p>
    </div>
  </section>

  <section class="section">
    <div class="container contact-grid">
      <div class="contact-left reveal">
        <div class="contact-block">
          <p class="label" style="margin-bottom: 0.75rem;">Email</p>
          <p class="contact-value">
            <a class="contact-email" href={`mailto:${site.email}`}>{site.email}</a>
          </p>
          <p class="contact-note">The best way to reach us. We read every message.</p>
        </div>
        <div class="contact-block">
          <p class="label" style="margin-bottom: 0.75rem;">Location</p>
          <p class="contact-value">{site.location}</p>
        </div>
        <div class="contact-block">
          <p class="label" style="margin-bottom: 0.75rem;">What happens next</p>
          <ol class="next-steps">
            <li><span class="step-n">1</span><span>We read your message and understand what you need.</span></li>
            <li><span class="step-n">2</span><span>We reply with questions or a clear next step.</span></li>
            <li><span class="step-n">3</span><span>If it’s a fit, we shape a sensible scope together.</span></li>
          </ol>
        </div>
      </div>

      <div class="contact-right reveal">
        <p class="form-intro">How can we help?</p>
        <p class="form-intro-sub">Pick what’s closest to your need — it’ll open an email with a helpful subject line.</p>

        <div class="option-grid">
          {options.map((o) => (
            <a class="option-card" href={mail(o.subject)}>
              <div class="option-icon" aria-hidden="true">
                {o.icon === "project" && (
                  <svg width="24" height="24" viewBox="0 0 24 24" fill="none"><path d="M4 7.5A1.5 1.5 0 0 1 5.5 6h4l1.5 1.5H18.5A1.5 1.5 0 0 1 20 9v7.5a1.5 1.5 0 0 1-1.5 1.5h-13A1.5 1.5 0 0 1 4 16.5v-9Z" stroke="currentColor" stroke-width="1.4"/><path d="M8 12h8" stroke="currentColor" stroke-width="1.4" stroke-linecap="round"/></svg>
                )}
                {o.icon === "product" && (
                  <svg width="24" height="24" viewBox="0 0 24 24" fill="none"><path d="M12 3.5 19 7.5 12 11.5 5 7.5 12 3.5Z" stroke="currentColor" stroke-width="1.4" stroke-linejoin="round"/><path d="M19 7.5V16l-7 4-7-4V7.5" stroke="currentColor" stroke-width="1.4" stroke-linejoin="round"/><path d="M12 11.5V20" stroke="currentColor" stroke-width="1.4"/></svg>
                )}
                {o.icon === "talent" && (
                  <svg width="24" height="24" viewBox="0 0 24 24" fill="none"><path d="M12 11a3 3 0 1 0 0-6 3 3 0 0 0 0 6Z" stroke="currentColor" stroke-width="1.4"/><path d="M6.5 18.5c0-2.8 2.4-4.5 5.5-4.5s5.5 1.7 5.5 4.5" stroke="currentColor" stroke-width="1.4" stroke-linecap="round"/><path d="M18.5 9.5v3m-1.5-1.5h3" stroke="currentColor" stroke-width="1.4" stroke-linecap="round"/></svg>
                )}
                {o.icon === "hello" && (
                  <svg width="24" height="24" viewBox="0 0 24 24" fill="none"><path d="M7 8.5h10A1.5 1.5 0 0 1 18.5 10v7A1.5 1.5 0 0 1 17 18.5H7A1.5 1.5 0 0 1 5.5 17v-7A1.5 1.5 0 0 1 7 8.5Z" stroke="currentColor" stroke-width="1.4"/><path d="m6 9 6 5 6-5" stroke="currentColor" stroke-width="1.4" stroke-linejoin="round"/></svg>
                )}
              </div>
              <div class="option-body">
                <h2 class="option-title">{o.title}</h2>
                <p class="option-text">{o.text}</p>
              </div>
              <span class="option-arrow" aria-hidden="true">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none"><path d="M5 12h14m-6-5 5 5-5 5" stroke="currentColor" stroke-width="1.2"/></svg>
              </span>
            </a>
          ))}
        </div>

        <div class="direct-email">
          <div class="direct-email-inner">
            <p class="direct-email-label">Prefer to write your own message?</p>
            <p class="direct-email-text">Email us directly and we’ll get back to you.</p>
          </div>
          <a class="btn btn-primary btn-arrow" href={`mailto:${site.email}?subject=${encodeURIComponent("Hello from the Sisra Technologies website")}`}>{site.email}</a>
        </div>
      </div>
    </div>
  </section>
</BaseLayout>

<style>
  .page-hero { padding: clamp(3.5rem, 6vw, 6rem) 0 clamp(3rem, 5vw, 4.5rem); border-bottom: 1px solid var(--line); }
  .contact-grid { display: grid; grid-template-columns: minmax(0, 0.78fr) minmax(0, 1.22fr); gap: 3rem 5rem; align-items: start; }
  .contact-block { padding: 1.5rem 0; border-bottom: 1px solid var(--line); }
  .contact-block:first-child { padding-top: 0; }
  .contact-value { font-size: 1.02rem; color: var(--ink); line-height: 1.7; }
  .contact-email { color: var(--accent); text-underline-offset: 3px; font-weight: 500; }
  .contact-note { margin-top: 0.6rem; font-size: 0.8rem; color: var(--ink-soft); line-height: 1.7; max-width: 24rem; }
  .next-steps { list-style: none; display: flex; flex-direction: column; gap: 0.9rem; margin-top: 0.25rem; }
  .next-steps li { display: flex; gap: 0.9rem; font-size: 0.92rem; color: var(--ink-muted); line-height: 1.7; }
  .step-n { color: var(--accent); font-size: 0.8rem; font-variant-numeric: tabular-nums; min-width: 1rem; padding-top: 0.15rem; }

  .form-intro { font-size: 1.2rem; font-weight: 600; color: var(--ink); margin-bottom: 0.4rem; letter-spacing: -0.01em; }
  .form-intro-sub { font-size: 0.94rem; color: var(--ink-muted); margin-bottom: 1.5rem; line-height: 1.7; }
  .option-grid { display: grid; grid-template-columns: 1fr; gap: 0; border-top: 1px solid var(--line); }
  .option-card {
    display: grid;
    grid-template-columns: 48px minmax(0, 1fr) 32px;
    gap: 1rem 1.25rem;
    align-items: start;
    padding: 1.35rem 0;
    border-bottom: 1px solid var(--line);
    text-decoration: none;
    color: inherit;
    transition: padding-left var(--transition);
  }
  .option-card:hover { padding-left: 0.35rem; }
  .option-icon {
    width: 48px;
    height: 48px;
    display: flex;
    align-items: center;
    justify-content: center;
    background: var(--accent-soft);
    color: var(--accent);
    border-radius: 4px;
    flex-shrink: 0;
  }
  .option-title { font-size: 1.02rem; font-weight: 600; color: var(--ink); margin-bottom: 0.3rem; }
  .option-text { font-size: 0.9rem; color: var(--ink-muted); line-height: 1.75; max-width: 36rem; }
  .option-arrow { color: var(--ink-soft); padding-top: 0.75rem; justify-self: end; transition: transform var(--transition), color var(--transition); }
  .option-card:hover .option-arrow { transform: translateX(6px); color: var(--accent); }
  .option-card:hover .option-title { color: var(--accent-ink); }

  .direct-email {
    margin-top: 1.75rem;
    padding: 1.5rem 1.5rem;
    background: #F1EFF6;
    border: 1px solid var(--line);
    display: flex;
    justify-content: space-between;
    align-items: center;
    gap: 1.25rem 2rem;
    flex-wrap: wrap;
  }
  .direct-email-label { font-size: 0.96rem; font-weight: 600; color: var(--ink); margin-bottom: 0.25rem; }
  .direct-email-text { font-size: 0.88rem; color: var(--ink-muted); }

  @media (max-width: 960px) { .contact-grid { grid-template-columns: 1fr; gap: 2.5rem; } }
  @media (max-width: 640px) {
    .option-card { grid-template-columns: 44px minmax(0,1fr) 24px; gap: 0.75rem 1rem; }
    .option-icon { width: 44px; height: 44px; }
    .direct-email { flex-direction: column; align-items: flex-start; }
  }
</style>
```


## `src/pages/index.astro`

```astro
---
import BaseLayout from "../layouts/BaseLayout.astro";
import { site, services, products } from "../data/site";
---
<BaseLayout title={site.name} description={site.description}>
  <!-- HERO: one unified interactive orbital canvas -->
  <section class="hero" aria-label="Introduction">
    <div class="container">
      <div class="hero-canvas" id="hero-canvas">
        <!-- layer 1: grid + orbits + planet (SVG, full canvas) -->
        <svg class="hero-scene" id="hero-scene" viewBox="0 0 1200 620" xmlns="http://www.w3.org/2000/svg" aria-hidden="true" preserveAspectRatio="xMidYMid slice">
          <defs>
            <pattern id="heroGrid" x="0" y="0" width="44" height="44" patternUnits="userSpaceOnUse">
              <path d="M 44 0 L 0 0 0 44" fill="none" stroke="#2A2433" stroke-width="0.55" opacity="0.13"/>
            </pattern>
            <radialGradient id="planetGlowGrad" cx="50%" cy="50%" r="50%">
              <stop offset="0%" stop-color="#7A6A9A" stop-opacity="0.35"/>
              <stop offset="100%" stop-color="#7A6A9A" stop-opacity="0"/>
            </radialGradient>
          </defs>
          <rect width="1200" height="620" fill="#F6F4F8"/>
          <rect width="1200" height="620" fill="url(#heroGrid)"/>

          <!-- subtle ambient rings extending across whole canvas -->
          <g class="scene-orbits" id="scene-orbits">
            <ellipse class="orbit-line" cx="790" cy="310" rx="430" ry="270" fill="none" stroke="#7A6A9A" stroke-width="0.8" opacity="0.18"/>
            <ellipse class="orbit-line" cx="790" cy="310" rx="320" ry="205" fill="none" stroke="#7A6A9A" stroke-width="0.8" opacity="0.26"/>
            <ellipse class="orbit-line" cx="790" cy="310" rx="220" ry="145" fill="none" stroke="#2A2433" stroke-width="0.7" opacity="0.16"/>
            <ellipse class="orbit-line" cx="790" cy="310" rx="130" ry="88" fill="none" stroke="#7A6A9A" stroke-width="0.8" opacity="0.30"/>
            <ellipse class="orbit-line" cx="790" cy="310" rx="62" ry="42" fill="none" stroke="#2A2433" stroke-width="0.7" opacity="0.14"/>
            <!-- soft planet glow -->
            <ellipse cx="790" cy="310" rx="54" ry="38" fill="url(#planetGlowGrad)" class="planet-glow"/>
            <!-- central planet -->
            <g class="planet" id="hero-planet">
              <circle class="planet-pulse" cx="790" cy="310" r="18" fill="none" stroke="#7A6A9A" stroke-width="0.8" opacity="0.5"/>
              <circle class="planet-pulse planet-pulse-b" cx="790" cy="310" r="18" fill="none" stroke="#7A6A9A" stroke-width="0.6" opacity="0.35"/>
              <circle cx="790" cy="310" r="7" fill="#6D5E8E"/>
              <circle cx="790" cy="310" r="3" fill="#B8AECF" opacity="0.9"/>
            </g>
            <!-- orbiting small planets/markers (SVG, animated via CSS) -->
            <g class="orbit-spin orbit-spin-a" style="transform-origin:790px 310px">
              <circle cx="1220" cy="310" r="3.5" fill="#6D5E8E" opacity="0.55"/>
              <circle cx="360" cy="310" r="2.5" fill="#6D5E8E" opacity="0.35"/>
              <circle cx="790" cy="40" r="2.2" fill="#B8AECF" opacity="0.7"/>
              <circle cx="790" cy="580" r="2" fill="#6D5E8E" opacity="0.25"/>
            </g>
            <g class="orbit-spin orbit-spin-b" style="transform-origin:790px 310px">
              <circle cx="1110" cy="310" r="2.8" fill="#2A2433" opacity="0.25"/>
              <circle cx="470" cy="310" r="2" fill="#7A6A9A" opacity="0.4"/>
              <circle cx="790" cy="105" r="2.4" fill="#6D5E8E" opacity="0.45"/>
              <circle cx="790" cy="515" r="1.8" fill="#2A2433" opacity="0.18"/>
            </g>
            <g class="orbit-spin orbit-spin-c" style="transform-origin:790px 310px">
              <circle cx="1010" cy="310" r="4.5" fill="#F6F4F8" stroke="#6D5E8E" stroke-width="0.8" opacity="0.9"/>
              <circle cx="570" cy="310" r="2" fill="#B8AECF" opacity="0.6"/>
              <circle cx="790" cy="165" r="1.8" fill="#6D5E8E" opacity="0.35"/>
              <circle cx="790" cy="455" r="3" fill="#F6F4F8" stroke="#7A6A9A" stroke-width="0.7" opacity="0.85"/>
            </g>
            <g class="orbit-spin orbit-spin-d" style="transform-origin:790px 310px">
              <circle cx="920" cy="310" r="2" fill="#6D5E8E" opacity="0.5"/>
              <circle cx="660" cy="310" r="1.6" fill="#2A2433" opacity="0.22"/>
              <circle cx="790" cy="222" r="1.5" fill="#B8AECF" opacity="0.6"/>
              <circle cx="790" cy="398" r="1.5" fill="#6D5E8E" opacity="0.3"/>
            </g>
          </g>

          <!-- PLAN / BUILD / SHIP blocks (inside same canvas) -->
          <g class="journey-blocks">
            <g class="float-block float-block-1">
              <rect x="640" y="412" width="96" height="58" fill="#FBFAFD" stroke="#2A2433" stroke-width="0.75" opacity="0.92"/>
              <text x="662" y="446" font-family="DM Sans, sans-serif" font-size="10" fill="#5E5968" letter-spacing="2">PLAN</text>
            </g>
            <g class="float-block float-block-2">
              <rect x="752" y="370" width="96" height="100" fill="#FBFAFD" stroke="#2A2433" stroke-width="0.75" opacity="0.92"/>
              <text x="772" y="426" font-family="DM Sans, sans-serif" font-size="10" fill="#5E5968" letter-spacing="2">BUILD</text>
            </g>
            <g class="float-block float-block-3">
              <rect x="864" y="318" width="96" height="152" fill="#6D5E8E" fill-opacity="0.08" stroke="#6D5E8E" stroke-width="1"/>
              <text x="890" y="398" font-family="DM Sans, sans-serif" font-size="10" fill="#6D5E8E" letter-spacing="2">SHIP</text>
            </g>
            <g class="float-block float-block-4">
              <rect x="976" y="404" width="74" height="66" fill="#FBFAFD" stroke="#2A2433" stroke-width="0.75" opacity="0.9"/>
            </g>
            <line x1="610" y1="490" x2="1080" y2="490" stroke="#2A2433" stroke-width="0.6" opacity="0.18"/>
            <text x="640" y="535" font-family="DM Sans, sans-serif" font-size="10" fill="#7B7685" letter-spacing="2.5">FROM IDEA TO WORKING PRODUCT</text>
            <line x1="640" y1="550" x2="740" y2="550" stroke="#6D5E8E" stroke-width="1"/>
          </g>
        </svg>

        <!-- layer 2: interactive particle canvas (full canvas) -->
        <canvas class="hero-particles" id="hero-particles" aria-hidden="true"></canvas>

        <!-- layer 3: foreground content -->
        <div class="hero-canvas-inner">
          <div class="hero-copy" id="hero-copy">
            <p class="eyebrow hero-eyebrow reveal">Sisra Technologies &middot; Hyderabad</p>
            <h1 class="display display-xl hero-title reveal" id="hero-title">
              <span class="hero-title-line">Technology that fits</span><br />
              <span class="hero-title-soft hero-title-line">the way you work.</span>
            </h1>
            <p class="hero-lead reveal" id="hero-lead">
              We’re a young technology company building practical software, digital products,
              and talent solutions for growing businesses. No big promises &mdash; just careful work,
              clear thinking, and things that actually ship.
            </p>
            <div class="hero-actions reveal">
              <a class="btn btn-primary btn-arrow hero-magnetic" href="/contact" data-magnetic>Start a conversation</a>
              <a class="btn btn-ghost btn-arrow hero-magnetic" href="/services" data-magnetic>See what we do</a>
            </div>
          </div>
          <div class="hero-right-spacer" aria-hidden="true"></div>
        </div>

        <p class="hero-canvas-note">A small team, serious about the craft.</p>
      </div>
    </div>
  </section>


  <!-- INTRO / TRUST STRIP -->
  <div class="trust-strip">
    <div class="container trust-strip-inner">
      <p class="trust-item"><span class="trust-key">Based in</span> Hyderabad, Telangana</p>
      <span class="trust-dot" aria-hidden="true"></span>
      <p class="trust-item"><span class="trust-key">Focus</span> Software, products &amp; talent solutions</p>
      <span class="trust-dot" aria-hidden="true"></span>
      <p class="trust-item"><span class="trust-key">Approach</span> Honest scope, careful delivery</p>
    </div>
  </div>

  <!-- SERVICES -->
  <section class="section" id="services">
    <div class="container">
      <div class="section-head">
        <div>
          <p class="eyebrow reveal">What we do</p>
          <h2 class="display display-lg reveal">Built around real<br />business needs.</h2>
        </div>
        <p class="lead reveal">
          We take on work where thoughtful engineering and clear communication matter.
          Here’s where we can be most useful.
        </p>
      </div>

      <div class="services-list">
        {services.map((s, i) => (
          <a class="service-row reveal" href={`/services#${s.slug}`}>
            <span class="service-index">0{i + 1}</span>
            <div class="service-main">
              <h3 class="service-name">{s.name}</h3>
              <p class="service-desc">{s.short}</p>
            </div>
            <span class="service-arrow" aria-hidden="true">
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none"><path d="M5 12h14m-6-5 5 5-5 5" stroke="currentColor" stroke-width="1.2"/></svg>
            </span>
          </a>
        ))}
      </div>
      <p class="services-note reveal">
        <span class="services-note-mark" aria-hidden="true">*</span>
        Service details reflect our current direction and are confirmed with clients before engagement. See the <a href="/services">services page</a> for specifics.
      </p>
    </div>
  </section>

  <!-- CONCEPT PRODUCTS -->
  <section class="section section--tint" id="products">
    <div class="container">
      <div class="section-head">
        <div>
          <p class="eyebrow reveal">Product concepts</p>
          <h2 class="display display-lg reveal">Ideas we’re<br />thinking through.</h2>
        </div>
        <p class="lead reveal">
          Alongside client work, we explore product ideas that solve real problems.
          These are concept demonstrations &mdash; honest previews of how we think and build.
        </p>
      </div>

      <div class="products-grid">
        {products.map((p) => (
          <article class="product-card reveal">
            <div class="product-card-top">
              <span class="tag">{p.label}</span>
              <span class="product-card-audience">{p.audience[0]}</span>
            </div>
            <h3 class="product-card-name">{p.name}</h3>
            <p class="product-card-tagline">{p.tagline}</p>
            <p class="product-card-summary">{p.summary}</p>
            <a class="btn btn-ghost btn-arrow product-card-link" href={`/products/${p.slug}`}>
              View the concept
            </a>
          </article>
        ))}
        <div class="product-card product-card--note reveal">
          <p class="label" style="margin-bottom: 1rem;">A note on these concepts</p>
          <p class="product-note-text">
            These are <strong>illustrative product concepts</strong>, not live or customer-used products.
            We show them so you can see the kind of problems we like to solve and the care we put into the details.
          </p>
          <p class="product-note-text" style="margin-top: 1rem;">
            Have a similar problem in your business?
          </p>
          <a class="btn btn-outline btn-arrow" href="/contact" style="margin-top: 1.5rem; align-self: flex-start;">Discuss a similar product</a>
        </div>
      </div>
    </div>
  </section>

  <!-- HOW WE WORK -->
  <section class="section">
    <div class="container">
      <div class="section-head section-head--center">
        <p class="eyebrow reveal" style="justify-content:center;">How we work</p>
        <h2 class="display display-lg reveal">Small team. Clear process.<br />No theatre.</h2>
        <p class="lead reveal" style="margin-inline:auto;">We’d rather be honest about what a project needs than sell you something you don’t.</p>
      </div>

      <div class="process-grid">
        <div class="process-step reveal">
          <span class="process-num">01</span>
          <h3 class="process-title">Listen first</h3>
          <p class="process-text">We start by understanding the problem, the people involved, and what “done” actually looks like for you.</p>
        </div>
        <div class="process-step reveal">
          <span class="process-num">02</span>
          <h3 class="process-title">Shape the work</h3>
          <p class="process-text">We propose a clear scope and a sensible first version — something useful you can see and respond to early.</p>
        </div>
        <div class="process-step reveal">
          <span class="process-num">03</span>
          <h3 class="process-title">Build with care</h3>
          <p class="process-text">We build in the open, share progress, and sweat the details: performance, accessibility, and the small things people notice.</p>
        </div>
        <div class="process-step reveal">
          <span class="process-num">04</span>
          <h3 class="process-title">Support what we ship</h3>
          <p class="process-text">A handoff should be calm, not chaotic. We document what we build and help you move forward with confidence.</p>
        </div>
      </div>
    </div>
  </section>

  <!-- ABOUT TEASER / CREDIBLE FACTS -->
  <section class="section section--dark about-teaser">
    <div class="container about-teaser-inner">
      <div class="about-teaser-copy">
        <p class="eyebrow reveal" style="color:#B8AECF;">About Sisra</p>
        <h2 class="display display-lg reveal" style="color:#F4F2F8;">A young company,<br />built on useful work.</h2>
        <p class="about-teaser-text reveal">
          Sisra Technologies Private Limited was incorporated in Hyderabad in 2025.
          We’re at the beginning — which means we bring focus, hunger, and the freedom
          to build things the right way, not the habitual way.
        </p>
        <a class="btn btn-outline about-teaser-btn reveal" href="/about">More about us</a>
      </div>
      <div class="about-teaser-facts reveal">
        <div class="fact">
          <p class="fact-label">Incorporated</p>
          <p class="fact-value">2025</p>
          <p class="fact-note">Hyderabad, Telangana</p>
        </div>
        <div class="fact">
          <p class="fact-label">Focus</p>
          <p class="fact-value fact-value--text">Products &amp; people</p>
          <p class="fact-note">Software, digital products, and talent solutions</p>
        </div>
        <div class="fact">
          <p class="fact-label">How we work</p>
          <p class="fact-value fact-value--text">Small &amp; hands-on</p>
          <p class="fact-note">Direct communication, no layers of account managers</p>
        </div>
      </div>
    </div>
  </section>

  <!-- CONTACT CTA -->
  <section class="section contact-band">
    <div class="container contact-band-inner">
      <div>
        <p class="eyebrow reveal">Get in touch</p>
        <h2 class="display display-lg reveal">Let’s talk about<br />what you need.</h2>
      </div>
      <div class="contact-band-right reveal">
        <p class="lead">A project, a role to fill, or just an idea you want to sanity-check — we’re happy to hear it.</p>
        <a class="btn btn-primary btn-arrow" href="/contact" style="margin-top:1.75rem;">Contact us</a>
      </div>
    </div>
  </section>

<script>
  (() => {
    const root = document.getElementById('hero-canvas') as HTMLElement | null;
    const canvas = document.getElementById('hero-particles') as HTMLCanvasElement | null;
    const scene = document.getElementById('hero-scene') as SVGSVGElement | null;
    const copy = document.getElementById('hero-copy') as HTMLElement | null;
    const planet = document.getElementById('hero-planet') as SVGGElement | null;
    const orbitsGroup = document.getElementById('scene-orbits') as SVGGElement | null;
    if (!root || !canvas || !scene) return;

    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)');
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    // Shared scene coordinate system (matches SVG viewBox)
    const VB = { w: 1200, h: 620, cx: 790, cy: 310 };

    // Orbit definitions (ellipse radii in scene coords)
    const orbitDefs = [
      { rx: 430, ry: 270, dir: 1,  speed: 0.00018, count: 26, size:[0.7,1.8], alpha:[0.10,0.32] },
      { rx: 320, ry: 205, dir: -1, speed: 0.00026, count: 22, size:[0.8,2.0], alpha:[0.12,0.38] },
      { rx: 220, ry: 145, dir: 1,  speed: 0.00034, count: 16, size:[0.8,2.2], alpha:[0.16,0.45] },
      { rx: 130, ry: 88,  dir: -1, speed: 0.00046, count: 12, size:[0.9,2.2], alpha:[0.20,0.55] },
      { rx: 62,  ry: 42,  dir: 1,  speed: 0.00062, count: 7,  size:[0.8,1.8], alpha:[0.22,0.55] },
    ];

    const rand = (a:number,b:number)=>a+Math.random()*(b-a);
    type P = { rx:number; ry:number; dir:number; speed:number; angle:number; size:number; alpha:number; dx:number; dy:number; vx:number; vy:number; wobble:number; wobbleAmp:number; wobbleSpeed:number; tw:number; twSpeed:number; };
    const particles: P[] = [];
    // background stars distributed across whole canvas
    type S = { x:number; y:number; size:number; alpha:number; dx:number; dy:number; vx:number; vy:number; tw:number; twSpeed:number; phase:number; };
    const stars: S[] = [];

    function buildParticles(){
      particles.length = 0;
      stars.length = 0;
      const area = VB.w * VB.h;
      const scale = Math.min(1, Math.max(0.45, (root!.clientWidth * root!.clientHeight) / (1100*600)));
      for (const o of orbitDefs) {
        const n = Math.max(4, Math.round(o.count * scale));
        for (let i=0;i<n;i++){
          const angle = (Math.PI*2*i)/n + rand(-0.18,0.18);
          particles.push({
            rx:o.rx, ry:o.ry, dir:o.dir, speed:o.speed*rand(0.7,1.3),
            angle, size:rand(o.size[0],o.size[1]), alpha:rand(o.alpha[0],o.alpha[1]),
            dx:0,dy:0,vx:0,vy:0,
            wobble:rand(0,Math.PI*2), wobbleAmp:rand(0,2.5), wobbleSpeed:rand(0.0004,0.0012),
            tw:rand(0,Math.PI*2), twSpeed:rand(0.0008,0.002)
          });
        }
      }
      // ambient stars across full canvas
      const starCount = Math.round(90 * scale);
      for (let i=0;i<starCount;i++){
        stars.push({
          x: rand(0, VB.w), y: rand(0, VB.h),
          size: rand(0.5, 1.8), alpha: rand(0.08, 0.35),
          dx:0, dy:0, vx:0, vy:0,
          tw: rand(0,Math.PI*2), twSpeed: rand(0.0006,0.0018), phase: rand(0,Math.PI*2)
        });
      }
      // a few accent stars
      const accentN = Math.round(18 * scale);
      for (let i=0;i<accentN;i++){
        stars.push({
          x: rand(0, VB.w), y: rand(0, VB.h),
          size: rand(1.2, 2.4), alpha: rand(0.18, 0.45),
          dx:0, dy:0, vx:0, vy:0,
          tw: rand(0,Math.PI*2), twSpeed: rand(0.001,0.0025), phase: rand(0,Math.PI*2)
        });
      }
    }

    // Mapping between element pixels and scene coords (slice like SVG)
    let W=0,H=0,dpr=1, scale=1, offX=0, offY=0;
    function resize(){
      const r = root!.getBoundingClientRect();
      W = Math.max(1, Math.floor(r.width));
      H = Math.max(1, Math.floor(r.height));
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas!.width = Math.floor(W * dpr);
      canvas!.height = Math.floor(H * dpr);
      canvas!.style.width = W + 'px';
      canvas!.style.height = H + 'px';
      ctx!.setTransform(dpr,0,0,dpr,0,0);
      scale = Math.max(W / VB.w, H / VB.h); // slice
      offX = (W - VB.w * scale) / 2;
      offY = (H - VB.h * scale) / 2;
      buildParticles();
    }
    function toScene(px:number, py:number){
      return { x: (px - offX) / scale, y: (py - offY) / scale };
    }
    function toPx(sx:number, sy:number){
      return { x: sx * scale + offX, y: sy * scale + offY };
    }

    // Mouse state in scene coords
    const mouse = { x:-9999, y:-9999, px:-9999, py:-9999, active:false, smoothX:-9999, smoothY:-9999 };
    function setMouse(clientX:number, clientY:number){
      const r = root!.getBoundingClientRect();
      mouse.px = clientX - r.left;
      mouse.py = clientY - r.top;
      const s = toScene(mouse.px, mouse.py);
      mouse.x = s.x; mouse.y = s.y; mouse.active = true;
      if (mouse.smoothX < -9000){ mouse.smoothX = mouse.x; mouse.smoothY = mouse.y; }
    }
    function clearMouse(){ mouse.active=false; mouse.x=-9999; mouse.y=-9999; mouse.px=-9999; mouse.py=-9999; }

    root.addEventListener('pointermove', (e)=>{ setMouse(e.clientX, e.clientY); }, {passive:true});
    root.addEventListener('pointerleave', clearMouse, {passive:true});
    root.addEventListener('pointerdown', (e)=>{ setMouse(e.clientX, e.clientY); }, {passive:true});

    // Magnetic buttons
    const magnetics = Array.from(root.querySelectorAll<HTMLElement>('[data-magnetic]'));
    function updateMagnetics(){
      for (const el of magnetics){
        if (!mouse.active){ el.style.transform=''; el.style.boxShadow=''; continue; }
        const r = el.getBoundingClientRect();
        const rr = root!.getBoundingClientRect();
        const cx = r.left - rr.left + r.width/2;
        const cy = r.top - rr.top + r.height/2;
        const dx = mouse.px - cx;
        const dy = mouse.py - cy;
        const dist = Math.hypot(dx,dy);
        const radius = 120;
        if (dist < radius){
          const t = 1 - dist / radius;
          const pull = t * 10;
          const tx = (dx / (dist || 1)) * pull;
          const ty = (dy / (dist || 1)) * pull;
          el.style.transform = `translate(${tx.toFixed(2)}px, ${ty.toFixed(2)}px)`;
          el.style.boxShadow = `0 ${6+t*10}px ${18+t*18}px rgba(42,36,51,${0.06 + t*0.08})`;
        } else {
          el.style.transform = '';
          el.style.boxShadow = '';
        }
      }
    }

    // Subtle text interaction
    const title = document.getElementById('hero-title') as HTMLElement | null;
    const lead = document.getElementById('hero-lead') as HTMLElement | null;
    function updateText(){
      if (!copy) return;
      if (!mouse.active){
        copy.style.transform = '';
        if (title) { title.style.textShadow = ''; title.style.transform=''; }
        if (lead) { lead.style.opacity=''; }
        return;
      }
      // very subtle parallax on copy block (opposite to cursor)
      const r = root!.getBoundingClientRect();
      const nx = ((mouse.px / r.width) - 0.5);
      const ny = ((mouse.py / r.height) - 0.5);
      copy.style.transform = `translate(${(-nx*4).toFixed(2)}px, ${(-ny*3).toFixed(2)}px)`;
      // proximity glow on title
      if (title){
        const tr = title.getBoundingClientRect();
        const tcx = tr.left - r.left + tr.width/2;
        const tcy = tr.top - r.top + tr.height/2;
        const d = Math.hypot(mouse.px - tcx, mouse.py - tcy);
        const radius = 320;
        const t = Math.max(0, 1 - d / radius);
        // subtle color shift via text-shadow (warm purple accent)
        const glow = t * 0.22;
        title.style.textShadow = t > 0.02 ? `0 0 ${30*t}px rgba(109,94,142,${glow})` : '';
        title.style.transform = `translate(${(nx*2*t).toFixed(2)}px, ${(ny*1.5*t).toFixed(2)}px)`;
      }
      if (lead){
        const lr = lead.getBoundingClientRect();
        const lcx = lr.left - r.left + lr.width/2;
        const lcy = lr.top - r.top + lr.height/2;
        const d = Math.hypot(mouse.px - lcx, mouse.py - lcy);
        const t = Math.max(0, 1 - d / 360);
        lead.style.opacity = String(0.92 + t * 0.08);
      }
    }

    // Orbit ring proximity feedback (subtle)
    const orbitLines = Array.from(scene.querySelectorAll<SVGGeometryElement>('.orbit-line'));
    function updateOrbits(){
      if (!mouse.active){
        orbitLines.forEach((el, i)=>{ el.style.stroke = ''; el.style.opacity=''; });
        if (planet) planet.style.transform = '';
        return;
      }
      // distance from mouse to planet center in scene coords
      const dc = Math.hypot(mouse.x - VB.cx, mouse.y - VB.cy);
      for (let i=0;i<orbitLines.length;i++){
        const el = orbitLines[i];
        // approximate ring radius as average of rx/ry from orbitDefs mapping (order matches)
        const defs = orbitDefs; // same order first 5
        let ringR = 0;
        if (i < defs.length){ ringR = (defs[i].rx + defs[i].ry) / 2; }
        else { ringR = (62+42)/2; }
        // distance from cursor to this ring (approx using center distance)
        const ringDist = Math.abs(dc - ringR);
        const t = Math.max(0, 1 - ringDist / 90);
        const baseOp = [0.18,0.26,0.16,0.30,0.14][i] ?? 0.18;
        el.style.opacity = String(baseOp + t * 0.22);
        el.style.stroke = t > 0.15 ? '#6D5E8E' : '';
      }
      // planet gentle pulse/shift
      if (planet){
        const pd = Math.hypot(mouse.x - VB.cx, mouse.y - VB.cy);
        const t = Math.max(0, 1 - pd / 260);
        const sx = 1 + t * 0.06;
        const shiftX = (mouse.x - VB.cx) * t * 0.01;
        const shiftY = (mouse.y - VB.cy) * t * 0.01;
        planet.style.transform = `translate(${shiftX}px, ${shiftY}px) scale(${sx})`;
        planet.style.transformOrigin = `${VB.cx}px ${VB.cy}px`;
      }
    }

    let last = performance.now();
    let raf = 0;
    let running = false;
    let visible = true;

    function frame(now:number){
      if (!running) return;
      raf = requestAnimationFrame(frame);
      if (!visible) return;
      const dt = Math.min(40, now - last);
      last = now;
      // smooth mouse
      if (mouse.active){
        if (mouse.smoothX < -9000){ mouse.smoothX = mouse.x; mouse.smoothY = mouse.y; }
        mouse.smoothX += (mouse.x - mouse.smoothX) * 0.12;
        mouse.smoothY += (mouse.y - mouse.smoothY) * 0.12;
      }

      ctx!.setTransform(dpr,0,0,dpr,0,0);
      ctx!.clearRect(0,0,W,H);

      const repelR = 120; // scene units
      const repelStrength = 0.9;

      // draw orbiting particles
      for (const p of particles){
        p.angle += p.dir * p.speed * dt;
        p.wobble += p.wobbleSpeed * dt;
        const wob = Math.sin(p.wobble) * p.wobbleAmp;
        const bx = VB.cx + Math.cos(p.angle) * (p.rx + wob);
        const by = VB.cy + Math.sin(p.angle) * (p.ry + wob * 0.6);

        if (mouse.active){
          const dx = (bx + p.dx) - mouse.smoothX;
          const dy = (by + p.dy) - mouse.smoothY;
          const dist = Math.hypot(dx,dy);
          // orbital disturbance: also a small tangential nudge when near orbit
          if (dist < repelR){
            const t = (1 - dist / repelR);
            const force = t * t * repelStrength * 14;
            p.vx += (dx / (dist || 1)) * force * 0.08;
            p.vy += (dy / (dist || 1)) * force * 0.08;
            // slight accelerate along orbit when close
            p.angle += p.dir * t * 0.0025 * (dt/16);
          }
        }
        // spring back
        p.vx += (-p.dx) * 0.015;
        p.vy += (-p.dy) * 0.015;
        p.vx *= 0.88;
        p.vy *= 0.88;
        p.dx += p.vx;
        p.dy += p.vy;

        const x = bx + p.dx;
        const y = by + p.dy;
        p.tw += p.twSpeed * dt;
        const tw = 0.75 + 0.25 * Math.sin(p.tw);
        const a = p.alpha * tw;

        const pp = toPx(x,y);
        ctx!.beginPath();
        ctx!.fillStyle = `rgba(109, 94, 142, ${a.toFixed(3)})`;
        ctx!.arc(pp.x, pp.y, p.size * Math.max(0.6, scale*0.55), 0, Math.PI*2);
        ctx!.fill();
      }

      // draw ambient stars
      for (const s of stars){
        if (mouse.active){
          const dx = (s.x + s.dx) - mouse.smoothX;
          const dy = (s.y + s.dy) - mouse.smoothY;
          const dist = Math.hypot(dx,dy);
          const sr = 95;
          if (dist < sr){
            const t = (1 - dist / sr);
            const force = t * t * 10;
            s.vx += (dx / (dist || 1)) * force * 0.07;
            s.vy += (dy / (dist || 1)) * force * 0.07;
          }
        }
        s.vx += (-s.dx) * 0.012;
        s.vy += (-s.dy) * 0.012;
        s.vx *= 0.90;
        s.vy *= 0.90;
        s.dx += s.vx;
        s.dy += s.vy;
        s.tw += s.twSpeed * dt;
        const tw = 0.7 + 0.3 * Math.sin(s.tw + s.phase);
        const pxp = toPx(s.x + s.dx, s.y + s.dy);
        // tiny cross sparkle for some, dot for others
        ctx!.fillStyle = `rgba(42,36,51,${(s.alpha*tw).toFixed(3)})`;
        ctx!.beginPath();
        ctx!.arc(pxp.x, pxp.y, s.size * Math.max(0.5, scale*0.5), 0, Math.PI*2);
        ctx!.fill();
      }

      // subtle cursor glow
      if (mouse.active){
        const mp = toPx(mouse.smoothX, mouse.smoothY);
        const g = ctx!.createRadialGradient(mp.x, mp.y, 0, mp.x, mp.y, 90);
        g.addColorStop(0, 'rgba(122,106,154,0.07)');
        g.addColorStop(1, 'rgba(122,106,154,0)');
        ctx!.fillStyle = g;
        ctx!.beginPath();
        ctx!.arc(mp.x, mp.y, 90, 0, Math.PI*2);
        ctx!.fill();
      }

      updateMagnetics();
      updateText();
      updateOrbits();
    }

    function start(){
      if (running || reduce.matches) return;
      running = true;
      last = performance.now();
      raf = requestAnimationFrame(frame);
    }
    function stop(){
      running = false;
      cancelAnimationFrame(raf);
    }

    // Visibility pause
    const io = new IntersectionObserver((entries)=>{
      visible = entries.some(e=>e.isIntersecting);
      if (visible && !running) start();
      if (!visible && running) { /* keep loop but we skip drawing; or stop */ }
    }, { threshold: 0.05 });
    io.observe(root);

    // handle reduced motion
    function handleReduce(){
      if (reduce.matches){ stop(); ctx!.clearRect(0,0,W,H); canvas!.style.display='none'; }
      else { canvas!.style.display=''; if (!running) start(); }
    }
    reduce.addEventListener?.('change', handleReduce);

    // resize
    const ro = new ResizeObserver(()=>{ resize(); });
    ro.observe(root);
    window.addEventListener('resize', resize, {passive:true});

    // init
    resize();
    handleReduce();
    if (!reduce.matches) start();

    // cleanup on page swap (astro view transitions safety)
    document.addEventListener('astro:before-swap', ()=>{ stop(); ro.disconnect(); io.disconnect(); }, {once:true});
  })();
</script>

</BaseLayout>

<style>
  /* ===== UNIFIED HERO CANVAS ===== */
  .hero {
    padding: clamp(1rem, 2.5vw, 2rem) 0 0;
  }
  .hero-canvas {
    position: relative;
    border: 1px solid rgba(42, 36, 51, 0.18);
    border-radius: 2px;
    background: #F6F4F8;
    overflow: hidden;
    min-height: clamp(540px, 68vw, 660px);
    isolation: isolate;
  }
  /* Layer 1: SVG scene */
  .hero-scene {
    position: absolute;
    inset: 0;
    width: 100%;
    height: 100%;
    display: block;
    z-index: 0;
    pointer-events: none;
  }
  /* Layer 2: particle canvas */
  .hero-particles {
    position: absolute;
    inset: 0;
    width: 100%;
    height: 100%;
    z-index: 2;
    pointer-events: none;
  }
  /* Layer 3: content */
  .hero-canvas-inner {
    position: relative;
    z-index: 3;
    display: grid;
    grid-template-columns: minmax(0, 1.05fr) minmax(0, 0.95fr);
    align-items: end;
    min-height: clamp(540px, 68vw, 660px);
    padding: clamp(2rem, 4.5vw, 4.25rem) clamp(1.25rem, 4vw, 3.5rem) clamp(3.5rem, 5vw, 4.5rem);
    gap: 1rem;
    pointer-events: none; /* let canvas see mouse; re-enable on interactive children */
  }
  .hero-copy {
    max-width: 640px;
    align-self: center;
    pointer-events: auto;
    transition: transform 0.25s ease-out;
    will-change: transform;
  }
  .hero-right-spacer {
    min-height: 320px;
    pointer-events: none;
  }
  .hero-eyebrow {
    margin-bottom: 1.75rem;
    transition: color 0.3s ease, opacity 0.3s ease;
  }
  .hero-title {
    margin-bottom: 1.75rem;
    max-width: 760px;
    transition: text-shadow 0.25s ease, transform 0.25s ease-out;
    will-change: transform;
  }
  .hero-title-line { display: inline-block; }
  .hero-title-soft {
    color: #7b7685;
  }
  .hero-lead {
    font-size: clamp(1rem, 1.35vw, 1.16rem);
    line-height: 1.85;
    color: var(--ink-soft);
    max-width: 560px;
    margin-bottom: 2.5rem;
    transition: opacity 0.3s ease;
  }
  .hero-actions {
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    gap: 0.75rem 1.25rem;
    pointer-events: auto;
  }
  .hero-magnetic {
    transition: transform 0.22s cubic-bezier(0.2, 0.8, 0.2, 1), box-shadow 0.25s ease, background-color 0.25s ease, color 0.25s ease, border-color 0.25s ease;
    will-change: transform;
  }
  .hero-canvas-note {
    position: absolute;
    right: clamp(1rem, 2.5vw, 1.75rem);
    bottom: 1rem;
    z-index: 3;
    font-size: 0.7rem;
    letter-spacing: 0.1em;
    text-transform: uppercase;
    color: #8a8692;
    margin: 0;
    pointer-events: none;
  }

  /* SVG orbit/planet animations */
  .planet-pulse {
    transform-origin: 790px 310px;
    animation: planetPulse 4.8s ease-out infinite;
  }
  .planet-pulse-b { animation-delay: 2.4s; }
  @keyframes planetPulse {
    0%   { transform: scale(1); opacity: 0.55; }
    100% { transform: scale(4.2); opacity: 0; }
  }
  .orbit-spin-a { animation: orbitSpin 38s linear infinite; }
  .orbit-spin-b { animation: orbitSpin 28s linear infinite reverse; }
  .orbit-spin-c { animation: orbitSpin 20s linear infinite; }
  .orbit-spin-d { animation: orbitSpin 14s linear infinite reverse; }
  @keyframes orbitSpin {
    from { transform: rotate(0deg); }
    to   { transform: rotate(360deg); }
  }
  .float-block { animation: heroFloat 8s ease-in-out infinite; }
  .float-block-2 { animation-duration: 9s; animation-delay: 0.6s; }
  .float-block-3 { animation-duration: 10s; animation-delay: 0.2s; }
  .float-block-4 { animation-duration: 8.5s; animation-delay: 1s; }
  @keyframes heroFloat {
    0%, 100% { transform: translateY(0px); }
    50%      { transform: translateY(-5px); }
  }

  /* subtle left-side readability veil */
  .hero-canvas::before {
    content: '';
    position: absolute;
    inset: 0;
    z-index: 1;
    background: linear-gradient(90deg, rgba(246,244,248,0.72) 0%, rgba(246,244,248,0.56) 28%, rgba(246,244,248,0.10) 58%, rgba(246,244,248,0.0) 78%);
    pointer-events: none;
  }

  @media (max-width: 1100px) {
    .hero-canvas-inner {
      grid-template-columns: minmax(0, 1.1fr) minmax(0, 0.7fr);
      min-height: 580px;
    }
  }
  @media (max-width: 900px) {
    .hero-canvas { min-height: 640px; }
    .hero-canvas-inner {
      grid-template-columns: 1fr;
      align-items: start;
      min-height: 640px;
      padding: 2rem 1.25rem 3.5rem;
    }
    .hero-copy { max-width: 640px; }
    .hero-right-spacer { min-height: 180px; }
    .hero-canvas::before {
      background: linear-gradient(180deg, rgba(246,244,248,0.78) 0%, rgba(246,244,248,0.62) 38%, rgba(246,244,248,0.18) 68%, rgba(246,244,248,0.05) 100%);
    }
  }
  @media (max-width: 640px) {
    .hero-canvas { min-height: 620px; }
    .hero-canvas-inner { min-height: 620px; padding: 1.5rem 1rem 3rem; }
    .hero-lead { margin-bottom: 1.75rem; max-width: none; }
    .hero-right-spacer { min-height: 140px; }
    .hero-canvas-note { font-size: 0.62rem; right: 0.75rem; }
  }

  @media (prefers-reduced-motion: reduce) {
    .planet-pulse, .orbit-spin-a, .orbit-spin-b, .orbit-spin-c, .orbit-spin-d,
    .float-block { animation: none !important; }
    .hero-magnetic, .hero-copy, .hero-title, .hero-lead { transition: none !important; }
  }

  /* TRUST STRIP */
  .trust-strip {
    padding: 1.25rem 0;
    border-bottom: 1px solid var(--line);
    background: var(--paper);
  }
  .trust-strip-inner {
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    gap: 0.75rem 1.5rem;
  }
  .trust-item {
    font-size: 0.86rem;
    color: var(--ink-muted);
    margin: 0;
  }
  .trust-key {
    color: var(--ink);
    font-weight: 500;
    margin-right: 0.35rem;
  }
  .trust-dot {
    width: 3px; height: 3px;
    background: #B9B3C4;
    border-radius: 50%;
    flex-shrink: 0;
  }
  @media (max-width: 700px) {
    .trust-dot { display: none; }
    .trust-strip-inner { flex-direction: column; align-items: flex-start; gap: 0.5rem; }
  }

  /* SERVICES */
  .services-list { border-top: 1px solid var(--line); }
  .service-row {
    display: grid;
    grid-template-columns: 80px minmax(0, 1fr) 48px;
    gap: 1.5rem;
    align-items: start;
    padding: 1.75rem 0;
    border-bottom: 1px solid var(--line);
    text-decoration: none;
    color: inherit;
    transition: padding-left var(--transition);
  }
  .service-row:hover { padding-left: 0.35rem; }
  .service-index {
    font-size: 0.82rem;
    color: var(--ink-soft);
    font-variant-numeric: tabular-nums;
    padding-top: 0.35rem;
  }
  .service-name {
    font-family: var(--serif);
    font-size: clamp(1.5rem, 2.8vw, 2rem);
    font-weight: 400;
    line-height: 1.2;
    margin-bottom: 0.5rem;
    color: var(--ink);
  }
  .service-desc {
    font-size: 1rem;
    color: var(--ink-muted);
    max-width: 38rem;
    line-height: 1.75;
  }
  .service-arrow {
    justify-self: end;
    color: var(--ink-soft);
    padding-top: 0.5rem;
    transition: transform var(--transition), color var(--transition);
  }
  .service-row:hover .service-arrow { transform: translateX(6px); color: var(--accent); }
  .service-row:hover .service-name { color: var(--accent-ink); }
  .services-note {
    margin-top: 1.75rem;
    font-size: 0.82rem;
    color: var(--ink-soft);
    max-width: 42rem;
    line-height: 1.7;
  }
  .services-note a { color: var(--ink-muted); text-underline-offset: 3px; }
  .services-note-mark { color: var(--accent); margin-right: 0.25rem; }
  @media (max-width: 700px) {
    .service-row { grid-template-columns: 40px minmax(0, 1fr) 32px; gap: 0.75rem; }
    .service-index { font-size: 0.78rem; }
  }

  /* PRODUCTS */
  .products-grid {
    display: grid;
    grid-template-columns: repeat(3, minmax(0, 1fr));
    gap: 1.5rem;
  }
  .product-card {
    background: var(--paper);
    border: 1px solid var(--line);
    padding: 2rem;
    display: flex;
    flex-direction: column;
    align-items: flex-start;
    min-height: 100%;
  }
  .product-card-top {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 1rem;
    width: 100%;
    margin-bottom: 2rem;
  }
  .product-card-audience { font-size: 0.8rem; color: var(--ink-soft); }
  .product-card-name {
    font-family: var(--serif);
    font-size: 2rem;
    font-weight: 400;
    line-height: 1.15;
    margin-bottom: 0.6rem;
    color: var(--ink);
  }
  .product-card-tagline {
    font-size: 1rem;
    color: var(--ink);
    line-height: 1.6;
    margin-bottom: 1rem;
    max-width: 22rem;
  }
  .product-card-summary {
    font-size: 0.94rem;
    color: var(--ink-muted);
    line-height: 1.75;
    margin-bottom: 1.75rem;
    flex-grow: 1;
  }
  .product-card-link { margin-top: auto; padding-left: 0; }
  .product-card--note {
    background: transparent;
    border: 1px solid #cbcdc7;
    justify-content: flex-start;
  }
  .product-note-text {
    font-size: 0.94rem;
    color: var(--ink-muted);
    line-height: 1.75;
  }
  .product-note-text strong { color: var(--ink); font-weight: 500; }
  @media (max-width: 1000px) {
    .products-grid { grid-template-columns: 1fr; }
  }

  /* PROCESS */
  .process-grid {
    display: grid;
    grid-template-columns: repeat(4, minmax(0, 1fr));
    gap: 2rem;
    border-top: 1px solid var(--line);
    padding-top: 2rem;
  }
  .process-num {
    display: block;
    font-size: 0.8rem;
    color: var(--accent);
    font-variant-numeric: tabular-nums;
    margin-bottom: 1.25rem;
    font-weight: 500;
  }
  .process-title {
    font-size: 1.1rem;
    font-weight: 600;
    color: var(--ink);
    margin-bottom: 0.7rem;
    letter-spacing: -0.01em;
  }
  .process-text { font-size: 0.94rem; color: var(--ink-muted); line-height: 1.75; }
  @media (max-width: 980px) { .process-grid { grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 2rem; } }
  @media (max-width: 560px) { .process-grid { grid-template-columns: 1fr; gap: 1.75rem; } }

  /* ABOUT TEASER */
  .about-teaser-inner {
    display: grid;
    grid-template-columns: minmax(0, 1fr) minmax(0, 1fr);
    gap: 3rem 4rem;
    align-items: start;
  }
  .about-teaser-text {
    color: #C9C4D2;
    font-size: 1.05rem;
    line-height: 1.85;
    max-width: 32rem;
    margin-top: 1.5rem;
    margin-bottom: 2rem;
  }
  .about-teaser-btn {
    border-color: #7A7488;
    color: #F4F2F8;
  }
  .about-teaser-btn:hover { border-color: #F4F2F8; background: rgba(255,255,255,0.06); }
  .about-teaser-facts {
    display: grid;
    gap: 0;
    border-top: 1px solid #3A3642;
  }
  .fact {
    padding: 1.5rem 0;
    border-bottom: 1px solid #3A3642;
  }
  .fact-label {
    font-size: 0.74rem;
    font-weight: 600;
    letter-spacing: 0.12em;
    text-transform: uppercase;
    color: #9A94A5;
    margin-bottom: 0.6rem;
  }
  .fact-value {
    font-family: var(--serif);
    font-size: 2.4rem;
    line-height: 1.1;
    color: #F4F2F8;
    margin-bottom: 0.35rem;
  }
  .fact-value--text { font-size: 1.8rem; }
  .fact-note { font-size: 0.9rem; color: #B0AABC; }
  @media (max-width: 860px) {
    .about-teaser-inner { grid-template-columns: 1fr; gap: 2.5rem; }
  }

  /* CONTACT BAND */
  .contact-band { border-top: 1px solid var(--line); }
  .contact-band-inner {
    display: grid;
    grid-template-columns: minmax(0, 1fr) minmax(0, 1fr);
    gap: 2rem 4rem;
    align-items: end;
  }
  .contact-band-right { justify-self: end; max-width: 30rem; }
  @media (max-width: 860px) {
    .contact-band-inner { grid-template-columns: 1fr; }
    .contact-band-right { justify-self: start; max-width: none; }
  }
</style>

```


## `src/pages/privacy.astro`

```astro
---
import BaseLayout from "../layouts/BaseLayout.astro";
import { site } from "../data/site";
---
<BaseLayout title="Privacy Policy" description="Privacy policy for the Sisra Technologies website." noIndex={false}>
  <section class="page-hero">
    <div class="container container-narrow">
      <p class="eyebrow">Legal</p>
      <h1 class="display display-lg">Privacy Policy</h1>
      <p class="lead" style="margin-top:1.25rem;">How we handle information when you use this website.</p>
      <p class="meta">Last updated: 17 December 2026 · Draft — requires owner/legal review before final publication.</p>
    </div>
  </section>
  <section class="section">
    <div class="container container-narrow prose-page">
      <div class="notice">
        <p><strong>Review note:</strong> This is a plain-language draft prepared for the website rebuild. It must be reviewed and approved by Sisra Technologies before being treated as the company's final privacy notice.</p>
      </div>

      <h2>Who we are</h2>
      <p>This website is operated by {site.legalName} (“Sisra Technologies”, “we”, “us”). If you have a privacy question, contact us at <a href={`mailto:${site.email}`}>{site.email}</a> (placeholder — confirm the official contact address before launch).</p>

      <h2>Information you provide</h2>
      <p>When you contact us, you may choose to share information such as your name, email address, company name, and the contents of your message. If you apply for a role, you may also share career-related information such as your CV or a link to it.</p>

      <h2>How we use it</h2>
      <p>We use information you send us only to respond to your enquiry, discuss a potential project or role, and communicate with you about what you asked for. We do not sell your personal information.</p>

      <h2>This website’s contact form</h2>
      <p>The contact form on this website currently works by opening your own email application with a pre-filled message (a “mailto” link). That means your message is sent through your email provider, not stored by this website. If a server-side form handler is added later, this policy should be updated before it goes live.</p>

      <h2>Cookies and analytics</h2>
      <p>This site does not intentionally use advertising cookies. If analytics are added in the future, we will update this policy and, where required, provide appropriate notice and choices.</p>

      <h2>Third-party links</h2>
      <p>This site may link to external websites. We are not responsible for their content or privacy practices.</p>

      <h2>Your choices</h2>
      <p>You can ask us to access, correct, or delete personal information you have sent us by emailing <a href={`mailto:${site.email}`}>{site.email}</a>. We will respond in line with applicable law.</p>

      <h2>Changes</h2>
      <p>We may update this policy from time to time. The “Last updated” date at the top of this page shows the latest version.</p>
    </div>
  </section>
</BaseLayout>

<style>
  .page-hero { padding: clamp(3.5rem, 6vw, 5rem) 0 2rem; }
  .meta { margin-top: 1.25rem; font-size: 0.82rem; color: var(--ink-soft); }
  .prose-page h2 { font-family: var(--serif); font-size: 1.7rem; font-weight: 400; color: var(--ink); margin: 2rem 0 0.75rem; line-height: 1.2; }
  .prose-page p { color: var(--ink-muted); line-height: 1.85; margin: 0 0 1rem; }
  .prose-page a { color: var(--accent); text-underline-offset: 3px; }
  .notice { padding: 1rem 1.25rem; background: #F1EFF6; border: 1px solid var(--line); margin-bottom: 1rem; }
  .notice p { margin: 0; font-size: 0.9rem; }
</style>
```


## `src/pages/products/flathisab.astro`

```astro
---
import BaseLayout from "../../layouts/BaseLayout.astro";
import { conceptNote } from "../../data/site";

const features = [
  { name: "Maintenance tracking", desc: "See who has paid, who’s due, and what’s outstanding — without chasing spreadsheets." },
  { name: "Expense records", desc: "Log society expenses with categories and notes so every rupee has a clear record." },
  { name: "Resident view", desc: "Residents can check their own dues and payment history in one place." },
  { name: "Digital receipts", desc: "Simple payment records that are easy to share and easy to find later." },
  { name: "Monthly summaries", desc: "A clear view of income, expenses, and balance for committee meetings." },
  { name: "Roles & access", desc: "Separate views for committee admins and residents, with the right level of access." },
];
---
<BaseLayout
  title="FlatHisab — Product Concept"
  description="FlatHisab is a concept for apartment community finance tracking: maintenance dues, expenses, receipts, and clear summaries. A product demonstration by Sisra Technologies."
>
  <section class="page-hero">
    <div class="container hero-grid">
      <div>
        <p class="eyebrow reveal"><a class="crumb" href="/products">Products</a> / FlatHisab</p>
        <div class="reveal" style="display:flex; gap:0.75rem; align-items:center; margin-bottom:1.25rem; flex-wrap:wrap;">
          <span class="tag">Concept</span>
          <span class="meta-note">Product demonstration</span>
        </div>
        <h1 class="display display-xl reveal" style="max-width: 11ch;">FlatHisab</h1>
        <p class="lead lead--wide reveal" style="margin-top: 1.5rem;">
          A community finance concept for apartments — so maintenance, expenses, and
          records stay clear for everyone.
        </p>
      </div>
      <div class="hero-side reveal">
        <p class="label" style="margin-bottom:0.75rem;">Designed for</p>
        <p class="hero-audience">Apartment associations · Resident welfare groups · Property managers</p>
      </div>
    </div>
  </section>

  <section class="section">
    <div class="container">
      <div class="concept-banner reveal">
        <p><strong>Concept notice:</strong> {conceptNote} This page shows an illustrative interface, not a working customer product.</p>
      </div>

      <div class="split">
        <div class="reveal">
          <p class="label" style="margin-bottom:1rem;">The problem</p>
          <h2 class="display display-md" style="margin-bottom:1.25rem;">Community money shouldn’t live in guesswork.</h2>
          <p class="body-muted" style="line-height:1.85; max-width:32rem;">
            In many apartment communities, maintenance records sit across spreadsheets, notebooks,
            and WhatsApp messages. It’s hard to see who has paid, what was spent, and whether the
            numbers add up — which creates confusion and avoidable friction.
          </p>
        </div>
        <div class="reveal">
          <p class="label" style="margin-bottom:1rem;">The idea</p>
          <h2 class="display display-md" style="margin-bottom:1.25rem;">One place everyone can trust.</h2>
          <p class="body-muted" style="line-height:1.85; max-width:32rem;">
            FlatHisab is a simple record-keeping concept. Committees track dues and expenses in a
            shared system, and residents can see their own status clearly. No complicated accounting —
            just honest, visible records.
          </p>
        </div>
      </div>
    </div>
  </section>

  <!-- MOCKUP -->
  <section class="section section--tint">
    <div class="container">
      <div class="section-head">
        <div>
          <p class="eyebrow reveal">The concept, visualised</p>
          <h2 class="display display-lg reveal">Clarity at a glance.</h2>
        </div>
        <p class="lead reveal">An illustrative dashboard mockup for a resident association. Sample data only.</p>
      </div>

      <div class="mockup reveal" aria-label="Illustrative mockup of the FlatHisab concept showing a community finance dashboard">
        <div class="mock-frame">
          <div class="mock-bar">
            <div class="mock-dots"><span></span><span></span><span></span></div>
            <p class="mock-bar-title">FlatHisab — Community overview</p>
            <span class="mock-pill">Admin view</span>
          </div>
          <div class="mock-body">
            <div class="mock-top">
              <div>
                <p class="mock-name">Sri Residency Association</p>
                <p class="mock-sub">August 2026 · Sample data</p>
              </div>
              <div class="mock-period">This month</div>
            </div>

            <div class="mock-stats">
              <div class="mstat">
                <p class="mstat-label">Collected</p>
                <p class="mstat-value">₹84,000</p>
                <p class="mstat-note">of ₹96,000 expected</p>
              </div>
              <div class="mstat">
                <p class="mstat-label">Expenses</p>
                <p class="mstat-value">₹52,400</p>
                <p class="mstat-note">6 entries this month</p>
              </div>
              <div class="mstat">
                <p class="mstat-label">Outstanding</p>
                <p class="mstat-value mstat-value--warn">₹12,000</p>
                <p class="mstat-note">3 flats pending</p>
              </div>
              <div class="mstat">
                <p class="mstat-label">Balance</p>
                <p class="mstat-value">₹1,46,600</p>
                <p class="mstat-note">As of 17 Aug</p>
              </div>
            </div>

            <div class="mock-panels">
              <div class="mock-panel">
                <p class="panel-title">Recent payments</p>
                <div class="panel-table">
                  <div class="p-row p-row--head"><span>Flat</span><span>Amount</span><span>Status</span></div>
                  <div class="p-row"><span>A-101</span><span>₹3,000</span><span class="st st--ok">Paid</span></div>
                  <div class="p-row"><span>A-204</span><span>₹3,000</span><span class="st st--ok">Paid</span></div>
                  <div class="p-row"><span>B-102</span><span>₹3,000</span><span class="st st--due">Due</span></div>
                  <div class="p-row"><span>B-301</span><span>₹3,000</span><span class="st st--ok">Paid</span></div>
                </div>
              </div>
              <div class="mock-panel">
                <p class="panel-title">Recent expenses</p>
                <div class="panel-table">
                  <div class="p-row p-row--head p-row--exp"><span>Item</span><span>Amount</span></div>
                  <div class="p-row p-row--exp"><span>Security staff</span><span>₹18,000</span></div>
                  <div class="p-row p-row--exp"><span>Water tanker</span><span>₹6,500</span></div>
                  <div class="p-row p-row--exp"><span>Lift maintenance</span><span>₹4,200</span></div>
                  <div class="p-row p-row--exp"><span>Common-area cleaning</span><span>₹8,000</span></div>
                </div>
              </div>
            </div>
            <p class="mock-foot">Illustrative interface with sample data. Not a live product, not connected to real payments.</p>
          </div>
        </div>
      </div>
    </div>
  </section>

  <section class="section">
    <div class="container">
      <div class="section-head">
        <div>
          <p class="eyebrow reveal">What it would include</p>
          <h2 class="display display-lg reveal">Built for clarity.</h2>
        </div>
        <p class="lead reveal">The essentials an association actually needs — without turning a simple task into complicated software.</p>
      </div>
      <div class="features-grid">
        {features.map((f) => (
          <div class="feature reveal">
            <h3 class="feature-name">{f.name}</h3>
            <p class="feature-desc">{f.desc}</p>
          </div>
        ))}
      </div>
      <p class="safety-note reveal">
        <strong>Note:</strong> this concept illustrates record-keeping and visibility. A real version would only include payments, banking, or accounting integrations if they were properly implemented and agreed on.
      </p>
    </div>
  </section>

  <section class="section section--tint">
    <div class="container cta-row reveal">
      <div>
        <p class="eyebrow">Interested in something like this?</p>
        <h2 class="display display-md" style="margin-bottom:0.75rem;">We can build a version for your community.</h2>
        <p class="lead">Tell us how your association manages things today — we’ll help you shape a simpler system.</p>
      </div>
      <div><a class="btn btn-primary btn-arrow" href="/contact">Discuss a similar product</a></div>
    </div>
  </section>
</BaseLayout>

<style>
  .page-hero { padding: clamp(3.5rem, 6vw, 6rem) 0 clamp(3rem, 5vw, 4rem); border-bottom: 1px solid var(--line); }
  .hero-grid { display: grid; grid-template-columns: minmax(0,1.3fr) minmax(0,0.7fr); gap: 2rem; align-items: end; }
  .crumb { color: var(--ink-muted); text-decoration: none; }
  .crumb:hover { color: var(--ink); }
  .meta-note { font-size: 0.84rem; color: var(--ink-soft); }
  .hero-audience { font-size: 1rem; color: var(--ink-muted); line-height: 1.8; }
  .concept-banner { padding: 1rem 1.25rem; background: #F1EFF6; border: 1px solid var(--line); margin-bottom: 2.5rem; max-width: 56rem; }
  .concept-banner p { margin: 0; font-size: 0.9rem; color: var(--ink-muted); line-height: 1.75; }
  .concept-banner strong { color: var(--ink); }
  .split { display: grid; grid-template-columns: 1fr 1fr; gap: 3rem 5rem; }
  /* mockup */
  .mock-frame { background: #fff; border: 1px solid #d6d8d3; border-radius: 8px; overflow: hidden; box-shadow: 0 8px 28px rgba(28,31,29,0.04); }
  .mock-bar { display:flex; align-items:center; gap: 10px; padding: 0.85rem 1.25rem; border-bottom: 1px solid #e6e6e1; background: #fbfaf7; flex-wrap: wrap; }
  .mock-dots { display:flex; gap:6px; }
  .mock-dots span { width:7px; height:7px; border-radius:50%; background:#D5D1DD; }
  .mock-bar-title { font-size: 0.76rem; color: var(--ink-soft); margin-left: 0.5rem; }
  .mock-pill { margin-left: auto; font-size: 0.68rem; font-weight: 600; color: #4f5f58; background: #f0f1ee; padding: 0.3rem 0.65rem; border-radius: 20px; }
  .mock-body { padding: 1.75rem; }
  .mock-top { display:flex; justify-content:space-between; gap:1rem; align-items:flex-start; margin-bottom: 1.5rem; flex-wrap: wrap; }
  .mock-name { font-size: 1.2rem; font-weight: 600; color: var(--ink); margin-bottom: 0.2rem; }
  .mock-sub { font-size: 0.8rem; color: var(--ink-soft); }
  .mock-period { font-size: 0.78rem; color: var(--ink-muted); padding: 0.55rem 0.9rem; border: 1px solid #dddeda; background: #fff; }
  .mock-stats { display:grid; grid-template-columns: repeat(4, minmax(0,1fr)); gap: 1rem; margin-bottom: 1.5rem; }
  .mstat { padding: 1.1rem; background: #f8f8f5; border: 1px solid #ececea; }
  .mstat-label { font-size: 0.72rem; font-weight: 600; letter-spacing: 0.05em; text-transform: uppercase; color: var(--ink-soft); margin-bottom: 0.6rem; }
  .mstat-value { font-family: var(--serif); font-size: 1.7rem; color: var(--ink); line-height: 1.1; margin-bottom: 0.35rem; }
  .mstat-value--warn { color: #8a5a3a; }
  .mstat-note { font-size: 0.74rem; color: var(--ink-soft); line-height: 1.5; }
  .mock-panels { display:grid; grid-template-columns: 1fr 1fr; gap: 1.25rem; }
  .mock-panel { border: 1px solid #ececea; padding: 1.1rem; background: #fdfdfb; }
  .panel-title { font-size: 0.84rem; font-weight: 600; color: var(--ink); margin-bottom: 0.8rem; }
  .p-row { display:grid; grid-template-columns: minmax(0,1fr) 80px 70px; gap: 0.75rem; padding: 0.7rem 0; border-bottom: 1px solid #ececea; font-size: 0.8rem; color: var(--ink-muted); align-items: center; }
  .p-row:last-child { border-bottom: none; }
  .p-row--head { font-size: 0.68rem; font-weight: 600; text-transform: uppercase; letter-spacing: 0.06em; color: var(--ink-soft); }
  .p-row--exp { grid-template-columns: minmax(0,1fr) 80px; }
  .st { font-size: 0.7rem; font-weight: 500; }
  .st--ok { color: #5C4F7A; }
  .st--due { color: #a65a42; }
  .mock-foot { margin-top: 1.25rem; font-size: 0.72rem; color: #9aa09b; }
  /* features */
  .features-grid { display: grid; grid-template-columns: repeat(3, minmax(0,1fr)); gap: 0 2.5rem; }
  .feature { padding: 1.5rem 0; border-top: 1px solid var(--line); }
  .feature-name { font-size: 1rem; font-weight: 600; color: var(--ink); margin-bottom: 0.45rem; }
  .feature-desc { font-size: 0.9rem; color: var(--ink-muted); line-height: 1.75; }
  .safety-note { margin-top: 2rem; font-size: 0.84rem; color: var(--ink-soft); line-height: 1.75; max-width: 52rem; padding: 1rem 0 0; border-top: 1px dashed #d8dad5; }
  .safety-note strong { color: var(--ink-muted); font-weight: 600; }
  .cta-row { display: flex; justify-content: space-between; align-items: flex-end; gap: 2rem; flex-wrap: wrap; }
  @media (max-width: 1000px) { .mock-stats { grid-template-columns: repeat(2, minmax(0,1fr)); } .mock-panels { grid-template-columns: 1fr; } }
  @media (max-width: 860px) { .hero-grid, .split { grid-template-columns: 1fr; gap: 1.5rem; } .features-grid { grid-template-columns: 1fr 1fr; } }
  @media (max-width: 600px) { .features-grid { grid-template-columns: 1fr; } .mock-stats { grid-template-columns: 1fr 1fr; } .p-row { font-size: 0.74rem; } }
</style>
```


## `src/pages/products/index.astro`

```astro
---
import BaseLayout from "../../layouts/BaseLayout.astro";
import { products, conceptNote } from "../../data/site";
---
<BaseLayout
  title="Products"
  description="Product concepts by Sisra Technologies — illustrative demonstrations of the kind of software we can design and build."
>
  <section class="page-hero">
    <div class="container">
      <p class="eyebrow reveal">Products &amp; concepts</p>
      <h1 class="display display-xl reveal" style="max-width: 13ch;">Problems worth solving.</h1>
      <p class="lead lead--wide reveal" style="margin-top: 1.75rem;">
        We don’t just talk about ideas — we shape them. These concept demonstrations show the kind of
        products we like to think about and the care we bring to building them.
      </p>
    </div>
  </section>

  <section class="section">
    <div class="container">
      <div class="concept-banner reveal">
        <span class="concept-banner-icon" aria-hidden="true">
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none"><circle cx="12" cy="12" r="8.5" stroke="currentColor" stroke-width="1.2"/><path d="M12 7v5l3 2" stroke="currentColor" stroke-width="1.2" stroke-linecap="round"/></svg>
        </span>
        <p class="concept-banner-text"><strong>A note on honesty:</strong> {conceptNote}</p>
      </div>

      <div class="products-list">
        {products.map((p, i) => (
          <article class="p-row reveal">
            <div class="p-row-visual" aria-hidden="true">
              <div class="p-visual-inner">
                <span class="p-visual-num">0{i + 1}</span>
                <span class="p-visual-name">{p.name}</span>
                <div class="p-visual-lines">
                  <span></span><span></span><span></span>
                </div>
              </div>
            </div>
            <div class="p-row-body">
              <div class="p-row-meta">
                <span class="tag">{p.label}</span>
                <span class="p-audience">{p.audience.join(" · ")}</span>
              </div>
              <h2 class="display display-md p-name">{p.name}</h2>
              <p class="p-tagline">{p.tagline}</p>
              <p class="p-summary">{p.summary}</p>
              <div class="p-features">
                {p.features.slice(0, 4).map((f) => <span class="p-feature">{f}</span>)}
              </div>
              <a class="btn btn-ghost btn-arrow" style="padding-left:0; margin-top:1.5rem;" href={`/products/${p.slug}`}>View the concept</a>
            </div>
          </article>
        ))}
      </div>
    </div>
  </section>

  <section class="section section--tint">
    <div class="container build-cta reveal">
      <div>
        <p class="eyebrow">Have something similar in mind?</p>
        <h2 class="display display-lg" style="max-width: 14ch;">We can build it with you.</h2>
      </div>
      <div class="build-cta-right">
        <p class="lead">If one of these concepts is close to a problem you’re facing, we’d love to hear about it. We’ll help you shape it into something real.</p>
        <a class="btn btn-primary btn-arrow" href="/contact" style="margin-top:1.75rem;">Discuss your idea</a>
      </div>
    </div>
  </section>
</BaseLayout>

<style>
  .page-hero {
    padding: clamp(3.5rem, 6vw, 6rem) 0 clamp(3rem, 5vw, 4.5rem);
    border-bottom: 1px solid var(--line);
  }
  .concept-banner {
    display: flex;
    gap: 1rem;
    align-items: flex-start;
    padding: 1.1rem 1.25rem;
    background: #F1EFF6;
    border: 1px solid var(--line);
    margin-bottom: 3rem;
    max-width: 56rem;
  }
  .concept-banner-icon { color: var(--accent); flex-shrink: 0; margin-top: 0.15rem; }
  .concept-banner-text { font-size: 0.9rem; color: var(--ink-muted); line-height: 1.75; margin: 0; }
  .concept-banner-text strong { color: var(--ink); font-weight: 600; }
  .products-list { display: flex; flex-direction: column; gap: 0; }
  .p-row {
    display: grid;
    grid-template-columns: minmax(0, 0.85fr) minmax(0, 1.15fr);
    gap: 2.5rem 4rem;
    padding: 3rem 0;
    border-bottom: 1px solid var(--line);
    align-items: start;
  }
  .p-row:last-child { border-bottom: none; padding-bottom: 0; }
  .p-row:first-of-type { padding-top: 0; }
  .p-row-visual {
    background: #eeede8;
    border: 1px solid var(--line);
    aspect-ratio: 4 / 3;
    display: flex;
    align-items: stretch;
  }
  .p-visual-inner {
    padding: 2rem;
    display: flex;
    flex-direction: column;
    width: 100%;
  }
  .p-visual-num { font-size: 0.8rem; color: var(--ink-soft); margin-bottom: auto; }
  .p-visual-name {
    font-family: var(--serif);
    font-size: clamp(2.2rem, 4vw, 3.5rem);
    color: #2a3a34;
    line-height: 1.1;
    margin-bottom: 1.5rem;
  }
  .p-visual-lines { display: flex; flex-direction: column; gap: 0.6rem; max-width: 14rem; }
  .p-visual-lines span { height: 1px; background: #bfc8c3; display: block; }
  .p-visual-lines span:nth-child(2) { width: 70%; }
  .p-visual-lines span:nth-child(3) { width: 45%; background: var(--accent); opacity: 0.6; }
  .p-row-meta { display: flex; align-items: center; gap: 1rem; margin-bottom: 1.25rem; flex-wrap: wrap; }
  .p-audience { font-size: 0.82rem; color: var(--ink-soft); }
  .p-name { margin-bottom: 0.6rem; }
  .p-tagline { font-size: 1.08rem; color: var(--ink); line-height: 1.6; margin-bottom: 1rem; max-width: 28rem; }
  .p-summary { font-size: 0.96rem; color: var(--ink-muted); line-height: 1.8; max-width: 36rem; margin-bottom: 1.25rem; }
  .p-features { display: flex; flex-wrap: wrap; gap: 0.5rem 1.25rem; }
  .p-feature {
    font-size: 0.8rem;
    color: var(--ink-muted);
    position: relative;
    padding-left: 0.9rem;
  }
  .p-feature::before {
    content: "";
    position: absolute;
    left: 0; top: 0.65em;
    width: 0.35rem; height: 1px;
    background: var(--accent);
  }
  .build-cta {
    display: grid;
    grid-template-columns: minmax(0, 1fr) minmax(0, 1fr);
    gap: 2rem 4rem;
    align-items: end;
  }
  .build-cta-right { max-width: 32rem; justify-self: end; }
  @media (max-width: 960px) {
    .p-row { grid-template-columns: 1fr; gap: 1.75rem; }
    .p-row-visual { max-width: 32rem; }
    .build-cta { grid-template-columns: 1fr; }
    .build-cta-right { justify-self: start; max-width: none; }
  }
</style>
```


## `src/pages/products/menuai.astro`

```astro
---
import BaseLayout from "../../layouts/BaseLayout.astro";
import { conceptNote } from "../../data/site";

const features = [
  { name: "QR menu", desc: "Guests scan a code at the table and browse the menu on their phone — no app download." },
  { name: "Clear dish details", desc: "Photos, descriptions, ingredients, and dietary markers provided by the restaurant." },
  { name: "Language support", desc: "Guests can view the menu in a language they’re comfortable with." },
  { name: "Simple ordering", desc: "A straightforward flow from browsing to placing an order or request." },
  { name: "Menu management", desc: "Staff update items, prices, and availability from a simple dashboard." },
  { name: "Basic insights", desc: "A practical view of popular dishes and busy times to help plan the day." },
];
---
<BaseLayout
  title="MenuAI — Product Concept"
  description="MenuAI is a concept for a digital restaurant menu: QR access, clear dish information, and simple ordering. A product demonstration by Sisra Technologies."
>
  <section class="page-hero">
    <div class="container hero-grid">
      <div>
        <p class="eyebrow reveal"><a class="crumb" href="/products">Products</a> / MenuAI</p>
        <div class="reveal" style="display:flex; gap:0.75rem; align-items:center; margin-bottom:1.25rem; flex-wrap:wrap;">
          <span class="tag">Concept</span>
          <span class="meta-note">Product demonstration</span>
        </div>
        <h1 class="display display-xl reveal" style="max-width: 11ch;">MenuAI</h1>
        <p class="lead lead--wide reveal" style="margin-top: 1.5rem;">
          A digital menu concept for restaurants and cafes — so guests can browse,
          understand, and order with confidence.
        </p>
      </div>
      <div class="hero-side reveal">
        <p class="label" style="margin-bottom:0.75rem;">Designed for</p>
        <p class="hero-audience">Restaurants · Cafes · Hotels · Cloud kitchens</p>
      </div>
    </div>
  </section>

  <section class="section">
    <div class="container">
      <div class="concept-banner reveal">
        <p><strong>Concept notice:</strong> {conceptNote} This page shows an illustrative interface, not a working customer product.</p>
      </div>

      <div class="split">
        <div class="reveal">
          <p class="label" style="margin-bottom:1rem;">The problem</p>
          <h2 class="display display-md" style="margin-bottom:1.25rem;">A menu should answer questions, not create them.</h2>
          <p class="body-muted" style="line-height:1.85; max-width:32rem;">
            Paper menus are hard to keep current and awkward on a phone. Guests with dietary
            preferences end up guessing or asking staff the same questions. For busy teams,
            small changes — a sold-out dish, a new price — become a hassle.
          </p>
        </div>
        <div class="reveal">
          <p class="label" style="margin-bottom:1rem;">The idea</p>
          <h2 class="display display-md" style="margin-bottom:1.25rem;">A menu that’s easy for everyone.</h2>
          <p class="body-muted" style="line-height:1.85; max-width:32rem;">
            MenuAI is a mobile-first menu guests open with a QR code. It shows clear dish
            information, supports language choice, and makes ordering simple. Behind it, a small
            dashboard lets staff keep the menu accurate without reprinting anything.
          </p>
        </div>
      </div>
    </div>
  </section>

  <!-- MOCKUP -->
  <section class="section section--tint">
    <div class="container">
      <div class="section-head">
        <div>
          <p class="eyebrow reveal">The concept, visualised</p>
          <h2 class="display display-lg reveal">A feel for the product.</h2>
        </div>
        <p class="lead reveal">An illustrative interface mockup — showing the guest menu and the staff view side by side. Sample data only.</p>
      </div>

      <div class="mockup-wrap reveal" aria-label="Illustrative mockup of the MenuAI concept showing a mobile guest menu and a staff dashboard">
        <div class="mockup-phone">
          <div class="phone-frame">
            <div class="phone-bar">
              <span class="phone-dot"></span><span class="phone-dot"></span><span class="phone-dot"></span>
              <span class="phone-bar-title">Guest menu</span>
            </div>
            <div class="phone-screen">
              <div class="m-top">
                <p class="m-rest">The Garden Table</p>
                <p class="m-sub">Table 4 · Lunch menu</p>
              </div>
              <div class="m-chips">
                <span class="m-chip is-on">All</span>
                <span class="m-chip">Vegetarian</span>
                <span class="m-chip">No nuts</span>
                <span class="m-chip">Mild</span>
              </div>
              <div class="m-card">
                <div class="m-card-text">
                  <p class="m-card-name">Lemon herb paneer</p>
                  <p class="m-card-desc">Grilled paneer, roasted peppers, house yoghurt.</p>
                  <p class="m-card-meta"><span class="m-veg">● Veg</span> <span>₹320</span></p>
                </div>
                <div class="m-card-img" aria-hidden="true">
                  <svg viewBox="0 0 64 64" width="64" height="64"><rect width="64" height="64" fill="#ecebe6"/><circle cx="32" cy="34" r="16" fill="#dfe5d8"/><circle cx="32" cy="32" r="10" fill="#c9d6bf"/><path d="M24 46h16" stroke="#b7c4ab" stroke-width="1.5"/></svg>
                </div>
              </div>
              <div class="m-card">
                <div class="m-card-text">
                  <p class="m-card-name">Tomato basil soup</p>
                  <p class="m-card-desc">Slow-cooked tomatoes, fresh basil, served warm.</p>
                  <p class="m-card-meta"><span class="m-veg">● Veg</span> <span>₹180</span></p>
                </div>
                <div class="m-card-img" aria-hidden="true">
                  <svg viewBox="0 0 64 64" width="64" height="64"><rect width="64" height="64" fill="#ecebe6"/><ellipse cx="32" cy="38" rx="18" ry="8" fill="#e5d6d2"/><ellipse cx="32" cy="34" rx="16" ry="7" fill="#d9c2bc"/></svg>
                </div>
              </div>
              <div class="m-card m-card--muted">
                <div class="m-card-text">
                  <p class="m-card-name">Grilled fish <span class="m-badge">Sold out</span></p>
                  <p class="m-card-desc">Citrus glaze, seasonal greens.</p>
                  <p class="m-card-meta"><span>₹480</span></p>
                </div>
                <div class="m-card-img" aria-hidden="true">
                  <svg viewBox="0 0 64 64" width="64" height="64"><rect width="64" height="64" fill="#ecebe6"/><path d="M18 36c8-8 20-8 28 0-8 8-20 8-28 0Z" fill="#d8dedd"/></svg>
                </div>
              </div>
              <div class="m-bottom">
                <span class="m-bottom-text">2 items</span>
                <span class="m-bottom-btn">View order</span>
              </div>
            </div>
          </div>
        </div>

        <div class="mockup-dash">
          <div class="dash-frame">
            <div class="dash-bar">
              <span class="phone-dot"></span><span class="phone-dot"></span><span class="phone-dot"></span>
              <span class="phone-bar-title">Staff dashboard</span>
            </div>
            <div class="dash-body">
              <div class="dash-head">
                <div>
                  <p class="dash-title">Today’s menu</p>
                  <p class="dash-sub">The Garden Table · 24 items</p>
                </div>
                <span class="dash-pill">Open</span>
              </div>
              <div class="dash-stats">
                <div class="dash-stat"><p class="dash-stat-n">24</p><p class="dash-stat-l">Items live</p></div>
                <div class="dash-stat"><p class="dash-stat-n">3</p><p class="dash-stat-l">Sold out</p></div>
                <div class="dash-stat"><p class="dash-stat-n">2</p><p class="dash-stat-l">Languages</p></div>
              </div>
              <div class="dash-table">
                <div class="dash-row dash-row--head"><span>Item</span><span>Status</span><span>Price</span></div>
                <div class="dash-row"><span>Lemon herb paneer</span><span class="s s--live">Live</span><span>₹320</span></div>
                <div class="dash-row"><span>Tomato basil soup</span><span class="s s--live">Live</span><span>₹180</span></div>
                <div class="dash-row"><span>Grilled fish</span><span class="s s--out">Sold out</span><span>₹480</span></div>
                <div class="dash-row"><span>Mango kulfi</span><span class="s s--live">Live</span><span>₹160</span></div>
              </div>
              <p class="dash-footnote">Illustrative data — not a live system.</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>

  <section class="section">
    <div class="container">
      <div class="section-head">
        <div>
          <p class="eyebrow reveal">What it would include</p>
          <h2 class="display display-lg reveal">Simple, practical features.</h2>
        </div>
        <p class="lead reveal">The goal isn’t a flashy app — it’s a menu that works well for guests and is easy for staff to run.</p>
      </div>
      <div class="features-grid">
        {features.map((f) => (
          <div class="feature reveal">
            <h3 class="feature-name">{f.name}</h3>
            <p class="feature-desc">{f.desc}</p>
          </div>
        ))}
      </div>
      <p class="safety-note reveal">
        <strong>Note on dietary information:</strong> any allergen or dietary markers shown in a real version would come from the restaurant’s own ingredient data and should always be confirmed with staff. A digital menu can assist — it should not replace that confirmation.
      </p>
    </div>
  </section>

  <section class="section section--tint">
    <div class="container cta-row reveal">
      <div>
        <p class="eyebrow">Interested in something like this?</p>
        <h2 class="display display-md" style="margin-bottom:0.75rem;">We can build a version for your business.</h2>
        <p class="lead">Tell us about your restaurant, cafe, or hospitality idea — we’ll help you shape it.</p>
      </div>
      <div><a class="btn btn-primary btn-arrow" href="/contact">Discuss a similar product</a></div>
    </div>
  </section>
</BaseLayout>

<style>
  .page-hero { padding: clamp(3.5rem, 6vw, 6rem) 0 clamp(3rem, 5vw, 4rem); border-bottom: 1px solid var(--line); }
  .hero-grid { display: grid; grid-template-columns: minmax(0,1.3fr) minmax(0,0.7fr); gap: 2rem; align-items: end; }
  .crumb { color: var(--ink-muted); text-decoration: none; }
  .crumb:hover { color: var(--ink); }
  .meta-note { font-size: 0.84rem; color: var(--ink-soft); }
  .hero-audience { font-size: 1rem; color: var(--ink-muted); line-height: 1.8; }
  .concept-banner { padding: 1rem 1.25rem; background: #F1EFF6; border: 1px solid var(--line); margin-bottom: 2.5rem; max-width: 56rem; }
  .concept-banner p { margin: 0; font-size: 0.9rem; color: var(--ink-muted); line-height: 1.75; }
  .concept-banner strong { color: var(--ink); }
  .split { display: grid; grid-template-columns: 1fr 1fr; gap: 3rem 5rem; }
  /* mockup */
  .mockup-wrap { display: grid; grid-template-columns: minmax(0, 340px) minmax(0, 1fr); gap: 2rem; align-items: start; }
  .phone-frame, .dash-frame { background: #fff; border: 1px solid #d6d8d3; border-radius: 8px; overflow: hidden; box-shadow: 0 8px 24px rgba(28,31,29,0.04); }
  .phone-bar, .dash-bar { display: flex; align-items: center; gap: 6px; padding: 0.8rem 1rem; border-bottom: 1px solid #e6e6e1; background: #fbfaf7; }
  .phone-dot { width: 7px; height: 7px; border-radius: 50%; background: #D5D1DD; }
  .phone-bar-title { margin-left: auto; font-size: 0.72rem; color: var(--ink-soft); letter-spacing: 0.04em; }
  .phone-screen { padding: 1.25rem; background: #fcfcfa; }
  .m-rest { font-family: var(--serif); font-size: 1.5rem; color: var(--ink); margin-bottom: 0.15rem; }
  .m-sub { font-size: 0.78rem; color: var(--ink-soft); margin-bottom: 1rem; }
  .m-chips { display: flex; gap: 0.4rem; flex-wrap: wrap; margin-bottom: 1rem; }
  .m-chip { font-size: 0.68rem; padding: 0.35rem 0.65rem; border: 1px solid #dddeda; border-radius: 20px; color: var(--ink-muted); background: #fff; }
  .m-chip.is-on { background: #6D5E8E; color: #fff; border-color: #6D5E8E; }
  .m-card { display: flex; gap: 0.9rem; justify-content: space-between; padding: 0.9rem 0; border-bottom: 1px solid #ececea; align-items: flex-start; }
  .m-card-name { font-size: 0.9rem; font-weight: 500; color: var(--ink); margin-bottom: 0.2rem; }
  .m-card-desc { font-size: 0.74rem; color: var(--ink-soft); line-height: 1.6; margin-bottom: 0.45rem; }
  .m-card-meta { font-size: 0.74rem; color: var(--ink-muted); display: flex; gap: 0.75rem; }
  .m-veg { color: #3d7a52; }
  .m-card-img { width: 64px; height: 64px; flex-shrink: 0; border-radius: 6px; overflow: hidden; border: 1px solid #ececea; }
  .m-card--muted { opacity: 0.6; }
  .m-badge { font-size: 0.62rem; font-weight: 600; color: #8a5a4a; background: #f7efec; padding: 0.15rem 0.4rem; border-radius: 3px; margin-left: 0.35rem; vertical-align: middle; }
  .m-bottom { margin-top: 1rem; display: flex; justify-content: space-between; align-items: center; padding: 0.85rem 0 0; }
  .m-bottom-text { font-size: 0.8rem; color: var(--ink-muted); }
  .m-bottom-btn { font-size: 0.78rem; font-weight: 500; background: #1F1D24; color: #fff; padding: 0.65rem 1rem; border-radius: 3px; }
  /* dashboard */
  .dash-body { padding: 1.5rem; }
  .dash-head { display: flex; justify-content: space-between; gap: 1rem; align-items: flex-start; margin-bottom: 1.5rem; flex-wrap: wrap; }
  .dash-title { font-size: 1.1rem; font-weight: 600; color: var(--ink); margin-bottom: 0.2rem; }
  .dash-sub { font-size: 0.8rem; color: var(--ink-soft); }
  .dash-pill { font-size: 0.72rem; font-weight: 600; color: #5C4F7A; background: #EEEBF4; padding: 0.35rem 0.7rem; border-radius: 20px; }
  .dash-stats { display: grid; grid-template-columns: repeat(3, 1fr); gap: 1rem; margin-bottom: 1.5rem; }
  .dash-stat { padding: 1rem; background: #f8f8f5; border: 1px solid #ececea; }
  .dash-stat-n { font-family: var(--serif); font-size: 1.8rem; color: var(--ink); line-height: 1; margin-bottom: 0.35rem; }
  .dash-stat-l { font-size: 0.74rem; color: var(--ink-soft); }
  .dash-table { border-top: 1px solid #e6e6e1; }
  .dash-row { display: grid; grid-template-columns: minmax(0,1fr) 100px 70px; gap: 1rem; padding: 0.8rem 0; border-bottom: 1px solid #ececea; font-size: 0.82rem; color: var(--ink-muted); align-items: center; }
  .dash-row--head { font-size: 0.7rem; font-weight: 600; letter-spacing: 0.06em; text-transform: uppercase; color: var(--ink-soft); }
  .s { font-size: 0.72rem; font-weight: 500; }
  .s--live { color: #5C4F7A; }
  .s--out { color: #9a5a4a; }
  .dash-footnote { margin-top: 1rem; font-size: 0.72rem; color: #9aa09b; }
  /* features */
  .features-grid { display: grid; grid-template-columns: repeat(3, minmax(0,1fr)); gap: 0 2.5rem; }
  .feature { padding: 1.5rem 0; border-top: 1px solid var(--line); }
  .feature-name { font-size: 1rem; font-weight: 600; color: var(--ink); margin-bottom: 0.45rem; }
  .feature-desc { font-size: 0.9rem; color: var(--ink-muted); line-height: 1.75; }
  .safety-note { margin-top: 2rem; font-size: 0.84rem; color: var(--ink-soft); line-height: 1.75; max-width: 52rem; padding: 1rem 0 0; border-top: 1px dashed #d8dad5; }
  .safety-note strong { color: var(--ink-muted); font-weight: 600; }
  .cta-row { display: flex; justify-content: space-between; align-items: flex-end; gap: 2rem; flex-wrap: wrap; }
  @media (max-width: 1000px) { .mockup-wrap { grid-template-columns: 1fr; } .mockup-phone { max-width: 380px; } }
  @media (max-width: 860px) { .hero-grid, .split { grid-template-columns: 1fr; gap: 1.5rem; } .features-grid { grid-template-columns: 1fr 1fr; } }
  @media (max-width: 600px) { .features-grid { grid-template-columns: 1fr; } .dash-stats { grid-template-columns: 1fr; } .dash-row { grid-template-columns: 1fr 80px 60px; font-size: 0.76rem; } }
</style>
```


## `src/pages/services/index.astro`

```astro
---
import BaseLayout from "../../layouts/BaseLayout.astro";
import { services, site } from "../../data/site";
---
<BaseLayout
  title="Services"
  description="Practical software, product engineering, and talent solutions from Sisra Technologies in Hyderabad."
>
  <section class="page-hero">
    <div class="container">
      <p class="eyebrow reveal">Services</p>
      <h1 class="display display-xl reveal" style="max-width: 13ch;">Work we can do together.</h1>
      <p class="lead lead--wide reveal" style="margin-top: 1.75rem;">
        We take on a focused set of work — building digital products and helping businesses
        find the right people. Below is an honest view of what we offer and what each engagement looks like.
      </p>
    </div>
  </section>

  <section class="section">
    <div class="container">
      <div class="services-detail">
        {services.map((s, i) => (
          <article class="service-block reveal" id={s.slug}>
            <div class="service-block-head">
              <span class="service-block-index">0{i + 1}</span>
              <div>
                <p class="label" style="margin-bottom: 0.6rem;">
                  {s.status === "confirmed-website" ? "Core service" : "Service area"}
                </p>
                <h2 class="display display-md">{s.name}</h2>
              </div>
            </div>
            <div class="service-block-body">
              <p class="service-block-desc">{s.description}</p>
              <div class="service-block-cols">
                <div>
                  <p class="label" style="margin-bottom: 0.85rem;">What you get</p>
                  <ul class="check-list">
                    {s.outcomes.map((o) => <li>{o}</li>)}
                  </ul>
                </div>
                <div>
                  <p class="label" style="margin-bottom: 0.85rem;">A good fit for</p>
                  <ul class="check-list">
                    {s.forWho.map((o) => <li>{o}</li>)}
                  </ul>
                </div>
              </div>
              <p class="service-status-note">
                <span class="note-marker" aria-hidden="true">*</span> {s.statusNote}
              </p>
            </div>
          </article>
        ))}
      </div>
    </div>
  </section>

  <section class="section section--tint">
    <div class="container approach">
      <div class="reveal">
        <p class="eyebrow">How an engagement works</p>
        <h2 class="display display-lg" style="max-width: 14ch;">Clear from the start.</h2>
      </div>
      <div class="approach-steps reveal">
        <div class="a-step">
          <p class="a-num">01</p>
          <h3 class="a-title">A real conversation</h3>
          <p class="a-text">You tell us what you need. We ask questions and give you an honest view — including if we’re not the right fit.</p>
        </div>
        <div class="a-step">
          <p class="a-num">02</p>
          <h3 class="a-title">A sensible scope</h3>
          <p class="a-text">We define what we’ll build or do, what it will take, and what “done” means. No vague promises.</p>
        </div>
        <div class="a-step">
          <p class="a-num">03</p>
          <h3 class="a-title">Steady delivery</h3>
          <p class="a-text">We work in small, visible steps so you can see progress and give feedback early.</p>
        </div>
      </div>
    </div>
  </section>

  <section class="section">
    <div class="container cta-row reveal">
      <div>
        <h2 class="display display-md" style="margin-bottom: 0.75rem;">Not sure which service fits?</h2>
        <p class="lead">Describe what you’re trying to solve. We’ll help you figure out the right next step.</p>
      </div>
      <div>
        <a class="btn btn-primary btn-arrow" href="/contact">Talk to us</a>
      </div>
    </div>
  </section>
</BaseLayout>

<style>
  .page-hero {
    padding: clamp(3.5rem, 6vw, 6rem) 0 clamp(3rem, 5vw, 4.5rem);
    border-bottom: 1px solid var(--line);
  }
  .services-detail { display: flex; flex-direction: column; }
  .service-block {
    display: grid;
    grid-template-columns: minmax(0, 0.9fr) minmax(0, 1.1fr);
    gap: 2rem 4rem;
    padding: 3rem 0;
    border-bottom: 1px solid var(--line);
    align-items: start;
  }
  .service-block:first-child { padding-top: 0; }
  .service-block:last-child { border-bottom: none; padding-bottom: 0; }
  .service-block-head { display: flex; gap: 1.5rem; align-items: flex-start; }
  .service-block-index {
    font-size: 0.82rem;
    color: var(--accent);
    font-variant-numeric: tabular-nums;
    padding-top: 0.5rem;
    min-width: 1.5rem;
  }
  .service-block-desc {
    font-size: 1.05rem;
    line-height: 1.85;
    color: var(--ink-muted);
    margin-bottom: 1.75rem;
    max-width: 38rem;
  }
  .service-block-cols {
    display: grid;
    grid-template-columns: 1fr 1fr;
    gap: 2rem;
  }
  .check-list { list-style: none; display: flex; flex-direction: column; gap: 0.7rem; }
  .check-list li {
    font-size: 0.92rem;
    color: var(--ink-muted);
    line-height: 1.7;
    padding-left: 1.1rem;
    position: relative;
  }
  .check-list li::before {
    content: "";
    position: absolute;
    left: 0;
    top: 0.7em;
    width: 0.4rem;
    height: 1px;
    background: var(--accent);
  }
  .service-status-note {
    margin-top: 1.75rem;
    font-size: 0.8rem;
    color: var(--ink-soft);
    line-height: 1.7;
    max-width: 40rem;
    padding-top: 1rem;
    border-top: 1px dashed #d8dad5;
  }
  .note-marker { color: var(--accent); }
  .approach {
    display: grid;
    grid-template-columns: minmax(0, 0.8fr) minmax(0, 1.2fr);
    gap: 3rem;
    align-items: start;
  }
  .approach-steps { display: flex; flex-direction: column; }
  .a-step {
    display: grid;
    grid-template-columns: 3rem minmax(0, 10rem) minmax(0, 1fr);
    gap: 1rem 1.5rem;
    padding: 1.25rem 0;
    border-bottom: 1px solid var(--line);
    align-items: baseline;
  }
  .a-step:first-child { padding-top: 0; }
  .a-num { font-size: 0.82rem; color: var(--accent); font-variant-numeric: tabular-nums; }
  .a-title { font-size: 1rem; font-weight: 600; color: var(--ink); }
  .a-text { font-size: 0.92rem; color: var(--ink-muted); line-height: 1.75; }
  .cta-row {
    display: flex;
    justify-content: space-between;
    align-items: flex-end;
    gap: 2rem;
    flex-wrap: wrap;
  }
  @media (max-width: 960px) {
    .service-block { grid-template-columns: 1fr; gap: 1.5rem; }
    .approach { grid-template-columns: 1fr; gap: 2rem; }
  }
  @media (max-width: 700px) {
    .service-block-cols { grid-template-columns: 1fr; gap: 1.5rem; }
    .a-step { grid-template-columns: 2.5rem 1fr; }
    .a-text { grid-column: 1 / -1; }
  }
</style>
```


## `src/pages/terms.astro`

```astro
---
import BaseLayout from "../layouts/BaseLayout.astro";
import { site } from "../data/site";
---
<BaseLayout title="Terms of Use" description="Terms of use for the Sisra Technologies website.">
  <section class="page-hero">
    <div class="container container-narrow">
      <p class="eyebrow">Legal</p>
      <h1 class="display display-lg">Terms of Use</h1>
      <p class="lead" style="margin-top:1.25rem;">The basic terms for using this website.</p>
      <p class="meta">Last updated: 17 December 2026 · Draft — requires owner/legal review before final publication.</p>
    </div>
  </section>
  <section class="section">
    <div class="container container-narrow prose-page">
      <div class="notice">
        <p><strong>Review note:</strong> This is a plain-language draft prepared for the website rebuild. It must be reviewed and approved by Sisra Technologies before being treated as the company's final terms.</p>
      </div>

      <h2>About this site</h2>
      <p>This website is operated by {site.legalName}. By using it, you agree to use it lawfully and respectfully.</p>

      <h2>Information on this site</h2>
      <p>We aim to keep the information on this site accurate and up to date, but it is provided for general information only. Service descriptions, product concepts, and availability may change. Nothing on this site constitutes a binding offer, professional advice, or a guarantee of outcomes.</p>

      <h2>Product concepts</h2>
      <p>Pages marked as “concept”, “product demonstration”, or “prototype” describe illustrative ideas. They are not live products, not customer deployments, and not commitments to deliver specific features.</p>

      <h2>Intellectual property</h2>
      <p>The content, design, and materials on this website belong to Sisra Technologies or are used with permission, unless stated otherwise. You may not copy or reuse them without written permission.</p>

      <h2>No misuse</h2>
      <p>You agree not to misuse this site, attempt to disrupt it, or use it to send unlawful or harmful material.</p>

      <h2>Third-party links</h2>
      <p>Links to other websites are provided for convenience. We are not responsible for their content or availability.</p>

      <h2>Liability</h2>
      <p>To the extent permitted by law, Sisra Technologies is not liable for indirect or consequential loss arising from your use of this website.</p>

      <h2>Contact</h2>
      <p>Questions about these terms? Contact <a href={`mailto:${site.email}`}>{site.email}</a> (placeholder — confirm the official contact address before launch).</p>
    </div>
  </section>
</BaseLayout>

<style>
  .page-hero { padding: clamp(3.5rem, 6vw, 5rem) 0 2rem; }
  .meta { margin-top: 1.25rem; font-size: 0.82rem; color: var(--ink-soft); }
  .prose-page h2 { font-family: var(--serif); font-size: 1.7rem; font-weight: 400; color: var(--ink); margin: 2rem 0 0.75rem; line-height: 1.2; }
  .prose-page p { color: var(--ink-muted); line-height: 1.85; margin: 0 0 1rem; }
  .prose-page a { color: var(--accent); text-underline-offset: 3px; }
  .notice { padding: 1rem 1.25rem; background: #F1EFF6; border: 1px solid var(--line); margin-bottom: 1rem; }
  .notice p { margin: 0; font-size: 0.9rem; }
</style>
```


## `src/styles/global.css`

```css
:root {
  /* Colour */
  --paper: #f8f7fa;
  --paper-warm: #f1eff6;
  --ink: #1f1d24;
  --ink-muted: #5e5968;
  --ink-soft: #7b7685;
  --line: #ddd8e5;
  --line-light: #e8e5ee;
  --accent: #6d5e8e;        /* muted lavender-plum */
  --accent-soft: #eeebf4;
  --accent-ink: #54486f;
  --white: #ffffff;

  /* Type */
  --serif: "Instrument Serif", Georgia, "Times New Roman", serif;
  --sans: "DM Sans", system-ui, -apple-system, sans-serif;

  /* Layout */
  --max: 1180px;
  --max-narrow: 760px;
  --pad-x: clamp(1.25rem, 4vw, 3.5rem);
  --section-y: clamp(4.5rem, 8vw, 7.5rem);
  --radius: 3px;
  --transition: 180ms cubic-bezier(0.2, 0.6, 0.3, 1);
}

*,
*::before,
*::after {
  box-sizing: border-box;
}

html {
  scroll-behavior: smooth;
  -webkit-font-smoothing: antialiased;
  -moz-osx-font-smoothing: grayscale;
  text-rendering: optimizeLegibility;
}

body {
  margin: 0;
  font-family: var(--sans);
  font-size: 17px;
  line-height: 1.7;
  color: var(--ink);
  background: var(--paper);
  overflow-x: hidden;
}

img, svg { display: block; max-width: 100%; }
a { color: inherit; }
p, h1, h2, h3, h4, h5, h6 { margin: 0; }
ul, ol { margin: 0; padding: 0; list-style: none; }
button { font: inherit; color: inherit; background: none; border: none; padding: 0; cursor: pointer; }
input, textarea, select { font: inherit; color: inherit; margin: 0; }
figure { margin: 0; }

/* Utilities */
.container {
  width: min(var(--max), calc(100% - 2 * var(--pad-x)));
  margin-inline: auto;
}
.container-narrow {
  width: min(var(--max-narrow), calc(100% - 2 * var(--pad-x)));
  margin-inline: auto;
}
.eyebrow {
  display: inline-flex;
  align-items: center;
  gap: 0.75rem;
  font-size: 0.8rem;
  font-weight: 600;
  letter-spacing: 0.16em;
  text-transform: uppercase;
  color: var(--accent);
  margin-bottom: 1.25rem;
}
.eyebrow::before {
  content: "";
  display: inline-block;
  width: 1.75rem;
  height: 1px;
  background: var(--accent);
  flex-shrink: 0;
}
.section {
  padding-block: var(--section-y);
}
.section--tint {
  background: var(--paper-warm);
}
.section--dark {
  background: var(--ink);
  color: #F4F2F8;
}
.section--dark .ink-muted { color: #B9B3C4; }

.display {
  font-family: var(--serif);
  font-weight: 400;
  line-height: 1.12;
  letter-spacing: -0.02em;
  color: var(--ink);
}
.display-xl { font-size: clamp(2.4rem, 5.6vw, 4.25rem); line-height: 1.08; }
.display-lg { font-size: clamp(2rem, 4.2vw, 3.2rem); }
.display-md { font-size: clamp(1.6rem, 3vw, 2.25rem); }

.lead {
  font-size: 1.15rem;
  line-height: 1.8;
  color: var(--ink-muted);
  max-width: 38rem;
}
.lead--wide { max-width: 44rem; }

.body-muted { color: var(--ink-muted); }
.small { font-size: 0.9rem; line-height: 1.7; }

.label {
  font-size: 0.78rem;
  font-weight: 600;
  letter-spacing: 0.12em;
  text-transform: uppercase;
  color: var(--ink-soft);
}

/* Buttons */
.btn {
  display: inline-flex;
  align-items: center;
  gap: 0.6rem;
  padding: 0.9rem 1.6rem;
  font-size: 0.92rem;
  font-weight: 500;
  letter-spacing: 0.01em;
  text-decoration: none;
  border: 1px solid transparent;
  border-radius: var(--radius);
  transition: background-color var(--transition), color var(--transition),
    border-color var(--transition), transform var(--transition);
  white-space: nowrap;
  cursor: pointer;
}
.btn:hover { transform: translateY(-1px); }
.btn:active { transform: translateY(0); }
.btn-primary {
  background: var(--ink);
  color: #f6f6f3;
  border-color: var(--ink);
}
.btn-primary:hover { background: #3A3642; border-color: #3A3642; }
.btn-outline {
  background: transparent;
  color: var(--ink);
  border-color: #b9bfba;
}
.btn-outline:hover { border-color: var(--ink); background: rgba(28,31,29,0.03); }
.btn-accent {
  background: var(--accent);
  color: #f4f8f6;
  border-color: var(--accent);
}
.btn-accent:hover { background: var(--accent-ink); border-color: var(--accent-ink); }
.btn-ghost {
  padding-inline: 0.25rem;
  border-color: transparent;
  color: var(--ink);
}
.btn-ghost:hover { color: var(--accent); transform: translateX(2px); }
.btn-arrow::after {
  content: "→";
  transition: transform var(--transition);
}
.btn-arrow:hover::after { transform: translateX(4px); }

/* Focus */
:focus-visible {
  outline: 2px solid var(--accent);
  outline-offset: 3px;
}
input:focus-visible, textarea:focus-visible, select:focus-visible {
  outline: 2px solid var(--accent);
  outline-offset: 0px;
  border-color: var(--accent);
}

/* Divider */
.rule {
  border: none;
  border-top: 1px solid var(--line);
  margin: 0;
}

/* Prose-ish */
.prose p + p { margin-top: 1.1em; }
.prose p { color: var(--ink-muted); }

/* Tag */
.tag {
  display: inline-block;
  font-size: 0.72rem;
  font-weight: 600;
  letter-spacing: 0.1em;
  text-transform: uppercase;
  padding: 0.35rem 0.7rem;
  border: 1px solid #cfd8d3;
  color: var(--accent-ink);
  background: var(--accent-soft);
  border-radius: 2px;
}
.tag--muted {
  background: #f0efea;
  border-color: #ddddd6;
  color: var(--ink-muted);
}

/* Form */
.field { display: flex; flex-direction: column; gap: 0.5rem; }
.field label {
  font-size: 0.88rem;
  font-weight: 500;
  color: var(--ink);
}
.field input,
.field textarea,
.field select {
  width: 100%;
  padding: 0.85rem 1rem;
  font-size: 0.95rem;
  line-height: 1.5;
  color: var(--ink);
  background: var(--white);
  border: 1px solid #cfd4cf;
  border-radius: var(--radius);
  transition: border-color var(--transition), box-shadow var(--transition);
  min-height: 48px;
}
.field textarea { min-height: 160px; resize: vertical; }
.field input::placeholder,
.field textarea::placeholder { color: #9aa19d; }
.field-hint { font-size: 0.82rem; color: var(--ink-soft); line-height: 1.6; }
.field-error { font-size: 0.82rem; color: #a63a2b; line-height: 1.5; min-height: 1.2em; }
.field input[aria-invalid="true"],
.field textarea[aria-invalid="true"] { border-color: #c45a4a; background: #fffaf9; }

.form-grid {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 1.25rem;
}
.form-grid .field--full { grid-column: 1 / -1; }
@media (max-width: 680px) {
  .form-grid { grid-template-columns: 1fr; }
  .form-grid .field--full { grid-column: span 1; }
}

.form-status {
  padding: 1rem 1.1rem;
  border-radius: var(--radius);
  font-size: 0.92rem;
  line-height: 1.6;
  display: none;
}
.form-status.is-visible { display: block; }
.form-status--success { background: #F2EFF7; border: 1px solid #D6CFE2; color: #4A3F63; }
.form-status--error { background: #fbf1ef; border: 1px solid #ebd0cb; color: #7a2e25; }
.form-note {
  margin-top: 1.25rem;
  font-size: 0.84rem;
  color: var(--ink-soft);
  line-height: 1.7;
}
.form-note a { color: var(--accent); text-underline-offset: 3px; }

/* Reveal */
.reveal {
  opacity: 0;
  transform: translateY(18px);
  transition: opacity 0.7s ease, transform 0.7s ease;
}
.reveal.is-visible {
  opacity: 1;
  transform: translateY(0);
}
@media (prefers-reduced-motion: reduce) {
  html { scroll-behavior: auto; }
  .reveal { opacity: 1; transform: none; transition: none; }
  .btn, .btn-arrow::after { transition: none; }
}

/* Section header layout */
.section-head {
  display: grid;
  grid-template-columns: minmax(0, 1fr) minmax(0, 1fr);
  gap: 2rem 4rem;
  align-items: end;
  margin-bottom: clamp(2.5rem, 5vw, 4rem);
}
.section-head .lead { justify-self: end; }
@media (max-width: 860px) {
  .section-head { grid-template-columns: 1fr; gap: 1.25rem; }
  .section-head .lead { justify-self: start; }
}

.section-head--center {
  grid-template-columns: 1fr;
  text-align: center;
  justify-items: center;
  max-width: 44rem;
  margin-inline: auto;
  margin-bottom: clamp(2.5rem, 5vw, 4rem);
}
.section-head--center .eyebrow::before { display: none; }
.section-head--center .eyebrow::after {
  content: "";
  display: inline-block;
  width: 1.75rem;
  height: 1px;
  background: var(--accent);
  flex-shrink: 0;
}

/* sr only */
.sr-only {
  position: absolute !important;
  width: 1px; height: 1px;
  padding: 0; margin: -1px;
  overflow: hidden; clip: rect(1px, 1px, 1px, 1px);
  white-space: nowrap; border: 0;
}
```


## `tsconfig.json`

```json
{
  "extends": "astro/tsconfigs/strict",
  "include": [".astro/types.d.ts", "**/*"],
  "exclude": ["dist"]
}

```


## `wrangler.jsonc`

```jsonc
{
  "name": "sisiratechwebsite",
  "compatibility_date": "2026-12-17",
  "assets": {
    "directory": "./dist"
  }
}

```
