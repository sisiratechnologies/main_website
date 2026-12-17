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
