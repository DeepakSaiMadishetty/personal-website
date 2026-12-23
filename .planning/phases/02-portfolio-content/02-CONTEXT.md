# Phase 2: Portfolio Content - Context

**Gathered:** 2026-12-22
**Status:** Ready for planning

<domain>
## Phase Boundary

Make every portfolio section real, current and consistent with Deepak's resume: hero, bio, education, experience, projects with links where code is public, resume download, and a layout that works at 375px wide.

</domain>

<decisions>
## Implementation Decisions

### Projects
- **D-01:** Show 6 projects: deep-dive and Exception Reporting (large featured cards), Azure Data Lakehouse, notion-productivity-template, this website with its AI assistant, and Event Survey Automation.
- **D-02:** Remove the Personalized Healthcare Intervention and Access Management Platform projects.
- **D-03:** Employer projects show a small "Professional work, code is private" note instead of a GitHub link. This relaxes CONT-05 for those cards.
- **D-04:** Order: deep-dive, Exception Reporting, Azure Lakehouse, projects with public code, then Event Survey Automation.

### deep-dive featured card
- **D-17:** A large card at the top of Projects, with no separate page. It shows results and a "how it works" diagram.
- **D-18:** Public detail stops at the architecture: semantic, memory, query engine and execution layers, plus safeguards and results. No internal system names, data or screenshots.
- **D-19:** Deepak built it alone. Say so directly.
- **D-20:** Results: a typical ad hoc analysis went from about 2 hours to 3 minutes, 4-5 analysts use it daily, and it cleared about 600 duplicate records (an estimated 50 hours of manual work).
- **D-21:** Origin story: as the solo data analyst in a fast-paced company, he was also covering data engineering and product management, and requests outgrew his time. He wanted to build with AI rather than only use it, automate writing and optimizing SQL, and change how analysts work day to day.
- **D-22:** Hardest part: making it learn. It weights successful paths, and refines them so that copies of the same path don't pile up and overload its memory with duplicates.
- **D-23:** Safety: hooks block irreversible actions, a human approves high-risk ones, and each person's access is also restricted at the tool level. The card doesn't need a separate safeguards section.

### Exception Reporting featured card
- **D-26:** Built end to end by Deepak: gather exception types with product managers, develop detection logic, model the domains in a snowflake schema, store all exceptions in a single warehouse fact table, and monitor in Power BI. Name no internal source systems.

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
- **D-16:** Public copy may use only claims that appear on the resume, plus the deep-dive details in D-17 to D-23 and the existing Event Survey card. The work-context notes are background: they contain internal details and an unresolved "Still to confirm" list.

- **D-24:** The resume is right about DBS Tech India (Data Engineer, Jul 2021 - Jul 2022). Rewrite that entry from the resume, and remove full stack claims from Home, About, Education and Skills.
- **D-25:** Publish the resume PDF as it is, including the phone number (changed by the user on 2026-12-22). The phone number stays off the site's own pages.

### Claude's Discretion
Defaults chosen by Claude; the user has not confirmed them:
- Show 4 lead Cardone results (pipelines, single source of truth in MDM, exception reduction, deep-dive), with the rest behind "Show more".
- Add a second resume download link at the top of Experience.

</decisions>

<canonical_refs>
## Canonical References

**Downstream agents MUST read these before planning or implementing.**

- `.planning/ROADMAP.md` (Phase 2) - goal and success criteria
- `.planning/REQUIREMENTS.md` - CONT-01 to CONT-06 and RESM-01; CONT-05 is relaxed by D-03
- `Deepak_Sai_Madishetty_Resume.pdf` - source of truth for public claims. Local and untracked; published as `public/Deepak_Madishetty_Resume.pdf` (see D-25)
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

</deferred>

---

*Phase: 02-portfolio-content*
*Context gathered: 2026-12-22*
