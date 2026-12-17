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
