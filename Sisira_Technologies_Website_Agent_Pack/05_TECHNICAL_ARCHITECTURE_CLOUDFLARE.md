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
