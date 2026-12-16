---
_provenance:
  writtenBy: stardust:replica
  writtenAt: 2026-12-15T18:22:16Z
  againstInput: https://www.accaglobal.com/gb/en.html
  readArtifacts:
    - stardust/current/design/
---

# Direction — preserve mode (same-design migration)

Mode: PRESERVE. The target spec is the captured current state of https://www.accaglobal.com/gb/en.html,
promoted verbatim (no direct invocation, no creative decisions).

Promoted: stardust/current/design/ → design/ (at 2026-12-15T18:22:16Z).

Permitted deltas: ONLY the entries of stardust/replica/inconsistency-register.md
(3 entries, all deferred — no design delta applied; pure replica).

Fidelity: ia verbatim · design verbatim · content verbatim.


## Roster scope (rollout A-inventory)

83 of the 100 planned pages are delivered. The other 17 are not pages on the source:

- 5 redirect on the source (302) and are carried as rows of the redirects sheet (site.redirects in state.json):
  - /gb/en/learning-provider/teach-accounting.html → https://www.accaglobal.com/gb/en/learning-provider/acca-tutor-resources/teach-accounting.html
  - /gb/en/learning-provider/find-tuition-for-acca-exams.html → https://www.accaglobal.com/gb/en/study-with-acca/tuition-options.html
  - /gb/en/campaigns/strong-public-services-start-with-strong-public-finance/blogs-articles-interviews.html → https://www.accaglobal.com/uk/en/member/sectors/public-sector-hub/blogs-and-interviews.html
  - /gb/en/campaigns/strong-public-services-start-with-strong-public-finance/leading-with-purpose-webcasts.html → https://event.on24.com/eventRegistration/EventLobbyServlet?target=reg20.jsp&eventid=4905431&sessionid=1&key=DAD035E31B6ECC3C13E556D19E863167&groupId=6346255&partnerref=CPDRF&sourcepage=register
  - /gb/en/learning-provider/why-partner-with-acca/university-accreditation.html → https://www.accaglobal.com/gb/en/learning-provider/learningproviders-exemptions.html
- 12 answer HTTP 404 on the source and are not delivered (nothing to migrate):
  - /gb/en/campaigns/build-your-future-in-finance-with-acca-in-egypt.html
  - /gb/en/campaigns/international-assembly-nominations.html
  - /gb/en/learning-provider/virtual-classrooms.html
  - /gb/en/campaigns/build-your-future-in-finance-with-acca-in-egypt/dipifr.html
  - /gb/en/campaigns/build-your-future-in-finance-with-acca-in-egypt/explore-further.html
  - /gb/en/learning-provider/virtual-classrooms/acca-x-online-courses-from-acca.html
  - /gb/en/learning-provider/virtual-classrooms/bpp-enhanced-classroom.html
  - /gb/en/learning-provider/virtual-classrooms/exp-partner-portal.html
  - /gb/en/learning-provider/virtual-classrooms/fi-online.html
  - /gb/en/learning-provider/virtual-classrooms/kaplan-digital-extra.html
  - /gb/en/learning-provider/virtual-classrooms/learnsignal.html
  - /gb/en/learning-provider/virtual-classrooms/sunwaytes-personalised-i-classrooms.html

## Link-audit decision (E2, 2026-12-16)

- **Scope extension → repoint (kept absolute to the source):** 461 distinct source-host targets linked from the delivered pages, nav and footer are outside this run's fixed 100-page plan (other locales, sections such as student/member/qualifications, business-finance pages not in the plan). They stay absolute links to www.accaglobal.com; no capture gap is crawled — the plan is fixed for this run. Internal targets: 77, all 200 on the aem.live origin.
- **Dead on the source too (kept verbatim, owner item):** 13 source-host links answer 404 on the source itself (for example the legacy `/content/accaglobal/gb/en/campaigns/...` links on `/gb/en/campaigns`, three `technical-resources-search` guides on `/gb/en/business-finance/right-finance/tax-reliefs-and-incentives`, `footertoolbar/contact-us/global-offices.html`). Replica carries captured hrefs as they are; the owner can repair them in the authored pages. List: `stardust/rollout/link-audit.json`.
- **Geo redirects:** 6 top-level source sections (`/gb/en/employer.html`, `qualifications`, `learning-provider`, `member`, `student`, `help`, `technical-activities`) answer a geo 302 to a script client without cookies; a browser follows them. Not a defect.
