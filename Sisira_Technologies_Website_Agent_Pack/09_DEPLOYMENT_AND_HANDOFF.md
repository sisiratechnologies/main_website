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
