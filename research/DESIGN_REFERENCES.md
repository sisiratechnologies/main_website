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
