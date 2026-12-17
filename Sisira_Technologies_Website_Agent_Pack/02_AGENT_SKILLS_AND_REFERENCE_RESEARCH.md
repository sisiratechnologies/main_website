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
