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
