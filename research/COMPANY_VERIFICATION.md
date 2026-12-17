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
