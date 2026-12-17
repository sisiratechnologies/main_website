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
