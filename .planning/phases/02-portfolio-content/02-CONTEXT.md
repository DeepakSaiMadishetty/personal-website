# Phase 2: Portfolio Content - Context

**Gathered:** 2026-12-22
**Status:** Ready for planning, except the DBS Tech India content (see Open Question)

<domain>
## Phase Boundary

Make every portfolio section real, current and consistent with Deepak's resume: hero, bio, education, experience, projects with links where code is public, resume download, and a layout that works at 375px wide.

</domain>

<decisions>
## Implementation Decisions

### Projects
- **D-01:** Show 5 projects: Azure Data Lakehouse, Event Survey Automation, Access Management Platform, notion-productivity-template, and this website with its AI assistant.
- **D-02:** Remove the Personalized Healthcare Intervention project.
- **D-03:** Employer projects show a small "Professional work, code is private" note instead of a GitHub link. This relaxes CONT-05 for those cards.
- **D-04:** Order: Azure Lakehouse first, then projects with public code, then the rest.

### Contact
- **D-05:** Remove the phone number from the whole site (Contact page and Footer).
- **D-06:** Keep the email address visible.
- **D-07:** Keep the current form for now, state that it opens the visitor's email app, and show the email address beside it as a fallback.

### Home and About
- **D-08:** The photo appears on the home page only, replacing the cursor icon. Redesign About without a photo.
- **D-09:** No photo exists yet. Build a clean initials fallback so adding the photo later is a file drop.
- **D-10:** Main buttons are Get in Touch and Download Resume, with small GitHub and LinkedIn icons underneath.
- **D-11:** The tagline leads with data engineering. The Experience page keeps official job titles.

### Experience and education
- **D-12:** Replace all Cardone Ventures bullets with the current resume's content. The old figures on the site (such as 400K+ records and 40% faster ingestion) are not on the resume and must go, including on About and the Azure Lakehouse card.
- **D-13:** Title is Data Analyst through December 2026 and Senior Data Analyst from January 2027. Do not show the senior title as current before then.
- **D-14:** Add the B.Tech. in Computer Science, VNR VJIET, Hyderabad (GPA 3.90, June 2021). The site lists only the M.S.
- **D-15:** Align Skills with the resume, and change the Contact page location to Tempe, AZ.
- **D-16:** Public copy may use only claims that appear on the resume. The work-context notes are background: they contain internal details and an unresolved "Still to confirm" list.

### Claude's Discretion
Defaults chosen by Claude; the user has not confirmed them:
- Show 4 lead Cardone results (pipelines, single source of truth in MDM, exception reduction, deep-dive), with the rest behind "Show more".
- Add a second resume download link at the top of Experience.
- Hide resume links until a PDF without the phone number exists, to stay consistent with D-05.

### Open Question
- **DBS Tech India:** the site and resume disagree on both role and work. The site describes a full stack application development role (Java, Spring Boot, Angular). The resume says Data Engineer (Hadoop, Spark, SSIS). Do not rewrite this entry, or the full stack claims on About, until the user says which is accurate. The answer also decides whether the Access Management card stays.

</decisions>

<canonical_refs>
## Canonical References

**Downstream agents MUST read these before planning or implementing.**

- `.planning/ROADMAP.md` (Phase 2) - goal and success criteria
- `.planning/REQUIREMENTS.md` - CONT-01 to CONT-06 and RESM-01; CONT-05 is relaxed by D-03
- `Deepak_Sai_Madishetty_Resume.pdf` - source of truth for public claims. Local and untracked; contains the phone number, so do not commit or publish as is
- `Cardone_Ventures_Work_Context.md` - background only. Local and untracked; do not commit or publish

</canonical_refs>

<code_context>
## Existing Code Insights

### Reusable Assets
- `src/components/Card.jsx`: animated card used by every section
- `src/components/FloatingButton.jsx`: button or external link, with a `floating-btn--secondary` style

### Established Patterns
- Page content lives in arrays at the top of each `src/pages/*.jsx` file, with one CSS file per component
- `Projects.jsx` has no link rendering yet; it imports `FloatingButton` and `FaExternalLinkAlt` unused

### Integration Points
- The phone number is in `src/pages/Contact.jsx` and `src/components/Footer.jsx`
- Static files such as the photo and public resume belong in `public/`

</code_context>

<specifics>
## Specific Ideas

- The user asked for the Cardone Ventures content to come from their own notes and resume.

</specifics>

<deferred>
## Deferred Ideas

- Working contact form backend with spam protection: the user wants it in v1 as its own phase right after Phase 2. The roadmap has not been updated yet.
- Simpler assistant that puts the knowledge in the prompt instead of a vector database: suggested by Claude, not decided.
- A project card for deep-dive, which is on the resume: suggested by Claude, not decided.

</deferred>

---

*Phase: 02-portfolio-content*
*Context gathered: 2026-12-22*
